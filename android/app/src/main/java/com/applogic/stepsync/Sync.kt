package com.applogic.stepsync

import android.content.Context
import android.net.Uri
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.HealthConnectFeatures
import androidx.health.connect.client.permission.HealthPermission
import androidx.health.connect.client.records.StepsRecord
import androidx.health.connect.client.request.AggregateRequest
import androidx.health.connect.client.time.TimeRangeFilter
import androidx.work.Constraints
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.NetworkType
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.net.URLEncoder
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.util.concurrent.TimeUnit

/** Reads daily steps from Health Connect and writes them to the weight tracker's Firestore. */
object Sync {
    const val HC_PACKAGE = "com.google.android.apps.healthdata"
    const val SITE = "https://myweighttraker.web.app/"
    val READ_STEPS = HealthPermission.getReadPermission(StepsRecord::class)
    const val READ_BACKGROUND = "android.permission.health.READ_HEALTH_DATA_IN_BACKGROUND"

    class NotConnected : Exception("not connected")
    class NoPermission : Exception("no permission")
    class AuthFailed : Exception("auth failed")

    private fun prefs(c: Context) = c.getSharedPreferences("sync", Context.MODE_PRIVATE)

    fun isConnected(c: Context) = prefs(c).getString("rt", null) != null

    /** Saves the account link sent by the web app (stepsync://connect?u=&t=&k=&p=). */
    fun saveLink(c: Context, uri: Uri): Boolean {
        val u = uri.getQueryParameter("u"); val t = uri.getQueryParameter("t")
        val k = uri.getQueryParameter("k"); val p = uri.getQueryParameter("p")
        if (u.isNullOrBlank() || t.isNullOrBlank() || k.isNullOrBlank() || p.isNullOrBlank()) return false
        prefs(c).edit().putString("uid", u).putString("rt", t).putString("key", k).putString("project", p)
            .putString("email", uri.getQueryParameter("e") ?: "").apply()
        return true
    }

    /** Saves an account signed in inside the app (Google sign-in). */
    fun saveAccount(c: Context, uid: String, rt: String, key: String, project: String, email: String) {
        prefs(c).edit().putString("uid", uid).putString("rt", rt).putString("key", key).putString("project", project)
            .putString("email", email).remove("err").apply()
    }

    fun disconnect(c: Context) {
        prefs(c).edit().clear().apply()
        WorkManager.getInstance(c).cancelUniqueWork("steps-sync")
    }

    fun uid(c: Context) = prefs(c).getString("uid", "") ?: ""
    fun email(c: Context) = prefs(c).getString("email", "") ?: ""
    fun lastSync(c: Context) = prefs(c).getLong("last", 0L)
    fun lastSteps(c: Context) = prefs(c).getLong("lastSteps", -1L)
    fun lastError(c: Context) = prefs(c).getString("err", null)

