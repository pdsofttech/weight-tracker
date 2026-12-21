// Diet Planner: a full page that builds a day or week of veg meals from the app's healthy recipes,
// sized to the person's daily calories and protein for weight loss. Loaded by extra2.js.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var lang = function () { return (self.I18N && self.I18N.lang) || 'gu'; };
  var li = function () { return Math.max(0, ['en', 'hi', 'gu'].indexOf(lang())); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var dstr = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var fmt = function (n) { return Math.round(n).toLocaleString((self.I18N && self.I18N.loc) || 'en-IN'); };
  var ctx = function () { return self.__xctx || null; };
  var flash = function (m) { var c = ctx(); if (c && c.flash) c.flash(m); };

  var S = {
    title: ['Diet Planner', 'डाइट प्लानर', 'ડાયટ પ્લાનર'],
    sub: ['Plan your meals for weight loss — right calories and protein for you.', 'वज़न घटाने के लिए आपका खाना — आपके हिसाब से कैलोरी और प्रोटीन।', 'વજન ઘટાડવા માટે તમારું જમવાનું — તમારા પ્રમાણે calories અને protein.'],
    today: ['Today · {0}', 'आज · {0}', 'આજે · {0}'],
    prefs: ['My details', 'मेरी जानकारी', 'મારી વિગત'], edit: ['Edit', 'बदलें', 'બદલો'],
    male: ['Male', 'पुरुष', 'પુરુષ'], female: ['Female', 'महिला', 'સ્ત્રી'], years: ['{0} years', '{0} साल', '{0} વર્ષ'],
    gLose: ['Weight loss', 'वज़न घटाना', 'વજન ઘટાડવું'], gKeep: ['Keep weight', 'वज़न बनाए रखना', 'વજન જાળવવું'],
    needs: ['Your daily need', 'आपकी रोज़ की ज़रूरत', 'તમારી રોજની જરૂર'],
    kcal: ['{0} kcal', '{0} kcal', '{0} kcal'], prot: ['{0} g protein', '{0} g प्रोटीन', '{0} g પ્રોટીન'],
    needsSub: ['Calories set for safe weight loss; protein 1 g per kg body weight to keep muscles while losing fat.', 'सुरक्षित वज़न घटाने के लिए कैलोरी; फैट घटाते हुए मसल्स बचाने के लिए हर kg पर 1 g प्रोटीन।', 'સલામત રીતે વજન ઘટાડવા માટેની calories; ચરબી ઘટે ત્યારે સ્નાયુ સાચવવા દર kg એ 1 g પ્રોટીન.'],
    noProfile: ['Add your height and age in the Me tab for exact numbers.', 'सही आँकड़ों के लिए Me टैब में ऊँचाई और उम्र लिखें।', 'સાચા આંકડા માટે હું ટેબમાં ઊંચાઈ અને ઉંમર લખો.'],
    protL: ['protein', 'प्रोटीन', 'પ્રોટીન'],
    custom: ['Customize', 'अपने हिसाब से', 'તમારા પ્રમાણે'],
    cuisine: ['Cuisine', 'खाने का प्रकार', 'ખાવાનો પ્રકાર'],
    cu: [['Gujarati', 'North Indian', 'South Indian', 'Mixed'], ['गुजराती', 'उत्तर भारतीय', 'दक्षिण भारतीय', 'मिक्स'], ['ગુજરાતી', 'ઉત્તર ભારતીય', 'દક્ષિણ ભારતીય', 'મિક્સ']],
    meals: ['Number of meals', 'कितनी बार खाना', 'કેટલી વાર જમવું'],
    dur: ['Plan for', 'प्लान', 'પ્લાન'], day: ['Day', 'दिन', 'દિવસ'], week: ['Week', 'हफ़्ता', 'અઠવાડિયું'],
    get: ['Get my diet plan', 'मेरा डाइट प्लान बनाएँ', 'મારો ડાયટ પ્લાન બનાવો'],
    a1: ['Understanding your goal — {0} kcal, {1} g protein', 'आपका लक्ष्य समझ रहे हैं — {0} kcal, {1} g प्रोटीन', 'તમારું લક્ષ્ય સમજી રહ્યા છીએ — {0} kcal, {1} g પ્રોટીન'],
    a2: ['Choosing healthy {0} meals', 'हेल्दी {0} खाना चुन रहे हैं', 'હેલ્ધી {0} ભોજન પસંદ કરી રહ્યા છીએ'],
    a3: ['Balancing calories and protein for every meal', 'हर खाने में कैलोरी और प्रोटीन संतुलित कर रहे हैं', 'દરેક ભોજનમાં calories અને protein સંતુલિત કરી રહ્યા છીએ'],
    making: ['Making your plan…', 'आपका प्लान बन रहा है…', 'તમારો પ્લાન બની રહ્યો છે…'],
    ready: ['Your plan is ready — just follow it! 💪', 'आपका प्लान तैयार है — बस इसे फॉलो करें! 💪', 'તમારો પ્લાન તૈયાર છે — બસ એને અનુસરો! 💪'],
    readySub: ['We did the planning, you focus on eating well. Tap a dish to see how to make it.', 'प्लानिंग हमने कर दी, आप अच्छे से खाने पर ध्यान दें। बनाने का तरीका देखने के लिए डिश दबाएँ।', 'પ્લાનિંગ અમે કરી દીધું, તમે સારું જમવા પર ધ્યાન આપો. બનાવવાની રીત જોવા ડિશ દબાવો.'],
    total: ['Day total', 'दिन का कुल', 'દિવસનું કુલ'], of: ['of {0}', '{0} में से', '{0} માંથી'],
    swap: ['🔄 Swap', '🔄 बदलें', '🔄 બદલો'], add: ['＋ Add to today', '＋ आज में जोड़ें', '＋ આજમાં ઉમેરો'],
    added: ['{0} added to today’s food ✅', '{0} आज के खाने में जुड़ा ✅', '{0} આજના ખાવામાં ઉમેરાયું ✅'],
    save: ['💾 Save plan', '💾 प्लान सेव करें', '💾 પ્લાન સેવ કરો'], saved: ['Plan saved ✅ It shows on Home every day.', 'प्लान सेव ✅ यह रोज़ Home पर दिखेगा।', 'પ્લાન સેવ ✅ એ રોજ હોમ પર દેખાશે.'],
    again: ['New plan', 'नया प्लान', 'નવો પ્લાન'], back: ['Back', 'वापस', 'પાછા'],
    ing: ['Ingredients', 'सामग्री', 'સામગ્રી'], min: ['{0} min', '{0} मिनट', '{0} મિનિટ'],
    slots: { early: ['Early morning', 'सुबह जल्दी', 'વહેલી સવાર'], b: ['Breakfast', 'नाश्ता', 'સવારનો નાસ્તો'], mid: ['Mid-morning', 'दोपहर से पहले', 'બપોર પહેલાં'], l: ['Lunch', 'दोपहर का खाना', 'બપોરનું જમવાનું'], s: ['Evening snack', 'शाम का नाश्ता', 'સાંજનો નાસ્તો'], d: ['Dinner', 'रात का खाना', 'રાતનું જમવાનું'] },
    homeT: ['🥗 Today’s diet plan', '🥗 आज का डाइट प्लान', '🥗 આજનો ડાયટ પ્લાન'], homeNone: ['🥗 Diet Planner', '🥗 डाइट प्लानर', '🥗 ડાયટ પ્લાનર'],
    homeSub: ['Get a meal plan made for your calories and protein.', 'अपनी कैलोरी और प्रोटीन के हिसाब से मील प्लान बनाएँ।', 'તમારી calories અને protein પ્રમાણે મીલ પ્લાન બનાવો.'],
    open: ['Open plan', 'प्लान खोलें', 'પ્લાન ખોલો'], make: ['Make my plan', 'मेरा प्लान बनाएँ', 'મારો પ્લાન બનાવો'],
    tip: ['Drink 2–3 litres of water, eat slowly, and stop at 80% full.', '2–3 लीटर पानी पिएँ, धीरे खाएँ, और 80% पेट भरने पर रुकें।', '2–3 લિટર પાણી પીઓ, ધીમે જમો, અને 80% પેટ ભરાય ત્યારે અટકો.'],
    days: [['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'], ['સોમ', 'મંગળ', 'બુધ', 'ગુરુ', 'શુક્ર', 'શનિ', 'રવિ']]
  };
  function t(k) { var a = S[k], s = a[li()] || a[0], args = arguments; return typeof s === 'string' ? s.replace(/\{(\d)\}/g, function (m, i) { return args[+i + 1]; }) : s; }
  function sl(k) { var a = S.slots[k]; return a[li()] || a[0]; }

  // Recipe role (b breakfast, m dal/sabzi, d one-pot dinner, s snack/soup/salad) and cuisine (g Gujarati, n North, s South, x any), by recipe position.
  var ROLE = 'bsbsbsmssmbbssbdmmsb-sbbmsmsbm' + 'mbbbdmmbbssmbbssssmbmsmdssbsmmsbmb';
  var CUIS = 'nxgxxxnxgggsnxxgggxggxxsgxxxxggnxsggnggnnnssxgxxxgnxxxxssxngnggx';
  var RP = [7, 7, 5, 2, 6, 3, 9, 3, 3, 7, 6, 5, 8, 3, 6, 9, 3, 2, 2, 3, 3, 1, 9, 5, 2, 3, 12, 2, 5, 4, 10, 7, 7, 5, 9, 11, 8, 9, 7, 18, 10, 11, 6, 9, 9, 4, 4, 2, 4, 3, 10, 16, 15, 5, 3, 6, 11, 7, 13, 4, 10, 6, 10, 10];
  // Simple sides: [en, hi, gu, unit en, unit hi, unit gu, kcal, protein]
  var SD = {
    roti: ['Phulka', 'फुलका', 'ફુલકા રોટલી', '1 pc', '1 नग', '1 નંગ', 70, 2.5],
    rotla: ['Bajra rotla', 'बाजरे की रोटी', 'બાજરીનો રોટલો', '1 pc', '1 नग', '1 નંગ', 130, 3.5],
    rice: ['Rice', 'चावल', 'ભાત', '½ bowl', '½ कटोरी', '½ વાટકી', 100, 2],
    curd: ['Curd', 'दही', 'દહીં', '1 bowl', '1 कटोरी', '1 વાટકી', 60, 3.5],
    salad: ['Green salad', 'हरी सलाद', 'લીલું સલાડ', '1 bowl', '1 कटोरी', '1 વાટકી', 40, 1.5],
    fruit: ['1 fruit (apple / orange / guava)', '1 फल (सेब / संतरा / अमरूद)', '1 ફળ (સફરજન / સંતરું / જામફળ)', '1 pc', '1 नग', '1 નંગ', 70, 1],
    chaas: ['Buttermilk', 'छाछ', 'છાશ', '1 glass', '1 गिलास', '1 ગ્લાસ', 40, 2.5],
    milk: ['Toned milk', 'टोन्ड दूध', 'ટોન્ડ દૂધ', '1 glass', '1 गिलास', '1 ગ્લાસ', 120, 6.5],
    almonds: ['Soaked almonds', 'भीगे बादाम', 'પલાળેલી બદામ', '5 pcs', '5 नग', '5 નંગ', 35, 1.3],
    lemon: ['Warm lemon water', 'गुनगुना नींबू पानी', 'હૂંફાળું લીંબુ પાણી', '1 glass', '1 गिलास', '1 ગ્લાસ', 6, 0],
    chana: ['Roasted chana', 'भुने चने', 'શેકેલા ચણા', '30 g', '30 ग्राम', '30 ગ્રામ', 110, 6],
    sprouts: ['Sprouted moong', 'अंकुरित मूँग', 'ફણગાવેલા મગ', '1 bowl', '1 कटोरी', '1 વાટકી', 100, 7],
    paneer: ['Paneer', 'पनीर', 'પનીર', '50 g', '50 ग्राम', '50 ગ્રામ', 130, 9]
  };
  var SPLIT = { early: 0.05, b: 0.22, mid: 0.08, l: 0.32, s: 0.10, d: 0.23 };
  var SLOTS = { 1: ['l'], 2: ['l', 'd'], 3: ['b', 'l', 'd'], 4: ['b', 'l', 's', 'd'], 5: ['b', 'mid', 'l', 's', 'd'], 6: ['early', 'b', 'mid', 'l', 's', 'd'] };
  var ICON = { early: '🌅', b: '🍳', mid: '🍎', l: '🍛', s: '🥗', d: '🍲' };
  var CU_KEY = ['g', 'n', 's', 'x'];

  function rnd(seed) { var x = seed % 2147483647; if (x <= 0) x += 2147483646; return function () { x = x * 16807 % 2147483647; return (x - 1) / 2147483646; }; }
  function side(k, q) { var s = SD[k], i = li(); return { n: s[i], u: s[3 + i], k: s[6] * (q || 1), p: s[7] * (q || 1), q: q || 1, side: k }; }
  function recipe(i) { var r = self.GU.recipes[i]; return { n: r[0], u: r[2], k: r[1], p: RP[i] || 4, q: 1, r: i }; }

  function needs() {
    var c = ctx() || {}, w = c.weights || [], cur = (c.cur && c.cur.w) || (w.length ? w[w.length - 1].w : 0) || 60;
    return { kcal: Math.round(c.kcalTarget || 1500), prot: Math.round(cur * 1.0), w: cur };
  }

  // Build one day of meals.
  function buildDay(o, dayIdx) {
    var R = (self.GU && self.GU.recipes) || [], N = needs(), slots = SLOTS[o.meals] || SLOTS[3];
    var cu = CU_KEY[o.cu] || 'x', pool = { b: [], m: [], d: [], s: [] };
    R.forEach(function (r, i) {
      var role = ROLE.charAt(i), c = CUIS.charAt(i) || 'x';
      if (!pool[role]) return;
      if (cu === 'x' || c === cu || c === 'x') pool[role].push(i);
    });
    ['b', 'm', 'd', 's'].forEach(function (k) { if (!pool[k].length) R.forEach(function (r, i) { if (ROLE.charAt(i) === k) pool[k].push(i); }); });
    var sw = (o.swaps || {}), wsum = slots.reduce(function (a, k) { return a + SPLIT[k]; }, 0), used = {};
    var meals = slots.map(function (k, si) {
      var g = rnd(o.seed * 97 + dayIdx * 1013 + si * 31 + (sw[dayIdx + '-' + k] || 0) * 7919 + 11);
      var pick = function (arr) { for (var n = 0; n < 25; n++) { var i = arr[Math.floor(g() * arr.length)]; if (!used[i]) { used[i] = 1; return i; } } return arr[Math.floor(g() * arr.length)]; };
      var target = N.kcal * SPLIT[k] / wsum, items = [];
      var sum = function () { return items.reduce(function (a, x) { return a + x.k; }, 0); };
      if (k === 'early') { items.push(side('lemon'), side('almonds')); }
      else if (k === 'mid') { items.push(side(g() < 0.5 ? 'fruit' : 'chaas')); }
      else if (k === 'b') { items.push(recipe(pick(pool.b))); if (target - sum() > 90) items.push(side(g() < 0.5 ? 'milk' : 'fruit')); }
      else if (k === 's') { items.push(recipe(pick(pool.s))); if (target - sum() > 90) items.push(side('chana')); }
      else if (k === 'l') {
        items.push(recipe(pick(pool.m)));
        if (cu === 'g' && g() < 0.6) items.push(recipe(pick(pool.m)));
        items.push(side('salad'));
        if (cu === 'g' || cu === 's' || g() < 0.4) items.push(side('rice'));
        var rq = Math.max(1, Math.min(4, Math.round((target - sum() - 60) / 70)));
        items.push(side('roti', rq)); if (target - sum() > 50) items.push(side('curd'));
      } else if (k === 'd') {
        var onePot = g() < 0.45;
        items.push(recipe(pick(onePot ? pool.d : pool.m)));
        if (!onePot) { var dq = Math.max(1, Math.min(3, Math.round((target - sum() - 40) / 70))); items.push(cu === 'g' && g() < 0.4 ? side('rotla', Math.max(1, Math.round(dq / 2))) : side('roti', dq)); }
        items.push(side(onePot ? 'curd' : 'salad'));
      }
      return { slot: k, items: items };
    });
    // more protein where there is room
    var tot = function (f) { return meals.reduce(function (a, m) { return a + m.items.reduce(function (b, x) { return b + x[f]; }, 0); }, 0); };
    var boosters = ['sprouts', 'paneer', 'curd', 'chana'], bi = 0;
    while (tot('p') < N.prot * 0.9 && bi < 3) {
      var m = meals.filter(function (x) { return x.slot !== 'early'; })[bi % Math.max(1, meals.length - (slots[0] === 'early' ? 1 : 0))] || meals[0];
      var add = side(boosters[(dayIdx + bi) % boosters.length]);
      // make room: one roti less if the day would go far over
      if (tot('k') + add.k > N.kcal * 1.08) {
        meals.some(function (mm) { return mm.items.some(function (x) { if (x.side === 'roti' && x.q > 1) { x.q--; x.k -= 70; x.p -= 2.5; return true; } return false; }); });
      }
      m.items.push(add); bi++;
    }
    // fill up to about the day's calories with phulka / rotla at lunch and dinner
    for (var f = 0; f < 4 && tot('k') < N.kcal * 0.93; f++) {
      var rr = null; meals.forEach(function (mm) { if (mm.slot === 'l' || mm.slot === 'd') mm.items.forEach(function (x) { if ((x.side === 'roti' || x.side === 'rotla') && x.q < 4 && (!rr || x.q < rr.q)) rr = x; }); });
      if (!rr) { var lm = meals.filter(function (mm) { return mm.slot === 'l' || mm.slot === 'd'; })[0]; if (!lm) break; rr = side('roti', 0); rr.q = 0; rr.k = 0; rr.p = 0; lm.items.push(rr); }
      var one = SD[rr.side]; rr.q++; rr.k += one[6]; rr.p += one[7];
    }
    return { meals: meals, kcal: tot('k'), prot: tot('p') };
  }
  function buildPlan(o) { var n = o.dur === 'week' ? 7 : 1, out = []; for (var d = 0; d < n; d++) out.push(buildDay(o, d)); return out; }

  // ---------- page ----------
  var css = document.createElement('style');
  css.textContent =
    '#xdp{position:fixed;inset:0;z-index:9000;background:var(--bg,#faf7f5);overflow:auto;-webkit-overflow-scrolling:touch}#xdp .in{max-width:620px;margin:0 auto;padding:14px 16px 40px}' +
    '#xdp .top{display:flex;align-items:center;gap:12px;position:sticky;top:0;background:var(--bg,#faf7f5);padding:8px 0;z-index:2}#xdp .top button{min-height:42px;width:42px;padding:0;border-radius:12px;font-size:20px}' +
    '#xdp .hero{display:flex;gap:14px;align-items:center;margin:6px 0 14px}#xdp .hero .ic{width:64px;height:64px;border-radius:18px;display:grid;place-items:center;font-size:34px;background:linear-gradient(135deg,#FDBA74,#F97316)}' +
    '#xdp h1{margin:0;font:800 26px Manrope,Inter,sans-serif;background:linear-gradient(90deg,#F97316,#E11D48);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#xdp .card{margin:12px 0}#xdp .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}#xdp .chips span{background:var(--soft,#f3f3f3);border-radius:999px;padding:6px 11px;font-size:13px}' +
    '#xdp .need{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}#xdp .need div{border-radius:16px;padding:12px;color:#fff;background:linear-gradient(135deg,#F97316,#E11D48)}#xdp .need div+div{background:linear-gradient(135deg,#22c55e,#15803d)}' +
    '#xdp .need b{display:block;font:800 24px Manrope,Inter,sans-serif}#xdp label.l{display:block;font-weight:800;margin:14px 0 8px}' +
    '#xdp .seg{display:flex;gap:6px;flex-wrap:wrap}#xdp .seg button{flex:1;min-width:46px;min-height:44px;padding:0 10px;border-radius:12px}#xdp .seg button[aria-pressed="false"]{background:var(--soft,#f3f3f3);color:var(--ink,#222);border-color:transparent}' +
    '#xdp .go{width:100%;min-height:54px;font-size:17px;margin-top:18px;border-radius:16px}' +
    '#xdp .an{min-height:70vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}#xdp .ring{width:150px;height:150px;border-radius:50%;display:grid;place-items:center;font-size:52px;' +
    'background:conic-gradient(#F97316 var(--a,0deg),var(--line,#eee) 0);transition:--a .3s;position:relative}#xdp .ring::after{content:"";position:absolute;inset:12px;border-radius:50%;background:var(--bg,#faf7f5)}#xdp .ring span{position:relative;z-index:1}' +
    '#xdp .an h2{font:800 22px Manrope,Inter,sans-serif;margin:22px 0 14px}#xdp .steps{width:100%;max-width:460px}#xdp .steps div{display:flex;justify-content:space-between;gap:10px;align-items:center;text-align:left;background:var(--card,#fff);border-radius:16px;padding:14px 16px;margin:8px 0;box-shadow:0 4px 14px rgba(0,0,0,.06);opacity:0;transform:translateY(8px);transition:all .4s}' +
    '#xdp .steps div.on{opacity:1;transform:none}#xdp .steps i{font-style:normal;color:#16a34a;font-size:20px;opacity:0;transition:opacity .3s}#xdp .steps div.ok i{opacity:1}' +
    '#xdp .sum{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}#xdp .sum>div{background:var(--card,#fff);border-radius:16px;padding:12px;box-shadow:0 2px 10px rgba(0,0,0,.05)}#xdp .sum b{font:800 22px Manrope,Inter,sans-serif}' +
    '#xdp .pbar{height:8px;border-radius:9px;background:var(--line,#eee);margin-top:8px;overflow:hidden}#xdp .pbar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#F97316,#E11D48)}#xdp .sum>div+div .pbar i{background:linear-gradient(90deg,#22c55e,#16a34a)}' +
    '#xdp .tl{position:relative;margin-top:6px}#xdp .meal{display:grid;grid-template-columns:46px 1fr;gap:10px;margin:12px 0}#xdp .meal .dot{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-size:22px;background:var(--card,#fff);box-shadow:0 2px 10px rgba(0,0,0,.07)}' +
    '#xdp .mc{background:var(--card,#fff);border-radius:18px;padding:12px 14px;box-shadow:0 2px 12px rgba(0,0,0,.05)}#xdp .mc h3{margin:0 0 6px;font:800 16px Manrope,Inter,sans-serif;display:flex;justify-content:space-between;gap:8px}#xdp .mc h3 span{font:600 13px Inter,sans-serif;color:var(--mute,#777)}' +
    '#xdp .it{border-top:1px solid var(--line,#eee);padding:8px 0}#xdp .it:first-of-type{border-top:0}#xdp .it summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:10px}#xdp .it summary::-webkit-details-marker{display:none}' +
    '#xdp .it small{color:var(--mute,#777)}#xdp .it ol{margin:8px 0 0;padding-left:20px;line-height:1.55;font-size:14px}#xdp .row{display:flex;gap:8px;margin-top:8px}#xdp .row button{flex:1;min-height:38px;font-size:14px;border-radius:12px}' +
    '#xdp .tabs{display:flex;gap:6px;overflow:auto;margin:8px 0}#xdp .tabs button{min-height:38px;padding:0 14px;border-radius:999px;flex:none}#xdp .tabs button[aria-pressed="false"]{background:var(--soft,#f3f3f3);color:var(--ink,#222);border-color:transparent}' +
    '#xdp .foot{display:flex;gap:10px;margin-top:18px}#xdp .foot button{flex:1;min-height:52px;border-radius:16px}#xdp .tipx{background:#fff7ed;color:#9a3412;border-radius:14px;padding:10px 12px;font-size:14px;margin-top:12px}' +
    '#xdph ul{margin:8px 0 0;padding-left:18px;line-height:1.7}#xdph li span{color:var(--mute,#777);font-size:13px}';
  document.head.appendChild(css);

  var opt = null, plan = null, day = 0;
  function saved() { var c = ctx(); return (c && c.settings && c.settings.dietPlan) || null; }
  function defaults() {
    var sp = saved(); if (sp) return { cu: sp.cu, meals: sp.meals, dur: sp.dur, seed: sp.seed, swaps: sp.swaps || {} };
    return { cu: lang() === 'gu' ? 0 : 3, meals: 3, dur: 'day', seed: Math.floor(Math.random() * 1e6), swaps: {} };
  }
  function page() {
    var p = $('xdp'); if (!p) { p = document.createElement('div'); p.id = 'xdp'; document.body.appendChild(p); p.addEventListener('click', onClick); try { history.pushState({ xdp: 1 }, ''); } catch (e) {} }
    document.documentElement.style.overflow = 'hidden'; return p;
  }
  function shut() { var p = $('xdp'); if (p) p.remove(); document.documentElement.style.overflow = ''; renderHome(); }
  function close() { if (history.state && history.state.xdp) history.back(); else shut(); }
  // phone Back button closes the planner
  window.addEventListener('popstate', function () { if ($('xdp')) shut(); });
  function top() { return '<div class="top"><button type="button" class="ghost" data-a="close" aria-label="' + t('back') + '">←</button></div>'; }

  function showForm() {
    opt = opt || defaults();
    var c = ctx() || {}, pr = (c.settings && c.settings.profile) || {}, gl = (c.settings && c.settings.goal) || {}, N = needs();
    var dt = new Date().toLocaleDateString((self.I18N && self.I18N.loc) || 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    var chips = [];
    if (pr.sex) chips.push('👤 ' + (pr.sex === 'f' ? t('female') : t('male')));
    if (pr.age) chips.push('📅 ' + t('years', pr.age));
    chips.push('⚖️ ' + N.w.toFixed(1) + ' kg');
    chips.push('🎯 ' + ((gl.mode || 'lose') === 'lose' ? t('gLose') + (gl.target ? ' → ' + gl.target + ' kg' : '') : t('gKeep')));
    page().innerHTML = '<div class="in">' + top() +
      '<div class="hero"><div class="ic">🥗</div><div><h1>' + t('title') + '</h1><div class="sub">' + t('sub') + '</div></div></div>' +
      '<b>' + t('today', dt) + '</b>' +
      '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b>' + t('prefs') + '</b><button type="button" class="ghost" data-a="edit" style="min-height:34px;padding:0 12px">✏️ ' + t('edit') + '</button></div>' +
      '<div class="chips">' + chips.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
      '<b style="display:block;margin-top:14px">' + t('needs') + '</b><div class="need"><div>🔥<b>' + fmt(N.kcal) + '</b>kcal</div><div>💪<b>' + N.prot + ' g</b>' + t('protL') + '</div></div>' +
      '<div class="sub" style="margin-top:8px">' + t('needsSub') + (pr.height ? '' : '<br><b>' + t('noProfile') + '</b>') + '</div></div>' +
      '<div class="card"><b>' + t('custom') + '</b>' +
      '<label class="l">' + t('cuisine') + '</label><div class="seg">' + t('cu').map(function (n, i) { return '<button type="button" data-cu="' + i + '" aria-pressed="' + (opt.cu === i) + '">' + esc(n) + '</button>'; }).join('') + '</div>' +
      '<label class="l">' + t('meals') + '</label><div class="seg">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<button type="button" data-ml="' + n + '" aria-pressed="' + (opt.meals === n) + '">' + n + '</button>'; }).join('') + '</div>' +
      '<div class="sub" style="margin-top:6px">' + (SLOTS[opt.meals] || []).map(sl).join(' · ') + '</div>' +
      '<label class="l">' + t('dur') + '</label><div class="seg"><button type="button" data-du="day" aria-pressed="' + (opt.dur === 'day') + '">' + t('day') + '</button><button type="button" data-du="week" aria-pressed="' + (opt.dur === 'week') + '">' + t('week') + '</button></div>' +
      '</div><button type="button" class="go" data-a="get">✨ ' + t('get') + '</button></div>';
  }

  function analyze() {
    var N = needs(), cuName = t('cu')[opt.cu] || '';
    opt.seed = Math.floor(Math.random() * 1e6); opt.swaps = {};
    var p = page();
    p.innerHTML = '<div class="in"><div class="an"><div class="ring" id="xdpr"><span>🥗</span></div><h2>' + t('making') + '</h2><div class="steps">' +
      [t('a1', fmt(N.kcal), N.prot), t('a2', cuName), t('a3')].map(function (s) { return '<div><span>• ' + esc(s) + '</span><i>✓</i></div>'; }).join('') + '</div></div></div>';
    var steps = p.querySelectorAll('.steps div'), ring = $('xdpr'), k = 0;
    var tick = function () {
      if (!$('xdp')) return;
      if (k < steps.length) { steps[k].classList.add('on'); var kk = k; setTimeout(function () { steps[kk].classList.add('ok'); }, 450); }
      ring.style.background = 'conic-gradient(#F97316 ' + Math.min(360, (k + 1) * 120) + 'deg, var(--line,#eee) 0)';
      k++;
      if (k <= steps.length) setTimeout(tick, 750); else { plan = buildPlan(opt); day = 0; showPlan(); }
    };
    setTimeout(tick, 200);
  }

  function itemHtml(x, mi, ii) {
    var head = '<summary><span><b>' + esc(x.n) + '</b><br><small>' + esc(x.q > 1 && x.side ? x.q + ' × ' + x.u : x.u) + ' · ' + Math.round(x.k) + ' kcal · 💪 ' + Math.round(x.p) + ' g</small></span>' + (x.r != null ? '<span>›</span>' : '') + '</summary>';
    if (x.r == null) return '<div class="it"><details>' + head + '</details></div>';
    var r = self.GU.recipes[x.r];
    return '<div class="it"><details>' + head + '<div class="sub" style="margin-top:6px">⏱ ' + t('min', r[3]) + ' · <b>' + t('ing') + ':</b> ' + esc(r[4]) + '</div><ol>' + r[5].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></details></div>';
  }
  function showPlan() {
    var N = needs(), D = plan[day], dn = t('days');
    var start = new Date(), first = (start.getDay() + 6) % 7;
    var tabs = plan.length > 1 ? '<div class="tabs">' + plan.map(function (x, i) { return '<button type="button" data-dy="' + i + '" aria-pressed="' + (i === day) + '">' + dn[(first + i) % 7] + '</button>'; }).join('') + '</div>' : '';
    var pc = function (a, b) { return Math.min(100, Math.round(a / Math.max(1, b) * 100)); };
    page().innerHTML = '<div class="in">' + top() +
      '<h1 style="font-size:24px">' + t('ready') + '</h1><div class="sub">' + t('readySub') + '</div>' + tabs +
      '<div class="sum"><div>🔥 ' + t('total') + '<br><b>' + fmt(D.kcal) + '</b> kcal <small class="sub">' + t('of', fmt(N.kcal)) + '</small><div class="pbar"><i style="width:' + pc(D.kcal, N.kcal) + '%"></i></div></div>' +
      '<div>💪 ' + t('total') + '<br><b>' + Math.round(D.prot) + ' g</b> <small class="sub">' + t('of', N.prot + ' g') + '</small><div class="pbar"><i style="width:' + pc(D.prot, N.prot) + '%"></i></div></div></div>' +
      '<div class="tl">' + D.meals.map(function (m, mi) {
        var k = m.items.reduce(function (a, x) { return a + x.k; }, 0), p = m.items.reduce(function (a, x) { return a + x.p; }, 0);
        return '<div class="meal"><div class="dot">' + ICON[m.slot] + '</div><div class="mc"><h3>' + sl(m.slot) + '<span>' + Math.round(k) + ' kcal · 💪 ' + Math.round(p) + ' g</span></h3>' +
          m.items.map(function (x, ii) { return itemHtml(x, mi, ii); }).join('') +
          '<div class="row"><button type="button" class="ghost" data-sw="' + m.slot + '">' + t('swap') + '</button><button type="button" class="ghost" data-ad="' + mi + '">' + t('add') + '</button></div></div></div>';
      }).join('') + '</div>' +
      '<div class="tipx">💡 ' + t('tip') + '</div>' +
      '<div class="foot"><button type="button" class="ghost" data-a="form">' + t('again') + '</button><button type="button" data-a="save">' + t('save') + '</button></div></div>';
  }

  function addMeal(mi) {
    var c = ctx(); if (!c || !c.saveDaily) return;
    var k = dstr(new Date()), cur = (c.daily || []).filter(function (x) { return x.d === k; })[0], x = cur ? JSON.parse(JSON.stringify(cur)) : { id: k, d: k };
    x.food = x.food || [];
    plan[day].meals[mi].items.forEach(function (it) { x.food.push({ n: it.n, u: it.side ? it.u : it.u, k: Math.round(it.k / (it.q || 1)), p: Math.round(it.p / (it.q || 1) * 10) / 10, q: it.q || 1 }); });
    c.saveDaily(x); flash(t('added', sl(plan[day].meals[mi].slot)));
  }
  function save() {
    var c = ctx(); if (!c || !c.setSettings) return;
    c.setSettings({ dietPlan: { cu: opt.cu, meals: opt.meals, dur: opt.dur, seed: opt.seed, swaps: opt.swaps, start: dstr(new Date()) } });
    flash(t('saved')); setTimeout(close, 600);
  }
  function onClick(e) {
    var b = e.target.closest('button'); if (!b) return;
    var a = b.dataset.a;
    if (a === 'close') { if (plan && $('xdp').querySelector('.tl')) { plan = null; showForm(); } else close(); return; }
    if (a === 'edit') { shut(); location.hash = '#me'; var f = $('hpf'); if (f) setTimeout(function () { f.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 300); return; }
    if (a === 'get') { analyze(); return; }
    if (a === 'form') { plan = null; showForm(); return; }
    if (a === 'save') { save(); return; }
    if (b.dataset.cu != null) { opt.cu = +b.dataset.cu; showForm(); return; }
    if (b.dataset.ml != null) { opt.meals = +b.dataset.ml; showForm(); return; }
    if (b.dataset.du) { opt.dur = b.dataset.du; showForm(); return; }
    if (b.dataset.dy != null) { day = +b.dataset.dy; showPlan(); return; }
    if (b.dataset.sw) { var key = day + '-' + b.dataset.sw; opt.swaps[key] = (opt.swaps[key] || 0) + 1; plan[day] = buildDay(opt, day); showPlan(); return; }
    if (b.dataset.ad != null) { addMeal(+b.dataset.ad); return; }
  }
  self.DIETPLAN = {
    open: function () { opt = defaults(); var sp = saved(); if (sp) { plan = buildPlan(opt); var d0 = Math.floor((new Date(dstr(new Date()) + 'T12:00') - new Date(sp.start + 'T12:00')) / 864e5); day = plan.length > 1 ? ((d0 % 7) + 7) % 7 : 0; showPlan(); } else { plan = null; showForm(); } },
    form: function () { opt = defaults(); plan = null; showForm(); }
  };

  // ---------- Home and Tips cards ----------
  function renderHome() {
    var food = $('hfood'), c0 = ctx(); if (!food || !c0) return;
    var h = $('xdph');
    if (!h) { h = document.createElement('div'); h.className = 'card'; h.id = 'xdph'; food.parentNode.insertBefore(h, food); h.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) self.DIETPLAN.open(); }); }
    var sp = saved();
    if (!sp) { h.innerHTML = '<h2>' + t('homeNone') + '</h2><div class="sub">' + t('homeSub') + '</div><button type="button" style="width:100%;margin-top:10px">✨ ' + t('make') + '</button>'; return; }
    var o = { cu: sp.cu, meals: sp.meals, dur: sp.dur, seed: sp.seed, swaps: sp.swaps || {} }, P = buildPlan(o);
    var d0 = Math.floor((new Date(dstr(new Date()) + 'T12:00') - new Date(sp.start + 'T12:00')) / 864e5), D = P[P.length > 1 ? ((d0 % 7) + 7) % 7 : 0];
    h.innerHTML = '<h2>' + t('homeT') + '</h2><ul>' + D.meals.map(function (m) { return '<li><b>' + ICON[m.slot] + ' ' + sl(m.slot) + ':</b> ' + esc(m.items.filter(function (x) { return x.side !== 'salad'; }).map(function (x) { return x.n; }).slice(0, 3).join(', ')) + '</li>'; }).join('') + '</ul>' +
      '<div class="sub">🔥 ' + fmt(D.kcal) + ' kcal · 💪 ' + Math.round(D.prot) + ' g</div><button type="button" class="ghost" style="width:100%;margin-top:10px">' + t('open') + ' →</button>';
  }
  function renderTips() {
    var host = $('v-tips'); if (!host) return;
    var old = $('xmp'); if (old) old.hidden = true;
    var c = $('xdpt');
    if (!c) { c = document.createElement('div'); c.className = 'card'; c.id = 'xdpt'; host.insertBefore(c, host.firstChild); c.addEventListener('click', function (e) { if (e.target.closest('button')) self.DIETPLAN.open(); }); }
    c.innerHTML = '<h2>' + t('homeNone') + '</h2><div class="sub">' + t('homeSub') + '</div><button type="button" style="width:100%;margin-top:10px">✨ ' + (saved() ? t('open') : t('make')) + '</button>';
  }
  var tm = 0;
  function onData() { clearTimeout(tm); tm = setTimeout(function () { renderHome(); renderTips(); }, 400); }
  window.addEventListener('wt-data', onData);
  if (self.I18N && self.I18N.on) self.I18N.on(function () { setTimeout(function () { onData(); if ($('xdp')) { if (plan) showPlan(); else showForm(); } }, 80); });
  if (self.__xctx) onData();
})();
