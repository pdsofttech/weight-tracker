package com.applogic.stepsync

import android.annotation.SuppressLint
import android.content.ContentValues
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.provider.MediaStore
import android.view.View
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.LinearLayout
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.PermissionController
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject
import android.Manifest
import android.content.pm.PackageManager
import androidx.health.connect.client.permission.HealthPermission
import androidx.health.connect.client.records.WeightRecord
import androidx.health.connect.client.records.metadata.Metadata
import androidx.health.connect.client.request.ReadRecordsRequest
import androidx.health.connect.client.time.TimeRangeFilter
import androidx.health.connect.client.units.Mass
import java.time.Instant
import java.time.LocalDateTime
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.print.PrintAttributes
import android.print.PrintManager
import android.util.Base64
import androidx.core.content.FileProvider
import com.google.mlkit.vision.barcode.common.Barcode
import com.google.mlkit.vision.codescanner.GmsBarcodeScannerOptions
import com.google.mlkit.vision.codescanner.GmsBarcodeScanning
import java.io.File

/**
 * The Weight Tracker app: the same web app as the website (always the latest version),
 * plus native Google sign-in and a "Sync steps" button that reads steps from Health Connect.
 * Website and app use the same account and the same data, so both always show the same thing.
 */
class AppActivity : ComponentActivity() {
    private lateinit var web: WebView
    private var fileCb: ValueCallback<Array<Uri>>? = null
    private var pendingSyncUid: String? = null
    private var syncing = false
    private val appPrefs by lazy { getSharedPreferences("app", MODE_PRIVATE) }
    /** True once a sync has worked: from then on the app syncs by itself whenever it is opened. */
    private fun autoOn() = Sync.isConnected(this) && appPrefs.getBoolean("auto", false)
    private fun setAuto(v: Boolean) = appPrefs.edit().putBoolean("auto", v).apply()

    private val fileLauncher = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { r ->
        val uris = WebChromeClient.FileChooserParams.parseResult(r.resultCode, r.data)
        fileCb?.onReceiveValue(uris); fileCb = null
    }

    private val permLauncher = registerForActivityResult(PermissionController.createRequestPermissionResultContract()) { granted ->
        val uid = pendingSyncUid; pendingSyncUid = null
        if (Sync.READ_STEPS in granted) { if (uid != null) doSync(uid) }
        else reply("__appSync", JSONObject().put("ok", false).put("code", "permission"))
    }

    private val notifLauncher = registerForActivityResult(ActivityResultContracts.RequestPermission()) { ok ->
        Reminders.setOn(this, ok)
        refreshPage()
    }

    private val weightPerms = setOf(HealthPermission.getReadPermission(WeightRecord::class), HealthPermission.getWritePermission(WeightRecord::class))
    private val weightLauncher = registerForActivityResult(PermissionController.createRequestPermissionResultContract()) { granted ->
        appPrefs.edit().putBoolean("hcw", granted.containsAll(weightPerms)).remove("hcsent").apply()
        refreshPage()
    }

    private fun refreshPage() { runOnUiThread { web.evaluateJavascript("window.__appRefresh && window.__appRefresh()", null) } }

    private fun setNotif(on: Boolean) {
        if (!on) { Reminders.setOn(this, false); refreshPage(); return }
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
            notifLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
        else { Reminders.setOn(this, true); refreshPage() }
    }

    private fun askWeight() {
        if (sdkStatus() != HealthConnectClient.SDK_AVAILABLE) { openHealthConnectStore(); return }
        weightLauncher.launch(weightPerms)
    }

    private val tfmt = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm")

