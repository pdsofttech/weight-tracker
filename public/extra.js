// Extra features: weekly meal plan, progress photos, and (inside the Android app) app notifications,
// home-screen widget data, Health Connect weight, and the "new app version" banner.
(function () {
  'use strict';
  var APP = self.WTApp || null;
  var $ = function (id) { return document.getElementById(id); };
  var lang = function () { return (self.I18N && self.I18N.lang) || 'gu'; };
  var li = function () { return Math.max(0, ['en', 'hi', 'gu'].indexOf(lang())); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var dstr = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var fmt = function (n) { return Math.round(n).toLocaleString((self.I18N && self.I18N.loc) || 'en-IN'); };

  var S = {
    // meal plan
    mpTitle: ['🗓️ Weekly veg meal plan', '🗓️ साप्ताहिक वेज मील प्लान', '🗓️ અઠવાડિયાનો વેજ મીલ પ્લાન'],
    mpSub: ['Made from the app’s healthy recipes, close to your daily target of ~{0} kcal.', 'ऐप की हेल्दी रेसिपी से, आपके रोज़ के ~{0} kcal टारगेट के पास।', 'એપની હેલ્ધી રેસિપીમાંથી, તમારા રોજના ~{0} kcal ટાર્ગેટની નજીક.'],
    mpB: ['Breakfast', 'नाश्ता', 'સવારનો નાસ્તો'],
    mpL: ['Lunch', 'दोपहर का खाना', 'બપોરનું જમવાનું'],
    mpS: ['Evening snack', 'शाम का नाश्ता', 'સાંજનો નાસ્તો'],
    mpD: ['Dinner', 'रात का खाना', 'રાતનું જમવાનું'],
    mpRoti: ['{0} phulka', '{0} फुलका', '{0} ફુલકા રોટલી'],
    mpSalad: ['salad', 'सलाद', 'સલાડ'],
    mpFruit: ['1 fruit', '1 फल', '1 ફળ'],
    mpDay: ['Day total ~{0} kcal · 💪 ~{1} g protein', 'दिन का कुल ~{0} kcal · 💪 ~{1} g प्रोटीन', 'દિવસનું કુલ ~{0} kcal · 💪 ~{1} g પ્રોટીન'],
    mpNew: ['🔄 New plan', '🔄 नया प्लान', '🔄 નવો પ્લાન'],
    mpList: ['🛒 Grocery list for the week', '🛒 हफ़्ते की किराने की लिस्ट', '🛒 અઠવાડિયાની કરિયાણાની યાદી'],
    days: [['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'], ['સોમ', 'મંગળ', 'બુધ', 'ગુરુ', 'શુક્ર', 'શનિ', 'રવિ']],
    // photos
    phTitle: ['📸 Progress photos', '📸 प्रोग्रेस फ़ोटो', '📸 પ્રોગ્રેસ ફોટો'],
    phSub: ['One photo a week, same place and light. Photos stay only on this phone — they are never uploaded.', 'हफ़्ते में एक फ़ोटो, एक ही जगह और रोशनी में। फ़ोटो सिर्फ़ इसी फ़ोन में रहते हैं — कहीं अपलोड नहीं होते।', 'અઠવાડિયે એક ફોટો, એક જ જગ્યા અને પ્રકાશમાં. ફોટો ફક્ત આ ફોનમાં જ રહે છે — ક્યાંય upload થતા નથી.'],
    phAdd: ['➕ Add photo', '➕ फ़ोटो जोड़ें', '➕ ફોટો ઉમેરો'],
    phCmp: ['Before / after', 'पहले / अब', 'પહેલાં / હવે'],
    phNone: ['No photos yet.', 'अभी कोई फ़ोटो नहीं।', 'હજુ કોઈ ફોટો નથી.'],
    phDel: ['Delete this photo?', 'यह फ़ोटो हटाएँ?', 'આ ફોટો કાઢી નાખવો છે?'],
    phSaved: ['Photo saved on this phone ✅', 'फ़ोटो इस फ़ोन में सेव ✅', 'ફોટો આ ફોનમાં સેવ ✅'],
    // app settings
    apTitle: ['📱 App settings', '📱 ऐप सेटिंग्स', '📱 એપ સેટિંગ્સ'],
    apNotif: ['Reminders & tips', 'रिमाइंडर और टिप्स', 'રિમાઇન્ડર અને ટિપ્સ'],
    apNotifSub: ['Weight reminder, water, tips, night note and Sunday report — from the app itself.', 'वज़न रिमाइंडर, पानी, टिप्स, रात का संदेश और रविवार रिपोर्ट — सीधे ऐप से।', 'વજન રિમાઇન્ડર, પાણી, ટિપ્સ, રાતનો મેસેજ અને રવિવારનો report — સીધા એપમાંથી.'],
    on: ['On ✅', 'चालू ✅', 'ચાલુ ✅'],
    off: ['Off', 'बंद', 'બંધ'],
    turnOn: ['Turn on', 'चालू करें', 'ચાલુ કરો'],
    turnOff: ['Turn off', 'बंद करें', 'બંધ કરો'],
    apHc: ['Weight ↔ Health Connect', 'वज़न ↔ Health Connect', 'વજન ↔ Health Connect'],
    apHcSub: ['Weights you save here also go to Google Fit / your health app, and a smart scale’s weight comes into this app.', 'यहाँ सेव किया वज़न Google Fit / हेल्थ ऐप में भी जाएगा, और स्मार्ट स्केल का वज़न यहाँ आएगा।', 'અહીં સેવ કરેલું વજન Google Fit / હેલ્થ એપમાં પણ જશે, અને smart scale નું વજન અહીં આવશે.'],
    apWidget: ['Home-screen widget: long-press the home screen → Widgets → Weight Tracker.', 'होम-स्क्रीन विजेट: होम स्क्रीन पर देर तक दबाएँ → Widgets → Weight Tracker।', 'હોમ-સ્ક્રીન widget: હોમ સ્ક્રીન પર લાંબું દબાવો → Widgets → વજન ટ્રેકર.'],
    apVer: ['App version {0}', 'ऐप वर्ज़न {0}', 'એપ વર્ઝન {0}'],
    hcIn: ['{0} weight(s) added from Health Connect', 'Health Connect से {0} वज़न जुड़े', 'Health Connect માંથી {0} વજન ઉમેરાયા'],
    // update
    upd: ['New app version {0} is ready', 'ऐप का नया वर्ज़न {0} तैयार है', 'એપનું નવું વર્ઝન {0} તૈયાર છે'],
    updBtn: ['Download', 'डाउनलोड', 'ડાઉનલોડ'],
    // notifications
    nWeighT: ['Good morning! Did you weigh in today?', 'सुप्रभात! आज वज़न किया?', 'સુપ્રભાત! આજે વજન કર્યું?'],
    nWeighB: ['Weigh yourself on an empty stomach and log it in the app.', 'खाली पेट वज़न करके ऐप में लिखें।', 'ખાલી પેટે વજન કરીને એપમાં લખો.'],
    nTipT: ['Today’s tip', 'आज की टिप', 'આજની ટિપ'],
    nWaterT: ['Time to drink water 💧', 'पानी पीने का समय 💧', 'પાણી પીવાનો સમય 💧'],
    nWaterB: ['Drink a big glass now and tap + in the app. Goal: {0} glasses.', 'अभी एक बड़ा गिलास पिएँ और ऐप में + दबाएँ। लक्ष्य: {0} गिलास।', 'હમણાં એક મોટો ગ્લાસ પી લો અને એપમાં + દબાવો. લક્ષ્ય: {0} ગ્લાસ.'],
    nNightT: ['Good day!', 'अच्छा दिन!', 'સરસ દિવસ!'],
    nNightB: ['Time to rest. 7–8 hours of sleep helps weight loss. Do not forget to weigh in tomorrow morning.', 'अब आराम। 7–8 घंटे की नींद वज़न घटाने में मदद करती है। कल सुबह वज़न करना न भूलें।', 'હવે આરામ. 7–8 કલાકની ઊંઘ વજન ઘટાડવામાં મદદ કરે છે. કાલે સવારે વજન કરવાનું ભૂલતા નહીં.'],
    nRepT: ['This week’s report 📊', 'इस हफ़्ते की रिपोर्ट 📊', 'આ અઠવાડિયાનો report 📊'],
    nRepB: ['Weight this week {0} kg. Open the Progress tab for details.', 'इस हफ़्ते वज़न {0} kg। ज़्यादा जानकारी Progress टैब में।', 'આ અઠવાડિયે વજન {0} kg. વધુ વિગત Progress ટેબમાં.'],
    nRecT: ['Recipe idea for today 🍲', 'आज की रेसिपी आइडिया 🍲', 'આજની રેસિપી આઇડિયા 🍲']
  };
  function t(k) { var a = S[k], s = a[li()] || a[0], args = arguments; return typeof s === 'string' ? s.replace(/\{(\d)\}/g, function (m, i) { return args[+i + 1]; }) : s; }

  var css = document.createElement('style');
  css.textContent =
    '.xrow{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px}.xrow button{flex:none;min-height:40px;padding:0 14px}' +
    '.mpday{border-top:1px solid var(--line);padding:10px 0}.mpday b{font:800 15px Manrope,Inter,sans-serif}.mpday ul{margin:6px 0 0;padding-left:18px;line-height:1.6}' +
    '.mpday li span{color:var(--mute);font-size:13px}.mptabs{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.mptabs button{min-height:36px;padding:0 12px;border-radius:999px}' +
    '.phgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}.phgrid figure{margin:0;position:relative}.phgrid img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:12px;display:block}' +
    '.phgrid figcaption{font-size:11px;color:var(--mute);text-align:center;margin-top:3px}.phgrid .x{position:absolute;top:4px;right:4px;min-height:26px;width:26px;padding:0;border-radius:50%;font-size:14px;line-height:1}' +
    '.phcmp{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.phcmp img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:14px}.phcmp div{text-align:center;font-size:12px;color:var(--mute)}' +
    '#xupd{position:fixed;left:12px;right:12px;top:10px;z-index:9999;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;color:#fff;background:linear-gradient(135deg,#F97316,#E11D48);box-shadow:0 8px 24px rgba(0,0,0,.25);font-weight:700}' +
    '#xupd span{flex:1}#xupd a{color:#F97316;background:#fff;border-radius:10px;padding:8px 12px;text-decoration:none;font-weight:800}#xupd button{background:none;border:0;color:#fff;font-size:20px;min-height:0;width:auto;padding:0 4px}';
  document.head.appendChild(css);

  // ---------- data from the app (captured each time the Home cards render) ----------
  (function () { var d = document.createElement('script'); d.src = 'today.js'; (document.head || document.documentElement).appendChild(d); })();
  var ctx = null;
  // Wrap HEALTH.render to see the data each time the Home cards render. extra.js loads before health.js,
  // so catch the moment health.js sets self.HEALTH.
  function wrap(h) {
    if (!h || h.__x) return;
    var orig = h.render;
    h.render = function (c) {
      var r = orig.apply(this, arguments); ctx = c; self.__xctx = c; setTimeout(onData, 0); setTimeout(fillSplash, 0);
      try { window.dispatchEvent(new Event('wt-data')); } catch (e) {}
      return r;
    };
    h.__x = true;
  }
  (function () {
    if (self.HEALTH) { wrap(self.HEALTH); return; }
    var H;
    try { Object.defineProperty(self, 'HEALTH', { configurable: true, get: function () { return H; }, set: function (v) { H = v; wrap(v); } }); } catch (e) {}
  })();
  function hook() { if (self.HEALTH) wrap(self.HEALTH); return !!(self.HEALTH && self.HEALTH.__x); }

  // ---------- opening screen: a daily boost every time the app opens ----------
  var SP = {
    morning: ['Good morning', 'सुप्रभात', 'સુપ્રભાત'], noon: ['Good afternoon', 'नमस्ते', 'શુભ બપોર'], eve: ['Good evening', 'शुभ संध्या', 'શુભ સાંજ'], night: ['Good night', 'शुभ रात्रि', 'શુભ રાત્રિ'],
    today: ['Today’s thought', 'आज का विचार', 'આજનો વિચાર'],
    streak: ['🔥 {0}-day streak', '🔥 {0} दिन लगातार', '🔥 {0} દિવસ સળંગ'], keep: ['Weigh in today to keep it going!', 'आज वज़न लिखें, सिलसिला जारी रखें!', 'આજે વજન લખો, સિલસિલો ચાલુ રાખો!'],
    lost: ['⚖️ {0} kg down so far', '⚖️ अब तक {0} kg कम', '⚖️ અત્યાર સુધી {0} kg ઓછું'], togo: ['🎯 {0} kg to goal', '🎯 लक्ष्य तक {0} kg', '🎯 લક્ષ્ય સુધી {0} kg'],
    reached: ['🎯 Goal reached — keep it steady!', '🎯 लक्ष्य पूरा — इसे बनाए रखें!', '🎯 લક્ષ્ય પૂરું — હવે જાળવી રાખો!'],
    mission: ['Today’s mission', 'आज का मिशन', 'આજનું મિશન'],
    mis: ['⚖️ Weigh in · 💧 {0} glasses water · 👟 {1} steps', '⚖️ वज़न · 💧 {0} गिलास पानी · 👟 {1} steps', '⚖️ વજન · 💧 {0} ગ્લાસ પાણી · 👟 {1} steps'],
    go: ['Let’s go 💪', 'चलो शुरू करें 💪', 'ચાલો શરૂ કરીએ 💪'], tap: ['Tap anywhere to start', 'शुरू करने के लिए कहीं भी दबाएँ', 'શરૂ કરવા ક્યાંય પણ દબાવો']
  };
  var spLang = function () { var l = (self.I18N && self.I18N.lang) || (function () { try { return localStorage.getItem('wt-lang'); } catch (e) { return null; } })() || 'en'; return Math.max(0, ['en', 'hi', 'gu'].indexOf(l)); };
  function st(k) { var a = SP[k], s = a[spLang()] || a[0], args = arguments; return s.replace(/\{(\d)\}/g, function (m, i) { return args[+i + 1]; }); }
  var spEl = null, spFull = true, spT = 0;
  (function splash() {
    if (!/\/(index\.html)?$/.test(location.pathname) && location.pathname.indexOf('index.html') < 0) return;
    try { if (sessionStorage.getItem('wt-splash')) return; sessionStorage.setItem('wt-splash', '1'); } catch (e) {}
    var today = new Date().toDateString();
    try { spFull = localStorage.getItem('wt-splash-day') !== today; localStorage.setItem('wt-splash-day', today); } catch (e) {}
    var cs = document.createElement('style');
    cs.textContent = '#xsp{position:fixed;inset:0;z-index:20000;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px 24px;text-align:center;color:#fff;' +
      'background:radial-gradient(circle at 80% 10%,rgba(255,255,255,.18),transparent 40%),linear-gradient(160deg,#FB923C,#F97316 45%,#E11D48);transition:opacity .45s ease,transform .45s ease;font-family:Inter,"Hind Vadodara","Hind",sans-serif}' +
      '#xsp.out{opacity:0;transform:scale(1.04);pointer-events:none}#xsp img{width:92px;height:92px;border-radius:24px;box-shadow:0 12px 30px rgba(0,0,0,.25);animation:xspp 1.6s ease-in-out infinite}' +
      '@keyframes xspp{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}#xsp h1{font:800 26px/1.25 Manrope,Inter,sans-serif;margin:18px 0 4px}' +
      '#xsp .q{max-width:440px;font-size:19px;line-height:1.5;font-weight:600;margin:18px 0 4px;opacity:0;transform:translateY(8px);transition:all .6s ease .25s}#xsp.on .q{opacity:1;transform:none}' +
      '#xsp .lbl{font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.8;margin-top:14px}#xsp .chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:18px}' +
      '#xsp .chips span{background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:7px 12px;font-size:14px;font-weight:700}' +
      '#xsp .mis{background:rgba(0,0,0,.14);border-radius:16px;padding:12px 14px;margin-top:8px;font-size:14px;max-width:440px}#xsp button{margin-top:24px;background:#fff;color:#E11D48;border:0;border-radius:999px;padding:14px 30px;font:800 17px Manrope,Inter,sans-serif;min-height:0;width:auto;box-shadow:0 10px 24px rgba(0,0,0,.2)}' +
      '#xsp .bar{position:absolute;left:0;bottom:0;height:4px;background:rgba(255,255,255,.85);width:0;transition:width linear}#xsp .tap{position:absolute;bottom:22px;font-size:12px;opacity:.75}';
    document.documentElement.appendChild(cs);
    spEl = document.createElement('div'); spEl.id = 'xsp'; spEl.setAttribute('role', 'dialog');
    spEl.innerHTML = '<img src="icon.svg" alt=""><h1></h1><div class="lbl tq"></div><div class="q"></div><div class="chips"></div><div class="mx"></div><div class="bar"></div>';
    document.documentElement.appendChild(spEl);
    spEl.addEventListener('click', closeSplash);
    spT = setTimeout(closeSplash, spFull ? 5000 : 900);
  })();
  function closeSplash() {
    if (!spEl) return; clearTimeout(spT);
    var e = spEl; spEl = null; e.classList.add('out'); setTimeout(function () { e.remove(); }, 500);
  }
  function fillSplash() {
    if (!spEl) return;
    var h = new Date().getHours(), g = h < 12 ? st('morning') : h < 17 ? st('noon') : h < 21 ? st('eve') : st('night');
    var c = ctx, p = c && c.settings && c.settings.profile || {}, nm = (p.name || '').trim().split(' ')[0];
    if (!nm) { var hel = $('hello'); var m = hel && /,\s*([^,]+?),/.exec(hel.textContent || ''); if (m) nm = m[1].trim().split(' ')[0]; }
    var Q = (self.GU && self.GU.quotes) || [], dn = Math.floor(Date.now() / 864e5), q = Q.length ? Q[dn % Q.length] : '';
    spEl.querySelector('h1').textContent = g + (nm ? ', ' + nm : '') + ' 👋';
    spEl.querySelector('.q').textContent = q ? '“' + q + '”' : '';
    spEl.querySelector('.tq').textContent = q ? st('today') : '';
    var chips = '';
    if (c && (c.weights || []).length) {
      var W = c.weights, set = {}; W.forEach(function (e) { set[e.t.slice(0, 10)] = 1; });
      var d = new Date(), n = 0; if (!set[dstr(d)]) d.setDate(d.getDate() - 1); while (set[dstr(d)]) { n++; d.setDate(d.getDate() - 1); }
      var gl = (c.settings && c.settings.goal) || {}, cur = W[W.length - 1].w, start = +gl.start || W[0].w, lost = start - cur;
      if (n) chips += '<span>' + st('streak', n) + '</span>';
      if (lost >= 0.05) chips += '<span>' + st('lost', lost.toFixed(2)) + '</span>';
      if (gl.target && (gl.mode || 'lose') === 'lose') chips += '<span>' + (cur <= +gl.target ? st('reached') : st('togo', (cur - gl.target).toFixed(2))) + '</span>';
      var weighed = !!set[dstr(new Date())];
      if (spFull) {
        var s = c.settings || {};
        spEl.querySelector('.mx').innerHTML = '<div class="lbl">' + st('mission') + '</div><div class="mis">' + st('mis', +s.waterGoal || 8, fmt(+s.stepGoal || 10000)) + (weighed ? '' : '<br><b>' + st('keep') + '</b>') + '</div>';
      }
    }
    spEl.querySelector('.chips').innerHTML = chips;
    if (spFull && !spEl.querySelector('button')) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = st('go'); spEl.appendChild(b);
      var tp = document.createElement('div'); tp.className = 'tap'; tp.textContent = st('tap'); spEl.appendChild(tp);
    }
    spEl.classList.add('on');
    var bar = spEl.querySelector('.bar'); if (bar && !bar.style.width) { var ms = spFull ? 5000 : 900; bar.style.transitionDuration = ms + 'ms'; requestAnimationFrame(function () { bar.style.width = '100%'; }); }
  }
  // a brand-new user sees the welcome screens instead
  setInterval(function () { if (spEl && document.getElementById('xob')) closeSplash(); }, 300);

  // ---------- weekly meal plan ----------
  // Recipe roles by position in the recipe list: b breakfast, m dal/sabzi (with phulka), d one-pot dinner, s snack/soup/salad.
  var ROLE = 'bsbsbsmssmbbssbdmmsb-sbbmsmsbm' + 'mbbbdmmbbssmbbssssmbmsmdssbsmmsbmb';
  function seedRand(seed) { var x = seed % 2147483647; if (x <= 0) x += 2147483646; return function () { x = x * 16807 % 2147483647; return (x - 1) / 2147483646; }; }
  function weekNo(d) { var o = new Date(d.getFullYear(), 0, 1); return Math.floor(((d - o) / 864e5 + o.getDay()) / 7) + d.getFullYear() * 100; }
  var mpShift = 0, mpDay = 0;
  try { mpShift = +localStorage.getItem('wt-mp-shift') || 0; } catch (e) {}
  var RP = [7, 7, 5, 2, 6, 3, 9, 3, 3, 7, 6, 5, 8, 3, 6, 9, 3, 2, 2, 3, 3, 1, 9, 5, 2, 3, 12, 2, 5, 4, 10, 7, 7, 5, 9, 11, 8, 9, 7, 18, 10, 11, 6, 9, 9, 4, 4, 2, 4, 3, 10, 16, 15, 5, 3, 6, 11, 7, 13, 4, 10, 6, 10, 10];
  function plan() {
    var R = (self.GU && self.GU.recipes) || [], by = { b: [], m: [], d: [], s: [] };
    R.forEach(function (r, i) { var k = ROLE.charAt(i); if (by[k]) by[k].push(i); });
    var rnd = seedRand(weekNo(new Date()) * 7 + mpShift * 131 + 17), pick = function (arr, used) {
      for (var n = 0; n < 20; n++) { var i = arr[Math.floor(rnd() * arr.length)]; if (!used[i]) { used[i] = 1; return i; } }
      return arr[Math.floor(rnd() * arr.length)];
    };
    var target = (ctx && ctx.kcalTarget) || 1500, days = [], usedB = {}, usedM = {}, usedS = {}, usedD = {};
    for (var d = 0; d < 7; d++) {
      var b = pick(by.b, usedB), l = pick(by.m, usedM), s = pick(by.s, usedS), dn = rnd() < 0.45 ? pick(by.d, usedD) : pick(by.m, usedM);
      var dinnerRoti = ROLE.charAt(dn) === 'm';
      var base = R[b][1] + R[l][1] + R[s][1] + R[dn][1] + 40 + 60; // + salad + fruit
      var rotis = Math.max(2, Math.min(6, Math.round((target - base) / 70)));
      var lr = dinnerRoti ? Math.ceil(rotis / 2) : rotis, dr = dinnerRoti ? rotis - lr : 0;
      if (dinnerRoti && dr < 1) { dr = 1; lr = Math.max(1, rotis - 1); }
      var kc = base + (lr + dr) * 70, pr = (RP[b] || 4) + (RP[l] || 4) + (RP[s] || 3) + (RP[dn] || 4) + (lr + dr) * 2.5 + 1;
      days.push({ b: b, l: l, s: s, d: dn, lr: lr, dr: dr, kc: kc, pr: pr });
    }
    return days;
  }
  function grocery(days) {
    var R = (self.GU && self.GU.recipes) || [], seen = {}, out = [];
    days.forEach(function (x) {
      [x.b, x.l, x.s, x.d].forEach(function (i) {
        String((R[i] || [])[4] || '').split(/[,،]/).forEach(function (p) {
          var w = p.replace(/[\d½¼¾⅓⅔.\/–-]+/g, ' ').replace(/\b(cups?|tbsp|tsp|g|kg|ml|pcs?|medium|small|big|total|soaked|boiled|grated|chopped|thick|low-fat|whole)\b/gi, ' ')
            .replace(/(કપ|ચમચી|ગ્રામ|નંગ|મધ્યમ|કુલ|कप|चम्मच|ग्राम|नग|मध्यम|कुल)/g, ' ').replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim();
          var k = w.toLowerCase(); if (/^(water|પાણી|पानी|spices)$/.test(k)) return; if (w.length > 1 && !seen[k]) { seen[k] = 1; out.push(w); }
        });
      });
    });
    return out;
  }
  function renderPlan() {
    var host = $('v-tips'); if (!host) return;
    var c = $('xmp');
    if (!c) { c = document.createElement('div'); c.className = 'card'; c.id = 'xmp'; host.insertBefore(c, host.firstChild); c.addEventListener('click', onPlanClick); }
    var R = (self.GU && self.GU.recipes) || []; if (!R.length) return;
    var days = plan(), x = days[mpDay], nm = function (i) { return esc(R[i][0]) + ' <span>· ' + R[i][1] + ' kcal</span>'; };
    var dn = S.days[li()] || S.days[0];
    c.innerHTML = '<h2>' + t('mpTitle') + '</h2><div class="sub">' + t('mpSub', fmt((ctx && ctx.kcalTarget) || 1500)) + '</div>' +
      '<div class="mptabs">' + dn.map(function (n, i) { return '<button type="button" class="ghost" data-mpd="' + i + '" aria-pressed="' + (i === mpDay) + '">' + n + '</button>'; }).join('') + '</div>' +
      '<div class="mpday"><ul>' +
      '<li><b>' + t('mpB') + ':</b> ' + nm(x.b) + '</li>' +
      '<li><b>' + t('mpL') + ':</b> ' + nm(x.l) + ' + ' + t('mpRoti', x.lr) + ' + ' + t('mpSalad') + '</li>' +
      '<li><b>' + t('mpS') + ':</b> ' + nm(x.s) + ' + ' + t('mpFruit') + '</li>' +
      '<li><b>' + t('mpD') + ':</b> ' + nm(x.d) + (x.dr ? ' + ' + t('mpRoti', x.dr) : '') + '</li>' +
      '</ul><div class="sub" style="margin-top:6px">' + t('mpDay', fmt(x.kc), Math.round(x.pr)) + '</div></div>' +
      '<details style="margin-top:6px"><summary style="cursor:pointer;font-weight:700">' + t('mpList') + '</summary><div class="sub" style="margin-top:8px;line-height:1.8">' +
      grocery(days).map(esc).join(' · ') + '</div></details>' +
      '<div class="xrow"><span></span><button type="button" class="ghost" id="xmpnew">' + t('mpNew') + '</button></div>';
  }
  function onPlanClick(e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.mpd != null) { mpDay = +b.dataset.mpd; renderPlan(); }
    if (b.id === 'xmpnew') { mpShift++; try { localStorage.setItem('wt-mp-shift', mpShift); } catch (x) {} renderPlan(); }
  }

  // ---------- progress photos (kept only in this browser / phone, IndexedDB) ----------
  var DB = null;
  function db() {
    if (DB) return DB;
    DB = new Promise(function (ok, no) {
      if (!self.indexedDB) return no(new Error('no db'));
      var r = indexedDB.open('wt-photos', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('p', { keyPath: 'id' }); };
      r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); };
    });
    return DB;
  }
  function store(mode, fn) { return db().then(function (d) { return new Promise(function (ok, no) { var tx = d.transaction('p', mode), s = tx.objectStore('p'), res = fn(s); tx.oncomplete = function () { ok(res && res.result); }; tx.onerror = function () { no(tx.error); }; }); }); }
  function allPhotos() { return store('readonly', function (s) { return s.getAll(); }).then(function (a) { return (a || []).sort(function (x, y) { return x.d < y.d ? -1 : 1; }); }); }
  function shrink(file) {
    return new Promise(function (ok, no) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var m = 900, k = Math.min(1, m / Math.max(img.width, img.height)), cv = document.createElement('canvas');
        cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
        ok(cv.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = function () { URL.revokeObjectURL(url); no(new Error('image')); };
      img.src = url;
    });
  }
  function weightOn(d) {
    var w = ctx && ctx.weights || [], best = null;
    w.forEach(function (e) { if (e.t.slice(0, 10) <= d) best = e; });
    return best ? best.w : null;
  }
  function renderPhotos() {
    var host = $('v-progress'); if (!host) return;
    var c = $('xph');
    if (!c) {
      c = document.createElement('div'); c.className = 'card'; c.id = 'xph'; host.appendChild(c);
      c.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.id === 'xphadd') $('xphfile').click();
        if (b.dataset.del) { if (confirm(t('phDel'))) store('readwrite', function (s) { return s.delete(b.dataset.del); }).then(renderPhotos); }
      });
      c.addEventListener('change', function (e) {
        if (e.target.id !== 'xphfile' || !e.target.files[0]) return;
        var f = e.target.files[0]; e.target.value = '';
        shrink(f).then(function (data) {
          var d = dstr(new Date());
          return store('readwrite', function (s) { return s.put({ id: 'p' + Date.now(), d: d, w: weightOn(d), data: data }); });
        }).then(function () { renderPhotos(); if (ctx && ctx.flash) ctx.flash(t('phSaved')); }).catch(function () {});
      });
    }
    allPhotos().then(function (P) {
      var top = '<h2>' + t('phTitle') + '</h2><div class="sub">' + t('phSub') + '</div>' +
        '<input type="file" id="xphfile" accept="image/*" hidden><div class="xrow"><span></span><button type="button" id="xphadd">' + t('phAdd') + '</button></div>';
      if (!P.length) { c.innerHTML = top + '<div class="sub" style="margin-top:10px">' + t('phNone') + '</div>'; return; }
      var cap = function (p) { return esc(p.d.split('-').reverse().join('/')) + (p.w ? ' · ' + p.w.toFixed(2) + ' kg' : ''); };
      var a = P[0], z = P[P.length - 1];
      c.innerHTML = top + (P.length > 1 ? '<b style="display:block;margin-top:12px">' + t('phCmp') + '</b><div class="phcmp"><div><img src="' + a.data + '" alt=""><br>' + cap(a) + '</div><div><img src="' + z.data + '" alt=""><br>' + cap(z) +
        (a.w && z.w ? '<br><b style="color:var(--ink)">' + (z.w - a.w > 0 ? '+' : '') + (z.w - a.w).toFixed(2) + ' kg</b>' : '') + '</div></div>' : '') +
        '<div class="phgrid">' + P.slice().reverse().map(function (p) { return '<figure><img src="' + p.data + '" alt=""><button type="button" class="ghost x" data-del="' + p.id + '" aria-label="delete">×</button><figcaption>' + cap(p) + '</figcaption></figure>'; }).join('') + '</div>';
    }).catch(function () { c.innerHTML = '<h2>' + t('phTitle') + '</h2><div class="sub">IndexedDB not available.</div>'; });
  }

  // ---------- inside the Android app ----------
  function appVer() { try { return APP.version(); } catch (e) { return '0'; } }
  function newer(a, b) { var x = String(a).split('.'), y = String(b).split('.'); for (var i = 0; i < 3; i++) { var d = (+x[i] || 0) - (+y[i] || 0); if (d) return d > 0; } return false; }
  function checkUpdate() {
    fetch('app-version.json?' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) {
      var have = appVer(); if (!v || !v.name || !newer(v.name, have)) return;
      try { if (sessionStorage.getItem('wt-upd-x') === v.name) return; } catch (e) {}
      var bar = document.createElement('div'); bar.id = 'xupd';
      bar.innerHTML = '<span>⬆️ ' + esc(t('upd', v.name)) + '</span><a href="' + esc(v.url) + '">' + t('updBtn') + '</a><button type="button" aria-label="close">×</button>';
      bar.querySelector('button').onclick = function () { bar.remove(); try { sessionStorage.setItem('wt-upd-x', v.name); } catch (e) {} };
      document.body.appendChild(bar);
    }).catch(function () {});
  }
  function has(fn) { return APP && typeof APP[fn] === 'function'; }

  function appCard() {
    if (!APP || $('xapp') || !$('v-me')) return;
    var n = $('notifc'); if (n && has('notifOn')) n.hidden = true;
    var c = document.createElement('div'); c.className = 'card'; c.id = 'xapp';
    (n ? n.parentNode : $('v-me')).insertBefore(c, n ? n.nextSibling : null);
    c.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.id === 'xnot') { if (APP.notifOn()) { APP.setNotif(false); } else { APP.setNotif(true); } setTimeout(function () { drawApp(); schedule(true); }, 600); }
      if (b.id === 'xhc') { APP.hcWeightAsk(); }
    });
    drawApp();
  }
  function drawApp() {
    var c = $('xapp'); if (!c) return;
    var nOn = has('notifOn') && APP.notifOn(), hOn = has('hcWeightOn') && APP.hcWeightOn();
    c.innerHTML = '<h2>' + t('apTitle') + '</h2>' +
      (has('notifOn') ? '<div class="xrow"><div><b>' + t('apNotif') + '</b> · ' + (nOn ? t('on') : t('off')) + '<div class="sub">' + t('apNotifSub') + '</div></div><button type="button" class="' + (nOn ? 'ghost' : '') + '" id="xnot">' + (nOn ? t('turnOff') : t('turnOn')) + '</button></div>' : '') +
      (has('hcWeightOn') ? '<div class="xrow"><div><b>' + t('apHc') + '</b> · ' + (hOn ? t('on') : t('off')) + '<div class="sub">' + t('apHcSub') + '</div></div>' + (hOn ? '' : '<button type="button" id="xhc">' + t('turnOn') + '</button>') + '</div>' : '') +
      (has('setWidget') ? '<div class="sub" style="margin-top:12px">🧩 ' + t('apWidget') + '</div>' : '') +
      '<div class="sub" style="margin-top:12px">' + t('apVer', esc(appVer())) + '</div>';
  }
  self.__appRefresh = function () { drawApp(); onData(); };

  // Notifications for the next 7 days, worked out here (in the user's language) and kept by the phone.
  var lastSched = '';
  self.__xresched = function () { lastSched = ''; schedule(true); };
  function schedule(force) {
    if (!has('schedule') || !ctx) return;
    var st = ctx.settings || {}, rem = st.remind || {}, wHour = rem.weight == null ? 8 : +rem.weight, tips = (self.GU && self.GU.tips) || [], R = (self.GU && self.GU.recipes) || [];
    var wgoal = +st.waterGoal || 8, now = new Date(), today = dstr(now), list = [];
    var hasW = (ctx.weights || []).some(function (e) { return e.t.slice(0, 10) === today; });
    var add = function (day, h, m, title, body) { var at = new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m).getTime(); if (at > Date.now() + 30000) list.push({ id: dstr(day) + '-' + h, at: at, title: title, body: body }); };
    for (var i = 0; i < 7; i++) {
      var day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i), dn = Math.floor(day.getTime() / 864e5);
      if (wHour && !(i === 0 && hasW)) add(day, wHour, 0, t('nWeighT'), t('nWeighB'));
      [10, 16].forEach(function (h, k) { if (tips.length) { var tp = tips[(dn * 2 + k) % tips.length]; add(day, h, 0, t('nTipT'), Array.isArray(tp) ? tp.join(' — ') : String(tp)); } });
      if (rem.water !== false) { add(day, 12, 0, t('nWaterT'), t('nWaterB', wgoal)); add(day, 18, 0, t('nWaterT'), t('nWaterB', wgoal)); }
      if (R.length) { var r = R[(dn * 11) % R.length]; add(day, 14, 0, t('nRecT'), r[0] + ' · ' + r[1] + ' kcal'); }
      if (day.getDay() === 0 && rem.weekly !== false) {
        var w = ctx.weights || [], wk = w.filter(function (e) { return e.t.slice(0, 10) > dstr(new Date(day.getTime() - 7 * 864e5)); });
        var ch = wk.length > 1 ? (wk[wk.length - 1].w - wk[0].w) : 0;
        add(day, 20, 0, t('nRepT'), t('nRepB', (ch > 0 ? '+' : '') + ch.toFixed(2)));
      }
      add(day, 22, 0, t('nNightT'), t('nNightB'));
    }
    // extra one-off alerts from other parts of the app (e.g. fasting end, from extra3.js)
    try { (typeof self.__xalerts === 'function' ? self.__xalerts() : []).concat(typeof self.__tdalerts === 'function' ? self.__tdalerts() : []).forEach(function (a) { if (a && a.at > Date.now() + 30000) list.push(a); }); } catch (e) {}
    var js = JSON.stringify(list);
    if (!force && js === lastSched) return;
    lastSched = js;
    try { APP.schedule(js); } catch (e) {}
  }

  // Widget: today's weight, steps and water on the home screen.
  var lastWidget = '';
  function widget() {
    if (!has('setWidget') || !ctx) return;
    var today = dstr(new Date()), w = ctx.weights || [], cur = w.length ? w[w.length - 1] : null, prev = w.length > 1 ? w[w.length - 2] : null;
    var st = (ctx.steps || []).filter(function (x) { return x.d === today; })[0], dy = (ctx.daily || []).filter(function (x) { return x.d === today; })[0] || {};
    var data = {
      w: cur ? cur.w.toFixed(2) : '—', dw: cur && prev ? ((cur.w - prev.w > 0 ? '+' : '') + (cur.w - prev.w).toFixed(2)) : '',
      steps: st ? fmt(st.n) : '0', stepGoal: fmt(+(ctx.settings || {}).stepGoal || 10000),
      water: String(dy.water || 0), waterGoal: String(+(ctx.settings || {}).waterGoal || 8),
      lw: ['Weight', 'वज़न', 'વજન'][li()], ls: ['Steps', 'स्टेप्स', 'સ્ટેપ્સ'][li()], lwa: ['Water', 'पानी', 'પાણી'][li()]
    };
    var js = JSON.stringify(data); if (js === lastWidget) return; lastWidget = js;
    try { APP.setWidget(js); } catch (e) {}
  }

  // Health Connect weight: send our weights to the phone, and take in weights from a smart scale.
  var sentW = '', hcAsked = false;
  function hcWeights() {
    if (!has('hcWeightOn') || !ctx || !APP.hcWeightOn()) return;
    var since = dstr(new Date(Date.now() - 60 * 864e5)), list = (ctx.weights || []).filter(function (e) { return e.t.slice(0, 10) >= since; }).map(function (e) { return { id: e.id, w: e.w, t: e.t }; });
    var js = JSON.stringify(list); if (js !== sentW) { sentW = js; try { APP.hcWeightPush(js); } catch (e) {} }
    if (!hcAsked) { hcAsked = true; try { APP.hcWeightPull(); } catch (e) {} }
  }
  self.__hcWeights = function (arr) {
    if (!arr || !arr.length || !ctx) return;
    var have = {}; (ctx.weights || []).forEach(function (e) { have[e.t.slice(0, 10)] = 1; });
    var add = arr.filter(function (x) { return x && x.t && !have[x.t.slice(0, 10)]; });
    if (!add.length) return;
    var B = 'https://www.gstatic.com/firebasejs/10.12.2/';
    Promise.all([import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-firestore.js')]).then(function (m) {
      var app = m[0].getApps()[0], u = m[1].getAuth(app).currentUser; if (!u) return;
      var fs = m[2].getFirestore(app);
      return Promise.all(add.map(function (x) {
        var id = 'hc' + x.t.slice(0, 10).replace(/-/g, '');
        return m[2].setDoc(m[2].doc(fs, 'users/' + u.uid + '/weights/' + id), { id: id, w: Math.round(x.w * 100) / 100, t: x.t.slice(0, 16), note: 'Health Connect' });
      })).then(function () { if (ctx && ctx.flash) ctx.flash(t('hcIn', add.length)); });
    }).catch(function () {});
  };

  var timer = 0;
  function onData() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      renderPlan();
      if (APP) { appCard(); schedule(false); widget(); hcWeights(); }
    }, 300);
  }

  function start() {
    setTimeout(fillSplash, 50);
    // more features live in extra2.js
    var x2 = document.createElement('script'); x2.src = 'extra2.js'; x2.async = true; document.head.appendChild(x2);
    var tries = 0;
    (function wait() { if (!hook() && ++tries < 60) return setTimeout(wait, 100); })();
    renderPlan(); renderPhotos();
    if (APP) { appCard(); checkUpdate(); }
    if (self.I18N && self.I18N.on) self.I18N.on(function () { setTimeout(function () { renderPlan(); renderPhotos(); var a = $('xapp'); if (a) drawApp(); lastSched = ''; schedule(true); lastWidget = ''; widget(); }, 50); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

// Watchdog: sometimes the cloud data does not arrive when the app opens (slow or stuck connection).
// After a few seconds it restarts the connection; if still stuck it reloads once, then offers buttons.
(function () {
  if (!self.FIREBASE_CONFIG) return;
  var B = 'https://www.gstatic.com/firebasejs/10.12.2/', errs = [], s0 = null, t0 = Date.now(), done = false;
  var L = function (a) { var i = Math.max(0, ['en', 'hi', 'gu'].indexOf((self.I18N && self.I18N.lang) || 'gu')); return a[i] || a[0]; };
  window.addEventListener('error', function (e) { errs.push(String(e.message || e).slice(0, 120)); });
  window.addEventListener('unhandledrejection', function (e) { var r = e.reason; errs.push(String((r && (r.code || r.message)) || r).slice(0, 120)); });
  function st() { var el = document.getElementById('status'); return el ? el.textContent : ''; }
  function stuck() { var lg = document.getElementById('login'); return !done && st() === s0 && !(lg && !lg.hidden); }
  function fb() { return Promise.all([import(B + 'firebase-app.js'), import(B + 'firebase-firestore.js')]).then(function (m) { var app = m[0].getApps()[0]; if (!app) throw new Error('no app'); return { F: m[1], fs: m[1].getFirestore(app) }; }); }
  function kick() { fb().then(function (x) { return x.F.disableNetwork(x.fs).then(function () { return x.F.enableNetwork(x.fs); }); }).catch(function (e) { errs.push('kick: ' + (e.code || e.message)); }); }
  function banner() {
    if (document.getElementById('xstuck')) return;
    var d = document.createElement('div'); d.id = 'xstuck';
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:86px;z-index:9700;background:#1f2937;color:#fff;border-radius:16px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.3);font-size:14px';
    d.innerHTML = '<b>' + L(['Your data is taking long to load.', 'डेटा लोड होने में देर हो रही है।', 'ડેટા લોડ થવામાં વાર લાગે છે.']) + '</b><div style="opacity:.8;margin-top:4px">' + L(['Check the internet, then try again. Your data is safe in the cloud.', 'इंटरनेट देखें, फिर दोबारा कोशिश करें। आपका डेटा क्लाउड में सुरक्षित है।', 'ઇન્ટરનેટ તપાસો, પછી ફરી પ્રયત્ન કરો. તમારો ડેટા cloud માં સુરક્ષિત છે.']) + '</div>' +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" data-x="r" style="flex:1">🔄 ' + L(['Reload', 'फिर से लोड करें', 'ફરી લોડ કરો']) + '</button><button type="button" class="ghost" data-x="c" style="flex:1;background:#374151;color:#fff;border-color:#4b5563">🧹 ' + L(['Clear cache & reload', 'कैश साफ़ करके लोड करें', 'Cache સાફ કરી લોડ કરો']) + '</button></div>' +
      (errs.length ? '<div style="opacity:.6;font-size:11px;margin-top:8px">' + errs.slice(-2).map(function (x) { return String(x).replace(/[<>&]/g, ''); }).join(' · ') + '</div>' : '');
    d.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.x === 'r') location.reload();
      if (b.dataset.x === 'c') { b.disabled = true; fb().then(function (x) { return x.F.terminate(x.fs).then(function () { return x.F.clearIndexedDbPersistence(x.fs); }); }).catch(function () {}).then(function () { location.reload(); }); }
    });
    document.body.appendChild(d);
  }
  // the status text while loading, read once the page has been built (before any data can arrive)
  var gi = setInterval(function () { var v = st(); if (v) { s0 = v; clearInterval(gi); } }, 50);
  function check() {
    if (!s0) return;
    if (!stuck()) { done = true; var b = document.getElementById('xstuck'); if (b) b.remove(); return; }
    var sec = (Date.now() - t0) / 1000;
    if (sec > 7 && !check.k) { check.k = 1; kick(); }
    if (sec > 16 && !check.r) {
      check.r = 1;
      var key = 'wt-autoreload', last = 0; try { last = +sessionStorage.getItem(key) || 0; } catch (e) {}
      if (Date.now() - last > 120000) { try { sessionStorage.setItem(key, Date.now()); } catch (e) {} location.reload(); return; }
      banner();
    }
    if (sec > 30) banner();
  }
  var iv = setInterval(function () { check(); if (done) clearInterval(iv); }, 1500);
  // after a long time in the background, wake the connection up when the app comes back
  var hid = 0;
  document.addEventListener('visibilitychange', function () { if (document.hidden) hid = Date.now(); else if (hid && Date.now() - hid > 5 * 60000) kick(); });
})();
