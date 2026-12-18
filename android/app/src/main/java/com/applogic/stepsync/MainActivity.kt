package com.applogic.stepsync

import android.content.Intent
import android.content.res.ColorStateList
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.Bundle
import android.text.format.DateUtils
import android.view.Gravity
import android.view.View
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.ViewGroup.LayoutParams.WRAP_CONTENT
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.PermissionController
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.launch
import java.text.NumberFormat
import java.util.Locale

class MainActivity : ComponentActivity() {
    private val orange = Color.parseColor("#F97316")
    private val ink = Color.parseColor("#1C1410")
    private val mute = Color.parseColor("#6B625C")

    private lateinit var accountText: TextView
    private lateinit var healthText: TextView
    private lateinit var stepsText: TextView
    private lateinit var lastText: TextView
    private lateinit var permButton: Button
    private lateinit var syncButton: Button
    private lateinit var disconnectButton: Button
    private lateinit var connectButton: Button
    private lateinit var googleButton: Button
    private lateinit var stepsCard: View
    private var syncing = false

    private val permLauncher = registerForActivityResult(PermissionController.createRequestPermissionResultContract()) { granted ->
        if (Sync.READ_STEPS in granted) { Sync.schedule(this); syncNow(7) }
        refresh()
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = orange
        setContentView(buildUi())
        handleLink(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handleLink(intent)
    }

    override fun onResume() {
        super.onResume()
        refresh()
        // Every time the app is opened, sync right away (works even without background permission).
        lifecycleScope.launch { if (Sync.isConnected(this@MainActivity) && hasStepsPermission()) syncNow(2) }
    }

    private fun handleLink(i: Intent?) {
        val data = i?.data ?: return
        if (data.scheme == "stepsync" && data.host == "connect") {
            if (Sync.saveLink(this, data)) {
                Toast.makeText(this, getString(R.string.connected_toast), Toast.LENGTH_LONG).show()
                i.data = null
                refresh()
                askPermission()
            }
        }
    }

    private fun googleSignIn() {
        googleButton.isEnabled = false
        lifecycleScope.launch {
            try {
                val email = GoogleLogin.signIn(this@MainActivity).first
                Toast.makeText(this@MainActivity, getString(R.string.connected_as, email), Toast.LENGTH_LONG).show()
                refresh()
                if (hasStepsPermission()) { Sync.schedule(this@MainActivity); syncNow(7) } else askPermission()
            } catch (e: androidx.credentials.exceptions.GetCredentialCancellationException) {
                // user closed the picker
            } catch (e: androidx.credentials.exceptions.NoCredentialException) {
                Toast.makeText(this@MainActivity, getString(R.string.google_none), Toast.LENGTH_LONG).show()
            } catch (e: Throwable) {
                val m = (e.message ?: e.javaClass.simpleName)
                Sync.recordError(this@MainActivity, "Google: $m")
                Toast.makeText(this@MainActivity, getString(R.string.google_fail) + "\n" + m, Toast.LENGTH_LONG).show()
                refreshLast()
            } finally { googleButton.isEnabled = true }
        }
    }

    private fun sdkStatus() = HealthConnectClient.getSdkStatus(this, Sync.HC_PACKAGE)

    private suspend fun hasStepsPermission(): Boolean {
        if (sdkStatus() != HealthConnectClient.SDK_AVAILABLE) return false
        return try {
            Sync.READ_STEPS in HealthConnectClient.getOrCreate(this).permissionController.getGrantedPermissions()
        } catch (e: Throwable) { false }
    }

    private fun askPermission() {
        when (sdkStatus()) {
            HealthConnectClient.SDK_AVAILABLE -> {
                val client = HealthConnectClient.getOrCreate(this)
                permLauncher.launch(Sync.wantedPermissions(client))
            }
            HealthConnectClient.SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED -> openHealthConnectStore()
            else -> Toast.makeText(this, getString(R.string.hc_unavailable), Toast.LENGTH_LONG).show()
        }
    }

    private fun openHealthConnectStore() {
        val uri = Uri.parse("market://details?id=${Sync.HC_PACKAGE}&url=healthconnect%3A%2F%2Fonboarding")
        try { startActivity(Intent(Intent.ACTION_VIEW, uri).setPackage("com.android.vending")) }
        catch (e: Throwable) { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=${Sync.HC_PACKAGE}"))) }
    }

    private fun syncNow(days: Int) {
        if (syncing) return
        syncing = true
        syncButton.isEnabled = false
        stepsText.text = getString(R.string.syncing)
        lifecycleScope.launch {
            try {
                val n = Sync.run(this@MainActivity, days)
                Sync.schedule(this@MainActivity)
                stepsText.text = getString(R.string.today_steps, NumberFormat.getIntegerInstance(Locale("en", "IN")).format(n))
            } catch (e: Sync.NoPermission) {
                stepsText.text = getString(R.string.need_permission)
            } catch (e: Sync.NotConnected) {
                stepsText.text = getString(R.string.not_connected)
            } catch (e: Sync.AuthFailed) {
                stepsText.text = getString(R.string.auth_failed)
            } catch (e: Throwable) {
                Sync.recordError(this@MainActivity, e.message ?: e.javaClass.simpleName)
                stepsText.text = getString(R.string.sync_failed, e.message ?: "")
            } finally {
                syncing = false
                syncButton.isEnabled = true
                refreshLast()
            }
        }
    }

    private fun refresh() {
        val connected = Sync.isConnected(this)
        accountText.text = if (connected) getString(R.string.connected_as, Sync.email(this).ifEmpty { "✓" }) else getString(R.string.not_connected)
        disconnectButton.visibility = if (connected) View.VISIBLE else View.GONE
        syncButton.visibility = if (connected) View.VISIBLE else View.GONE
        connectButton.visibility = if (connected) View.GONE else View.VISIBLE
        googleButton.visibility = if (connected) View.GONE else View.VISIBLE
        stepsCard.visibility = if (connected) View.VISIBLE else View.GONE
        lifecycleScope.launch {
            val status = sdkStatus()
            val ok = hasStepsPermission()
            healthText.text = when {
                status == HealthConnectClient.SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED -> getString(R.string.hc_install)
                status != HealthConnectClient.SDK_AVAILABLE -> getString(R.string.hc_unavailable)
                ok -> getString(R.string.hc_ok)
                else -> getString(R.string.need_permission)
            }
            permButton.visibility = if (!ok) View.VISIBLE else View.GONE
        }
        refreshLast()
    }

    private fun refreshLast() {
        val t = Sync.lastSync(this)
        lastText.text = if (t > 0) getString(R.string.last_sync, DateUtils.getRelativeTimeSpanString(t).toString()) else ""
        Sync.lastError(this)?.let { lastText.append("\n" + getString(R.string.last_error, it)) }
    }

    // --- simple UI built in code ---

    private fun dp(v: Int) = (v * resources.displayMetrics.density).toInt()

    private fun text(s: String, size: Float, color: Int, bold: Boolean = false) = TextView(this).apply {
        text = s; textSize = size; setTextColor(color)
        if (bold) typeface = Typeface.DEFAULT_BOLD
        setPadding(0, dp(6), 0, dp(6))
    }

    private fun button(label: String, filled: Boolean, onClick: () -> Unit) = Button(this).apply {
        text = label; isAllCaps = false; textSize = 16f
        backgroundTintList = ColorStateList.valueOf(if (filled) orange else Color.WHITE)
        setTextColor(if (filled) Color.WHITE else ink)
        setOnClickListener { onClick() }
        layoutParams = LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT).apply { topMargin = dp(8) }
    }

    private fun card(vararg views: View) = LinearLayout(this).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(18), dp(14), dp(18), dp(14))
        background = GradientDrawable().apply { setColor(Color.WHITE); cornerRadius = dp(16).toFloat(); setStroke(dp(1), Color.parseColor("#EFE6E0")) }
        layoutParams = LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT).apply { topMargin = dp(14) }
        views.forEach { addView(it) }
    }

    private fun buildUi(): View {
        val header = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(20), dp(28), dp(20), dp(28))
            background = GradientDrawable(GradientDrawable.Orientation.TL_BR, intArrayOf(orange, Color.parseColor("#E11D48")))
            addView(text(getString(R.string.app_name), 24f, Color.WHITE, true))
            addView(text(getString(R.string.tagline), 15f, Color.parseColor("#FFF1E8")))
        }
        accountText = text("", 16f, ink, true)
        healthText = text("", 15f, mute)
        stepsText = text("", 22f, ink, true)
        lastText = text("", 13f, mute)
        permButton = button(getString(R.string.allow_steps), true) { askPermission() }
        syncButton = button(getString(R.string.sync_now), true) { syncNow(7) }
        disconnectButton = button(getString(R.string.disconnect), false) {
            Sync.disconnect(this); stepsText.text = ""; refresh()
        }
        googleButton = button(getString(R.string.google_btn), true) { googleSignIn() }
        connectButton = button(getString(R.string.connect_btn), false) { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(Sync.SITE + "?connect=1#steps"))) }
        val openWeb = button(getString(R.string.open_web), false) { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(Sync.SITE + "#steps"))) }

        val body = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(16), 0, dp(16), dp(24))
            addView(card(accountText, healthText, googleButton, connectButton, permButton))
            stepsCard = card(stepsText, lastText, syncButton)
            addView(stepsCard)
            addView(card(text(getString(R.string.how_title), 16f, ink, true), text(getString(R.string.how_text), 14f, mute), openWeb))
            addView(disconnectButton)
        }
        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.parseColor("#FAF7F5"))
            addView(header); addView(body)
        }
        return ScrollView(this).apply { setBackgroundColor(Color.parseColor("#FAF7F5")); addView(root) }
    }
}
