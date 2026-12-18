package com.applogic.stepsync

import android.app.Activity
import android.graphics.Color
import android.os.Bundle
import android.widget.ScrollView
import android.widget.TextView

/** Explains what step data is used for (shown from the Health Connect permission screen). */
class PrivacyActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val pad = (20 * resources.displayMetrics.density).toInt()
        val t = TextView(this).apply {
            text = getString(R.string.privacy_text)
            textSize = 16f
            setTextColor(Color.parseColor("#1C1410"))
            setPadding(pad, pad, pad, pad)
        }
        setContentView(ScrollView(this).apply { setBackgroundColor(Color.WHITE); addView(t) })
    }
}