    /** Writes weights saved in the app to Health Connect (only new or changed ones). */
    private fun pushWeights(json: String) {
        if (!appPrefs.getBoolean("hcw", false)) return
        lifecycleScope.launch {
            try {
                val sent = JSONObject(appPrefs.getString("hcsent", "{}") ?: "{}")
                val arr = JSONArray(json); val recs = ArrayList<WeightRecord>(); val now = System.currentTimeMillis()
                for (i in 0 until arr.length()) {
                    val o = arr.getJSONObject(i); val id = o.getString("id"); val w = o.getDouble("w")
                    if (sent.optDouble(id, -1.0) == w) continue
                    val zt = LocalDateTime.parse(o.getString("t").take(16), tfmt).atZone(ZoneId.systemDefault())
                    recs.add(WeightRecord(time = zt.toInstant(), zoneOffset = zt.offset, weight = Mass.kilograms(w),
                        metadata = Metadata.manualEntry(clientRecordId = "wt-$id", clientRecordVersion = now)))
                    sent.put(id, w)
                }
                if (recs.isNotEmpty()) {
                    HealthConnectClient.getOrCreate(this@AppActivity).insertRecords(recs)
                    appPrefs.edit().putString("hcsent", sent.toString()).apply()
                }
            } catch (e: SecurityException) { appPrefs.edit().putBoolean("hcw", false).apply(); refreshPage() }
            catch (_: Throwable) {}
        }
    }

    /** Reads the last 30 days of weights from other apps (e.g. a smart scale) and gives them to the page. */
    private fun pullWeights() {
        if (!appPrefs.getBoolean("hcw", false)) return
        lifecycleScope.launch {
            try {
                val res = HealthConnectClient.getOrCreate(this@AppActivity).readRecords(
                    ReadRecordsRequest(WeightRecord::class, TimeRangeFilter.after(Instant.now().minusSeconds(30L * 86400))))
                val out = JSONArray()
                res.records.filter { it.metadata.dataOrigin.packageName != packageName }.forEach {
                    val lt = LocalDateTime.ofInstant(it.time, ZoneId.systemDefault())
                    out.put(JSONObject().put("t", lt.format(tfmt)).put("w", Math.round(it.weight.inKilograms * 100) / 100.0))
                }
                if (out.length() > 0) runOnUiThread { web.evaluateJavascript("window.__hcWeights && window.__hcWeights($out)", null) }
            } catch (e: SecurityException) { appPrefs.edit().putBoolean("hcw", false).apply(); refreshPage() }
            catch (_: Throwable) {}
        }
    }

    private fun online(): Boolean {
        val cm = getSystemService(ConnectivityManager::class.java) ?: return true
        val caps = cm.getNetworkCapabilities(cm.activeNetwork) ?: return false
        return caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
    }

    /** Google's barcode scanner (no camera permission needed); the code goes back to the page. */
    private fun scanBarcode() {
        val opts = GmsBarcodeScannerOptions.Builder()
            .setBarcodeFormats(Barcode.FORMAT_EAN_13, Barcode.FORMAT_EAN_8, Barcode.FORMAT_UPC_A, Barcode.FORMAT_UPC_E, Barcode.FORMAT_CODE_128)
            .build()
        GmsBarcodeScanning.getClient(this, opts).startScan()
            .addOnSuccessListener { b -> val v = b.rawValue ?: ""; web.evaluateJavascript("window.__appBarcode && window.__appBarcode(" + JSONObject.quote(v) + ")", null) }
            .addOnFailureListener { web.evaluateJavascript("window.__appBarcode && window.__appBarcode('')", null) }
    }

    /** Shares a picture made by the page (progress card). */
    private fun shareImage(dataUrl: String, text: String) {
        try {
            val bytes = Base64.decode(dataUrl.substringAfter("base64,"), Base64.DEFAULT)
            val dir = File(cacheDir, "share").apply { mkdirs() }
            val f = File(dir, "weight-progress.png"); f.writeBytes(bytes)
            val uri = FileProvider.getUriForFile(this, "$packageName.files", f)
            val i = Intent(Intent.ACTION_SEND).setType("image/png").putExtra(Intent.EXTRA_STREAM, uri).putExtra(Intent.EXTRA_TEXT, text)
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            startActivity(Intent.createChooser(i, null))
        } catch (e: Throwable) { Toast.makeText(this, e.message ?: "share", Toast.LENGTH_SHORT).show() }
    }

