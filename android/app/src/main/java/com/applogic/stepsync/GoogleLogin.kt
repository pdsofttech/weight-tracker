package com.applogic.stepsync

import android.app.Activity
import androidx.credentials.CredentialManager
import androidx.credentials.CustomCredential
import androidx.credentials.GetCredentialRequest
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject

/** "Sign in with Google" inside the app: Google ID token -> Firebase account (same account as the website). */
object GoogleLogin {
    // Public web config of the weight tracker (same values as the site's firebase-config.js).
    const val API_KEY = "AIzaSyBf3Pf0Roy_LbZuvPz3flPT0FV14ZVvllU"
    const val PROJECT = "myweighttraker"

    class Setup(msg: String) : Exception(msg)

    /** The Google "web client ID" of the Firebase project, read at runtime so nothing has to be built in. */
    private suspend fun webClientId(): String = withContext(Dispatchers.IO) {
        try {
            val (code, text) = Sync.http("GET", "https://www.googleapis.com/identitytoolkit/v3/relyingparty/getProjectConfig?key=$API_KEY", null, null, null)
            if (code == 200) {
                val idp = JSONObject(text).optJSONArray("idpConfig")
                if (idp != null) for (i in 0 until idp.length()) {
                    val o = idp.getJSONObject(i)
                    if (o.optString("provider").equals("google", true) && o.optString("clientId").isNotEmpty()) return@withContext o.getString("clientId")
                }
            }
        } catch (_: Throwable) {}
        try {
            val (code, text) = Sync.http("GET", Sync.SITE + "stepsync.json", null, null, null)
            if (code == 200) JSONObject(text).optString("webClientId").let { if (it.isNotEmpty()) return@withContext it }
        } catch (_: Throwable) {}
        throw Setup("Google client ID not found")
    }

    /** Shows Google's account picker, then signs in to Firebase. Returns (email, Google ID token). */
    suspend fun signIn(a: Activity): Pair<String, String> {
        val cid = webClientId()
        val req = GetCredentialRequest.Builder().addCredentialOption(GetSignInWithGoogleOption.Builder(cid).build()).build()
        val cred = CredentialManager.create(a).getCredential(a, req).credential
        if (cred !is CustomCredential || cred.type != GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL) throw Exception("Unexpected sign-in result")
        val idToken = GoogleIdTokenCredential.createFrom(cred.data).idToken
        return withContext(Dispatchers.IO) {
            val body = JSONObject()
                .put("postBody", "id_token=$idToken&providerId=google.com")
                .put("requestUri", Sync.SITE)
                .put("returnSecureToken", true)
                .put("returnIdpCredential", true).toString()
            val (code, text) = Sync.http("POST", "https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=$API_KEY", body, null, "application/json")
            if (code != 200) throw Exception("Firebase sign-in $code: " + text.take(160))
            val j = JSONObject(text)
            val email = j.optString("email")
            Sync.saveAccount(a, j.getString("localId"), j.getString("refreshToken"), API_KEY, PROJECT, email)
            email to idToken
        }
    }
}
