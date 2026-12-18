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
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.PermissionController
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.launch
import org.json.JSONObject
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

    private val fileLauncher = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { r ->
        val uris = WebChromeClient.FileChooserParams.parseResult(r.resultCode, r.data)
        fileCb?.onReceiveValue(uris); fileCb = null
    }

    private val permLauncher = registerForActivityResult(PermissionController.createRequestPermissionResultContract()) { granted ->
        val uid = pendingSyncUid; pendingSyncUid = null
        if (Sync.READ_STEPS in granted) { if (uid != null) doSync(uid) }
        else reply("__appSync", JSONObject().put("ok", false).put("code", "permission"))
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = Color.parseColor("#F97316")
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
        setContentView(web)
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() { if (web.canGoBack()) web.goBack() else finish() }
        })
        if (savedInstanceState != null) web.restoreState(savedInstanceState) else web.loadUrl(Sync.SITE)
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

    private fun doSync(uid: String) {
        lifecycleScope.launch {
            try {
                val n = Sync.run(this@AppActivity, 7)
                Sync.schedule(this@AppActivity)
                reply("__appSync", JSONObject().put("ok", true).put("steps", n))
            } catch (e: Sync.NoPermission) {
                reply("__appSync", JSONObject().put("ok", false).put("code", "permission"))
            } catch (e: Sync.AuthFailed) {
                Sync.disconnect(this@AppActivity); googleSignIn(uid)
            } catch (e: Throwable) {
                Sync.recordError(this@AppActivity, e.message ?: e.javaClass.simpleName)
                reply("__appSync", JSONObject().put("ok", false).put("code", "error").put("msg", e.message ?: ""))
            }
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
        @JavascriptInterface fun signOut() { Sync.disconnect(this@AppActivity) }
        @JavascriptInterface fun saveFile(name: String, text: String): Boolean = this@AppActivity.saveFile(name, text)
        @JavascriptInterface fun lastSync(): Long = Sync.lastSync(this@AppActivity)
        @JavascriptInterface fun toast(msg: String) { runOnUiThread { Toast.makeText(this@AppActivity, msg, Toast.LENGTH_SHORT).show() } }
    }
}
