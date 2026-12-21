// Gym & exercise section: week plan, yoga, cardio circuits, body parts, tip cards, care and supplements,
// with moving figures and a guided timer. Full page like the Diet Planner. Loaded by extra3.js; loads
// moves.js, gymdata.js, yoga.js and gymtips.js.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var lang = function () { return (self.I18N && self.I18N.lang) || 'gu'; };
  var li = function () { return Math.max(0, ['en', 'hi', 'gu'].indexOf(lang())); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var dstr = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var ctx = function () { return self.__xctx || null; };
  var flash = function (m) { var c = ctx(); if (c && c.flash) c.flash(m); };
  var setS = function (o) { var c = ctx(); if (c && c.setSettings) c.setSettings(o); };
  var L = function (a) { return Array.isArray(a) ? (a[li()] || a[0]) : a; };

  var S = {
    title: ['Gym & exercise', 'जिम और कसरत', 'જિમ અને કસરત'],
    sub: ['A simple plan for every day — at home or in the gym.', 'हर दिन का आसान प्लान — घर पर या जिम में।', 'દરરોજનો સહેલો પ્લાન — ઘરે કે જિમમાં.'],
    tabs: [['📅 Today', '🧘 Yoga', '⚡ Cardio', '🎯 Body part', '💡 Tips', '🛡️ Care', '💊 Supplements'], ['📅 आज', '🧘 योग', '⚡ कार्डियो', '🎯 शरीर का हिस्सा', '💡 टिप्स', '🛡️ सावधानी', '💊 सप्लीमेंट'], ['📅 આજે', '🧘 યોગ', '⚡ Cardio', '🎯 શરીરનો ભાગ', '💡 ટિપ્સ', '🛡️ કાળજી', '💊 સપ્લીમેન્ટ']],
    go: ['▶ Start guided workout', '▶ गाइडेड वर्कआउट शुरू करें', '▶ Guided workout શરૂ કરો'], goY: ['▶ Start', '▶ शुरू करें', '▶ શરૂ કરો'],
    vid: ['▶ Video', '▶ वीडियो', '▶ વીડિયો'], list: ['See all poses', 'सारे आसन देखें', 'બધાં આસન જુઓ'], listC: ['See all moves', 'सारी कसरत देखें', 'બધી કસરત જુઓ'],
    ySub: ['Follow along: the figure shows each pose and the timer counts the hold. Breathe slowly; never push into pain.', 'साथ-साथ करें: चित्र हर आसन दिखाता है और टाइमर समय गिनता है। धीमी साँस; दर्द तक न खींचें।', 'સાથે સાથે કરો: ચિત્ર દરેક આસન બતાવે છે અને ટાઇમર સમય ગણે છે. ધીમા શ્વાસ; દુખાવા સુધી ન ખેંચો.'],
    cSub: ['Timed circuits — press start, the app counts work and rest for you.', 'टाइम वाले सर्किट — शुरू दबाएँ, ऐप काम और आराम गिनेगा।', 'સમયવાળાં circuit — શરૂ દબાવો, એપ કસરત અને આરામ ગણશે.'],
    hold: ['{0} sec', '{0} सेकंड', '{0} સેકન્ડ'], times: [' × {0}', ' × {0}', ' × {0}'], side: [' · each side', ' · हर तरफ़', ' · દરેક બાજુ'],
    pRest: ['Rest', 'आराम', 'આરામ'], pReady: ['Get ready', 'तैयार हो जाइए', 'તૈયાર થાઓ'], pNext: ['Next: {0}', 'अगला: {0}', 'હવે પછી: {0}'], pDone: ['✓ Done', '✓ हो गया', '✓ થઈ ગયું'],
    pSet: ['Set {0} of {1}', 'सेट {0} / {1}', 'Set {0} / {1}'], pRound: ['Round {0} of {1}', 'राउंड {0} / {1}', 'રાઉન્ડ {0} / {1}'], pR: ['Right side', 'दायाँ', 'જમણી બાજુ'], pL: ['Left side', 'बायाँ', 'ડાબી બાજુ'],
    pEnd: ['🎉 Well done! About {0} min.', '🎉 शाबाश! लगभग {0} मिनट।', '🎉 શાબાશ! આશરે {0} મિનિટ.'], pLog: ['＋ Add to today’s exercise', '＋ आज की कसरत में जोड़ें', '＋ આજની કસરતમાં ઉમેરો'],
    pStop: ['Stop now?', 'अभी रोकें?', 'હમણાં બંધ કરવું છે?'], pClose: ['Close', 'बंद करें', 'બંધ કરો'], hAdd: ['Added to your daily habits on Home ✅', 'होम पर रोज़ की आदतों में जुड़ गया ✅', 'હોમ પર રોજની ટેવોમાં ઉમેરાયું ✅'],
    home: ['🏠 Home', '🏠 घर', '🏠 ઘરે'], gym: ['🏋️ Gym', '🏋️ जिम', '🏋️ જિમ'], beg: ['Beginner', 'शुरुआती', 'નવા'], reg: ['Regular', 'नियमित', 'નિયમિત'],
    warm: ['🔥 Warm-up · 5 min', '🔥 वार्म-अप · 5 मिनट', '🔥 વોર્મ-અપ · 5 મિનિટ'],
    warmT: ['Spot marching 1 min → arm circles 1 min → light jumping jacks 1 min → 10 slow squats → shoulder & hip rolls.', 'एक जगह मार्च 1 मिनट → हाथ घुमाना 1 मिनट → हल्के जंपिंग जैक 1 मिनट → 10 धीमे स्क्वैट → कंधे और कूल्हे घुमाएँ।', 'એક જગ્યાએ માર્ચ 1 મિનિટ → હાથ ગોળ ફેરવવા 1 મિનિટ → હળવા jumping jacks 1 મિનિટ → 10 ધીમા squats → ખભા અને કમર ગોળ ફેરવો.'],
    cool: ['🧘 Cool-down · 5 min', '🧘 कूल-डाउन · 5 मिनट', '🧘 કૂલ-ડાઉન · 5 મિનિટ'],
    coolT: ['Slow walk 2 min, then stretch legs, back, chest and shoulders — hold each 20–30 seconds, breathe slowly.', '2 मिनट धीरे चलें, फिर पैर, पीठ, छाती और कंधे स्ट्रेच करें — हर एक 20–30 सेकंड, धीमी साँस।', '2 મિનિટ ધીમે ચાલો, પછી પગ, પીઠ, છાતી અને ખભા stretch કરો — દરેક 20–30 સેકન્ડ, ધીમા શ્વાસ.'],
    rest: ['Rest {0} sec between sets', 'सेट के बीच {0} सेकंड आराम', 'દરેક set વચ્ચે {0} સેકન્ડ આરામ'],
    sets: ['{0} sets × {1}', '{0} सेट × {1}', '{0} set × {1}'], reps: ['{0} reps', '{0} बार', '{0} વાર'], secs: ['{0} sec', '{0} सेकंड', '{0} સેકન્ડ'], mins: ['{0} min', '{0} मिनट', '{0} મિનિટ'],
    each: [' (each side)', ' (हर तरफ़)', ' (દરેક બાજુ)'], rounds: ['{0} rounds', '{0} राउंड', '{0} રાઉન્ડ'],
    about: ['{0} exercises · about {1} min · ~{2} kcal', '{0} कसरत · लगभग {1} मिनट · ~{2} kcal', '{0} કસરત · આશરે {1} મિનિટ · ~{2} kcal'],
    done: ['{0} / {1} done', '{0} / {1} पूरी', '{0} / {1} પૂરી'], finish: ['✅ Workout done — add to today', '✅ वर्कआउट पूरा — आज में जोड़ें', '✅ Workout પૂરો — આજની કસરતમાં ઉમેરો'],
    logged: ['Added to today’s exercise: {0} min · {1} kcal 💪', 'आज की कसरत में जुड़ा: {0} मिनट · {1} kcal 💪', 'આજની કસરતમાં ઉમેરાયું: {0} મિનિટ · {1} kcal 💪'],
    already: ['Already added today ✅', 'आज पहले ही जुड़ चुका ✅', 'આજે ઉમેરાઈ ગયું છે ✅'],
    restDay: ['😴 Rest day', '😴 आराम का दिन', '😴 આરામનો દિવસ'],
    restT: ['Muscles grow while you rest. A 20–30 min easy walk and light stretching are enough today. Sleep 7–8 hours.', 'आराम में ही मसल बढ़ती है। आज 20–30 मिनट आराम से चलना और हल्का स्ट्रेच काफ़ी है। 7–8 घंटे सोएँ।', 'આરામમાં જ સ્નાયુ વધે છે. આજે 20–30 મિનિટ આરામથી ચાલવું અને હળવું stretching પૂરતું છે. 7–8 કલાક ઊંઘો.'],
    how: ['How to do it', 'कैसे करें', 'કેવી રીતે કરવું'],
    homeT: ['🏋️ Gym & exercise plan', '🏋️ जिम और कसरत प्लान', '🏋️ જિમ અને કસરત પ્લાન'], todayIs: ['Today: <b>{0}</b>', 'आज: <b>{0}</b>', 'આજે: <b>{0}</b>'],
    open: ['Open today’s workout →', 'आज का वर्कआउट खोलें →', 'આજનો workout ખોલો →'], back: ['Back', 'वापस', 'પાછા'],
    spot: ['ℹ️ Fat cannot be burnt from only one part of the body (“spot reduction” does not work). Fat goes down from the whole body when you eat a little less and move more. These exercises make the muscles of that part stronger and better-shaped, so it looks tighter as the fat goes.', 'ℹ️ सिर्फ़ एक हिस्से की चर्बी नहीं घटती (“स्पॉट रिडक्शन” काम नहीं करता)। कम खाने और ज़्यादा चलने से पूरे शरीर की चर्बी घटती है। ये कसरतें उस हिस्से की मसल मज़बूत और सुडौल बनाती हैं, तो चर्बी घटने पर वह हिस्सा टाइट दिखता है।', 'ℹ️ ફક્ત એક જ ભાગની ચરબી ન ઘટે (“spot reduction” કામ નથી કરતું). ઓછું ખાવાથી અને વધુ ચાલવાથી આખા શરીરની ચરબી ઘટે છે. આ કસરતો એ ભાગના સ્નાયુ મજબૂત અને સુડોળ બનાવે છે, એટલે ચરબી ઘટે ત્યારે એ ભાગ ટાઇટ દેખાય.'],
    partPlan: ['Do these 4–5 days a week, after the warm-up:', 'वार्म-अप के बाद हफ़्ते में 4–5 दिन करें:', 'વોર્મ-અપ પછી અઠવાડિયે 4–5 દિવસ કરો:'],
    supTop: ['Food first. Supplements only fill a gap — they do not burn fat by themselves. Ask your doctor before starting any, especially with BP, diabetes, thyroid, kidney or liver problems, pregnancy, or if you take medicines.', 'पहले खाना। सप्लीमेंट सिर्फ़ कमी पूरी करते हैं — खुद चर्बी नहीं जलाते। कोई भी शुरू करने से पहले डॉक्टर से पूछें, खासकर BP, डायबिटीज़, थायरॉइड, किडनी या लिवर की समस्या, प्रेगनेंसी, या दवा चल रही हो तो।', 'પહેલાં ખોરાક. Supplement ફક્ત ખૂટતું પૂરું કરે — જાતે ચરબી નથી બાળતા. કોઈ પણ શરૂ કરતાં પહેલાં ડૉક્ટરને પૂછો, ખાસ કરીને BP, diabetes, thyroid, kidney કે liver ની તકલીફ, pregnancy, કે દવા ચાલતી હોય તો.'],
    protNow: ['Your protein today: <b>{0} g</b> of about <b>{1} g</b> (1 g per kg of weight).', 'आज आपका प्रोटीन: लगभग <b>{1} g</b> में से <b>{0} g</b> (हर kg वज़न पर 1 g)।', 'આજનું તમારું પ્રોટીન: આશરે <b>{1} g</b> માંથી <b>{0} g</b> (દરેક kg વજને 1 g).'],
    gOk: ['✅ Useful if needed', '✅ ज़रूरत हो तो फ़ायदेमंद', '✅ જરૂર હોય તો ઉપયોગી'], gTest: ['🩺 Only after a blood test', '🩺 सिर्फ़ ब्लड टेस्ट के बाद', '🩺 ફક્ત બ્લડ ટેસ્ટ પછી'], gNo: ['❌ Avoid', '❌ न लें', '❌ ન લેવા']
  };
  function t(k) { var a = S[k], s = a[li()] || a[0], args = arguments; return typeof s === 'string' ? s.replace(/\{(\d)\}/g, function (m, i) { return args[+i + 1]; }) : s; }

  var D = null, Yg = null; // filled once gymdata.js / yoga.js have loaded
  var ready = false;
  function load(files, done) {
    if (!files.length) { done(); return; }
    var f = files[0];
    if ((f === 'moves.js' && self.MOVES) || (f === 'gymdata.js' && self.GYMD) || (f === 'yoga.js' && self.GYMY) || (f === 'gymtips.js' && self.GYMTIPS) || (f === 'photos1.js' && self.EXPH)) { load(files.slice(1), done); return; }
    var d = document.createElement('script'); d.src = f; d.onload = function () { load(files.slice(1), done); }; d.onerror = function () { load(files.slice(1), done); }; document.head.appendChild(d);
  }

  // ---------- helpers ----------
  function opt() { var c = ctx(), g = c && c.settings && c.settings.gym, o = { pl: g && g.pl === 'g' ? 'g' : 'h', lv: g && g.lv === 'r' ? 'r' : 'b', fig: g && g.fig === 'f' ? 'f' : 'm' }; if (self.MOVES && self.MOVES.look) self.MOVES.look(o.fig); return o; }
  function dow(d) { return (d.getDay() + 6) % 7; }
  function wid(o, di) { return D.WEEK[o.pl + '-' + o.lv][di]; }
  function nm(e) { return L([e[0], e[1], e[2]]); }
  function amt(e, n) { var u = D.E[e][6]; return u === 's' ? t('secs', n) : u === 'm' ? t('mins', n) : u === 'x' ? t('rounds', n) : t('reps', n) + (D.E[e][8] ? t('each') : ''); }
  function setsFor(o, it) { return D.E[it[0]][6] === 'm' || D.E[it[0]][6] === 'x' ? 1 : (o.lv === 'b' ? Math.max(2, it[1] - 1) : it[1]); }
  function est(o, id) {
    var w = D.W[id], c = ctx(), kg = (c && c.cur && c.cur.w) || 65, min = 10, kcal = 0, rest = o.pl === 'g' ? 75 : 45;
    w[2].forEach(function (it) {
      var e = D.E[it[0]], s = setsFor(o, it), m;
      if (e[6] === 'm') m = it[2]; else if (e[6] === 'x') m = it[2] * 1.5; else { var one = e[6] === 's' ? it[2] : it[2] * 3.5 * (e[8] ? 2 : 1); m = (s * one + (s - 1) * rest) / 60 + 0.5; }
      min += m; kcal += e[7] * kg * m / 60;
    });
    kcal += 3 * kg * 10 / 60;
    return { min: Math.round(min), kcal: Math.round(kcal) };
  }
  function ticks(d) { try { return JSON.parse(localStorage.getItem('wt-gym-' + d) || '{}'); } catch (e) { return {}; } }
  function saveTicks(d, v) { try { localStorage.setItem('wt-gym-' + d, JSON.stringify(v)); Object.keys(localStorage).forEach(function (k) { if (/^wt-gym-\d/.test(k) && k < 'wt-gym-' + dstr(new Date(Date.now() - 14 * 864e5))) localStorage.removeItem(k); }); } catch (e) {} }
  function openUrl(u) { if (self.WTApp && self.WTApp.openUrl) { try { self.WTApp.openUrl(u); return; } catch (e) {} } window.open(u, '_blank', 'noopener'); }
  function yt(q) { openUrl('https://www.youtube.com/results?search_query=' + encodeURIComponent(q)); }
  // log a finished session to today's exercise list (shown on Home); a = activity index there (0 walk, 3 yoga, 5 gym, 17 HIIT)
  function logEx(name, a, min, kcal) {
    var c = ctx(); if (!c || !c.saveDaily) return false;
    var dk = dstr(new Date()), cur = (c.daily || []).filter(function (x) { return x.d === dk; })[0], x = cur ? JSON.parse(JSON.stringify(cur)) : { id: dk, d: dk };
    x.id = x.id || dk; x.d = dk; x.ex = x.ex || []; x.ex.push({ n: name, a: a, m: min, k: kcal });
    c.saveDaily(x); var _a = (c.daily = c.daily || []).filter(function (y) { return y.d === dk; })[0]; if (!_a) c.daily.push(x); else if (_a !== x) Object.assign(_a, x);
    flash(t('logged', min, kcal)); return true;
  }
  function kgNow() { var c = ctx(); return (c && c.cur && c.cur.w) || 65; }

  // ---------- page ----------
  var tab = 0, day = 0, part = 0, openY = -1, openC = -1;
  var css = document.createElement('style');
  css.textContent =
    '#xgym{position:fixed;inset:0;z-index:9000;background:var(--bg,#faf7f5);overflow:auto;-webkit-overflow-scrolling:touch}#xgym .in{max-width:620px;margin:0 auto;padding:14px 16px 40px}' +
    '#xgym .gtop{display:flex;align-items:center;gap:12px;position:sticky;top:0;background:var(--bg,#faf7f5);padding:8px 0;z-index:2}#xgym .gtop button{flex:none;min-height:42px;width:42px;padding:0;border-radius:12px;font-size:20px}' +
    '#xgym h1{margin:0;font:800 23px Manrope,Inter,sans-serif;background:linear-gradient(90deg,#2563eb,#7c3aed);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#xgym .tb{display:flex;gap:8px;overflow-x:auto;margin:12px 0 4px;scrollbar-width:none;position:sticky;top:58px;z-index:2;background:var(--bg,#faf7f5);padding:4px 0}#xgym .tb::-webkit-scrollbar{display:none}#xgym .tb button,#xgym .seg button{flex:none;min-height:38px;padding:0 14px;border-radius:999px;background:var(--card);color:var(--ink);border:1px solid var(--line);box-shadow:none;font-weight:700}' +
    '#xgym .tb button[aria-pressed=true],#xgym .seg button[aria-pressed=true]{background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;border-color:transparent}#xgym .seg{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}' +
    '#xgym .wd{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:12px}#xgym .wd button{min-height:52px;padding:4px 0;border-radius:12px;background:var(--card);color:var(--ink);border:1px solid var(--line);box-shadow:none;font-size:12px;line-height:1.25}#xgym .wd button b{display:block;font-size:13px}' +
    '#xgym .wd button[aria-pressed=true]{border:2px solid #2563eb}#xgym .wd button.td{background:#eff6ff}#xgym .card{margin-top:12px}#xgym .ex{display:flex;gap:10px;align-items:flex-start;padding:11px 0;border-top:1px solid var(--line)}' +
    '#xgym .ex:first-of-type{border-top:0}#xgym .ex button.ck{flex:none;width:32px;height:32px;min-height:0;padding:0;border-radius:9px;background:var(--card);border:2px solid var(--line);color:#fff;box-shadow:none;margin-top:14px}#xgym .ex button.ck[aria-pressed=true]{background:#16a34a;border-color:#16a34a}' +
    '#xgym .ex .b{flex:1;min-width:0}#xgym .ex small{display:block;color:#2563eb;font-weight:700}#xgym details summary{cursor:pointer;color:var(--mute);font-size:13px;margin-top:2px}#xgym details p{margin:4px 0 0;font-size:14px}' +
    '#xgym .mvb{flex:none;width:76px;height:57px;border-radius:12px;background:#f5f3ff;display:block;overflow:hidden}#xgym .mvb svg{width:100%;height:100%;display:block}#xgym .yt{min-height:28px;padding:0 10px;font-size:12px;margin-top:4px;border-radius:999px}' +
    '#xgym .pb{height:8px;border-radius:8px;background:var(--line);overflow:hidden;margin-top:8px}#xgym .pb i{display:block;height:100%;background:linear-gradient(90deg,#2563eb,#7c3aed)}#xgym .rt .hero{display:flex;gap:12px;align-items:center}#xgym .rt .hero .mvb{width:110px;height:82px}' +
    '#xgym .note{background:#eff6ff;border:1px solid #bfdbfe;color:#1e3a8a;border-radius:14px;padding:12px;margin-top:12px;font-size:14px}#xgym ul.care{list-style:none;padding:0;margin:0}#xgym ul.care li{display:flex;gap:10px;padding:10px 0;border-top:1px solid var(--line)}#xgym ul.care li:first-child{border-top:0}' +
    '#xgym .sup h3{margin:0 0 4px;font-size:16px}#xgym .grp{font-weight:800;margin:18px 2px 0}#xgym .sup.no{border-left:4px solid #dc2626}#xgym .sup.ok{border-left:4px solid #16a34a}#xgym .sup.test{border-left:4px solid #f59e0b}' +
    'html.dark #xgym .note,[data-theme=dark] #xgym .note{background:#1e293b;border-color:#334155;color:#cbd5e1}html.dark #xgym .wd button.td,[data-theme=dark] #xgym .wd button.td{background:#1e293b}html.dark #xgym .mvb,[data-theme=dark] #xgym .mvb,html.dark #xply .big,[data-theme=dark] #xply .big{background:#e0e7ff}' +
    '#xgymh .gb{display:flex;gap:10px;align-items:center;margin-top:8px}#xgymh .gb .mvb{flex:none;width:84px;height:63px;border-radius:12px;background:#f5f3ff;overflow:hidden}#xgymh .gb .mvb svg{width:100%;height:100%}#xgymh .row{display:flex;gap:8px;margin-top:10px}#xgymh .row button{flex:1}' +
    '#xply{position:fixed;inset:0;z-index:9600;background:var(--bg,#faf7f5);display:flex;flex-direction:column;overflow:auto}#xply .in{max-width:560px;width:100%;margin:0 auto;padding:12px 16px 24px;display:flex;flex-direction:column;flex:1}' +
    '#xply .tp{display:flex;align-items:center;gap:10px}#xply .tp button{flex:none;width:42px;min-height:42px;padding:0;border-radius:12px}#xply .tp .pb{flex:1;height:8px;border-radius:8px;background:var(--line);overflow:hidden}#xply .tp .pb i{display:block;height:100%;background:linear-gradient(90deg,#2563eb,#7c3aed)}' +
    '#xply .big{margin:14px auto 0;width:100%;max-width:380px;aspect-ratio:4/3;border-radius:20px;background:#f5f3ff;overflow:hidden}#xply .big svg{width:100%;height:100%;display:block}#xply h2{margin:14px 0 2px;text-align:center;font-size:22px}' +
    '#xply .lb{text-align:center;color:#2563eb;font-weight:800}#xply .tm{text-align:center;font:800 64px/1.1 Manrope,Inter,sans-serif;margin:10px 0 4px}#xply .hw{text-align:center;color:var(--mute);font-size:14px;margin:4px 8px}#xply .nx{text-align:center;color:var(--mute);margin-top:6px}' +
    '#xply .ct{display:flex;gap:10px;justify-content:center;margin-top:auto;padding-top:16px}#xply .ct button{min-height:54px;min-width:64px;border-radius:16px;font-size:20px}#xply .ct .dn{flex:1;font-size:18px}#xply.rest .big{opacity:.75}#xply.rest .tm{color:#16a34a}';
  document.head.appendChild(css);

  function page() {
    var p = $('xgym'); if (!p) { p = document.createElement('div'); p.id = 'xgym'; document.body.appendChild(p); p.addEventListener('click', onClick); try { history.pushState({ xgym: 1 }, ''); } catch (e) {} }
    document.documentElement.style.overflow = 'hidden'; return p;
  }
  function shut() { var p = $('xgym'); if (p) p.remove(); document.documentElement.style.overflow = ''; renderHome(); }
  function close() { if (history.state && history.state.xgym) history.back(); else shut(); }
  window.addEventListener('popstate', function () { if ($('xply')) { stopPlayer(); return; } if ($('xgym')) shut(); });

  var mvb = function (id) { return '<i class="mvb" data-mv="' + id + '"></i>'; };
  function exRow(o, it, i, tk) {
    var e = D.E[it[0]], s = setsFor(o, it), on = !!(tk && tk[i]);
    var line = e[6] === 'm' || e[6] === 'x' ? amt(it[0], it[2]) : t('sets', s, amt(it[0], it[2]));
    return '<div class="ex">' + mvb(it[0]) + '<div class="b"><b>' + esc(nm(e)) + '</b><small>' + esc(line) + '</small><details><summary>' + t('how') + '</summary><p>' + esc(L([e[3], e[4], e[5]])) + '</p></details>' +
      '<button type="button" class="ghost yt" data-yt="' + esc(e[0] + ' exercise proper form') + '">' + t('vid') + '</button></div>' +
      (tk ? '<button type="button" class="ck" data-tk="' + i + '" aria-pressed="' + on + '" aria-label="' + esc(nm(e)) + '">' + (on ? '✓' : '') + '</button>' : '') + '</div>';
  }
  function poseRow(it) {
    var y = Yg.Y[it[0]];
    return '<div class="ex">' + mvb(y[6]) + '<div class="b"><b>' + esc(L([y[0], y[1], y[2]])) + '</b><small>' + t('hold', it[1]) + (it[2] > 1 ? t('times', it[2]) : '') + (it[3] ? t('side') : '') + '</small><details><summary>' + t('how') + '</summary><p>' + esc(L([y[3], y[4], y[5]])) + '</p></details>' +
      '<button type="button" class="ghost yt" data-yt="' + esc(y[0] + ' yoga how to') + '">' + t('vid') + '</button></div></div>';
  }
  function viewToday() {
    var o = opt(), id = wid(o, day), w = D.W[id], todayI = dow(new Date()), isToday = day === todayI;
    var tk = isToday ? ticks(dstr(new Date())) : null, h = '';
    h += '<div class="seg"><button type="button" data-pl="h" aria-pressed="' + (o.pl === 'h') + '">' + t('home') + '</button><button type="button" data-pl="g" aria-pressed="' + (o.pl === 'g') + '">' + t('gym') + '</button>' +
      '<span style="width:8px"></span><button type="button" data-lv="b" aria-pressed="' + (o.lv === 'b') + '">' + t('beg') + '</button><button type="button" data-lv="r" aria-pressed="' + (o.lv === 'r') + '">' + t('reg') + '</button>' +
      '<span style="width:8px"></span><button type="button" data-fg="m" aria-pressed="' + (o.fig === 'm') + '" aria-label="man">👨</button><button type="button" data-fg="f" aria-pressed="' + (o.fig === 'f') + '" aria-label="woman">👩</button></div>';
    h += '<div class="wd">' + D.DAYS[li()].map(function (dn, i) { var x = D.W[wid(o, i)]; return '<button type="button" data-dy="' + i + '" aria-pressed="' + (i === day) + '"' + (i === todayI ? ' class="td"' : '') + '><b>' + dn + '</b>' + (x[1] === 'r' ? '😴' : x[1] === 'c' ? '🏃' : x[1] === 'w' ? '🚶' : '💪') + '</button>'; }).join('') + '</div>';
    if (w[1] === 'r') return h + '<div class="card"><h2>' + t('restDay') + '</h2><div class="sub">' + t('restT') + '</div><button type="button" data-tb="1" class="ghost" style="width:100%;margin-top:10px">🧘 ' + L(Yg.YR[4].n) + '</button></div>';
    var es = est(o, id), n = w[2].length, dn = tk ? w[2].filter(function (x, i) { return tk[i]; }).length : 0;
    h += '<div class="card"><h2 style="margin:0">' + esc(L(w[0])) + '</h2><div class="sub">' + t('about', n, es.min, es.kcal) + ' · ' + t('rest', o.pl === 'g' ? '60–90' : '30–45') + '</div>' +
      (tk ? '<div style="margin-top:8px;font-weight:700">' + t('done', dn, n) + '</div><div class="pb"><i style="width:' + Math.round(dn / n * 100) + '%"></i></div>' : '') +
      '<button type="button" data-a="play" style="width:100%;margin-top:12px">' + t('go') + '</button></div>';
    h += '<div class="card"><b>' + t('warm') + '</b><div class="sub" style="margin-top:4px">' + t('warmT') + '</div></div>';
    h += '<div class="card">' + w[2].map(function (it, i) { return exRow(o, it, i, tk); }).join('') + '</div>';
    h += '<div class="card"><b>' + t('cool') + '</b><div class="sub" style="margin-top:4px">' + t('coolT') + '</div></div>';
    if (tk) h += '<button type="button" data-a="fin" style="width:100%;margin-top:14px"' + (tk.logged ? ' class="ghost"' : '') + '>' + (tk.logged ? t('already') : t('finish')) + '</button>';
    return h;
  }
  function viewYoga() {
    return '<div class="note">' + t('ySub') + '</div>' + Yg.YR.map(function (r, i) {
      return '<div class="card rt"><div class="hero">' + mvb(Yg.Y[r.i[0][0]][6]) + '<div><h2 style="margin:0">' + esc(L(r.n)) + '</h2><div class="sub">' + esc(L(r.s)) + '</div></div></div>' +
        '<div style="display:flex;gap:8px;margin-top:10px"><button type="button" data-py="' + i + '" style="flex:1">' + t('goY') + '</button><button type="button" class="ghost" data-oy="' + i + '">' + t('list') + '</button></div>' +
        (openY === i ? '<div style="margin-top:6px">' + r.i.map(poseRow).join('') + '</div>' : '') + '</div>';
    }).join('');
  }
  function viewCardio() {
    return '<div class="note">' + t('cSub') + '</div>' + Yg.CI.map(function (c, i) {
      return '<div class="card rt"><div class="hero">' + mvb(c.m[0]) + '<div><h2 style="margin:0">' + esc(L(c.n)) + '</h2><div class="sub">' + esc(L(c.s)) + '</div></div></div>' +
        '<div style="display:flex;gap:8px;margin-top:10px"><button type="button" data-pc="' + i + '" style="flex:1">' + t('goY') + '</button><button type="button" class="ghost" data-oc="' + i + '">' + t('listC') + '</button></div>' +
        (openC === i ? '<div style="margin-top:6px">' + c.m.concat(c.end ? [c.end[0]] : []).map(function (m, j) { return exRow({ lv: 'r' }, [m, 1, j === c.m.length ? c.end[1] / 60 : c.w], j, null).replace(/<small>.*?<\/small>/, '<small>' + (j === c.m.length ? t('mins', c.end[1] / 60) : t('secs', c.w)) + '</small>'); }).join('') + '</div>' : '') + '</div>';
    }).join('');
  }
  function viewParts() {
    var o = opt(), P = D.PARTS[part];
    var h = '<div class="note">' + t('spot') + '</div><div class="seg">' + D.PARTS.map(function (p, i) { return '<button type="button" data-pt="' + i + '" aria-pressed="' + (i === part) + '">' + esc(L(p[0])) + '</button>'; }).join('') + '</div>';
    var items = P[1].filter(function (it) { return o.pl === 'g' || ['dbpress', 'latpull', 'row', 'curl', 'tricep', 'flyes', 'legpress', 'goblet', 'rdl', 'shpress', 'tread', 'cycle'].indexOf(it[0]) < 0; });
    h += '<div class="card"><h2 style="margin:0">' + esc(L(P[0])) + '</h2><div class="sub">' + t('partPlan') + '</div>' + items.map(function (it, i) { return exRow(o, it, i, null); }).join('') + '<div class="sub" style="margin-top:10px">💡 ' + esc(L(P[2])) + '</div></div>';
    return h;
  }
  function viewTips() { return self.GYMTIPS ? self.GYMTIPS.html() : ''; }
  function viewCare() { return '<div class="card"><ul class="care">' + D.CARE.map(function (c) { return '<li><span style="font-size:22px">' + c[0] + '</span><span>' + esc(L([c[1], c[2], c[3]])) + '</span></li>'; }).join('') + '</ul></div>'; }
  function viewSup() {
    var c = ctx(), h = '<div class="note">' + t('supTop') + '</div>';
    if (c && c.cur && c.cur.w) {
      var td = ((c.daily || []).filter(function (x) { return x.d === dstr(new Date()); })[0]) || {}, p = (td.food || []).reduce(function (s, f) { return s + (+f.p || 0) * (+f.q || 1); }, 0);
      h += '<div class="card">💪 ' + t('protNow', Math.round(p), Math.round(c.cur.w)) + '</div>';
    }
    [['ok', 'gOk'], ['test', 'gTest'], ['no', 'gNo']].forEach(function (g) {
      h += '<div class="grp">' + t(g[1]) + '</div>' + D.SUP.filter(function (s) { return s[0] === g[0]; }).map(function (s) { return '<div class="card sup ' + g[0] + '"><h3>' + esc(L([s[1], s[2], s[3]])) + '</h3><div class="sub">' + esc(L([s[4], s[5], s[6]])) + '</div></div>'; }).join('');
    });
    return h;
  }
  function show() {
    var p = page(), tb = t('tabs');
    p.innerHTML = '<div class="in"><div class="gtop"><button type="button" class="ghost" data-a="close" aria-label="' + t('back') + '">←</button><h1>🏋️ ' + t('title') + '</h1></div><div class="sub">' + t('sub') + '</div>' +
      '<div class="tb">' + tb.map(function (x, i) { return '<button type="button" data-tb="' + i + '" aria-pressed="' + (i === tab) + '">' + x + '</button>'; }).join('') + '</div>' +
      [viewToday, viewYoga, viewCardio, viewParts, viewTips, viewCare, viewSup][tab]() + '</div>';
    if (self.MOVES) self.MOVES.fill(p);
    var on = p.querySelector('.tb button[aria-pressed=true]'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  function onClick(e) {
    var b = e.target.closest('button'); if (!b) return;
    var o = opt();
    if (b.dataset.a === 'close') { close(); return; }
    if (b.dataset.yt) { yt(b.dataset.yt); return; }
    if (b.dataset.tb != null) { tab = +b.dataset.tb; show(); $('xgym').scrollTop = 0; return; }
    if (b.dataset.pl) { setS({ gym: { pl: b.dataset.pl, lv: o.lv, fig: o.fig } }); setTimeout(show, 50); return; }
    if (b.dataset.lv) { setS({ gym: { pl: o.pl, lv: b.dataset.lv, fig: o.fig } }); setTimeout(show, 50); return; }
    if (b.dataset.fg) { setS({ gym: { pl: o.pl, lv: o.lv, fig: b.dataset.fg } }); setTimeout(function () { opt(); show(); var h = $('xgymh'); if (h) h.dataset.h = ''; }, 50); return; }
    if (b.dataset.dy != null) { day = +b.dataset.dy; show(); return; }
    if (b.dataset.pt != null) { part = +b.dataset.pt; show(); return; }
    if (b.dataset.oy != null) { openY = openY === +b.dataset.oy ? -1 : +b.dataset.oy; show(); return; }
    if (b.dataset.oc != null) { openC = openC === +b.dataset.oc ? -1 : +b.dataset.oc; show(); return; }
    if (b.dataset.py != null) { playYoga(+b.dataset.py); return; }
    if (b.dataset.pc != null) { playCircuit(+b.dataset.pc); return; }
    if (b.dataset.a === 'play') { playWorkout(); return; }
    if (b.dataset.th != null) { if (self.GYMTIPS.habits(+b.dataset.th)) flash(t('hAdd')); return; }
    if (b.dataset.tk != null) { var k = dstr(new Date()), tk = ticks(k); tk[b.dataset.tk] = !tk[b.dataset.tk]; saveTicks(k, tk); show(); return; }
    if (b.dataset.a === 'fin') {
      var dk = dstr(new Date()), T = ticks(dk); if (T.logged) { flash(t('already')); return; }
      var id = wid(o, day), w = D.W[id], es = est(o, id);
      if (!logEx(L(w[0]), w[1] === 'c' ? 17 : w[1] === 'w' ? 0 : 5, es.min, es.kcal)) return;
      T.logged = 1; w[2].forEach(function (it, i) { T[i] = true; }); saveTicks(dk, T); show();
    }
  }

  // ---------- guided player ----------
  // a step: { w: 1 work / 0 rest, mv: animation id, n: name, how, s: seconds (0 = tap Done), r: reps text, lb: label, nx: next name }
  var P = null;
  function workSteps() {
    var o = opt(), w = D.W[wid(o, day)], rest = o.pl === 'g' ? 75 : 40, st = [];
    w[2].forEach(function (it, i) {
      var e = D.E[it[0]], s = setsFor(o, it), u = e[6];
      for (var k = 0; k < s; k++) {
        st.push({ w: 1, mv: it[0], n: nm(e), how: L([e[3], e[4], e[5]]), s: u === 's' ? it[2] : u === 'm' ? it[2] * 60 : u === 'x' ? it[2] * 90 : 0, r: u === 'r' ? amt(it[0], it[2]) : '', lb: s > 1 ? t('pSet', k + 1, s) : '' });
        if (k < s - 1 || i < w[2].length - 1) st.push({ w: 0, s: rest });
      }
    });
    return { st: st, name: L(w[0]), a: w[1] === 'c' ? 17 : w[1] === 'w' ? 0 : 5, met: w[1] === 'c' ? 7 : 5, tick: day === dow(new Date()) };
  }
  function playWorkout() { startPlayer(workSteps()); }
  function playYoga(i) {
    var r = Yg.YR[i], st = [];
    r.i.forEach(function (it, j) {
      var y = Yg.Y[it[0]], sides = it[3] ? [t('pR'), t('pL')] : [''];
      for (var k = 0; k < it[2]; k++) sides.forEach(function (sd, si) {
        var lb = [it[2] > 1 ? t('pRound', k + 1, it[2]) : '', sd].filter(Boolean).join(' · ');
        st.push({ w: 1, mv: y[6], n: L([y[0], y[1], y[2]]), how: L([y[3], y[4], y[5]]), s: it[1], r: '', lb: lb });
        st.push({ w: 0, s: k === it[2] - 1 && si === sides.length - 1 ? 12 : 6 });
      });
    });
    st.pop();
    startPlayer({ st: st, name: L(r.n), a: 3, met: 2.8 });
  }
  function playCircuit(i) {
    var c = Yg.CI[i], st = [];
    for (var x = 0; x < c.x; x++) c.m.forEach(function (m, j) {
      var e = D.E[m];
      st.push({ w: 1, mv: m, n: nm(e), how: L([e[3], e[4], e[5]]), s: c.w, r: '', lb: c.x > 1 ? t('pRound', x + 1, c.x) : '' });
      if (!(x === c.x - 1 && j === c.m.length - 1 && !c.end)) st.push({ w: 0, s: c.r });
    });
    if (c.end) { var e = D.E[c.end[0]]; st.push({ w: 1, mv: c.end[0], n: nm(e), how: L([e[3], e[4], e[5]]), s: c.end[1], r: '', lb: '' }); }
    startPlayer({ st: st, name: L(c.n), a: 17, met: 7.5 });
  }
  var AC = null;
  function beep(f, ms) {
    try { AC = AC || new (self.AudioContext || self.webkitAudioContext)(); var o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; o.connect(g); g.connect(AC.destination); g.gain.setValueAtTime(0.18, AC.currentTime); g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + ms / 1000); o.start(); o.stop(AC.currentTime + ms / 1000); } catch (e) {}
  }
  function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
  var wake = null;
  function keepAwake(on) { try { if (on && navigator.wakeLock && !wake) navigator.wakeLock.request('screen').then(function (w) { wake = w; }, function () {}); if (!on && wake) { wake.release(); wake = null; } } catch (e) {} }
  function startPlayer(plan) {
    var nxName = function (k) { for (var j = k + 1; j < plan.st.length; j++) if (plan.st[j].w) return plan.st[j]; return null; };
    plan.st.forEach(function (s, k) { if (!s.w) { var nx = nxName(k); s.mv = nx ? nx.mv : 'walk'; s.n = t('pRest'); s.nx = nx ? nx.n : ''; s.lb = ''; } });
    plan.st.unshift({ w: 0, s: 5, mv: plan.st[0].mv, n: t('pReady'), nx: plan.st[0].n, lb: '' });
    P = { plan: plan, i: 0, left: 0, end: 0, paused: false, t0: Date.now(), work: 0, iv: 0, last: -1 };
    var p = $('xply'); if (!p) { p = document.createElement('div'); p.id = 'xply'; document.body.appendChild(p); p.addEventListener('click', plClick); try { history.pushState({ xply: 1 }, ''); } catch (e) {} }
    keepAwake(true); beep(660, 120); goStep(0);
    P.iv = setInterval(tick, 250);
  }
  function goStep(i) {
    if (!P) return;
    if (i >= P.plan.st.length) { finishPlayer(); return; }
    P.i = Math.max(0, i); var s = P.plan.st[P.i]; P.left = s.s * 1000; P.end = Date.now() + P.left; P.last = -1; drawStep(); if (P.i > 0) { buzz(s.w ? 180 : 80); beep(s.w ? 880 : 520, 160); }
  }
  function drawStep() {
    var p = $('xply'), s = P.plan.st[P.i], n = P.plan.st.length; if (!p) return;
    p.className = s.w ? '' : 'rest';
    p.innerHTML = '<div class="in"><div class="tp"><button type="button" class="ghost" data-p="x" aria-label="close">✕</button><div class="pb"><i style="width:' + Math.round(P.i / n * 100) + '%"></i></div><b>' + (P.i + 1) + '/' + n + '</b></div>' +
      '<div class="big"></div><h2>' + esc(s.n) + '</h2>' + (s.lb ? '<div class="lb">' + esc(s.lb) + '</div>' : '') +
      '<div class="tm" id="xplt">' + (s.s ? fmtS(Math.ceil(P.left / 1000)) : esc(s.r)) + '</div>' +
      (s.nx ? '<div class="nx">' + t('pNext', esc(s.nx)) + '</div>' : '') + (s.how && s.w ? '<div class="hw">' + esc(s.how) + '</div>' : '') +
      '<div class="ct"><button type="button" class="ghost" data-p="prev" aria-label="previous">⏮</button>' +
      (s.s ? '<button type="button" class="ghost" data-p="pause" aria-label="pause">' + (P.paused ? '▶' : '⏸') + '</button>' : '<button type="button" class="dn" data-p="next">' + t('pDone') + '</button>') +
      '<button type="button" class="ghost" data-p="next" aria-label="next">⏭</button></div></div>';
    if (self.MOVES) p.querySelector('.big').appendChild(self.MOVES.el(s.mv));
  }
  var fmtS = function (sec) { return sec >= 60 ? Math.floor(sec / 60) + ':' + pad(sec % 60) : String(sec); };
  function tick() {
    if (!P || P.paused) return;
    var s = P.plan.st[P.i]; if (s.w) P.work += 250;
    if (!s.s) return;
    P.left = Math.max(0, P.end - Date.now());
    var sec = Math.ceil(P.left / 1000), el = $('xplt'); if (el) el.textContent = fmtS(sec);
    if (sec !== P.last) { if (sec <= 3 && sec > 0) beep(740, 90); P.last = sec; }
    if (P.left <= 0) goStep(P.i + 1);
  }
  function plClick(e) {
    var b = e.target.closest('button'); if (!b || !P) return;
    var a = b.dataset.p;
    if (a === 'x') { if (P.i > 2 && P.i < P.plan.st.length - 1 && !confirm(t('pStop'))) return; closePlayer(); }
    if (a === 'next') goStep(P.i + 1);
    if (a === 'prev') { var j = P.i - 1; while (j > 0 && !P.plan.st[j].w) j--; goStep(j); }
    if (a === 'pause') { if (P.paused) { P.paused = false; P.end = Date.now() + P.left; } else { P.paused = true; P.left = Math.max(0, P.end - Date.now()); } drawStep(); }
    if (a === 'log') { var m = Math.max(1, Math.round((Date.now() - P.t0) / 60000)), k = Math.round(P.plan.met * kgNow() * m / 60); if (logEx(P.plan.name, P.plan.a, m, k)) { if (P.plan.tick) { var dk = dstr(new Date()), T = ticks(dk); T.logged = 1; saveTicks(dk, T); } b.disabled = true; b.textContent = t('already'); } }
  }
  function finishPlayer() {
    clearInterval(P.iv); keepAwake(false); beep(990, 400); buzz(400);
    var p = $('xply'), m = Math.max(1, Math.round((Date.now() - P.t0) / 60000)); if (!p) return;
    p.className = '';
    p.innerHTML = '<div class="in" style="text-align:center"><div class="big"></div><h2>' + t('pEnd', m) + '</h2><div class="sub">' + esc(P.plan.name) + '</div>' +
      '<div class="ct" style="flex-direction:column"><button type="button" data-p="log">' + t('pLog') + '</button><button type="button" class="ghost" data-p="x">' + t('pClose') + '</button></div></div>';
    if (self.MOVES) p.querySelector('.big').appendChild(self.MOVES.el('jj'));
  }
  function stopPlayer() { if (P) clearInterval(P.iv); P = null; keepAwake(false); var p = $('xply'); if (p) p.remove(); if ($('xgym')) show(); }
  function closePlayer() { if (history.state && history.state.xply) history.back(); else stopPlayer(); }

  self.GYM = { open: function () { if (!ready) { load(['moves.js', 'photos1.js', 'gymdata.js', 'yoga.js', 'gymtips.js'], function () { ready = !!(self.GYMD && self.GYMY); D = self.GYMD; Yg = self.GYMY; if (ready) self.GYM.open(); }); return; } tab = 0; day = dow(new Date()); show(); } };

  // ---------- Home card ----------
  function renderHome() {
    var host = $('v-home'); if (!host || !ctx() || !ready) return;
    var c = $('xgymh');
    if (!c) {
      c = document.createElement('div'); c.className = 'card'; c.id = 'xgymh'; host.appendChild(c);
      c.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; self.GYM.open(); if (b.dataset.go) { tab = +b.dataset.go; show(); } });
    }
    var o = opt(), id = wid(o, dow(new Date())), w = D.W[id], es = w[1] === 'r' ? null : est(o, id), tk = ticks(dstr(new Date())), first = w[2][0] ? w[2][0][0] : 'corpse';
    var h = '<h2>' + t('homeT') + '</h2><div class="gb"><i class="mvb" data-mv="' + first + '"></i><div>' + t('todayIs', esc(L(w[0]))) +
      (es ? '<div class="sub">' + t('about', w[2].length, es.min, es.kcal) + '</div>' : '<div class="sub">' + t('restT') + '</div>') + (tk.logged ? '<div style="color:#16a34a;font-weight:700">' + t('already') + '</div>' : '') + '</div></div>' +
      '<button type="button" style="width:100%;margin-top:10px">' + t('open') + '</button><div class="row"><button type="button" class="ghost" data-go="1">' + t('tabs')[1] + '</button><button type="button" class="ghost" data-go="2">' + t('tabs')[2] + '</button><button type="button" class="ghost" data-go="4">' + t('tabs')[4] + '</button></div>';
    if (c.dataset.h !== h) { c.dataset.h = h; c.innerHTML = h; if (self.MOVES) self.MOVES.fill(c); }
  }
  var tm = 0;
  function later() { clearTimeout(tm); tm = setTimeout(function () { renderHome(); if (self.XTRA3) self.XTRA3.arrange(); }, 380); }
  window.addEventListener('wt-data', later);
  if (self.I18N && self.I18N.on) self.I18N.on(function () { setTimeout(function () { if ($('xgymh')) $('xgymh').dataset.h = ''; renderHome(); if ($('xgym')) show(); }, 100); });
  load(['moves.js', 'photos1.js', 'gymdata.js', 'yoga.js', 'gymtips.js'], function () { D = self.GYMD; Yg = self.GYMY; ready = !!(D && Yg); later(); });
})();
