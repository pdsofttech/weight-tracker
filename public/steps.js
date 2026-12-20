// Steps tab: daily step log, analysis, charts and motivation (English / Hindi / Gujarati).
(function () {
  if (typeof document === 'undefined') return;
  var DAY = 864e5, ctx = null, view = 7;
  var T = function () { return self.I18N.t.apply(null, arguments); };
  var LOC = function () { return self.I18N.loc; };
  var AUTO = {
  sAutoTitle: ['📱 Automatic steps (Android)', '📱 अपने-आप steps (Android)', '📱 આપમેળે steps (Android)'],
  sAutoSub: ['Install the small Steps Sync app once. About every hour it reads your steps from the phone (Health Connect) and fills them in here by itself.', 'छोटा Steps Sync ऐप एक बार इंस्टॉल करें। लगभग हर घंटे यह फ़ोन (Health Connect) से steps पढ़कर यहाँ अपने-आप भर देगा।', 'નાની Steps Sync એપ એક વાર install કરો. લગભગ દર કલાકે એ ફોન (Health Connect) માંથી steps વાંચીને અહીં આપમેળે ભરી દેશે.'],
  sAutoDl: ['1. Download the app', '1. ऐप डाउनलोड करें', '1. એપ download કરો'],
  sAutoConnect: ['2. Connect to my account', '2. मेरे खाते से जोड़ें', '2. મારા account સાથે જોડો'],
  sAutoNote: ['When Android asks, allow installing from this source once. Your phone must count steps in Health Connect (for example via Google Fit or your phone’s health app). A number you type yourself is never lowered.', 'Android पूछे तो एक बार इस स्रोत से इंस्टॉल की अनुमति दें। फ़ोन को Health Connect में steps गिनने चाहिए (जैसे Google Fit या फ़ोन के हेल्थ ऐप से)। आपका ख़ुद लिखा नंबर कभी कम नहीं होगा।', 'Android પૂછે ત્યારે એક વાર આ source થી install ની પરવાનગી આપો. ફોન Health Connect માં steps ગણતો હોવો જોઈએ (જેમ કે Google Fit કે ફોનની health app થી). તમે જાતે લખેલો આંકડો ક્યારેય ઓછો નહીં થાય.'],
  sAutoLogin: ['Log in first, then tap Connect.', 'पहले लॉगिन करें, फिर जोड़ें दबाएँ।', 'પહેલાં login કરો, પછી જોડો દબાવો.'],
  sAutoAndroid: ['Open this page on your Android phone (where the app is installed) and tap Connect there.', 'यह पेज अपने Android फ़ोन पर खोलें (जहाँ ऐप इंस्टॉल है) और वहीं जोड़ें दबाएँ।', 'આ પેજ તમારા Android ફોન પર ખોલો (જ્યાં એપ install છે) અને ત્યાં જ જોડો દબાવો.'],
  sAutoHere: ['📱 Tap here to connect Steps Sync', '📱 Steps Sync जोड़ने के लिए यहाँ दबाएँ', '📱 Steps Sync જોડવા અહીં દબાવો'],
  sAutoAgain: ['✅ Logged in — tap once more to connect', '✅ लॉगिन हो गया — जोड़ने के लिए एक बार और दबाएँ', '✅ Login થઈ ગયું — જોડવા માટે એક વાર ફરી દબાવો'],
  sAutoLoginBtn: ['🔐 Log in with Google to connect', '🔐 जोड़ने के लिए Google से लॉगिन करें', '🔐 જોડવા માટે Google થી login કરો'],
  sAppTitle: ['📲 Steps from this phone', '📲 इस फ़ोन से steps', '📲 આ ફોનમાંથી steps'],
  sAppSub: ['Tap the button to bring today’s steps (and the last 7 days) from your phone into the app and the website.', 'बटन दबाएँ — आज के (और पिछले 7 दिन के) steps फ़ोन से ऐप और वेबसाइट में आ जाएँगे।', 'બટન દબાવો — આજના (અને છેલ્લા 7 દિવસના) steps ફોનમાંથી app અને website માં આવી જશે.'],
  sAppBtn: ['🔄 Sync steps from phone', '🔄 फ़ोन से steps सिंक करें', '🔄 ફોનમાંથી steps sync કરો'],
  sAppDone: ['Synced ✅ Today: {0} steps', 'सिंक हो गया ✅ आज: {0} steps', 'Sync થઈ ગયું ✅ આજે: {0} steps'],
  sAppLast: ['Last sync: {0}', 'पिछला सिंक: {0}', 'છેલ્લું sync: {0}'],
  sAppPerm: ['Allow “Steps” in Health Connect, then tap Sync again.', 'Health Connect में “Steps” की अनुमति दें, फिर सिंक दबाएँ।', 'Health Connect માં “Steps” ની permission આપો, પછી ફરી Sync દબાવો.'],
  sAppNoHc: ['Health Connect is needed on this phone. Install or update it, then tap Sync again.', 'इस फ़ोन में Health Connect चाहिए। इसे install/update करें, फिर सिंक दबाएँ।', 'આ ફોનમાં Health Connect જોઈએ. તેને install/update કરો, પછી ફરી Sync દબાવો.'],
  sAppAcct: ['A different Google account was chosen. Choose the same account you are logged in with here.', 'अलग Google account चुना गया। वही account चुनें जिससे यहाँ लॉगिन है।', 'બીજું Google account પસંદ થયું. અહીં જે account થી login છો એ જ પસંદ કરો.'],
  sAppNoAcc: ['No Google account on this phone. Add one in phone Settings → Accounts.', 'इस फ़ोन में Google account नहीं है। Settings → Accounts में जोड़ें।', 'આ ફોનમાં Google account નથી. Settings → Accounts માં ઉમેરો.'],
  sAppFail: ['Sync did not work: {0}', 'सिंक नहीं हुआ: {0}', 'Sync ન થયું: {0}'],
  sNotWeight: ['This box is for steps (like 8500). Enter your weight on the Home tab.', 'यह बॉक्स steps के लिए है (जैसे 8500)। वज़न Home टैब में लिखें।', 'આ બૉક્સ steps માટે છે (જેમ કે 8500). વજન હોમ ટેબમાં લખો.'],
  sWhole: ['Enter steps as a whole number, like 8500.', 'steps पूरे नंबर में लिखें, जैसे 8500।', 'Steps પૂરા આંકડામાં લખો, જેમ કે 8500.'],
  wSame: ['Saved the same weight as last time: {0} kg', 'पिछली बार जैसा ही वज़न सेव: {0} kg', 'ગઈ વખત જેટલું જ વજન સેવ: {0} kg'],
  sAutoTag: ['auto', 'ऑटो', 'ઓટો'],
  };
  var TA = function (k) { var a = AUTO[k] || [k]; return a[Math.max(0, ['en', 'hi', 'gu'].indexOf(self.I18N.lang))] || a[0]; };

  var $ = function (i) { return document.getElementById(i); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var dstr = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var pd = function (s) { var a = s.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]); };
  var fmt = function (n) { return Math.round(n).toLocaleString('en-IN'); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var addD = function (d, k) { var x = new Date(d); x.setDate(x.getDate() + k); return x; };

  var css = '#v-steps .stin{display:flex;gap:8px;align-items:center;margin-top:8px}#v-steps .stin>*{margin:0}' +
    '#v-steps .stin input{flex:1;width:auto;height:48px;min-height:48px;font:700 20px/1.2 Manrope,Inter,sans-serif;text-align:center;background:var(--tint);border:1.5px solid transparent;color:var(--hero2);border-radius:12px}' +
    '#v-steps .stin input[type=date]{font:600 13px Inter,sans-serif;flex:0 0 36%;padding:0 6px;color:var(--ink);background:var(--soft)}' +
    '#v-steps .stin input:focus{border-color:var(--hero);background:var(--card)}#v-steps .stin button{flex:none;height:48px;min-height:48px;border-radius:12px;padding:0 16px}' +
    '.sring{display:flex;gap:16px;align-items:center}.sring .ringb{width:96px;height:96px}.sring .ringb svg{width:96px;height:96px}.sring .ringb span{font-size:20px}' +
    '.sbig{font:800 30px Manrope,Inter,sans-serif}.sbig small{font-size:14px;color:var(--mute);font-weight:600}' +
    '.sperf{display:inline-block;margin-top:6px;font-size:13px;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--tint);color:var(--hero)}.sperf.lo{background:#fff4e5;color:#b45309}' +
    '.sgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}.sgrid .st .num{font-size:20px}' +
    '#schart{width:100%;height:220px;display:block;margin-top:8px}#schart text{font:11px Inter,sans-serif;fill:var(--mute)}' +
    '.mot{list-style:none;margin:8px 0 0;padding:0}.mot li{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--line);line-height:1.5}.mot li:last-child{border:0}.mot .ic{font-size:20px;flex:none}' +
    '.chal{margin-top:4px;border-radius:14px;padding:16px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff}.chal b{display:block;font:800 22px Manrope,Inter,sans-serif;margin:4px 0}' +
    '.sbad{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,130px),1fr));gap:8px;margin-top:10px}' +
    '.sbad div{border-radius:12px;padding:12px;background:var(--soft);color:var(--mute);font-size:13px}.sbad div b{display:block;font:800 15px Manrope,Inter,\'Hind Vadodara\',\'Hind\',sans-serif}' +
    '.sbad div.on{background:linear-gradient(135deg,var(--hero),var(--hero2));color:#fff}' +
    '.slist{list-style:none;margin:0;padding:0}.slist li{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--line)}' +
    '.sdl{display:flex;align-items:center;justify-content:center;min-height:46px;margin-top:12px;border-radius:10px;border:1px solid var(--line);color:var(--ink);font:600 15px Inter,sans-serif;text-decoration:none}' +
    '.slist b{font:800 17px Manrope,Inter,sans-serif}.slist .acts{display:flex;gap:6px}.slist button{min-height:36px;padding:0 12px;font-size:13px}';

  function built() {
    var sec = $('v-steps'); if (!sec || $('sform')) return !!sec;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    sec.innerHTML =
      '<form class="card" id="sform" style="margin-top:20px"><h2 data-t="sToday"></h2><div class="sub" data-t="sFormSub"></div>' +
      '<div class="stin"><input type="date" id="sdate" data-ta="date"><input type="number" id="sval" min="0" max="100000" inputmode="numeric" placeholder="0" aria-label="Steps" required><button type="submit" id="ssave">Save</button></div></form>' +
      '<div class="card" id="stoday"></div>' +
      '<div class="card" id="scarry"></div>' +
      '<div class="card"><h2 data-t="sAnalysis"></h2><div class="sub" id="sansub"></div><div class="sgrid" id="san"></div></div>' +
      '<div class="card"><h2 data-t="sChart"></h2><div class="rng" id="srng" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button type="button" data-v="7" aria-pressed="true" data-t="r7"></button><button type="button" data-v="30" aria-pressed="false" data-t="r30"></button><button type="button" data-v="w" aria-pressed="false" data-t="s12w"></button></div><div class="sub" id="schsub"></div><svg id="schart" role="img" aria-label="Steps chart"></svg></div>' +
      '<div class="card"><h2 data-t="sMotivation"></h2><div id="schal"></div><ul class="mot" id="smot"></ul></div>' +
      '<div class="card"><h2 data-t="sBadges"></h2><div class="sub" id="sbsum"></div><div class="sbad" id="sbad"></div></div>' +
      '<div class="card"><h2 data-t="sTarget"></h2><div class="sub" data-t="sTargetQ"></div><div class="stin"><input type="number" id="sgoal" min="1000" max="50000" step="500" inputmode="numeric" aria-label="Daily steps goal"><button type="button" id="sgsave" class="ghost" data-t="save"></button></div></div>' +
      '<div class="card"><h2 data-t="sAll"></h2><ul class="slist" id="slist"></ul></div>' +
      '<div class="card" id="sauto" hidden><h2 data-ta2="sAutoTitle"></h2><div class="sub" data-ta2="sAutoSub"></div>' +
      '<a class="sdl" href="stepsync.apk" download="StepsSync.apk" data-ta2="sAutoDl"></a>' +
      '<button type="button" id="sconnect" data-ta2="sAutoConnect" style="width:100%;margin-top:8px"></button>' +
      '<p class="sub" style="margin:10px 0 0" data-ta2="sAutoNote"></p></div>';
    self.I18N.statics(sec);
    $('sdate').value = dstr(new Date());
    $('sform').addEventListener('submit', function (e) {
      e.preventDefault(); var n = Math.round(+$('sval').value), d = $('sdate').value || dstr(new Date());
      if (!(n >= 0) || !ctx) return;
      ctx.save({ id: d, d: d, n: n }); $('sval').value = ''; $('sval').blur(); $('ssave').textContent = T('save'); $('sdate').value = dstr(new Date());
      ctx.flash(T('sSaved', fmt(n)));
    });
    // A weight-like number (e.g. 53.75) in the steps box: explain instead of the browser's "nearest values" popup.
    $('sval').addEventListener('invalid', function (e) {
      e.preventDefault();
      var v = +$('sval').value;
      if (ctx) ctx.flash(v > 0 && v < 400 && $('sval').value.indexOf('.') >= 0 ? TA('sNotWeight') : TA('sWhole'));
    });
    // Coming back to the app on a new day: move the date box from yesterday to today.
    var sToday = dstr(new Date());
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) return;
      var now = dstr(new Date()); if (now === sToday) return;
      if ($('sdate').value === sToday && !$('sval').value) $('sdate').value = now;
      sToday = now;
    });
    $('sdate').addEventListener('change', function () { var x = find($('sdate').value); $('sval').value = x ? x.n : ''; $('ssave').textContent = x ? T('update') : T('save'); });
    $('srng').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; view = b.dataset.v === 'w' ? 'w' : +b.dataset.v; Array.prototype.forEach.call($('srng').children, function (x) { x.setAttribute('aria-pressed', x === b); }); chart(); });
    $('sgsave').addEventListener('click', function () { var g = Math.round(+$('sgoal').value); if (g >= 1000 && ctx) { ctx.setGoal(g); ctx.flash(T('sNewTarget', fmt(g))); } });
    $('slist').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !ctx) return;
      if (b.dataset.ed) { var x = find(b.dataset.ed); $('sdate').value = x.d; $('sval').value = x.n; $('ssave').textContent = T('update'); window.scrollTo(0, 0); $('sval').focus(); }
      if (b.dataset.del) { ctx.del(b.dataset.del); ctx.flash(T('sDeleted')); }
    });
    new ResizeObserver(function () { chart(); }).observe($('schart'));
    if (self.FIREBASE_CONFIG && self.FIREBASE_CONFIG.apiKey) $('sauto').hidden = false;
    $('sconnect').addEventListener('click', connectApp);
    watchAuth(); if (self.WTApp) appCard();
    // Opened from the Steps Sync app (?connect=1): show one big button at the bottom so a single tap connects.
    if (!self.WTApp && /[?&]connect=1/.test(location.search) && /android/i.test(navigator.userAgent)) {
      var bar = document.createElement('button'); bar.type = 'button'; bar.id = 'sconbar';
      bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:84px;z-index:9999;padding:16px;font-size:17px;font-weight:700;border:0;border-radius:14px;color:#fff;background:linear-gradient(135deg,#F97316,#E11D48);box-shadow:0 8px 24px rgba(0,0,0,.25)';
      bar.textContent = '⏳ …';
      bar.addEventListener('click', function () { connectApp(); });
      document.body.appendChild(bar); barLabel();
    }
    return true;
  }
  // Weight box left empty: Save uses the last weight shown in the box (to log the same weight again).
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#fsave') : null; if (!b) return;
    var f = document.getElementById('fw'); if (!f || f.value || document.getElementById('editbar') && !document.getElementById('editbar').hidden) return;
    var ph = parseFloat(f.placeholder); if (!(ph >= 20 && ph <= 400)) return;
    f.value = ph.toFixed(2);
    setTimeout(function () { if (ctx) ctx.flash(TA('wSame').replace('{0}', ph.toFixed(2))); }, 400);
  }, true);

  // Inside the Android app (window.WTApp): Google login is done by the phone and shared with this page,
  // logout also signs the phone out, and backup files are saved to the phone's Downloads.
  if (self.WTApp) {
    // The app already keeps the page above the phone's navigation bar, so no extra bottom space here.
    var fx = document.createElement('style'); fx.textContent = 'nav.tabs{padding-bottom:6px!important}'; document.head.appendChild(fx);
    var FB = 'https://www.gstatic.com/firebasejs/10.12.2/';
    var say = function (m) { try { self.WTApp.toast(m); } catch (e) {} };
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target : null; if (!t) return;
      var lb = t.closest('#loginbtn');
      if (lb) { e.stopPropagation(); e.preventDefault(); lb.disabled = true; try { self.WTApp.googleSignIn(); } catch (x) { lb.disabled = false; } return; }
      if (t.closest('#logout')) { try { self.WTApp.signOut(); } catch (x) {} }
    }, true);
    self.__appLogin = function (r) {
      var lb = document.getElementById('loginbtn'); if (lb) lb.disabled = false;
      if (r && r.ok) {
        Promise.all([import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js')]).then(function (m) {
          var A = m[1]; return A.signInWithCredential(A.getAuth(m[0].getApps()[0]), A.GoogleAuthProvider.credential(r.idToken));
        }).catch(function (e) { say('Login: ' + (e.code || e.message)); });
      } else if (r && r.code === 'noaccount') say(TA('sAppNoAcc'));
      else if (r && r.code !== 'cancel') say('Login: ' + (r.msg || r.code));
    };
    var aclick = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () {
      if (this.download && /^blob:/.test(this.href)) {
        var name = this.download;
        fetch(this.href).then(function (x) { return x.text(); }).then(function (txt) { if (!self.WTApp.saveFile(name, txt)) say('❌'); });
        return;
      }
      return aclick.call(this);
    };
  }
  // Inside the Android app: a "Sync steps" button that reads steps from the phone (Health Connect).
  function TF(k, v) { return TA(k).replace('{0}', v); }
  function appLast() {
    var t = 0; try { t = +self.WTApp.lastSync(); } catch (e) {}
    var el = $('sapplast'); if (!el) return;
    el.textContent = t > 0 ? TF('sAppLast', new Date(t).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) : '';
  }
  function appCard() {
    $('sauto').hidden = true;
    var c = document.createElement('div'); c.className = 'card'; c.id = 'sapp';
    c.innerHTML = '<h2 data-ta2="sAppTitle"></h2><div class="sub" data-ta2="sAppSub"></div>' +
      '<button type="button" id="sappsync" style="width:100%;margin-top:10px" data-ta2="sAppBtn"></button><div class="sub" id="sapplast" style="margin-top:8px"></div>';
    $('sform').parentNode.insertBefore(c, $('sform').nextSibling);
    Array.prototype.forEach.call(c.querySelectorAll('[data-ta2]'), function (el) { el.textContent = TA(el.getAttribute('data-ta2')); });
    appLast();
    // Once a sync has worked, the app syncs by itself each time it opens, so the card is not needed.
    var isAuto = function () { try { return !!(self.WTApp.isAuto && self.WTApp.isAuto()); } catch (e) { return false; } };
    c.hidden = isAuto();
    var btn = $('sappsync');
    btn.addEventListener('click', function () {
      var uid = AU.user && AU.user.uid;
      if (!uid) { ctx && ctx.flash(TA('sAutoLogin').split(',')[0]); return; }
      btn.disabled = true; btn.textContent = '⏳ …';
      try { self.WTApp.syncSteps(uid); } catch (e) { btn.disabled = false; btn.textContent = TA('sAppBtn'); }
    });
    self.__appSync = function (r) {
      btn.disabled = false; btn.textContent = TA('sAppBtn'); appLast();
      if (!r) return;
      c.hidden = !!r.ok && isAuto();
      if (!ctx || (r.auto && r.ok)) return;
      if (r.ok) ctx.flash(TF('sAppDone', fmt(r.steps)));
      else if (r.code === 'permission') ctx.flash(TA('sAppPerm'));
      else if (r.code === 'nohc') ctx.flash(TA('sAppNoHc'));
      else if (r.code === 'account') ctx.flash(TA('sAppAcct'));
      else if (r.code === 'noaccount') ctx.flash(TA('sAppNoAcc'));
      else if (r.code !== 'cancel') ctx.flash(TF('sAppFail', r.msg || r.code));
    };
  }
  // Sends this account to the Steps Sync Android app (stepsync://connect), which then syncs Health Connect steps.
  // Login state is watched from page load, so a tap can open the app at once (Chrome only opens apps straight from a tap).
  var AU = { known: false, user: null, auth: null, mod: null };
  function watchAuth() {
    if (AU.watching || !(self.FIREBASE_CONFIG && self.FIREBASE_CONFIG.apiKey)) return; AU.watching = true;
    var B = 'https://www.gstatic.com/firebasejs/10.12.2/';
    var tries = 0;
    (function go() {
      Promise.all([import(B + 'firebase-app.js'), import(B + 'firebase-auth.js')]).then(function (m) {
        var apps = m[0].getApps(); if (!apps.length) { if (++tries < 40) setTimeout(go, 250); return; }
        AU.mod = m[1]; AU.auth = m[1].getAuth(apps[0]);
        m[1].onAuthStateChanged(AU.auth, function (u) { AU.known = true; AU.user = u; barLabel(); });
      }).catch(function () {});
    })();
  }
  function barLabel() {
    var bar = $('sconbar'); if (!bar) return;
    bar.textContent = !AU.known ? '⏳ …' : AU.user ? TA('sAutoHere') : TA('sAutoLoginBtn');
  }
  function connectApp() {
    if (!/android/i.test(navigator.userAgent)) { ctx.flash(TA('sAutoAndroid')); return; }
    if (!AU.known) { ctx.flash('⏳ …'); return; }
    if (AU.user && AU.user.refreshToken) { send(AU.user); return; }
    // Not logged in here: Google login opens right away; after it the button connects with one more tap.
    AU.mod.signInWithPopup(AU.auth, new AU.mod.GoogleAuthProvider()).then(function () {
      var bar = $('sconbar'); if (bar) bar.textContent = TA('sAutoAgain'); else ctx.flash(TA('sAutoAgain'));
    }).catch(function () { ctx.flash(TA('sAutoLogin')); });
  }
  function send(u) {
    var cfg = self.FIREBASE_CONFIG || {};
    var q = 'u=' + encodeURIComponent(u.uid) + '&t=' + encodeURIComponent(u.refreshToken) + '&k=' + encodeURIComponent(cfg.apiKey) +
      '&p=' + encodeURIComponent(cfg.projectId) + '&e=' + encodeURIComponent(u.email || '');
    var fb = encodeURIComponent(location.origin + '/stepsync.apk'), bar = $('sconbar');
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
    location.href = 'intent://connect?' + q + '#Intent;scheme=stepsync;package=com.applogic.stepsync;S.browser_fallback_url=' + fb + ';end';
  }
  function find(d) { return ctx && ctx.steps.filter(function (x) { return x.d === d; })[0]; }
  function goal() { return (ctx && +ctx.settings.stepGoal) || 10000; }
  function nOn(d) { var x = find(dstr(d)); return x ? x.n : null; }
  function sumRange(from, days) { var t = 0, c = 0; for (var i = 0; i < days; i++) { var v = nOn(addD(from, i)); if (v != null) { t += v; c++; } } return { t: t, c: c, avg: c ? t / c : 0 }; }
  function kcalOf(n) {
    var p = ctx.settings.profile || {}, h = +p.height, w = ctx.cur ? ctx.cur.w : null; if (!(h && w)) return null;
    return 0.5 * w * (n * h * (p.sex === 'f' ? 0.413 : 0.415) / 100 / 1000);
  }
  // Carry forward: a missed day's shortfall is added to the next day's target; resets on the 1st of every month.
  var memo = {};
  function plan(d) {
    var key = dstr(d); if (memo[key]) return memo[key];
    var g = goal(), first = null; ctx.steps.forEach(function (x) { if (!first || x.d < first) first = x.d; });
    // Carry counts only from the day the account was created (signup). Without that date, from the first entry.
    var todayK = dstr(new Date()), startK = signupK || first || todayK, ms = new Date(d.getFullYear(), d.getMonth(), 1),
      st = pd(startK) > ms ? pd(startK) : ms, carry = 0, r = null;
    for (var c = new Date(st); c <= d; c = addD(c, 1)) {
      var k = dstr(c), n = nOn(c), tgt = g + carry, live = k === todayK, out = live ? 0 : Math.max(0, tgt - (n || 0));
      r = { base: g, carryIn: carry, tgt: tgt, n: n, met: (n || 0) >= tgt, short: out, live: live, before: k < startK };
      if (!memo[k]) memo[k] = r;
      carry = out;
    }
    if (!r || dstr(d) !== key) r = { base: g, carryIn: 0, tgt: g, n: nOn(d), met: (nOn(d) || 0) >= g, short: 0, live: key === todayK, before: true };
    memo[key] = r; return r;
  }
  function streak() { var d = new Date(), g = goal(); if ((nOn(d) || 0) < g) d = addD(d, -1); var k = 0; while ((nOn(d) || 0) >= g) { k++; d = addD(d, -1); } return k; }
  var sd = function (d, o) { return d.toLocaleDateString(LOC(), o || { day: 'numeric', month: 'short' }); };

  // Signup date of the logged-in account (Firebase), read once per account.
  var signupK = null, signupUid = null;
  function loadSignup() {
    if (!(self.FIREBASE_CONFIG && self.FIREBASE_CONFIG.apiKey)) return;
    var B = 'https://www.gstatic.com/firebasejs/10.12.2/';
    Promise.all([import(B + 'firebase-app.js'), import(B + 'firebase-auth.js')]).then(function (m) {
      var apps = m[0].getApps(), u = apps.length ? m[1].getAuth(apps[0]).currentUser : null;
      if (!u || u.uid === signupUid || !u.metadata || !u.metadata.creationTime) return;
      signupUid = u.uid; signupK = dstr(new Date(u.metadata.creationTime)); memo = {}; render();
    }).catch(function () {});
  }
  function render() {
    loadSignup();
    if (!ctx || !built()) return;
    Array.prototype.forEach.call(document.querySelectorAll('#sauto [data-ta2], #sapp [data-ta2]'), function (el) { el.textContent = TA(el.getAttribute('data-ta2')); });
    memo = {};
    var g0 = goal(), today = new Date(), tp = plan(today), g = tp.tgt, tn = nOn(today), C = 263.9;
    if (document.activeElement !== $('sgoal')) $('sgoal').value = g0;
    var pc = Math.min(100, (tn || 0) / g * 100), left = Math.max(0, g - (tn || 0)), kc = kcalOf(tn || 0);
    $('stoday').innerHTML = '<div class="sring"><div class="ringb"><svg viewBox="0 0 96 96"><circle class="rb" cx="48" cy="48" r="42"/><circle class="rf" cx="48" cy="48" r="42" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - pc / 100)) + '"/></svg><span>' + Math.round(pc) + '%</span></div>' +
      '<div><div class="sub">' + T('sTodayL') + (tp.carryIn ? T('sCarryInline', fmt(g0), fmt(tp.carryIn)) : '') + '</div><div class="sbig">' + (tn == null ? '—' : fmt(tn)) + ' <small>/ ' + fmt(g) + '</small></div>' +
      '<div class="sub">' + (tn == null ? T('sNoEntryToday') : left ? T('sLeft', fmt(left), Math.ceil(left / 100)) : T('sDone')) + (kc ? ' · ' + Math.round(kc) + ' kcal' : '') + '</div></div></div>';
    var w0 = addD(today, -6), w1 = sumRange(w0, 7), wp = sumRange(addD(today, -13), 7);
    var met = 0; for (var i = 0; i < 7; i++) if (plan(addD(w0, i)).met) met++;
    var ms = new Date(today.getFullYear(), today.getMonth(), 1), md = today.getDate(), m = sumRange(ms, md);
    var best = null; ctx.steps.forEach(function (x) { if (!best || x.n > best.n) best = x; });
    var chg = wp.c && w1.c ? (w1.avg - wp.avg) / wp.avg * 100 : null, ratio = w1.c ? w1.avg / g0 : 0;
    var perf = !w1.c ? '' : ratio >= 1 ? T('sPerf1') : ratio >= .8 ? T('sPerf2') : ratio >= .6 ? T('sPerf3') : T('sPerf4');
    $('sansub').innerHTML = w1.c ? T('sPerfTitle') + '<span class="sperf' + (ratio < .8 ? ' lo' : '') + '">' + perf + '</span>' : T('sAnalysisLater');
    var wk = kcalOf(w1.t);
    var A = [[T('s7avg'), w1.c ? fmt(w1.avg) : '—'], [T('sMet'), T('sMetVal', met)],
      [T('sVsLast'), chg == null ? '—' : (chg >= 0 ? '+' : '−') + Math.abs(chg).toFixed(0) + '%'], [T('streak'), T('nDays', streak())],
      [T('sMonthTotal'), fmt(m.t)], [T('sMonthAvg'), m.c ? fmt(m.avg) : '—'],
      [T('sBest') + (best ? ' (' + sd(pd(best.d)) + ')' : ''), best ? fmt(best.n) : '—'],
      [T('s7burn'), wk != null ? fmt(wk) + ' kcal' : '—']];
    $('san').innerHTML = A.map(function (a) { return '<div class="st"><div class="sub">' + a[0] + '</div><div class="num">' + esc(a[1]) + '</div></div>'; }).join('');
    carryCard(today, tp, g0);
    motivate(g, tn, w1, met, ratio, wk, g0);
    badges(g0);
    var L = ctx.steps.slice().sort(function (a, b) { return a.d < b.d ? 1 : -1; }).slice(0, 30);
    $('slist').innerHTML = L.length ? L.map(function (x) { return '<li><div><b>' + fmt(x.n) + '</b> <span class="sub">' + sd(pd(x.d), { weekday: 'short', day: 'numeric', month: 'short' }) + (function () { var q = plan(pd(x.d)); return (x.src === 'auto' ? ' · 🔄 ' + TA('sAutoTag') : '') + (q.met ? ' · ✅' : '') + (q.carryIn ? ' · target ' + fmt(q.tgt) : '') + (q.short ? ' · <span style="color:#d97706;font-weight:700">⏩ ' + fmt(q.short) + ' carry</span>' : ''); })() + '</span></div><div class="acts"><button type="button" class="ghost" data-ed="' + x.d + '">' + T('edit') + '</button><button type="button" class="ghost" data-del="' + x.d + '">' + T('del') + '</button></div></li>'; }).join('') : '<li class="sub">' + T('sNone') + '</li>';
    chart();
  }

  function motivate(g, tn, w1, met, ratio, wk, g0) {
    var ch = w1.c ? Math.min(g0, Math.max(3000, Math.round((w1.avg + 1000) / 500) * 500)) : Math.min(g0, 6000);
    $('schal').innerHTML = '<div class="chal"><span style="font-size:13px;font-weight:700;opacity:.9">' + T('sChallengeTag') + '</span><b>' + T('sChallenge', fmt(ch)) + '</b><span style="font-size:14px">' +
      (!w1.c ? T('sChalStart') : w1.avg >= g0 ? T('sChalAbove', fmt(w1.avg), fmt(g0 + 1000)) : T('sChalNeed', fmt(w1.avg), fmt(Math.max(0, ch - w1.avg)))) + '</span></div>';
    var M = [];
    if (tn == null) M.push(['📝', T('sMotNoEntry')]);
    else if (tn < g) { var r = g - tn; M.push(['🚶', T('sMotLeft', fmt(r), Math.ceil(r / 100))]); }
    else M.push(['🏆', T('sMotDone')]);
    var s = streak(); if (s >= 2) M.push(['🔥', T('sMotStreak', s)]);
    if (w1.c && met < 7) M.push(['📅', T('sMotWeek', met, Math.min(7, met + 2))]);
    if (wk != null && wk > 0) M.push(['🔥', T('sMotBurn', fmt(wk), Math.round(wk / 7.7))]);
    if (w1.c && ratio < 0.8) M.push(['💡', T('sMotSlow', fmt(g0))]);
    var TIPS = self.I18N.list('sTips'), dn = Math.floor(Date.now() / DAY);
    for (var i = 0; i < 2; i++) M.push(['✨', TIPS[(dn * 3 + i * 5) % TIPS.length]]);
    $('smot').innerHTML = M.map(function (x) { return '<li><span class="ic">' + x[0] + '</span><span>' + esc(x[1]) + '</span></li>'; }).join('');
  }

  function carryCard(today, tp, g0) {
    var ms = new Date(today.getFullYear(), today.getMonth(), 1), tot = 0;
    for (var c2 = new Date(ms); c2 < today; c2 = addD(c2, 1)) { var q2 = plan(c2); if (!q2.before && !q2.live && !q2.met) tot++; }
    var nm = sd(new Date(today.getFullYear(), today.getMonth() + 1, 1));
    $('scarry').innerHTML = '<h2>' + T('sCarryTitle') + '</h2><div class="sub">' + T('sCarrySub', fmt(g0)) + '</div>' +
      '<div class="sgrid"><div class="st" style="' + (tp.carryIn ? 'background:#fff4e5' : '') + '"><div class="sub">' + T('sCarryToday') + '</div><div class="num" style="' + (tp.carryIn ? 'color:#d97706' : '') + '">' + (tp.carryIn ? '+' + fmt(tp.carryIn) : '0') + '</div></div>' +
      '<div class="st"><div class="sub">' + T('sTodayTotal') + '</div><div class="num">' + fmt(tp.tgt) + '</div></div>' +
      '<div class="st"><div class="sub">' + T('sMissedMonth') + '</div><div class="num">' + T('nDays', tot) + '</div></div>' +
      '<div class="st"><div class="sub">' + T('sReset') + '</div><div class="num">' + nm + '</div></div></div>' +
      '<p class="sub" style="margin-bottom:0">' + (tp.carryIn ? T('sCarryIf', fmt(tp.tgt)) : T('sNoCarry')) + '</p>';
  }

  function badges(g) {
    var S = ctx.steps, mx = 0, tot = 0; S.forEach(function (x) { mx = Math.max(mx, x.n); tot += x.n; });
    var bestWeek = 0, bestMonth = 0, mm = {};
    S.forEach(function (x) { var t = 0, d = pd(x.d); for (var i = 0; i < 7; i++) t += nOn(addD(d, -i)) || 0; bestWeek = Math.max(bestWeek, t); var k = x.d.slice(0, 7); mm[k] = (mm[k] || 0) + x.n; });
    for (var k in mm) bestMonth = Math.max(bestMonth, mm[k]);
    var maxStreak = 0; S.forEach(function (x) { var d = pd(x.d), k2 = 0; while ((nOn(d) || 0) >= g) { k2++; d = addD(d, -1); } maxStreak = Math.max(maxStreak, k2); });
    var on = [S.length > 0, mx >= 5000, mx >= 10000, mx >= 15000, maxStreak >= 3, maxStreak >= 7, bestWeek >= 50000, bestWeek >= 70000, bestMonth >= 200000, bestMonth >= 300000, tot >= 1000000];
    $('sbsum').textContent = T('sBadgeSum', on.filter(Boolean).length, on.length, fmt(tot));
    $('sbad').innerHTML = on.map(function (o, i) { var p = self.I18N.pair('sb' + (i + 1)); return '<div class="' + (o ? 'on' : '') + '"><b>' + p[0] + '</b>' + p[1] + '</div>'; }).join('');
  }

  function chart() {
    var svg = $('schart'); if (!svg || !ctx || $('v-steps').hidden) return;
    var W = svg.clientWidth || 360, H = 220, g = goal(), today = new Date(), bars = [];
    if (view === 'w') {
      for (var i = 11; i >= 0; i--) { var st = addD(today, -i * 7 - 6), r = sumRange(st, 7); bars.push({ v: r.c ? r.avg : 0, l: i % 3 === 0 ? sd(addD(st, 6)) : '' }); }
      $('schsub').textContent = T('sChartWeekly');
    } else {
      for (var j = view - 1; j >= 0; j--) { var d = addD(today, -j), v = nOn(d), q = plan(d); bars.push({ v: v || 0, t: q.tgt, met: q.met, l: view === 7 ? sd(d, { weekday: 'short' }) : (j % 5 === 0 ? d.getDate() + '' : '') }); }
      $('schsub').textContent = T('sChartLegend', fmt(g));
    }
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var L = 36, R = 8, T0 = 12, B = 24, raw = Math.max(g * 1.1, Math.max.apply(null, bars.map(function (b) { return Math.max(b.v, b.t || 0); })) * 1.05), stp = [500, 1000, 2000, 2500, 4000, 5000, 10000].filter(function (x) { return x * 4 >= raw; })[0] || Math.ceil(raw / 40000) * 10000, mx = stp * 4;
    var Y = function (v) { return T0 + (1 - v / mx) * (H - T0 - B); }, bw = (W - L - R) / bars.length, o = '';
    for (var k = 0; k <= 4; k++) { var v2 = mx * k / 4, y = Y(v2); o += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" stroke="var(--line)"/><text x="' + (L - 4) + '" y="' + (y + 4) + '" text-anchor="end">' + (v2 >= 1000 ? (v2 % 1000 ? (v2 / 1000).toFixed(1) : v2 / 1000) + 'k' : Math.round(v2)) + '</text>'; }
    bars.forEach(function (b, i) {
      var x = L + i * bw + bw * 0.15, w = bw * 0.7, y = Y(b.v);
      if (b.v > 0) o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (H - B - y) + '" rx="' + Math.min(6, w / 2) + '" fill="' + ((b.met != null ? b.met : b.v >= g) ? 'var(--hero)' : '#cbd5e1') + '"/>';
      if (b.t && b.t > g) { var ty = Y(b.t); o += '<line x1="' + (x - 1) + '" x2="' + (x + w + 1) + '" y1="' + ty + '" y2="' + ty + '" stroke="#4338ca" stroke-width="2.5" stroke-linecap="round"/>'; }
      if (b.l) o += '<text x="' + (x + w / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(b.l) + '</text>';
    });
    var gy = Y(g); o += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + gy + '" y2="' + gy + '" stroke="var(--acc)" stroke-width="2" stroke-dasharray="6 5"/>';
    svg.innerHTML = o;
  }

  self.STEPS = { render: function (c) { ctx = c; render(); }, chart: chart };
})();