    fun schedule(c: Context) {
        val req = PeriodicWorkRequestBuilder<SyncWorker>(1, TimeUnit.HOURS)
            .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build())
            .build()
        WorkManager.getInstance(c).enqueueUniquePeriodicWork("steps-sync", ExistingPeriodicWorkPolicy.KEEP, req)
    }

    /** Permissions to ask for: steps, plus background reading where this phone supports it. */
    fun wantedPermissions(client: HealthConnectClient): Set<String> {
        val s = mutableSetOf(READ_STEPS)
        try {
            if (client.features.getFeatureStatus(HealthConnectFeatures.FEATURE_READ_HEALTH_DATA_IN_BACKGROUND) ==
                HealthConnectFeatures.FEATURE_STATUS_AVAILABLE) s.add(READ_BACKGROUND)
        } catch (e: Throwable) { }
        return s
    }

    /** Syncs the last [days] days (today included). Returns today's step count. */
    suspend fun run(c: Context, days: Int): Long {
        val p = prefs(c)
        if (!isConnected(c)) throw NotConnected()
        val client = HealthConnectClient.getOrCreate(c)
        val granted = client.permissionController.getGrantedPermissions()
        if (READ_STEPS !in granted) throw NoPermission()

        val zone = ZoneId.systemDefault()
        val today = LocalDate.now(zone)
        val counts = mutableListOf<Pair<LocalDate, Long>>()
        for (i in days - 1 downTo 0) {
            val d = today.minusDays(i.toLong())
            val start = d.atStartOfDay(zone).toInstant()
            val end = minOf(d.plusDays(1).atStartOfDay(zone).toInstant(), Instant.now())
            if (!end.isAfter(start)) continue
            val res = client.aggregate(AggregateRequest(setOf(StepsRecord.COUNT_TOTAL), TimeRangeFilter.between(start, end)))
            counts.add(d to (res[StepsRecord.COUNT_TOTAL] ?: 0L))
        }

        withContext(Dispatchers.IO) {
            val token = idToken(c)
            val uid = p.getString("uid", "")!!; val project = p.getString("project", "")!!
            for ((d, n) in counts) {
                if (n <= 0) continue
                val existing = readSteps(project, uid, d.toString(), token)
                // Never lower a number already in the app (for example a higher manual entry).
                if (n > existing) writeSteps(project, uid, d.toString(), n, token)
            }
        }
        val todayCount = counts.lastOrNull()?.second ?: 0L
        p.edit().putLong("last", System.currentTimeMillis()).putLong("lastSteps", todayCount).remove("err").apply()
        return todayCount
    }

    fun recordError(c: Context, msg: String) { prefs(c).edit().putString("err", msg).apply() }

    // --- Firebase REST ---

    private fun idToken(c: Context): String {
        val p = prefs(c)
        val key = p.getString("key", "")!!; val rt = p.getString("rt", "")!!
        val body = "grant_type=refresh_token&refresh_token=" + URLEncoder.encode(rt, "UTF-8")
        val (code, text) = http("POST", "https://securetoken.googleapis.com/v1/token?key=" + URLEncoder.encode(key, "UTF-8"),
            body, null, "application/x-www-form-urlencoded")
        if (code != 200) throw AuthFailed()
        val j = JSONObject(text)
        if (j.optString("user_id") != p.getString("uid", "")) throw AuthFailed()
        val newRt = j.optString("refresh_token")
        if (newRt.isNotEmpty() && newRt != rt) p.edit().putString("rt", newRt).apply()
        return j.getString("id_token")
    }

    private fun docPath(project: String, uid: String, date: String) =
        "projects/$project/databases/(default)/documents/users/$uid/steps/$date"

    private fun readSteps(project: String, uid: String, date: String, token: String): Long {
        val (code, text) = http("GET", "https://firestore.googleapis.com/v1/" + docPath(project, uid, date), null, token, null)
        if (code == 404) return 0L
        if (code != 200) throw Exception("read $code")
        val n = JSONObject(text).optJSONObject("fields")?.optJSONObject("n") ?: return 0L
        return when {
            n.has("integerValue") -> n.getString("integerValue").toLongOrNull() ?: 0L
            n.has("doubleValue") -> n.getDouble("doubleValue").toLong()
            else -> 0L
        }
    }

    private fun writeSteps(project: String, uid: String, date: String, n: Long, token: String) {
        val fields = JSONObject()
            .put("id", JSONObject().put("stringValue", date))
            .put("d", JSONObject().put("stringValue", date))
            .put("n", JSONObject().put("integerValue", n.toString()))
            .put("src", JSONObject().put("stringValue", "auto"))
        val write = JSONObject().put("update", JSONObject().put("name", docPath(project, uid, date)).put("fields", fields))
        val body = JSONObject().put("writes", org.json.JSONArray().put(write)).toString()
        val (code, _) = http("POST", "https://firestore.googleapis.com/v1/projects/$project/databases/(default)/documents:commit",
            body, token, "application/json")
        if (code != 200) throw Exception("write $code")
    }

    internal fun http(method: String, url: String, body: String?, token: String?, type: String?): Pair<Int, String> {
        val con = URL(url).openConnection() as HttpURLConnection
        con.requestMethod = method
        con.connectTimeout = 20000; con.readTimeout = 20000
        con.setRequestProperty("Referer", SITE)
        if (token != null) con.setRequestProperty("Authorization", "Bearer $token")
        if (body != null) {
            con.doOutput = true
            con.setRequestProperty("Content-Type", type ?: "application/json")
            con.outputStream.use { it.write(body.toByteArray(Charsets.UTF_8)) }
        }
        val code = con.responseCode
        val stream = if (code in 200..299) con.inputStream else con.errorStream
        val text = stream?.bufferedReader()?.use { it.readText() } ?: ""
        con.disconnect()
        return code to text
    }
}
