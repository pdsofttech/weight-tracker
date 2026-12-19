package com.applogic.stepsync

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews
import org.json.JSONObject

/** Home-screen widget: today's weight, steps and water. The page sends the numbers whenever they change. */
class WeightWidget : AppWidgetProvider() {
    override fun onUpdate(c: Context, m: AppWidgetManager, ids: IntArray) { draw(c, m, ids) }

    companion object {
        fun save(c: Context, json: String) {
            c.getSharedPreferences("widget", Context.MODE_PRIVATE).edit().putString("json", json).apply()
            val m = AppWidgetManager.getInstance(c)
            draw(c, m, m.getAppWidgetIds(ComponentName(c, WeightWidget::class.java)))
        }

        fun draw(c: Context, m: AppWidgetManager, ids: IntArray) {
            if (ids.isEmpty()) return
            val j = try { JSONObject(c.getSharedPreferences("widget", Context.MODE_PRIVATE).getString("json", "{}") ?: "{}") } catch (_: Throwable) { JSONObject() }
            val v = RemoteViews(c.packageName, R.layout.widget)
            v.setTextViewText(R.id.w_lw, j.optString("lw", c.getString(R.string.w_weight)))
            v.setTextViewText(R.id.w_w, j.optString("w", "—"))
            v.setTextViewText(R.id.w_dw, j.optString("dw", "").let { if (it.isEmpty()) "kg" else "kg  $it" })
            v.setTextViewText(R.id.w_ls, j.optString("ls", c.getString(R.string.w_steps)))
            v.setTextViewText(R.id.w_s, j.optString("steps", "0"))
            v.setTextViewText(R.id.w_sg, "/ " + j.optString("stepGoal", "10,000"))
            v.setTextViewText(R.id.w_lwa, j.optString("lwa", c.getString(R.string.w_water)))
            v.setTextViewText(R.id.w_wa, j.optString("water", "0"))
            v.setTextViewText(R.id.w_wag, "/ " + j.optString("waterGoal", "8"))
            val open = PendingIntent.getActivity(c, 2, Intent(c, AppActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
                PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
            v.setOnClickPendingIntent(R.id.w_root, open)
            m.updateAppWidget(ids, v)
        }
    }
}
