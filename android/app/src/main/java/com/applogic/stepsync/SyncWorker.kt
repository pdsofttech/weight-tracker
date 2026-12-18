package com.applogic.stepsync

import android.content.Context
import androidx.work.CoroutineWorker
import androidx.work.WorkerParameters

/** Runs about once an hour in the background and syncs today and yesterday. */
class SyncWorker(context: Context, params: WorkerParameters) : CoroutineWorker(context, params) {
    override suspend fun doWork(): Result {
        return try {
            Sync.run(applicationContext, 2)
            Result.success()
        } catch (e: Sync.NotConnected) {
            Result.success()
        } catch (e: Throwable) {
            Sync.recordError(applicationContext, e.message ?: e.javaClass.simpleName)
            Result.success()
        }
    }
}
