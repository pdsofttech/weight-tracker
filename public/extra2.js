// More features: welcome screens, delete account, privacy link, exercise log, barcode scan,
// achievements & streaks, share card, monthly report. Loaded by extra.js; data comes from self.__xctx.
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
  var has = function (fn) { return APP && typeof APP[fn] === 'function'; };
  var ctx = function () { return self.__xctx || null; };
  var flash = function (m) { var c = ctx(); if (c && c.flash) c.flash(m); else if (has('toast')) APP.toast(m); };
  var FB = 'https://www.gstatic.com/firebasejs/10.12.2/';

  var S = {
    // welcome
    obHi: ['Welcome to Weight Tracker 👋', 'Weight Tracker में स्वागत है 👋', 'વજન ટ્રેકરમાં સ્વાગત છે 👋'],
    obLang: ['Choose your language', 'अपनी भाषा चुनें', 'તમારી ભાષા પસંદ કરો'],
    obAbout: ['A little about you', 'आपके बारे में थोड़ा', 'તમારા વિશે થોડું'],
    obAboutSub: ['Used only to work out your calorie and protein targets.', 'सिर्फ़ आपके calories और protein टारगेट के लिए।', 'ફક્ત તમારા calories અને protein ટાર્ગેટ માટે.'],
    obName: ['Name', 'नाम', 'નામ'], obAge: ['Age', 'उम्र', 'ઉંમર'], obH: ['Height (cm)', 'ऊँचाई (cm)', 'ઊંચાઈ (cm)'],
    obSex: ['Gender', 'लिंग', 'જાતિ'], obM: ['Male', 'पुरुष', 'પુરુષ'], obF: ['Female', 'महिला', 'સ્ત્રી'],
    obAct: ['Daily activity', 'रोज़ की activity', 'રોજની activity'],
    acts: [['Mostly sitting', 'Light (walk 30 min)', 'Moderate (exercise 3–5 days)', 'Very active'], ['ज़्यादातर बैठे', 'हल्की (30 मिनट चलना)', 'मध्यम (3–5 दिन कसरत)', 'बहुत सक्रिय'], ['મોટે ભાગે બેઠાં', 'હળવી (30 મિનિટ ચાલવું)', 'મધ્યમ (3–5 દિવસ કસરત)', 'ખૂબ સક્રિય']],
    obGoal: ['Your goal', 'आपका लक्ष्य', 'તમારું લક્ષ્ય'],
    obTarget: ['Goal weight (kg)', 'लक्ष्य वज़न (kg)', 'લક્ષ્ય વજન (kg)'], obBy: ['By when (optional)', 'कब तक (वैकल्पिक)', 'ક્યાં સુધી (વૈકલ્પિક)'],
    obLose: ['Lose weight', 'वज़न घटाना', 'વજન ઘટાડવું'], obKeep: ['Keep weight steady', 'वज़न बनाए रखना', 'વજન જાળવવું'],
    obPerm: ['Reminders & steps', 'रिमाइंडर और steps', 'રિમાઇન્ડર અને steps'],
    obPermSub: ['Turn on reminders for weight, water and tips. Steps come from your phone in the Steps tab.', 'वज़न, पानी और टिप्स के रिमाइंडर चालू करें। Steps टैब में फ़ोन से steps आएँगे।', 'વજન, પાણી અને ટિપ્સના રિમાઇન્ડર ચાલુ કરો. Steps ટેબમાં ફોનમાંથી steps આવશે.'],
    obNotif: ['🔔 Turn on reminders', '🔔 रिमाइंडर चालू करें', '🔔 રિમાઇન્ડર ચાલુ કરો'],
    obDone: ['All set! 🎉', 'सब तैयार! 🎉', 'બધું તૈયાર! 🎉'],
    obDoneSub: ['Log your weight every morning on an empty stomach. Small steps every day make the change.', 'हर सुबह खाली पेट वज़न लिखें। रोज़ के छोटे कदम बदलाव लाते हैं।', 'દરરોજ સવારે ખાલી પેટે વજન લખો. રોજનાં નાનાં પગલાં ફેરફાર લાવે છે.'],
    next: ['Next', 'आगे', 'આગળ'], back: ['Back', 'पीछे', 'પાછળ'], skip: ['Skip', 'छोड़ें', 'છોડો'], start: ['Start', 'शुरू करें', 'શરૂ કરો'],
    // delete / privacy
    delTitle: ['Delete account', 'अकाउंट डिलीट करें', 'એકાઉન્ટ ડિલીટ કરો'],
    delSub: ['Deletes your login and all your data (weight, steps, food, water, sleep, measurements, settings) for good.', 'आपका लॉगिन और सारा डेटा (वज़न, steps, खाना, पानी, नींद, माप, सेटिंग्स) हमेशा के लिए डिलीट।', 'તમારું login અને બધો data (વજન, steps, ખાવાનું, પાણી, ઊંઘ, માપ, સેટિંગ્સ) કાયમ માટે ડિલીટ.'],
    delBtn: ['🗑️ Delete my account', '🗑️ मेरा अकाउंट डिलीट करें', '🗑️ મારું એકાઉન્ટ ડિલીટ કરો'],
    delAsk: ['This cannot be undone. Type DELETE to confirm.', 'यह वापस नहीं होगा। पक्का करने के लिए DELETE लिखें।', 'આ પાછું નહીં થાય. ખાતરી માટે DELETE લખો.'],
    delWait: ['Deleting…', 'डिलीट हो रहा है…', 'ડિલીટ થાય છે…'],
    delDone: ['Your account and data are deleted.', 'आपका अकाउंट और डेटा डिलीट हो गया।', 'તમારું એકાઉન્ટ અને data ડિલીટ થઈ ગયા.'],
    delRelog: ['Please confirm your Google account once more to finish.', 'पूरा करने के लिए Google अकाउंट एक बार फिर चुनें।', 'પૂરું કરવા Google account ફરી એક વાર પસંદ કરો.'],
    delFail: ['Could not delete: {0}', 'डिलीट नहीं हुआ: {0}', 'ડિલીટ ન થયું: {0}'],
    privacy: ['🔒 Privacy policy', '🔒 प्राइवेसी पॉलिसी', '🔒 પ્રાઇવસી પૉલિસી'],
    // exercise
    exTitle: ['🏃 Exercise', '🏃 व्यायाम', '🏃 કસરત'],
    exSub: ['Calories you burn are added to today’s food target. (Walking is already counted in steps.)', 'जलाई कैलोरी आज के खाने के टारगेट में जुड़ती है। (चलना steps में गिना जाता है।)', 'બાળેલી calories આજના ખાવાના ટાર્ગેટમાં ઉમેરાય છે. (ચાલવું steps માં ગણાય છે.)'],
    exMin: ['minutes', 'मिनट', 'મિનિટ'], exAdd: ['Add', 'जोड़ें', 'ઉમેરો'],
    exTot: ['Burned today: {0} kcal', 'आज जलाई: {0} kcal', 'આજે બાળી: {0} kcal'],
    exNone: ['No exercise yet today.', 'आज अभी कोई व्यायाम नहीं।', 'આજે હજુ કોઈ કસરત નથી.'],
    exSaved: ['{0} — {1} kcal burned 💪', '{0} — {1} kcal जलीं 💪', '{0} — {1} kcal બળી 💪'],
    // barcode
    bcBtn: ['📷 Scan barcode', '📷 बारकोड स्कैन', '📷 બારકોડ સ્કેન'],
    bcType: ['Barcode number (on the pack, below the lines):', 'बारकोड नंबर (पैकेट पर लाइनों के नीचे):', 'બારકોડ નંબર (પેકેટ પર લીટીઓ નીચે):'],
    bcLook: ['Looking up {0}…', '{0} खोज रहे हैं…', '{0} શોધી રહ્યા છીએ…'],
    bcNone: ['This product was not found. Type its name and kcal below.', 'यह प्रोडक्ट नहीं मिला। नीचे नाम और kcal लिखें।', 'આ product ન મળ્યું. નીચે નામ અને kcal લખો.'],
    bcAdd: ['Add {0} ({1} kcal)?', '{0} ({1} kcal) जोड़ें?', '{0} ({1} kcal) ઉમેરવું છે?'],
    bcCam: ['Point the camera at the barcode', 'कैमरा बारकोड की ओर रखें', 'કેમેરા બારકોડ તરફ રાખો'],
    per100: ['100 g', '100 ग्राम', '100 ગ્રામ'], close: ['Close', 'बंद करें', 'બંધ કરો'],
    // achievements
    acTitle: ['🏆 Achievements', '🏆 उपलब्धियाँ', '🏆 સિદ્ધિઓ'],
    acStreak: ['🔥 Weigh-in streak: {0} days (best {1})', '🔥 लगातार वज़न: {0} दिन (सबसे ज़्यादा {1})', '🔥 સળંગ વજન: {0} દિવસ (સૌથી વધુ {1})'],
    acNew: ['New badge: {0} 🏆', 'नया बैज: {0} 🏆', 'નવો બેજ: {0} 🏆'],
    bFirst: ['First weigh-in', 'पहला वज़न', 'પહેલું વજન'], b7: ['7-day streak', '7 दिन लगातार', '7 દિવસ સળંગ'], b30: ['30-day streak', '30 दिन लगातार', '30 દિવસ સળંગ'],
    bL1: ['1 kg down', '1 kg कम', '1 kg ઓછું'], bL2: ['2 kg down', '2 kg कम', '2 kg ઓછું'], bL5: ['5 kg down', '5 kg कम', '5 kg ઓછું'], bL10: ['10 kg down', '10 kg कम', '10 kg ઓછું'],
    bGoal: ['Goal reached', 'लक्ष्य पूरा', 'લક્ષ્ય પૂરું'], b50: ['50 entries', '50 एंट्री', '50 entry'], b10k: ['10,000-step day', '10,000 steps का दिन', '10,000 steps નો દિવસ'],
    bWater: ['Water goal 7 days', 'पानी लक्ष्य 7 दिन', 'પાણી લક્ષ્ય 7 દિવસ'], bFood: ['Food logged 7 days', 'खाना 7 दिन लिखा', 'ખાવાનું 7 દિવસ લખ્યું'],
    // share & report
    shBtn: ['📤 Share progress', '📤 प्रोग्रेस शेयर करें', '📤 પ્રોગ્રેસ શેર કરો'],
    shLost: ['{0} kg down', '{0} kg कम', '{0} kg ઓછું'], shGain: ['{0} kg', '{0} kg', '{0} kg'],
    shIn: ['in {0} days', '{0} दिनों में', '{0} દિવસમાં'], shStreak: ['🔥 {0}-day streak', '🔥 {0} दिन लगातार', '🔥 {0} દિવસ સળંગ'],
    shBadges: ['🏆 {0} badges', '🏆 {0} बैज', '🏆 {0} બેજ'], shTag: ['My weight journey', 'मेरी वज़न यात्रा', 'મારી વજન યાત્રા'],
    rpBtn: ['📄 Monthly report (PDF)', '📄 मासिक रिपोर्ट (PDF)', '📄 મહિનાનો report (PDF)'],
    rpTitle: ['Monthly report', 'मासिक रिपोर्ट', 'મહિનાનો report'],
    rpPeriod: ['Last 30 days: {0} – {1}', 'पिछले 30 दिन: {0} – {1}', 'છેલ્લા 30 દિવસ: {0} – {1}'],
    rpW: ['Weight', 'वज़न', 'વજન'], rpStart: ['Start', 'शुरुआत', 'શરૂઆત'], rpEnd: ['Now', 'अब', 'હવે'], rpCh: ['Change', 'बदलाव', 'ફેરફાર'],
    rpBmi: ['BMI', 'BMI', 'BMI'], rpAvg: ['Daily averages', 'रोज़ का औसत', 'રોજની સરેરાશ'],
    rpKcal: ['Food', 'खाना', 'ખાવાનું'], rpProt: ['Protein', 'प्रोटीन', 'પ્રોટીન'], rpSteps: ['Steps', 'स्टेप्स', 'સ્ટેપ્સ'], rpWater: ['Water', 'पानी', 'પાણી'], rpSleep: ['Sleep', 'नींद', 'ઊંઘ'], rpEx: ['Exercise', 'व्यायाम', 'કસરત'],
    rpMeas: ['Measurements (cm)', 'माप (cm)', 'માપ (cm)'], rpWaist: ['Waist', 'कमर', 'કમર'], rpBelly: ['Belly', 'पेट', 'પેટ'], rpHip: ['Hip', 'हिप', 'હિપ'],
    rpLog: ['Weight log', 'वज़न सूची', 'વજનની યાદી'], rpDate: ['Date', 'तारीख', 'તારીખ'], rpNote: ['Made with Weight Tracker', 'Weight Tracker से बनी', 'વજન ટ્રેકરથી બનાવેલ'],
    rpGlass: ['{0} glasses', '{0} गिलास', '{0} ગ્લાસ'], rpHr: ['{0} h', '{0} घंटे', '{0} કલાક']
  };
  function t(k) { var a = S[k], s = a[li()] || a[0], args = arguments; return typeof s === 'string' ? s.replace(/\{(\d)\}/g, function (m, i) { return args[+i + 1]; }) : s; }

  var css = document.createElement('style');
  css.textContent =
    '#xob{position:fixed;inset:0;z-index:10000;background:var(--bg,#fff);overflow:auto;padding:24px 18px 32px}#xob .in{max-width:520px;margin:0 auto}' +
    '#xob h1{font:800 26px/1.25 Manrope,Inter,sans-serif;margin:10px 0 6px}#xob .dots{display:flex;gap:6px;margin:6px 0 16px}#xob .dots i{flex:1;height:5px;border-radius:9px;background:var(--line,#eee)}#xob .dots i.on{background:linear-gradient(90deg,#F97316,#E11D48)}' +
    '#xob label{display:block;margin:12px 0 4px;font-weight:700}#xob input,#xob select{width:100%;box-sizing:border-box}#xob .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '#xob .lng{display:grid;gap:10px;margin-top:14px}#xob .lng button{min-height:56px;font-size:18px}#xob .nav{display:flex;gap:10px;margin-top:22px}#xob .nav button{flex:1;min-height:50px}' +
    '#xob .logo{width:84px;height:84px;border-radius:22px;display:block}' +
    '.xexrow{display:flex;gap:8px;margin-top:10px}.xexrow select{flex:1;min-width:0}.xexrow input{width:76px;flex:none}.xexrow button{flex:none}' +
    '.xexl{list-style:none;margin:8px 0 0;padding:0}.xexl li{display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid var(--line)}.xexl button{min-height:32px;width:34px;padding:0}' +
    '.xbad{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}.xbad div{text-align:center;font-size:11px;line-height:1.3;color:var(--mute)}' +
    '.xbad b{display:grid;place-items:center;width:46px;height:46px;margin:0 auto 4px;border-radius:50%;font-size:22px;background:var(--soft,#f3f3f3);filter:grayscale(1);opacity:.45}' +
    '.xbad .on b{background:linear-gradient(135deg,#FDBA74,#F97316);filter:none;opacity:1;box-shadow:0 4px 12px rgba(249,115,22,.35)}.xbad .on{color:var(--ink)}' +
    '#xscan{position:fixed;inset:0;z-index:10001;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#fff}#xscan video{width:100%;max-width:520px}#xscan button{min-height:46px;padding:0 22px}';
  document.head.appendChild(css);

  // ---------- welcome screens (first time only) ----------
  var ob = null;
  function needWelcome(c) {
    try { if (localStorage.getItem('wt-onb')) return false; } catch (e) {}
    var p = (c.settings && c.settings.profile) || {};
    return !p.height && !(c.weights || []).length;
  }
  function obDone() { try { localStorage.setItem('wt-onb', '1'); } catch (e) {} var o = $('xob'); if (o) o.remove(); ob = null; }
  function welcome() {
    var c = ctx(); if (!c || $('xob') || !needWelcome(c) || !$('hpf')) return;
    ob = { step: 0, d: { name: '', age: '', h: '', sex: 'm', act: '1.2', target: '', date: '', mode: 'lose' } };
    var o = document.createElement('div'); o.id = 'xob'; document.body.appendChild(o);
    o.addEventListener('click', obClick); o.addEventListener('input', obInput); o.addEventListener('change', obInput);
    drawOb();
  }
  function drawOb() {
    var o = $('xob'); if (!o || !ob) return;
    var n = APP ? 4 : 3, st = ob.step, d = ob.d, dots = '';
    for (var i = 0; i < n; i++) dots += '<i class="' + (i <= st ? 'on' : '') + '"></i>';
    var body = '';
    if (st === 0) body = '<img class="logo" src="icon.svg" alt=""><h1>' + t('obHi') + '</h1><div class="sub">' + t('obLang') + '</div><div class="lng">' +
      [['en', 'English'], ['hi', 'हिन्दी'], ['gu', 'ગુજરાતી']].map(function (l) { return '<button type="button" class="' + (lang() === l[0] ? '' : 'ghost') + '" data-ol="' + l[0] + '">' + l[1] + '</button>'; }).join('') + '</div>';
    if (st === 1) body = '<h1>' + t('obAbout') + '</h1><div class="sub">' + t('obAboutSub') + '</div>' +
      '<label>' + t('obName') + '</label><input data-k="name" maxlength="40" value="' + esc(d.name) + '">' +
      '<div class="two"><div><label>' + t('obAge') + '</label><input data-k="age" type="number" min="10" max="100" inputmode="numeric" value="' + esc(d.age) + '"></div>' +
      '<div><label>' + t('obH') + '</label><input data-k="h" type="number" min="100" max="230" inputmode="numeric" value="' + esc(d.h) + '"></div></div>' +
      '<label>' + t('obSex') + '</label><select data-k="sex"><option value="m"' + (d.sex === 'm' ? ' selected' : '') + '>' + t('obM') + '</option><option value="f"' + (d.sex === 'f' ? ' selected' : '') + '>' + t('obF') + '</option></select>' +
      '<label>' + t('obAct') + '</label><select data-k="act">' + ['1.2', '1.375', '1.55', '1.725'].map(function (v, i) { return '<option value="' + v + '"' + (d.act === v ? ' selected' : '') + '>' + esc(t('acts')[i]) + '</option>'; }).join('') + '</select>' +
      '<h1 style="font-size:20px;margin-top:22px">' + t('obGoal') + '</h1><div class="two"><button type="button" data-om="lose" class="' + (d.mode === 'lose' ? '' : 'ghost') + '">' + t('obLose') + '</button><button type="button" data-om="maintain" class="' + (d.mode === 'maintain' ? '' : 'ghost') + '">' + t('obKeep') + '</button></div>' +
      '<div class="two"><div><label>' + t('obTarget') + '</label><input data-k="target" type="number" step="0.1" inputmode="decimal" value="' + esc(d.target) + '"></div>' +
      (d.mode === 'lose' ? '<div><label>' + t('obBy') + '</label><input data-k="date" type="date" value="' + esc(d.date) + '"></div>' : '<div></div>') + '</div>';
    if (st === 2 && APP) body = '<h1>' + t('obPerm') + '</h1><div class="sub">' + t('obPermSub') + '</div>' + (has('setNotif') ? '<div class="nav"><button type="button" id="xobn">' + t('obNotif') + '</button></div>' : '');
    if (st === n - 1) body = '<img class="logo" src="icon.svg" alt=""><h1>' + t('obDone') + '</h1><div class="sub">' + t('obDoneSub') + '</div>';
    o.innerHTML = '<div class="in"><div class="dots">' + dots + '</div>' + body + '<div class="nav">' +
      (st > 0 ? '<button type="button" class="ghost" data-on="-1">' + t('back') + '</button>' : '<button type="button" class="ghost" data-on="skip">' + t('skip') + '</button>') +
      '<button type="button" data-on="1">' + (st === n - 1 ? t('start') : t('next')) + '</button></div></div>';
  }
  function obInput(e) { var k = e.target.dataset && e.target.dataset.k; if (k && ob) ob.d[k] = e.target.value; }
  function obClick(e) {
    var b = e.target.closest('button'); if (!b || !ob) return;
    if (b.dataset.ol) { var lb = document.querySelector('#lng button[data-l="' + b.dataset.ol + '"]'); if (lb) lb.click(); setTimeout(drawOb, 150); return; }
    if (b.dataset.om) { ob.d.mode = b.dataset.om; drawOb(); return; }
    if (b.id === 'xobn') { APP.setNotif(true); b.disabled = true; b.textContent = '✅'; return; }
    var v = b.dataset.on, n = APP ? 4 : 3; if (!v) return;
    if (v === 'skip') { obDone(); return; }
    if (v === '-1') { ob.step = Math.max(0, ob.step - 1); drawOb(); return; }
    if (ob.step === 1) saveProfile();
    if (ob.step >= n - 1) { obDone(); return; }
    ob.step++; drawOb();
  }
  function setVal(id, v) { var el = $(id); if (el && v !== '' && v != null) el.value = v; }
  function saveProfile() {
    var d = ob.d;
    if (d.age || d.h || d.name) {
      setVal('pn', d.name); setVal('pa', d.age); setVal('ph', d.h); setVal('ps', d.sex); setVal('pact', d.act);
      try { $('hpf').requestSubmit(); } catch (e) {}
    }
    if (d.target) {
      var mb = document.querySelector('#gmode button[data-m="' + d.mode + '"]'); if (mb) mb.click();
      setVal('gt', d.target); if (d.mode === 'lose') setVal('gd', d.date); else setVal('gr', '1');
      setTimeout(function () { try { $('goalf').requestSubmit(); } catch (e) {} }, 50);
    }
  }

  // ---------- delete account + privacy ----------
  function accountCard() {
    if ($('xdel') || !$('v-me')) return;
    var c = document.createElement('div'); c.className = 'card'; c.id = 'xdel';
    var acct = $('acct'); (acct ? acct.parentNode : $('v-me')).insertBefore(c, acct ? acct.nextSibling : null);
    c.addEventListener('click', function (e) { if (e.target.closest('#xdelb')) deleteAccount(); });
    drawAccount();
  }
  var accState = '';
  function drawAccount() {
    var c = $('xdel'); if (!c) return;
    var logged = !!(self.FIREBASE_CONFIG && $('acct') && !$('acct').hidden), st = logged + lang();
    if (st === accState && c.innerHTML) return; accState = st;
    c.innerHTML = '<a href="privacy.html" target="_blank" rel="noopener"><b>' + t('privacy') + '</b></a>' +
      (logged ? '<h2 style="margin-top:16px">' + t('delTitle') + '</h2><div class="sub">' + t('delSub') + '</div><button type="button" class="ghost" id="xdelb" style="margin-top:10px;color:#dc2626;border-color:#fca5a5">' + t('delBtn') + '</button>' : '');
  }
  function deleteAccount() {
    var ans = prompt(t('delAsk')); if (!ans || ans.trim().toUpperCase() !== 'DELETE') return;
    flash(t('delWait'));
    Promise.all([import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js'), import(FB + 'firebase-firestore.js')]).then(function (m) {
      var app = m[0].getApps()[0], A = m[1], F = m[2], auth = A.getAuth(app), u = auth.currentUser; if (!u) throw new Error('not logged in');
      var fs = F.getFirestore(app), base = 'users/' + u.uid;
      var cols = ['weights', 'steps', 'daily', 'meas', 'meta'];
      return Promise.all(cols.map(function (c) { return F.getDocs(F.collection(fs, base + '/' + c)); })).then(function (snaps) {
        var refs = []; snaps.forEach(function (s) { s.forEach(function (d) { refs.push(d.ref); }); });
        var chunks = []; for (var i = 0; i < refs.length; i += 400) chunks.push(refs.slice(i, i + 400));
        return chunks.reduce(function (p, ch) { return p.then(function () { var b = F.writeBatch(fs); ch.forEach(function (r) { b.delete(r); }); return b.commit(); }); }, Promise.resolve());
      }).then(function () { return delUser(A, u); });
    }).then(function () {
      try { Object.keys(localStorage).forEach(function (k) { if (/^wt-/.test(k)) localStorage.removeItem(k); }); } catch (e) {}
      try { indexedDB.deleteDatabase('wt-photos'); } catch (e) {}
      if (has('signOut')) try { APP.signOut(); } catch (e) {}
      alert(t('delDone')); location.reload();
    }).catch(function (e) { flash(t('delFail', (e && (e.code || e.message)) || '')); });
  }
  function delUser(A, u) {
    return A.deleteUser(u).catch(function (e) {
      if (!e || e.code !== 'auth/requires-recent-login') throw e;
      flash(t('delRelog'));
      if (has('googleSignIn')) {
        return new Promise(function (ok, no) {
          var prev = self.__appLogin;
          self.__appLogin = function (r) {
            self.__appLogin = prev;
            if (!r || !r.ok) return no(new Error(r && r.code || 'cancel'));
            A.reauthenticateWithCredential(u, A.GoogleAuthProvider.credential(r.idToken)).then(function () { return A.deleteUser(u); }).then(ok, no);
          };
          APP.googleSignIn();
        });
      }
      return A.reauthenticateWithPopup(u, new A.GoogleAuthProvider()).then(function () { return A.deleteUser(u); });
    });
  }

  // ---------- exercise log ----------
  var EX = [ // [en, hi, gu, MET]
    ['Brisk walking', 'तेज़ चलना', 'ઝડપી ચાલવું', 4.3], ['Running / jogging', 'दौड़ना / जॉगिंग', 'દોડવું / જૉગિંગ', 8], ['Cycling', 'साइकिल चलाना', 'સાઇકલ ચલાવવી', 6.8],
    ['Yoga', 'योग', 'યોગ', 2.5], ['Surya namaskar', 'सूर्य नमस्कार', 'સૂર્ય નમસ્કાર', 4], ['Gym / weights', 'जिम / वेट्स', 'જિમ / વેટ્સ', 5], ['Skipping rope', 'रस्सी कूदना', 'દોરડા કૂદ', 11],
    ['Swimming', 'तैराकी', 'તરવું', 7], ['Zumba / aerobics', 'ज़ुम्बा / एरोबिक्स', 'ઝુમ્બા / એરોબિક્સ', 6.5], ['Garba / dancing', 'गरबा / डांस', 'ગરબા / ડાન્સ', 5.5],
    ['Stairs climbing', 'सीढ़ियाँ चढ़ना', 'સીડી ચઢવી', 8], ['Cricket', 'क्रिकेट', 'ક્રિકેટ', 5], ['Badminton', 'बैडमिंटन', 'બેડમિન્ટન', 5.5], ['Football', 'फ़ुटबॉल', 'ફૂટબૉલ', 7],
    ['Household work', 'घर का काम', 'ઘરકામ', 3], ['Gardening', 'बागवानी', 'બાગકામ', 3.8], ['Stretching', 'स्ट्रेचिंग', 'સ્ટ્રેચિંગ', 2.3], ['HIIT workout', 'HIIT वर्कआउट', 'HIIT વર્કઆઉટ', 8]
  ];
  function today(c) { var k = dstr(new Date()); return (c.daily || []).filter(function (x) { return x.d === k; })[0] || null; }
  function saveToday(fn) {
    var c = ctx(); if (!c || !c.saveDaily) return;
    var k = dstr(new Date()), cur = today(c), x = cur ? JSON.parse(JSON.stringify(cur)) : { id: k, d: k };
    fn(x); c.saveDaily(x);
  }
  function exCard() {
    var food = $('hfood'); if (!food) return;
    var c = $('xex');
    if (!c) {
      c = document.createElement('div'); c.className = 'card'; c.id = 'xex'; food.parentNode.insertBefore(c, food.nextSibling);
      c.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.id === 'xexadd') {
          var i = +$('xexa').value, m = Math.round(+$('xexm').value); if (!(m > 0 && m <= 600)) return;
          var cc = ctx(), w = (cc && cc.cur && cc.cur.w) || 60, k = Math.round(EX[i][3] * w * m / 60), n = EX[i][li()] || EX[i][0];
          saveToday(function (x) { x.ex = x.ex || []; x.ex.push({ n: n, a: i, m: m, k: k }); });
          flash(t('exSaved', n, k)); $('xexm').value = '';
        }
        if (b.dataset.exd != null) { var j = +b.dataset.exd; saveToday(function (x) { if (x.ex) x.ex.splice(j, 1); }); }
      });
    }
    var cc = ctx(), td = (cc && today(cc)) || {}, L = td.ex || [], tot = L.reduce(function (s, e) { return s + (+e.k || 0); }, 0);
    var sel = $('xexa') ? $('xexa').value : '0', mins = $('xexm') ? $('xexm').value : '';
    c.innerHTML = '<h2>' + t('exTitle') + '</h2><div class="sub">' + t('exSub') + '</div>' +
      '<div class="xexrow"><select id="xexa">' + EX.map(function (e, i) { return '<option value="' + i + '"' + (String(i) === sel ? ' selected' : '') + '>' + esc(e[li()] || e[0]) + '</option>'; }).join('') + '</select>' +
      '<input id="xexm" type="number" min="1" max="600" inputmode="numeric" placeholder="' + t('exMin') + '" value="' + esc(mins) + '"><button type="button" id="xexadd">' + t('exAdd') + '</button></div>' +
      '<div style="margin-top:10px"><b>' + t('exTot', fmt(tot)) + '</b></div>' +
      (L.length ? '<ul class="xexl">' + L.map(function (e, i) { var nm = e.a != null && EX[e.a] ? (EX[e.a][li()] || e.n) : e.n; return '<li><span>' + esc(nm) + ' · ' + e.m + ' ' + t('exMin') + ' · <b>' + e.k + ' kcal</b></span><button type="button" class="ghost" data-exd="' + i + '" aria-label="remove">×</button></li>'; }).join('') + '</ul>' : '<div class="sub" style="margin-top:6px">' + t('exNone') + '</div>');
  }

  // ---------- barcode scan ----------
  function bcButton() {
    var q = $('hfq'); if (!q || $('xbc')) return;
    var b = document.createElement('button'); b.type = 'button'; b.id = 'xbc'; b.className = 'ghost'; b.style.cssText = 'width:100%;margin-top:8px';
    b.textContent = t('bcBtn'); q.parentNode.insertBefore(b, q.nextSibling);
    b.addEventListener('click', scan);
  }
  function scan() {
    if (has('scanBarcode')) { APP.scanBarcode(); return; }
    if ('BarcodeDetector' in self && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) { camScan(); return; }
    askCode();
  }
  function askCode() { var v = prompt(t('bcType')); if (v && /^\d{6,14}$/.test(v.trim())) lookup(v.trim()); }
  self.__appBarcode = function (code) { if (code) lookup(String(code)); else askCode(); };
  function camScan() {
    var o = document.createElement('div'); o.id = 'xscan'; o.innerHTML = '<div>' + t('bcCam') + '</div><video playsinline muted></video><button type="button">' + t('close') + '</button>';
    document.body.appendChild(o);
    var v = o.querySelector('video'), stream = null, stop = false, det = new self.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128'] });
    var end = function () { stop = true; if (stream) stream.getTracks().forEach(function (tr) { tr.stop(); }); o.remove(); };
    o.querySelector('button').onclick = end;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (s) {
      stream = s; v.srcObject = s; v.play();
      (function tick() {
        if (stop) return;
        det.detect(v).then(function (r) { if (r && r[0]) { end(); lookup(r[0].rawValue); } else setTimeout(tick, 250); }).catch(function () { setTimeout(tick, 400); });
      })();
    }).catch(function () { end(); askCode(); });
  }
  function lookup(code) {
    flash(t('bcLook', code));
    fetch('https://world.openfoodfacts.org/api/v2/product/' + encodeURIComponent(code) + '.json?fields=product_name,brands,nutriments,serving_size')
      .then(function (r) { return r.json(); }).then(function (j) {
        var p = j && j.product, n = p && p.nutriments || {}, ks = n['energy-kcal_serving'], k1 = n['energy-kcal_100g'];
        if (!p || !p.product_name || !(ks > 0 || k1 > 0)) { flash(t('bcNone')); return; }
        var serv = ks > 0 && p.serving_size, brand = (p.brands || '').split(',')[0].trim();
        var f = { n: p.product_name.trim() + (brand ? ' (' + brand + ')' : ''), b: brand, u: serv ? String(p.serving_size) : t('per100'), k: Math.round(serv ? ks : k1), p: Math.round(((serv ? n.proteins_serving : n.proteins_100g) || 0) * 10) / 10 };
        if (confirm(t('bcAdd', f.n + ' · ' + f.u, f.k)) && self.HEALTH && self.HEALTH.addFood) self.HEALTH.addFood(f);
      }).catch(function () { flash(t('bcNone')); });
  }

  // ---------- achievements & streaks ----------
  function days(list) { var s = {}; list.forEach(function (d) { s[d] = 1; }); return s; }
  function bestRun(set) {
    var ks = Object.keys(set).sort(), best = 0, run = 0, prev = null;
    ks.forEach(function (k) { var d = new Date(k + 'T12:00'); run = prev && (d - prev) / 864e5 < 1.5 ? run + 1 : 1; prev = d; if (run > best) best = run; });
    return best;
  }
  function curRun(set) { var d = new Date(), n = 0; if (!set[dstr(d)]) d.setDate(d.getDate() - 1); while (set[dstr(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }
  function stats(c) {
    var w = c.weights || [], g = (c.settings && c.settings.goal) || {}, wset = days(w.map(function (e) { return e.t.slice(0, 10); }));
    var start = +g.start || (w[0] && w[0].w) || 0, cur = w.length ? w[w.length - 1].w : 0, lost = start && cur ? start - cur : 0;
    var wg = +(c.settings || {}).waterGoal || 8, D = c.daily || [];
    var waterSet = days(D.filter(function (x) { return (x.water || 0) >= wg; }).map(function (x) { return x.d; }));
    var foodSet = days(D.filter(function (x) { return x.food && x.food.length; }).map(function (x) { return x.d; }));
    var B = [
      ['bFirst', '⚖️', w.length >= 1], ['b7', '🔥', bestRun(wset) >= 7], ['b30', '🏅', bestRun(wset) >= 30], ['b50', '📒', w.length >= 50],
      ['bL1', '🥉', lost >= 1], ['bL2', '🥈', lost >= 2], ['bL5', '🥇', lost >= 5], ['bL10', '👑', lost >= 10],
      ['bGoal', '🎯', !!(g.target && cur && (g.mode || 'lose') === 'lose' && cur <= +g.target)], ['b10k', '👟', (c.steps || []).some(function (x) { return x.n >= 10000; })],
      ['bWater', '💧', bestRun(waterSet) >= 7], ['bFood', '🍽️', bestRun(foodSet) >= 7]
    ];
    return { B: B, streak: curRun(wset), best: bestRun(wset), lost: lost, first: w[0] ? w[0].t.slice(0, 10) : null, earned: B.filter(function (b) { return b[2]; }).length };
  }
  function achCard() {
    var host = $('v-progress'), c0 = ctx(); if (!host || !c0) return;
    var c = $('xach');
    if (!c) {
      c = document.createElement('div'); c.className = 'card'; c.id = 'xach';
      var ph = $('xph'); host.insertBefore(c, ph || null);
      c.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.id === 'xshare') share(); if (b.id === 'xrep') report(); });
    }
    var s = stats(c0);
    c.innerHTML = '<h2>' + t('acTitle') + '</h2><div><b>' + t('acStreak', s.streak, s.best) + '</b></div>' +
      '<div class="xbad">' + s.B.map(function (b) { return '<div class="' + (b[2] ? 'on' : '') + '"><b>' + b[1] + '</b>' + esc(t(b[0])) + '</div>'; }).join('') + '</div>' +
      '<div class="xrow" style="display:flex;gap:8px;margin-top:14px"><button type="button" id="xshare" style="flex:1">' + t('shBtn') + '</button><button type="button" class="ghost" id="xrep" style="flex:1">' + t('rpBtn') + '</button></div>';
    // tell about new badges once
    try {
      var seen = JSON.parse(localStorage.getItem('wt-badges') || '[]'), now = s.B.filter(function (b) { return b[2]; }).map(function (b) { return b[0]; });
      var fresh = now.filter(function (k) { return seen.indexOf(k) < 0; });
      if (fresh.length && seen.length) flash(t('acNew', t(fresh[fresh.length - 1])));
      localStorage.setItem('wt-badges', JSON.stringify(now));
    } catch (e) {}
  }

  // ---------- share card ----------
  function share() {
    var c = ctx(); if (!c) return;
    var s = stats(c), W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d'), gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#FB923C'); gr.addColorStop(0.5, '#F97316'); gr.addColorStop(1, '#E11D48');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.10)'; g.beginPath(); g.arc(W - 120, 160, 360, 0, 7); g.fill(); g.beginPath(); g.arc(80, H - 80, 300, 0, 7); g.fill();
    var font = function (w, px) { return w + ' ' + px + 'px Manrope, Inter, "Hind Vadodara", "Hind", sans-serif'; };
    var draw = function (logo) {
      if (logo) g.drawImage(logo, 80, 90, 120, 120);
      g.fillStyle = '#fff'; g.textBaseline = 'alphabetic';
      g.font = font(800, 44); g.fillText(t('shTag'), logo ? 230 : 80, 168);
      var big = (s.lost > 0 ? '−' : s.lost < 0 ? '+' : '') + Math.abs(s.lost).toFixed(2) + ' kg';
      g.font = font(800, 170); g.fillText(big, 80, 580);
      if (s.lost > 0) { g.font = font(800, 64); g.fillText(t('shLost', s.lost.toFixed(2)), 80, 670); }
      var nd = s.first ? Math.max(1, Math.round((Date.now() - new Date(s.first + 'T00:00')) / 864e5)) : 0;
      g.font = font(600, 52); if (nd) g.fillText(t('shIn', nd), 80, 740);
      g.font = font(700, 52); g.fillText(t('shStreak', s.streak), 80, 900); g.fillText(t('shBadges', s.earned), 80, 990);
      g.font = font(600, 36); g.globalAlpha = .85; g.fillText(location.host, 80, H - 90); g.globalAlpha = 1;
      var url = cv.toDataURL('image/png'), text = t('shTag') + ' — ' + big + (nd ? ' ' + t('shIn', nd) : '');
      if (has('shareImage')) { APP.shareImage(url, text); return; }
      cv.toBlob(function (blob) {
        var file = new File([blob], 'weight-progress.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], text: text }).catch(function () {});
        else { var a = document.createElement('a'); a.href = url; a.download = 'weight-progress.png'; a.click(); }
      });
    };
    var img = new Image(); img.onload = function () { draw(img); }; img.onerror = function () { draw(null); }; img.src = 'icon.svg';
  }

  // ---------- monthly report (PDF via print) ----------
  function report() {
    var c = ctx(); if (!c) return;
    var end = new Date(), from = new Date(end.getTime() - 29 * 864e5), fk = dstr(from), ek = dstr(end);
    var W = (c.weights || []).filter(function (e) { var d = e.t.slice(0, 10); return d >= fk && d <= ek; });
    var D = (c.daily || []).filter(function (x) { return x.d >= fk && x.d <= ek; }), St = (c.steps || []).filter(function (x) { return x.d >= fk && x.d <= ek; });
    var M = (c.meas || []).slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    var avg = function (arr, f) { var v = arr.map(f).filter(function (x) { return x > 0; }); return v.length ? v.reduce(function (a, b) { return a + b; }, 0) / v.length : 0; };
    var kcal = avg(D, function (x) { return (x.food || []).reduce(function (s, f) { return s + f.k * f.q; }, 0); });
    var prot = avg(D, function (x) { return (x.food || []).reduce(function (s, f) { return s + (f.p || 0) * f.q; }, 0); });
    var exk = avg(D, function (x) { return (x.ex || []).reduce(function (s, e) { return s + (+e.k || 0); }, 0); });
    var p = (c.settings && c.settings.profile) || {}, h = +p.height, last = W.length ? W[W.length - 1].w : (c.cur && c.cur.w), first = W.length ? W[0].w : null;
    var bmi = h && last ? (last / Math.pow(h / 100, 2)).toFixed(1) : '—';
    var row = function (a, b) { return '<tr><td>' + a + '</td><td><b>' + b + '</b></td></tr>'; };
    var dfmt = function (k) { return k.split('-').reverse().join('/'); };
    var html = '<!DOCTYPE html><html lang="' + lang() + '"><head><meta charset="utf-8"><title>' + t('rpTitle') + '</title><style>' +
      'body{font-family:Inter,"Hind Vadodara","Hind",Arial,sans-serif;color:#1f2937;margin:28px}h1{margin:0;color:#ea580c}h2{margin:22px 0 6px;font-size:17px;color:#be123c}' +
      '.top{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #f97316;padding-bottom:10px}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #eee;padding:6px 8px;text-align:left;font-size:13px}' +
      '.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.box{border:1px solid #fed7aa;border-radius:10px;padding:10px;background:#fff7ed}.box b{display:block;font-size:22px}.sub{color:#6b7280;font-size:12px}</style></head><body>' +
      '<div class="top"><div><h1>' + t('rpTitle') + '</h1><div class="sub">' + t('rpPeriod', dfmt(fk), dfmt(ek)) + (p.name ? ' · ' + esc(p.name) : '') + '</div></div><img src="' + location.origin + location.pathname.replace(/[^/]*$/, '') + 'icon.svg" width="56" height="56"></div>' +
      '<h2>' + t('rpW') + '</h2><div class="grid"><div class="box">' + t('rpStart') + '<b>' + (first ? first.toFixed(2) + ' kg' : '—') + '</b></div><div class="box">' + t('rpEnd') + '<b>' + (last ? (+last).toFixed(2) + ' kg' : '—') + '</b></div>' +
      '<div class="box">' + t('rpCh') + '<b>' + (first && last ? ((last - first > 0 ? '+' : '') + (last - first).toFixed(2) + ' kg') : '—') + '</b></div></div>' +
      '<h2>' + t('rpAvg') + '</h2><table>' + row(t('rpBmi'), bmi) + row(t('rpKcal'), kcal ? fmt(kcal) + ' kcal' : '—') + row(t('rpProt'), prot ? Math.round(prot) + ' g' : '—') +
      row(t('rpSteps'), St.length ? fmt(avg(St, function (x) { return x.n; })) : '—') + row(t('rpWater'), avg(D, function (x) { return x.water; }) ? t('rpGlass', avg(D, function (x) { return x.water; }).toFixed(1)) : '—') +
      row(t('rpSleep'), avg(D, function (x) { return x.sleep; }) ? t('rpHr', avg(D, function (x) { return x.sleep; }).toFixed(1)) : '—') + row(t('rpEx'), exk ? fmt(exk) + ' kcal' : '—') + '</table>' +
      (M.length ? '<h2>' + t('rpMeas') + '</h2><table><tr><th>' + t('rpDate') + '</th><th>' + t('rpWaist') + '</th><th>' + t('rpBelly') + '</th><th>' + t('rpHip') + '</th></tr>' +
        [M[0], M[M.length - 1]].filter(function (x, i, a) { return i === 0 || x !== a[0]; }).map(function (m) { return '<tr><td>' + dfmt(m.d) + '</td><td>' + (m.waist || '—') + '</td><td>' + (m.belly || '—') + '</td><td>' + (m.hip || '—') + '</td></tr>'; }).join('') + '</table>' : '') +
      '<h2>' + t('rpLog') + '</h2><table><tr><th>' + t('rpDate') + '</th><th>' + t('rpW') + '</th></tr>' + W.slice().reverse().map(function (e) { return '<tr><td>' + dfmt(e.t.slice(0, 10)) + ' ' + e.t.slice(11, 16) + '</td><td>' + e.w.toFixed(2) + ' kg</td></tr>'; }).join('') + '</table>' +
      '<p class="sub" style="margin-top:24px">' + t('rpNote') + ' · ' + location.host + '</p></body></html>';
    var title = t('rpTitle') + ' ' + ek;
    if (has('printHtml')) { APP.printHtml(html, title); return; }
    var w = window.open('', '_blank'); if (!w) return;
    w.document.write(html); w.document.close(); setTimeout(function () { w.focus(); w.print(); }, 600);
  }

  // ---------- steps calendar (month view: steps of every day in one place) ----------
  var calM = null;
  var SC = {
    title: ['📅 Steps calendar', '📅 Steps कैलेंडर', '📅 Steps કૅલેન્ડર'],
    tot: ['{0} steps', '{0} steps', '{0} steps'],
    avg: ['Avg {0}/day · goal met {1} days', 'औसत {0}/दिन · लक्ष्य पूरा {1} दिन', 'સરેરાશ {0}/દિવસ · લક્ષ્ય પૂરું {1} દિવસ'],
    day: ['{0}: {1} steps', '{0}: {1} steps', '{0}: {1} steps'],
    none: ['{0}: no steps saved', '{0}: कोई steps नहीं', '{0}: કોઈ steps નથી'],
    wd: [['M', 'T', 'W', 'T', 'F', 'S', 'S'], ['सो', 'मं', 'बु', 'गु', 'शु', 'श', 'र'], ['સો', 'મં', 'બુ', 'ગુ', 'શુ', 'શ', 'ર']]
  };
  function tc(k) { var a = SC[k], s = a[li()] || a[0], args = arguments; return typeof s === 'string' ? s.replace(/\{(\d)\}/g, function (m, i) { return args[+i + 1]; }) : s; }
  function kfmt(n) { if (!n) return ''; if (n >= 1000) { var k = n / 1000; return (k >= 100 ? Math.round(k) : Math.round(k * 10) / 10) + 'k'; } return String(n); }
  function stepCal() {
    var c0 = ctx(), host = $('v-steps'); if (!c0 || !host) return;
    var c = $('xcal');
    if (!c) {
      c = document.createElement('div'); c.className = 'card'; c.id = 'xcal';
      var ref = $('scarry'); host.insertBefore(c, ref && ref.parentNode === host ? ref : null);
      c.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.cm) { calM.setMonth(calM.getMonth() + (+b.dataset.cm)); stepCal(); }
        if (b.dataset.cd) {
          var n = +b.dataset.n, dt = new Date(b.dataset.cd + 'T12:00').toLocaleDateString((self.I18N && self.I18N.loc) || 'en-IN', { day: 'numeric', month: 'short' });
          flash(n ? tc('day', dt, fmt(n)) : tc('none', dt));
        }
      });
    }
    var now = new Date(); if (!calM) calM = new Date(now.getFullYear(), now.getMonth(), 1);
    var y = calM.getFullYear(), m = calM.getMonth(), map = {}, goal = +(c0.settings || {}).stepGoal || 10000;
    (c0.steps || []).forEach(function (x) { map[x.d] = +x.n || 0; });
    var days = new Date(y, m + 1, 0).getDate(), lead = (new Date(y, m, 1).getDay() + 6) % 7, tot = 0, cnt = 0, met = 0, today = dstr(now), cells = '';
    for (var i = 0; i < lead; i++) cells += '<span></span>';
    for (var d = 1; d <= days; d++) {
      var k = y + '-' + pad(m + 1) + '-' + pad(d), n = map[k] || 0;
      if (n) { tot += n; cnt++; if (n >= goal) met++; }
      var cls = n >= goal ? 'g' : n > 0 ? 'p' : '';
      cells += '<button type="button" class="' + cls + (k === today ? ' t' : '') + '" data-cd="' + k + '" data-n="' + n + '"' + (k > today ? ' disabled' : '') + '><b>' + (kfmt(n) || '·') + '</b><i>' + d + '</i></button>';
    }
    var title = calM.toLocaleDateString((self.I18N && self.I18N.loc) || 'en-IN', { month: 'long', year: 'numeric' });
    var isNow = y === now.getFullYear() && m === now.getMonth();
    c.innerHTML = '<h2>' + tc('title') + '</h2>' +
      '<div class="xcalbox"><div class="xcalh"><button type="button" class="ghost" data-cm="-1" aria-label="previous">‹</button><div><b>' + esc(title) + '</b><span>' + tc('tot', kfmt(tot) || '0') + '</span></div>' +
      '<button type="button" class="ghost" data-cm="1" aria-label="next"' + (isNow ? ' disabled' : '') + '>›</button></div>' +
      '<div class="xcalg xcalw">' + tc('wd').map(function (w) { return '<span>' + w + '</span>'; }).join('') + '</div>' +
      '<div class="xcalg">' + cells + '</div>' +
      '<div class="xcals">' + (cnt ? tc('avg', fmt(tot / cnt), met) : '') + '</div></div>';
  }
  var calCss = document.createElement('style');
  calCss.textContent = '.xcalbox{background:#111;color:#fff;border-radius:18px;padding:14px 12px;margin-top:10px}' +
    '.xcalh{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}.xcalh div{flex:1;display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:0 4px}' +
    '.xcalh b{font:800 17px Manrope,Inter,sans-serif}.xcalh span{color:#a3a3a3;font-size:13px}.xcalh button{min-height:34px;width:34px;padding:0;color:#fff;background:#262626;border-color:#333;font-size:20px;line-height:1}.xcalh button:disabled{opacity:.3}' +
    '.xcalg{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.xcalw span{text-align:center;color:#8a8a8a;font-size:11px;padding:2px 0}' +
    '.xcalg button{min-height:46px;padding:4px 0;border-radius:10px;border:0;background:#1c1c1c;color:#e5e5e5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;width:auto}' +
    '.xcalg button b{font:700 13px Inter,sans-serif}.xcalg button i{font-style:normal;font-size:10px;color:#8a8a8a}' +
    '.xcalg button.p b{color:#fdba74}.xcalg button.g{background:linear-gradient(135deg,#F97316,#E11D48)}.xcalg button.g b,.xcalg button.g i{color:#fff}' +
    '.xcalg button.t{outline:2px solid #fff;outline-offset:-2px}.xcalg button:disabled{opacity:.35}.xcals{color:#a3a3a3;font-size:12px;margin-top:10px;text-align:center}';
  document.head.appendChild(calCss);

  // ---------- wiring ----------
  var timer = 0;
  function onData() {
    clearTimeout(timer);
    timer = setTimeout(function () { welcome(); accountCard(); drawAccount(); exCard(); bcButton(); achCard(); stepCal(); }, 350);
  }
  window.addEventListener('wt-data', onData);
  // Diet Planner page
  (function () { var d = document.createElement('script'); d.src = 'dietplan.js'; d.async = true; document.head.appendChild(d); })();
  if (self.I18N && self.I18N.on) self.I18N.on(function () { setTimeout(function () { var b = $('xbc'); if (b) b.textContent = t('bcBtn'); accState = ''; drawOb(); onData(); }, 60); });
  // the Me tab account card shows/hides with login
  setInterval(function () { if ($('xdel')) drawAccount(); }, 5000);
  if (self.__xctx) onData();
})();
