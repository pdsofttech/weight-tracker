package com.applogic.stepsync

import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import org.json.JSONArray

/**
 * App reminders. The web page works out the messages for the next 7 days (in the user's language)
 * and hands them over; the phone keeps them as alarms and shows them even when the app is closed.
 */
object Reminders {
    private const val CHANNEL = "reminders"
    private fun prefs(c: Context) = c.getSharedPreferences("reminders", Context.MODE_PRIVATE)

    fun isOn(c: Context) = prefs(c).getBoolean("on", false)
    fun setOn(c: Context, on: Boolean) {
        prefs(c).edit().putBoolean("on", on).apply()
        if (on) apply(c, prefs(c).getString("json", "[]") ?: "[]") else cancelAll(c)
    }

    /** Saves the list and (if reminders are on) replaces all scheduled alarms with it. */
    fun save(c: Context, json: String) {
        prefs(c).edit().putString("json", json).apply()
        if (isOn(c)) apply(c, json)
    }

    fun reapply(c: Context) { if (isOn(c)) apply(c, prefs(c).getString("json", "[]") ?: "[]") }

    private fun pending(c: Context, code: Int, title: String?, body: String?): PendingIntent {
        val i = Intent(c, ReminderReceiver::class.java).setAction("com.applogic.stepsync.REMIND.$code")
        if (title != null) i.putExtra("title", title).putExtra("body", body)
        return PendingIntent.getBroadcast(c, code, i, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
    }

    private fun cancelAll(c: Context) {
        val am = c.getSystemService(AlarmManager::class.java)
        val old = prefs(c).getString("codes", "") ?: ""
        old.split(',').filter { it.isNotBlank() }.forEach { am.cancel(pending(c, it.toInt(), null, null)) }
        prefs(c).edit().putString("codes", "").apply()
    }

    private fun apply(c: Context, json: String) {
        cancelAll(c)
        val am = c.getSystemService(AlarmManager::class.java)
        val now = System.currentTimeMillis()
        val codes = ArrayList<Int>()
        val arr = try { JSONArray(json) } catch (_: Throwable) { JSONArray() }
        for (i in 0 until arr.length()) {
            val o = arr.optJSONObject(i) ?: continue
            val at = o.optLong("at"); if (at <= now) continue
            val code = o.optString("id").hashCode()
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pending(c, code, o.optString("title"), o.optString("body")))
            codes.add(code)
        }
        prefs(c).edit().putString("codes", codes.joinToString(",")).apply()
    }

    fun channel(c: Context) {
        if (Build.VERSION.SDK_INT >= 26) {
            val nm = c.getSystemService(NotificationManager::class.java)
            if (nm.getNotificationChannel(CHANNEL) == null)
                nm.createNotificationChannel(NotificationChannel(CHANNEL, c.getString(R.string.notif_channel), NotificationManager.IMPORTANCE_DEFAULT))
        }
    }

    fun show(c: Context, title: String, body: String) {
        channel(c)
        val open = PendingIntent.getActivity(c, 1, Intent(c, AppActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        val n = NotificationCompat.Builder(c, CHANNEL)
            .setSmallIcon(R.drawable.ic_notif)
            .setColor(0xFFF97316.toInt())
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(NotificationCompat.BigTextStyle().bigText(body))
            .setContentIntent(open)
            .setAutoCancel(true)
            .build()
        try { NotificationManagerCompat.from(c).notify(title.hashCode() xor body.hashCode(), n) } catch (_: SecurityException) {}
    }
}

class ReminderReceiver : BroadcastReceiver() {
    override fun onReceive(c: Context, i: Intent) {
        val t = i.getStringExtra("title") ?: return
        Reminders.show(c, t, i.getStringExtra("body") ?: "")
    }
}

/** Alarms are cleared when the phone restarts, so set them again. */
class BootReceiver : BroadcastReceiver() {
    override fun onReceive(c: Context, i: Intent) {
        if (i.action == Intent.ACTION_BOOT_COMPLETED || i.action == Intent.ACTION_MY_PACKAGE_REPLACED) Reminders.reapply(c)
    }
}