    private var printView: WebView? = null
    /** Prints a report made by the page; Android's print screen offers "Save as PDF". */
    private fun printHtml(html: String, title: String) {
        val v = WebView(this); printView = v
        v.webViewClient = object : WebViewClient() {
            override fun onPageFinished(view: WebView, url: String?) {
                val pm = getSystemService(PrintManager::class.java)
                pm.print(title, view.createPrintDocumentAdapter(title), PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build())
            }
        }
        v.loadDataWithBaseURL(Sync.SITE, html, "text/html", "utf-8", null)
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        Reminders.channel(this)
        // Draw behind the system bars on every Android version; the insets below keep the page clear of them.
        enableEdgeToEdge(statusBarStyle = SystemBarStyle.dark(Color.TRANSPARENT))
        web = WebView(this)
        with(web.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            cacheMode = WebSettings.LOAD_DEFAULT
            mediaPlaybackRequiresUserGesture = true
            userAgentString = "$userAgentString WTApp/${BuildConfig.VERSION_NAME}"
        }
        web.addJavascriptInterface(Bridge(), "WTApp")
        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, req: WebResourceRequest): Boolean {
                val u = req.url
                if (u.host == Uri.parse(Sync.SITE).host) return false
                // Anything outside the app (links, APK download, Google pages) opens in the browser.
                try { startActivity(Intent(Intent.ACTION_VIEW, u)) } catch (_: Throwable) {}
                return true
            }
        }
        web.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(v: WebView, cb: ValueCallback<Array<Uri>>, p: FileChooserParams): Boolean {
                fileCb?.onReceiveValue(null); fileCb = cb
                return try { fileLauncher.launch(p.createIntent()); true } catch (_: Throwable) { fileCb = null; false }
            }
        }
        // Keep the page below the status bar and above the navigation bar (Android 15 draws apps edge to edge).
        val top = View(this).apply { setBackgroundColor(Color.parseColor("#F97316")) }
        val bottom = View(this).apply { setBackgroundColor(Color.parseColor("#FFFFFF")) }
        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            addView(top, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0))
            addView(web, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f))
            addView(bottom, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0))
        }
        root.setOnApplyWindowInsetsListener { _, ins ->
            val (t, b) = if (Build.VERSION.SDK_INT >= 30) {
                val i = ins.getInsets(android.view.WindowInsets.Type.systemBars() or android.view.WindowInsets.Type.ime())
                i.top to i.bottom
            } else {
                @Suppress("DEPRECATION")
                ins.systemWindowInsetTop to ins.systemWindowInsetBottom
            }
            top.layoutParams = (top.layoutParams as LinearLayout.LayoutParams).apply { height = t }
            bottom.layoutParams = (bottom.layoutParams as LinearLayout.LayoutParams).apply { height = b }
            top.requestLayout(); bottom.requestLayout()
            // Insets are handled here, so the page itself must not add its own space for the bars.
            if (Build.VERSION.SDK_INT >= 30) android.view.WindowInsets.CONSUMED
            else @Suppress("DEPRECATION") ins.consumeSystemWindowInsets()
        }
        setContentView(root)
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() { if (web.canGoBack()) web.goBack() else finish() }
        })
        // Without internet, open the last saved copy of the app (data is kept on the phone and syncs later).
        if (!online()) web.settings.cacheMode = WebSettings.LOAD_CACHE_ELSE_NETWORK
        if (savedInstanceState != null) web.restoreState(savedInstanceState) else web.loadUrl(Sync.SITE)
    }

    override fun onResume() {
        super.onResume()
        if (online()) web.settings.cacheMode = WebSettings.LOAD_DEFAULT
        if (autoOn() && System.currentTimeMillis() - Sync.lastSync(this) > 60_000) {
            val uid = Sync.uid(this)
            lifecycleScope.launch { if (hasStepsPermission()) doSync(uid, true) else { setAuto(false); reply("__appSync", JSONObject().put("ok", false).put("code", "permission").put("auto", true)) } }
        }
    }

    override fun onSaveInstanceState(out: Bundle) { super.onSaveInstanceState(out); web.saveState(out) }

    /** Calls a JS callback on the page, e.g. window.__appSync({...}). */
    private fun reply(fn: String, data: JSONObject) {
        val js = "window.$fn && window.$fn(${data})"
        runOnUiThread { web.evaluateJavascript(js, null) }
    }

    private fun sdkStatus() = HealthConnectClient.getSdkStatus(this, Sync.HC_PACKAGE)

    private suspend fun hasStepsPermission(): Boolean = try {
        Sync.READ_STEPS in HealthConnectClient.getOrCreate(this).permissionController.getGrantedPermissions()
    } catch (_: Throwable) { false }

    private fun openHealthConnectStore() {
        val uri = Uri.parse("market://details?id=${Sync.HC_PACKAGE}&url=healthconnect%3A%2F%2Fonboarding")
        try { startActivity(Intent(Intent.ACTION_VIEW, uri).setPackage("com.android.vending")) }
        catch (_: Throwable) { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=${Sync.HC_PACKAGE}"))) }
    }

    /** Google sign-in; the page uses the returned Google token to log in to the same Firebase account. */
    private fun googleSignIn(thenSyncUid: String?) {
        lifecycleScope.launch {
            try {
                val (email, idToken) = GoogleLogin.signIn(this@AppActivity)
                if (thenSyncUid != null) {
                    if (Sync.uid(this@AppActivity) == thenSyncUid) startSync(thenSyncUid)
                    else reply("__appSync", JSONObject().put("ok", false).put("code", "account").put("email", email))
                } else reply("__appLogin", JSONObject().put("ok", true).put("idToken", idToken).put("email", email))
            } catch (e: androidx.credentials.exceptions.GetCredentialCancellationException) {
                reply(if (thenSyncUid != null) "__appSync" else "__appLogin", JSONObject().put("ok", false).put("code", "cancel"))
            } catch (e: androidx.credentials.exceptions.NoCredentialException) {
                reply(if (thenSyncUid != null) "__appSync" else "__appLogin", JSONObject().put("ok", false).put("code", "noaccount"))
            } catch (e: Throwable) {
                reply(if (thenSyncUid != null) "__appSync" else "__appLogin",
                    JSONObject().put("ok", false).put("code", "error").put("msg", e.message ?: e.javaClass.simpleName))
            }
        }
    }

    /** Checks the account and the Health Connect permission, then syncs. */
    private fun startSync(uid: String) {
        when (sdkStatus()) {
            HealthConnectClient.SDK_AVAILABLE -> {}
            HealthConnectClient.SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED -> {
                openHealthConnectStore(); reply("__appSync", JSONObject().put("ok", false).put("code", "nohc")); return
            }
            else -> { reply("__appSync", JSONObject().put("ok", false).put("code", "nohc")); return }
        }
        if (!Sync.isConnected(this) || Sync.uid(this) != uid) { googleSignIn(uid); return }
        lifecycleScope.launch {
            if (hasStepsPermission()) doSync(uid)
            else { pendingSyncUid = uid; permLauncher.launch(Sync.wantedPermissions(HealthConnectClient.getOrCreate(this@AppActivity))) }
        }
    }

    private fun doSync(uid: String, auto: Boolean = false) {
        if (syncing) return
        syncing = true
        lifecycleScope.launch {
            try {
                val n = Sync.run(this@AppActivity, if (auto) 2 else 7)
                Sync.schedule(this@AppActivity)
                setAuto(true)
                reply("__appSync", JSONObject().put("ok", true).put("steps", n).put("auto", auto))
            } catch (e: Sync.NoPermission) {
                setAuto(false)
                reply("__appSync", JSONObject().put("ok", false).put("code", "permission").put("auto", auto))
            } catch (e: Sync.AuthFailed) {
                setAuto(false)
                if (auto) reply("__appSync", JSONObject().put("ok", false).put("code", "error").put("auto", true))
                else { Sync.disconnect(this@AppActivity); googleSignIn(uid) }
            } catch (e: Throwable) {
                Sync.recordError(this@AppActivity, e.message ?: e.javaClass.simpleName)
                reply("__appSync", JSONObject().put("ok", false).put("code", "error").put("msg", e.message ?: "").put("auto", auto))
            } finally { syncing = false }
        }
    }

    private fun saveFile(name: String, text: String): Boolean = try {
        if (Build.VERSION.SDK_INT >= 29) {
            val v = ContentValues().apply {
                put(MediaStore.Downloads.DISPLAY_NAME, name)
                put(MediaStore.Downloads.MIME_TYPE, "application/json")
                put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS)
            }
            val uri = contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v)!!
            contentResolver.openOutputStream(uri)!!.use { it.write(text.toByteArray()) }
        } else {
            File(getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), name).writeText(text)
        }
        true
    } catch (_: Throwable) { false }

    /** Functions the web page can call as window.WTApp.xxx(). */
    inner class Bridge {
        @JavascriptInterface fun version(): String = BuildConfig.VERSION_NAME
        @JavascriptInterface fun googleSignIn() { runOnUiThread { googleSignIn(null) } }
        @JavascriptInterface fun syncSteps(uid: String) { runOnUiThread { startSync(uid) } }
        @JavascriptInterface fun signOut() { setAuto(false); Sync.disconnect(this@AppActivity) }
        @JavascriptInterface fun isAuto(): Boolean = autoOn()
        @JavascriptInterface fun saveFile(name: String, text: String): Boolean = this@AppActivity.saveFile(name, text)
        @JavascriptInterface fun lastSync(): Long = Sync.lastSync(this@AppActivity)
        @JavascriptInterface fun versionCode(): Int = BuildConfig.VERSION_CODE
        @JavascriptInterface fun notifOn(): Boolean = Reminders.isOn(this@AppActivity)
        @JavascriptInterface fun setNotif(on: Boolean) { runOnUiThread { this@AppActivity.setNotif(on) } }
        @JavascriptInterface fun schedule(json: String) { Reminders.save(this@AppActivity, json) }
        @JavascriptInterface fun setWidget(json: String) { WeightWidget.save(this@AppActivity, json) }
        @JavascriptInterface fun hcWeightOn(): Boolean = appPrefs.getBoolean("hcw", false)
        @JavascriptInterface fun hcWeightAsk() { runOnUiThread { askWeight() } }
        @JavascriptInterface fun hcWeightPush(json: String) { runOnUiThread { pushWeights(json) } }
        @JavascriptInterface fun hcWeightPull() { runOnUiThread { pullWeights() } }
        @JavascriptInterface fun openUrl(url: String) { runOnUiThread { try { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) } catch (_: Throwable) {} } }
        @JavascriptInterface fun scanBarcode() { runOnUiThread { this@AppActivity.scanBarcode() } }
        @JavascriptInterface fun shareImage(dataUrl: String, text: String) { runOnUiThread { this@AppActivity.shareImage(dataUrl, text) } }
        @JavascriptInterface fun printHtml(html: String, title: String) { runOnUiThread { this@AppActivity.printHtml(html, title) } }
        @JavascriptInterface fun toast(msg: String) { runOnUiThread { Toast.makeText(this@AppActivity, msg, Toast.LENGTH_SHORT).show() } }
    }
}
