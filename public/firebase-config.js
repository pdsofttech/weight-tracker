self.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBf3Pf0Roy_LbZuvPz3flPT0FV14ZVvllU",
  authDomain: "myweighttraker.firebaseapp.com",
  projectId: "myweighttraker",
  storageBucket: "myweighttraker.firebasestorage.app",
  messagingSenderId: "10198718467",
  appId: "1:10198718467:web:61edd4c4ad92229befd636",
  measurementId: "G-WQFHXXJ0R9"
};
// Web Push key: Firebase console > Project settings > Cloud Messaging > Web Push certificates
self.FIREBASE_VAPID_KEY = 'BAl9GkHDnnJpnm6QoDpqymMGebei3zplA4odCnI0IJ39hqjFMO9oEDTi_shjwNgaCC7S5lNioxLgT4jiC47etYM';
// Extra features (meal plan, progress photos, Android app tools) live in extra.js.
if (document.readyState === 'loading') document.write('<script src="foods-more.js"><\/script><script src="extra.js"><\/script>');
else (function () { var s = document.createElement('script'); s.src = 'extra.js'; (document.head || document.documentElement).appendChild(s); })();
// Keep the data on the phone too, so the app works without internet and syncs when back online.
(function () {
  var c = self.FIREBASE_CONFIG; if (!c) return;
  var B = 'https://www.gstatic.com/firebasejs/10.12.2/';
  Promise.all([import(B + 'firebase-app.js'), import(B + 'firebase-firestore.js')]).then(function (m) {
    try {
      var app = m[0].initializeApp(c);
      m[1].initializeFirestore(app, { localCache: m[1].persistentLocalCache({ tabManager: m[1].persistentMultipleTabManager() }) });
    } catch (e) {}
  }).catch(function () {});
})();
