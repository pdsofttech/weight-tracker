// Category layout for the tabs, goal forecast, fasting timer, daily habits, body fat %, before/after photo slider.
// Loaded by dietplan.js. Loads extra4.js (friends challenge + daily quiz).
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var lang = function () { return (self.I18N && self.I18N.lang) || 'gu'; };
  var li = function () { return Math.max(0, ['en', 'hi', 'gu'].indexOf(lang())); };
  var loc = function () { return (self.I18N && self.I18N.loc) || ['en-IN', 'hi-IN', 'gu-IN'][li()]; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var dstr = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var f2 = function (n) { return (Math.round(n * 100) / 100).toFixed(2); };
  var f1 = function (n) { return (Math.round(n * 10) / 10).toFixed(1); };
  var ctx = function () { return self.__xctx || null; };
  var flash = function (m) { var c = ctx(); if (c && c.flash) c.flash(m); };
  var setS = function (o) { var c = ctx(); if (c && c.setSettings) c.setSettings(o); };
  var day0 = function (d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  var dateL = function (d) { return d.toLocaleDateString(loc(), { day: 'numeric', month: 'long', year: 'numeric' }); };
  var timeL = function (d) { return d.toLocaleTimeString(loc(), { hour: 'numeric', minute: '2-digit' }); };

  var S = {
    // categories
    cW: ['⚖️ Weight & goal', '⚖️ वज़न और गोल', '⚖️ વજન અને ગોલ'], cF: ['🍽️ Food & water', '🍽️ खाना और पानी', '🍽️ ખોરાક અને પાણી'],
    cX: ['🏋️ Gym, exercise & sleep', '🏋️ जिम, कसरत और नींद', '🏋️ જિમ, કસરત અને ઊંઘ'], cH: ['🧘 Habits & fasting', '🧘 आदतें और उपवास', '🧘 ટેવો અને ઉપવાસ'],
    cHb: ['✅ Daily habits', '✅ रोज़ की आदतें', '✅ રોજની ટેવો'], cC: ['👥 Friends challenge', '👥 दोस्तों का चैलेंज', '👥 મિત્રો સાથે ચેલેન્જ'],
    cM: ['✨ Motivation & fun', '✨ मोटिवेशन और मज़ा', '✨ મોટિવેશન અને મજા'], cR: ['🍲 Recipes', '🍲 रेसिपी', '🍲 રેસિપી'],
    cJ: ['📈 Weight journey', '📈 वज़न का सफ़र', '📈 વજનની સફર'], cB: ['📏 Body & photos', '📏 शरीर और फ़ोटो', '📏 શરીર અને ફોટા'], cA: ['🏆 Reports & badges', '🏆 रिपोर्ट और बैज', '🏆 રિપોર્ટ અને સિદ્ધિઓ'],
    cD: ['🥗 Diet', '🥗 डाइट', '🥗 ડાયટ'], cT: ['💡 Health tips', '💡 सेहत टिप्स', '💡 સ્વાસ્થ્ય ટિપ્સ'], cFa: ['⏱️ Fasting', '⏱️ उपवास', '⏱️ ઉપવાસ'],
    cP: ['👤 Me & goal', '👤 मैं और गोल', '👤 હું અને ગોલ'], cS: ['⚙️ App settings', '⚙️ ऐप सेटिंग', '⚙️ એપ સેટિંગ'], cK: ['🔒 Account & data', '🔒 अकाउंट और डेटा', '🔒 એકાઉન્ટ અને ડેટા'],
    // forecast
    fcT: ['🎯 When will I reach my goal?', '🎯 गोल कब पूरा होगा?', '🎯 ગોલ ક્યારે પૂરો થશે?'],
    fcNoGoal: ['Set a target weight in Me → My goal to see your goal date.', 'गोल की तारीख देखने के लिए "मैं → मेरा गोल" में टारगेट वज़न डालें।', 'ગોલની તારીખ જોવા "હું → મારો ગોલ" માં target વજન નાખો.'],
    fcMore: ['Add your weight on a few more days (at least 1 week) to see the forecast.', 'अनुमान देखने के लिए कुछ और दिन (कम से कम 1 हफ़्ता) वज़न डालें।', 'અંદાજ જોવા થોડા વધુ દિવસ (ઓછામાં ઓછું 1 અઠવાડિયું) વજન નાખો.'],
    fcDone: ['🎉 Goal reached! Keep it steady now.', '🎉 गोल पूरा! अब इसे बनाए रखें।', '🎉 ગોલ પૂરો! હવે આ જ વજન જાળવી રાખો.'],
    fcEta: ['At this pace you will reach <b>{0} kg</b> by <b>{1}</b>.', 'इसी रफ़्तार से आप <b>{1}</b> तक <b>{0} kg</b> पहुँचेंगे।', 'આ ઝડપે તમે <b>{1}</b> સુધીમાં <b>{0} kg</b> પહોંચશો.'],
    fcPace: ['Your pace: <b>{0} kg / week</b> · {1} kg to go · about {2} weeks', 'आपकी रफ़्तार: <b>{0} kg / हफ़्ता</b> · {1} kg बाकी · लगभग {2} हफ़्ते', 'તમારી ઝડપ: <b>{0} kg / અઠવાડિયું</b> · હજુ {1} kg · આશરે {2} અઠવાડિયાં'],
    fcWrong: ['Your weight is not moving towards the goal yet ({0} kg / week in the last weeks). Small steps: walk after meals, less sugar, no late-night eating.', 'वज़न अभी गोल की तरफ़ नहीं जा रहा ({0} kg / हफ़्ता)। छोटे कदम: खाने के बाद टहलें, चीनी कम, देर रात खाना नहीं।', 'વજન હજુ ગોલ તરફ નથી જતું ({0} kg / અઠવાડિયું). નાનાં પગલાં: જમ્યા પછી ચાલો, ખાંડ ઓછી, મોડી રાત્રે ખાવાનું નહીં.'],
    fcAlt: ['At a healthy {0} kg a week: <b>{1}</b>', 'स्वस्थ {0} kg प्रति हफ़्ते से: <b>{1}</b>', 'દર અઠવાડિયે {0} kg ની સ્વસ્થ ઝડપે: <b>{1}</b>'],
    fcFar: ['more than 2 years', '2 साल से ज़्यादा', '2 વર્ષથી વધુ'],
    fcLeg: ['— your weight · - - forecast · ··· goal', '— आपका वज़न · - - अनुमान · ··· गोल', '— તમારું વજન · - - અંદાજ · ··· ગોલ'],
    // fasting
    faT: ['⏱️ Fasting timer', '⏱️ उपवास टाइमर', '⏱️ ઉપવાસ ટાઇમર'],
    faSub: ['Pick a plan and start when you finish your last meal.', 'प्लान चुनें और आखिरी खाने के बाद शुरू करें।', 'પ્લાન પસંદ કરો અને છેલ્લું જમ્યા પછી શરૂ કરો.'],
    faStart: ['▶ Start fasting', '▶ उपवास शुरू', '▶ ઉપવાસ શરૂ કરો'], faStop: ['⏹ End fast', '⏹ उपवास खत्म', '⏹ ઉપવાસ પૂરો કરો'],
    faOn: ['Fasting · {0} left · ends at {1}', 'उपवास चालू · {0} बाकी · {1} बजे पूरा', 'ઉપવાસ ચાલુ · હજુ {0} · {1} વાગ્યે પૂરો'],
    faDone: ['🎉 {0} hours done! You can eat now.', '🎉 {0} घंटे पूरे! अब खा सकते हैं।', '🎉 {0} કલાક પૂરા! હવે ખાઈ શકો.'],
    faOf: ['of {0} h', '{0} घं. में से', '{0} કલાકમાંથી'], faStarted: ['Started at', 'शुरू किया', 'શરૂ કર્યો'],
    faWeek: ['This week: {0} fasts · longest {1} h · 🔥 {2}-day streak', 'इस हफ़्ते: {0} उपवास · सबसे लंबा {1} घं. · 🔥 {2} दिन लगातार', 'આ અઠવાડિયે: {0} ઉપવાસ · સૌથી લાંબો {1} કલાક · 🔥 {2} દિવસ સતત'],
    faSaved: ['Fast saved: {0} h ✅', 'उपवास सेव: {0} घं. ✅', 'ઉપવાસ સેવ: {0} કલાક ✅'], faAsk: ['End the fast now?', 'अभी उपवास खत्म करें?', 'હમણાં ઉપવાસ પૂરો કરવો છે?'],
    faNT: ['⏱️ Fast complete!', '⏱️ उपवास पूरा!', '⏱️ ઉપવાસ પૂરો!'], faNB: ['{0} hours done. Break it with something light — fruit, chaas or soup.', '{0} घंटे पूरे। हल्का कुछ खाएँ — फल, छाछ या सूप।', '{0} કલાક પૂરા. હળવું કંઈ ખાઓ — ફળ, છાશ કે સૂપ.'],
    faNote: ['🔔 You get a phone alert when it ends (app reminders must be on).', '🔔 खत्म होने पर फ़ोन पर सूचना आएगी (ऐप रिमाइंडर चालू होने चाहिए)।', '🔔 પૂરો થશે ત્યારે ફોનમાં notification આવશે (એપમાં રિમાઇન્ડર ચાલુ હોવા જોઈએ).'],
    // habits
    hbT: ['✅ Daily habits', '✅ रोज़ की आदतें', '✅ રોજની ટેવો'], hbSub: ['Tick what you did today. Small habits make big changes.', 'आज जो किया उस पर ✓ करें। छोटी आदतें बड़ा बदलाव लाती हैं।', 'આજે જે કર્યું એના પર ✓ કરો. નાની ટેવો મોટો ફેરફાર લાવે છે.'],
    hbToday: ['Today {0} / {1} done', 'आज {0} / {1} पूरे', 'આજે {0} / {1} પૂરી'], hbAll: ['🎉 All habits done today — well done!', '🎉 आज की सारी आदतें पूरी — शाबाश!', '🎉 આજની બધી ટેવો પૂરી — શાબાશ!'],
    hbEdit: ['✏️ Choose habits', '✏️ आदतें चुनें', '✏️ ટેવો પસંદ કરો'], hbDoneE: ['Done', 'हो गया', 'થઈ ગયું'],
    hbAdd: ['Add your own habit…', 'अपनी आदत लिखें…', 'તમારી ટેવ લખો…'], hbAddB: ['＋ Add', '＋ जोड़ें', '＋ ઉમેરો'], hbNeed: ['Please log in first.', 'पहले लॉगिन करें।', 'પહેલાં login કરો.'],
    hbDays: ['🔥 {0} days', '🔥 {0} दिन', '🔥 {0} દિવસ'], hbAuto: ['auto', 'अपने आप', 'આપમેળે'],
    H: {
      waterAM: ['Morning: only water first (1–2 glasses)', 'सुबह सबसे पहले सिर्फ़ पानी (1–2 गिलास)', 'સવારે સૌથી પહેલાં ફક્ત પાણી (1–2 ગ્લાસ)'],
      weighin: ['Weighed in the morning', 'सुबह वज़न किया', 'સવારે વજન કર્યું'],
      blackcoffee: ['Black coffee, no sugar', 'बिना चीनी ब्लैक कॉफ़ी', 'ખાંડ વગરની બ્લેક કૉફી પીધી'],
      protlunch: ['Healthy lunch with protein', 'प्रोटीन वाला हेल्दी लंच', 'પ્રોટીનવાળું હેલ્ધી લંચ લીધું'],
      greentea: ['Green tea', 'ग्रीन टी पी', 'ગ્રીન ટી પીધી'],
      lightdinner: ['Light dinner', 'रात का खाना हल्का', 'રાત્રે હળવું જમ્યા'],
      walkfirst: ['Walking first — took my walk', 'वॉक को पहले रखा — टहलने गए', 'ચાલવાને પ્રાથમિકતા — ચાલવા ગયા'],
      steps8k: ['8,000+ steps', '8,000+ कदम', '8,000+ steps ચાલ્યા'],
      workout: ['Did today’s workout / yoga', 'आज का वर्कआउट / योग किया', 'આજનો workout / યોગ કર્યો'],
      deficit: ['Stayed in calorie deficit today', 'आज कैलोरी डेफ़िसिट में रहे', 'આજે calorie deficit માં રહ્યા'],
      water3l: ['3 litres of water', '3 लीटर पानी', '3 લિટર પાણી પીધું'],
      nojunk: ['No junk / outside food', 'जंक / बाहर का खाना नहीं', 'જંક / બહારનું ખાવાનું નહીં'],
      fruitsweet: ['Fruit instead of sweets', 'मिठाई की जगह फल', 'મીઠાઈને બદલે ફળ'],
      sunlight: ['10 min of morning sunlight', 'सुबह 10 मिनट धूप', 'સવારે 10 મિનિટ તડકો'],
      stretch: ['5 min stretching', '5 मिनट स्ट्रेचिंग', '5 મિનિટ stretching'],
      noscreen: ['No phone 30 min before bed', 'सोने से 30 मिनट पहले फ़ोन नहीं', 'સૂતાં પહેલાં 30 મિનિટ ફોન નહીં'],
      nosugar: ['No sugar / sweets', 'चीनी / मिठाई नहीं', 'ખાંડ / મીઠાઈ નહીં'], walkmeal: ['10-min walk after a meal', 'खाने के बाद 10 मिनट टहलना', 'જમ્યા પછી 10 મિનિટ ચાલવું'],
      no8pm: ['Nothing to eat after 8 PM', 'रात 8 बजे के बाद कुछ नहीं खाना', 'રાત્રે 8 પછી કંઈ ન ખાવું'], nofried: ['No fried food', 'तला हुआ नहीं', 'તળેલું નહીં'],
      sleep11: ['Asleep before 11 PM', 'रात 11 से पहले सोना', 'રાત્રે 11 પહેલાં સૂવું'], fruitveg: ['Fruit + salad today', 'आज फल + सलाद', 'આજે ફળ + સલાડ'],
      nocold: ['No cold drink / packet snacks', 'कोल्ड ड्रिंक / पैकेट स्नैक नहीं', 'કોલ્ડ ડ્રિંક / પેકેટ નાસ્તો નહીં'], stairs: ['Took the stairs', 'सीढ़ियाँ चढ़ीं', 'દાદરા ચડ્યા'],
      breathe: ['5 min yoga / deep breathing', '5 मिनट योग / गहरी साँस', '5 મિનિટ યોગ / ઊંડા શ્વાસ'], slow: ['Ate slowly, no phone at meals', 'धीरे खाया, खाने के समय फ़ोन नहीं', 'ધીમે જમ્યા, જમતી વખતે ફોન નહીં']
    },
    // body fat
    bfT: ['🧮 Body fat % (estimate)', '🧮 बॉडी फ़ैट % (अनुमान)', '🧮 શરીરમાં ચરબી % (અંદાજ)'],
    bfNeed: ['Needs your height and sex (Me → Health profile) and a waist measurement above.', 'इसके लिए कद और लिंग (मैं → हेल्थ प्रोफ़ाइल) और ऊपर कमर का माप चाहिए।', 'આ માટે ઊંચાઈ અને જાતિ (હું → હેલ્થ પ્રોફાઇલ) અને ઉપર કમરનું માપ જોઈએ.'],
    bfHip: ['For women it also needs the hip measurement above.', 'महिलाओं के लिए ऊपर हिप का माप भी चाहिए।', 'સ્ત્રીઓ માટે ઉપર હિપનું માપ પણ જોઈએ.'],
    bfNeck: ['Neck (cm)', 'गर्दन (cm)', 'ગરદન (cm)'], bfNeckSub: ['Measure around the neck, just below the Adam’s apple.', 'गले के उभार के ठीक नीचे गर्दन का घेरा नापें।', 'ગળાના હાડકાની બરાબર નીચે ગરદનનો ઘેરાવો માપો.'],
    bfSave: ['Save', 'सेव', 'સેવ'], bfFat: ['Fat {0} kg · Lean {1} kg', 'फ़ैट {0} kg · बाकी (लीन) {1} kg', 'ચરબી {0} kg · બાકીનું (lean) {1} kg'],
    bfHow: ['US Navy method — can differ by ±3–4%. Measure the same way each time.', 'US Navy तरीका — ±3–4% फ़र्क हो सकता है। हर बार एक ही तरह नापें।', 'US Navy રીત — ±3–4% ફરક હોઈ શકે. દર વખતે એક જ રીતે માપો.'],
    bfC: [['Essential', 'Athlete', 'Fit', 'Average', 'High'], ['ज़रूरी', 'एथलीट', 'फ़िट', 'औसत', 'ज़्यादा'], ['જરૂરી', 'ખેલાડી', 'ફિટ', 'સામાન્ય', 'વધારે']],
    // before / after
    baT: ['↔️ Before / now', '↔️ पहले / अब', '↔️ પહેલાં / હવે'], baSub: ['Drag the slider to compare two progress photos.', 'दो फ़ोटो की तुलना के लिए स्लाइडर खिसकाएँ।', 'બે ફોટાની સરખામણી કરવા slider ખસેડો.'],
    baNone: ['Add at least 2 progress photos (below) to compare them here.', 'तुलना के लिए नीचे कम से कम 2 प्रोग्रेस फ़ोटो जोड़ें।', 'સરખામણી માટે નીચે ઓછામાં ઓછા 2 પ્રોગ્રેસ ફોટા ઉમેરો.'],
    baB: ['Before', 'पहले', 'પહેલાં'], baA: ['Now', 'अब', 'હવે']
  };
  function t(k) { var a = S[k], s = a[li()] || a[0], args = arguments; return typeof s === 'string' ? s.replace(/\{(\d)\}/g, function (m, i) { return args[+i + 1]; }) : s; }
  function hn(k) { var a = S.H[k]; return a ? (a[li()] || a[0]) : k; }

  var css = document.createElement('style');
  css.textContent =
    'section.xcat:not([hidden]){display:flex;flex-direction:column}section.xcat>#h-home,section.xcat>#h-prog{display:contents}' +
    '.xchips{position:sticky;top:0;z-index:6;display:flex;gap:8px;overflow-x:auto;padding:10px 2px 8px;margin:0 -2px;background:var(--bg);scrollbar-width:none}.xchips::-webkit-scrollbar{display:none}' +
    '.xchips button{flex:none;min-height:34px;padding:0 13px;border-radius:999px;font-size:13px;font-weight:700;background:var(--card);color:var(--ink);border:1px solid var(--line);box-shadow:none}' +
    '.xch{display:flex;align-items:center;gap:10px;margin:26px 2px -2px;font:800 16px Manrope,Inter,"Hind Vadodara","Hind",sans-serif;color:var(--ink);scroll-margin-top:62px}.xch:after{content:"";flex:1;height:2px;border-radius:2px;background:linear-gradient(90deg,var(--line),transparent)}' +
    '.xfc .big{font-size:16px;line-height:1.5;margin-top:6px}.xfc svg{width:100%;height:auto;margin-top:10px}.xfc .leg{font-size:12px;color:var(--mute)}' +
    '#xfast .ring{display:grid;place-items:center;margin:12px auto 6px;width:190px;height:190px;position:relative}#xfast .ring svg{position:absolute;inset:0;transform:rotate(-90deg)}#xfast .ring .c{text-align:center}#xfast .ring b{display:block;font:800 32px Manrope,Inter,sans-serif}' +
    '.xpl{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.xpl button{min-height:36px;padding:0 14px;border-radius:999px;background:var(--soft,#f3f4f6);color:var(--ink);border:1px solid var(--line);box-shadow:none;font-weight:700}.xpl button[aria-pressed=true]{background:var(--hero,#f97316);color:#fff;border-color:transparent}' +
    '#xhab .hb{display:flex;align-items:center;gap:12px;padding:11px 0;border-top:1px solid var(--line)}#xhab .hb:first-of-type{border-top:0}#xhab .hb button.ck{flex:none;width:34px;height:34px;min-height:0;padding:0;border-radius:10px;background:var(--card);border:2px solid var(--line);color:#fff;font-size:18px;box-shadow:none}' +
    '#xhab .hb button.ck[aria-pressed=true]{background:#16a34a;border-color:#16a34a}#xhab .hb span{flex:1}#xhab .hb small{color:#ea580c;font-weight:700;white-space:nowrap}#xhab .pb,#xbf .pb{height:8px;border-radius:8px;background:var(--line);overflow:hidden;margin-top:8px}#xhab .pb i{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#16a34a)}' +
    '#xhab label{display:flex;gap:10px;align-items:center;padding:7px 0}#xhab label input{width:20px;height:20px;min-height:0}#xhab .addh{display:flex;gap:8px;margin-top:8px}#xhab .addh input{flex:1}' +
    '#xbf .pct{font:800 40px Manrope,Inter,sans-serif;margin-top:6px}#xbf .scale{display:flex;height:10px;border-radius:10px;overflow:hidden;margin-top:12px}#xbf .scale i{display:block;height:100%}#xbf .mk{position:relative;height:16px}#xbf .mk b{position:absolute;top:0;transform:translateX(-50%);font-size:12px}' +
    '#xbf .lab{display:flex;justify-content:space-between;font-size:11px;color:var(--mute)}#xbf .nk{display:flex;gap:8px;align-items:end;margin-top:12px}#xbf .nk div{flex:1}' +
    '#xba .cmp{position:relative;margin-top:12px;border-radius:14px;overflow:hidden;aspect-ratio:3/4;background:#111}#xba .cmp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' +
    '#xba .cmp .ln{position:absolute;top:0;bottom:0;width:3px;background:#fff;box-shadow:0 0 6px rgba(0,0,0,.5);transform:translateX(-50%)}#xba .cmp .tg{position:absolute;top:10px;padding:3px 10px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;font-weight:700}' +
    '#xba input[type=range]{width:100%;margin-top:10px}#xba .sel{display:flex;gap:8px;margin-top:10px}#xba .sel select{flex:1;min-width:0}';
  document.head.appendChild(css);

  // ---------- categories ----------
  // per tab: [category key, [element ids or tags]]; tags (t:…) mark unnamed static cards, set once below
  var CATS = {
    'v-home': [['cW', ['addf', 'goalc', 'near', 'xfc', 't:three', 'cele']], ['cF', ['xdph', 'hfood', 'hwater']], ['cX', ['xgymh', 'xex', 'hsleep']], ['cHb', ['xhab']]],
    'v-progress': [['cJ', ['t:pj', 'xfc2', 'svn', 't:pc', 't:pa']], ['cB', ['hmform', 'xbf', 'xba', 'xph']], ['cA', ['hrep', 'xach', 't:po']]],
    'v-tips': [['cD', ['xdpt', 't:tp', 't:tl', 't:ts']], ['cFa', ['xfast', 't:tf']], ['cM', ['xquiz', 't:dtip', 't:msg']], ['cR', ['rcp', 'rsearch']], ['cT', ['t:tn', 'stp', 'htips']]],
    'v-me': [['cP', ['hpf', 'goalf']], ['cC', ['xchal']], ['cS', ['notifc', 'xapp', 'langc', 'thmc']], ['cK', ['acct', 'bkc', 'xdel']]]
  };
  // cards that live in another tab than where they are first made: [element id or tag, tab]
  var MOVE = [['xchal', 'v-me'], ['xquiz', 'v-tips'], ['xfast', 'v-tips'], ['t:dtip', 'v-tips'], ['t:msg', 'v-tips'], ['rcp', 'v-tips'], ['rsearch', 'v-tips']];
  function tagStatic() {
    var tag = function (el, k) { if (el && !el.dataset.xt) el.dataset.xt = k; };
    var h = $('v-home'); if (h) { tag(h.querySelector(':scope>.three'), 'three'); tag(h.querySelector(':scope>.dtip'), 'dtip'); tag(h.querySelector(':scope>.msg'), 'msg'); }
    var p = $('v-progress'); if (p) { var a = p.querySelectorAll(':scope>.card:not([id])'), k = ['pj', 'pc', 'pa', 'po']; for (var i = 0; i < a.length && i < 4; i++) tag(a[i], k[i]); }
    var tp = $('v-tips'); if (tp) {
      tag(tp.querySelector(':scope>.tipnow'), 'tn');
      var b = [].filter.call(tp.querySelectorAll(':scope>.card:not([id])'), function (e) { return !e.classList.contains('tipnow') && !e.classList.contains('stp'); }), kk = ['tp', 'tf', 'tl', 'ts'];
      for (var j = 0; j < b.length && j < 4; j++) tag(b[j], kk[j]);
    }
  }
  function find(sec, key) { return key.slice(0, 2) === 't:' ? sec.querySelector('[data-xt="' + key.slice(2) + '"]') : $(key); }
  function arrange() {
    tagStatic();
    MOVE.forEach(function (mv) { var to = $(mv[1]); if (!to) return; var el = mv[0].slice(0, 2) === 't:' ? document.querySelector('[data-xt="' + mv[0].slice(2) + '"]') : $(mv[0]); if (el && el.parentNode !== to) to.appendChild(el); });
    Object.keys(CATS).forEach(function (vid) {
      var sec = $(vid); if (!sec) return;
      sec.classList.add('xcat');
      if (vid === 'v-home' && self.TODAY) { self.TODAY.arrange(); return; }   // today.js lays out Home
      var bar = sec.querySelector(':scope>.xchips');
      if (!bar) {
        bar = document.createElement('div'); bar.className = 'xchips'; sec.insertBefore(bar, sec.firstChild);
        bar.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var hd = sec.querySelector('.xch[data-c="' + b.dataset.c + '"]'); if (hd) hd.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      }
      bar.style.order = -10;
      [].forEach.call(sec.children, function (el) { if (el !== bar && !el.classList.contains('xch') && el.id !== 'h-home' && el.id !== 'h-prog') el.style.order = 900; });
      var chips = '';
      CATS[vid].forEach(function (c, ci) {
        var hd = sec.querySelector(':scope>.xch[data-c="' + c[0] + '"]');
        if (!hd) { hd = document.createElement('div'); hd.className = 'xch'; hd.dataset.c = c[0]; sec.appendChild(hd); }
        hd.textContent = t(c[0]); hd.style.order = ci * 100 + 10;
        var any = false;
        c[1].forEach(function (k, i) { var el = find(sec, k); if (el) { el.style.order = ci * 100 + 11 + i; if (!el.hidden && el.style.display !== 'none') any = true; } });
        hd.hidden = !any;
        if (any) chips += '<button type="button" data-c="' + c[0] + '">' + esc(t(c[0])) + '</button>';
      });
      if (bar.innerHTML !== chips) bar.innerHTML = chips;
      // the old achievements list repeats the newer 🏆 badges card, so keep only the newer one
      if (vid === 'v-progress' && $('xach')) { var old = sec.querySelector('[data-xt="po"]'); if (old) old.hidden = true; }
      // the health containers' own children get the order of their category
      ['h-home', 'h-prog'].forEach(function (cid) { var cn = $(cid); if (cn && cn.parentNode === sec) [].forEach.call(cn.children, function (el) { if (!el.style.order) el.style.order = 900; }); });
    });
  }

  // ---------- goal forecast ----------
  function daily(ws) { var m = {}; ws.forEach(function (e) { m[e.t.slice(0, 10)] = e.w; }); return Object.keys(m).sort().map(function (d) { return { d: d, x: Math.round(new Date(d + 'T12:00').getTime() / 864e5), w: m[d] }; }); }
  function forecast() {
    var c = ctx(); if (!c) return null;
    var g = (c.settings && c.settings.goal) || {}, tgt = +g.target || 0, P = daily(c.weights || []);
    var r = { tgt: tgt, P: P, cur: P.length ? P[P.length - 1].w : null };
    if (!tgt) { r.s = 'nogoal'; return r; }
    if (!P.length) { r.s = 'more'; return r; }
    if (g.mode === 'maintain') { r.s = 'keep'; return r; }
    var lose = (g.mode || 'lose') !== 'gain', left = lose ? r.cur - tgt : tgt - r.cur;
    r.left = left; r.lose = lose;
    if (left <= 0.05) { r.s = 'done'; return r; }
    var last = P[P.length - 1].x, Q = P.filter(function (p) { return p.x >= last - 42; });
    if (Q.length < 3 || Q[Q.length - 1].x - Q[0].x < 7) Q = P.filter(function (p) { return p.x >= last - 120; });
    if (Q.length < 3 || Q[Q.length - 1].x - Q[0].x < 7) { r.s = 'more'; return r; }
    var n = Q.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
    Q.forEach(function (p) { sx += p.x; sy += p.w; sxx += p.x * p.x; sxy += p.x * p.w; });
    var sl = (n * sxy - sx * sy) / (n * sxx - sx * sx), b = (sy - sl * sx) / n;
    r.wk = sl * 7; r.fit = sl * last + b; r.last = last; r.Q = Q;
    var toward = lose ? -sl : sl;
    if (!(toward > 0.003)) { r.s = 'wrong'; return r; }
    var days = Math.max(1, (lose ? r.fit - tgt : tgt - r.fit) / toward);
    r.days = days; r.eta = new Date((last + days) * 864e5); r.s = 'eta';
    r.alt = new Date((last + left / 0.5 * 7) * 864e5);
    return r;
  }
  function fcChart(r) {
    var Q = r.P.filter(function (p) { return p.x >= r.last - 60; }), x1 = r.last + Math.min(r.days, 730);
    var xs = Q.map(function (p) { return p.x; }).concat([x1]), ys = Q.map(function (p) { return p.w; }).concat([r.tgt, r.fit]);
    var x0 = Math.min.apply(null, xs), mn = Math.min.apply(null, ys) - 0.5, mx = Math.max.apply(null, ys) + 0.5, W = 320, H = 130;
    var X = function (x) { return 8 + (x - x0) / Math.max(1, x1 - x0) * (W - 16); }, Y = function (y) { return 10 + (mx - y) / Math.max(0.1, mx - mn) * (H - 28); };
    var line = Q.map(function (p, i) { return (i ? 'L' : 'M') + X(p.x).toFixed(1) + ' ' + Y(p.w).toFixed(1); }).join('');
    var endW = r.days <= 730 ? r.tgt : r.fit + (r.lose ? -1 : 1) * Math.abs(r.wk / 7) * 730;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img"><line x1="0" x2="' + W + '" y1="' + Y(r.tgt) + '" y2="' + Y(r.tgt) + '" stroke="#16a34a" stroke-dasharray="2 4" stroke-width="2"/>' +
      '<path d="' + line + '" fill="none" stroke="var(--hero,#f97316)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<line x1="' + X(r.last) + '" y1="' + Y(r.fit) + '" x2="' + X(x1) + '" y2="' + Y(endW) + '" stroke="#6366f1" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>' +
      '<circle cx="' + X(x1) + '" cy="' + Y(endW) + '" r="6" fill="#16a34a"/><text x="' + (X(x1) - 4) + '" y="' + (H - 4) + '" text-anchor="end" font-size="11" fill="currentColor">🎯 ' + esc(r.eta.toLocaleDateString(loc(), { day: 'numeric', month: 'short' })) + '</text></svg>';
  }
  function renderForecast() {
    var r = forecast(); if (!r) return;
    [['xfc', 'v-home', false], ['xfc2', 'v-progress', true]].forEach(function (z) {
      var host = $(z[1]); if (!host) return;
      var c = $(z[0]); if (!c) { c = document.createElement('div'); c.className = 'card xfc'; c.id = z[0]; host.appendChild(c); }
      c.hidden = r.s === 'keep' || (!z[2] && r.s === 'nogoal');
      var h = '<h2>' + t('fcT') + '</h2>';
      if (r.s === 'nogoal') h += '<div class="sub">' + t('fcNoGoal') + '</div>';
      else if (r.s === 'more') h += '<div class="sub">' + t('fcMore') + '</div>';
      else if (r.s === 'done') h += '<div class="big">' + t('fcDone') + '</div>';
      else if (r.s === 'wrong') h += '<div class="big">' + t('fcWrong', (r.wk > 0 ? '+' : '') + f2(r.wk)) + '</div>';
      else {
        var far = r.days > 730;
        h += '<div class="big">' + t('fcEta', f2(r.tgt), far ? t('fcFar') : esc(dateL(r.eta))) + '</div><div class="sub" style="margin-top:4px">' + t('fcPace', (r.wk > 0 ? '+' : '−') + f2(Math.abs(r.wk)), f2(r.left), Math.ceil(r.days / 7)) + '</div>';
        if (Math.abs(r.wk) < 0.45) h += '<div class="sub" style="margin-top:4px">💡 ' + t('fcAlt', '0.5', esc(dateL(r.alt))) + '</div>';
        if (z[2] && !far) h += fcChart(r) + '<div class="leg">' + t('fcLeg') + '</div>';
      }
      if (c.innerHTML !== h) c.innerHTML = h;
    });
  }

  // ---------- fasting timer ----------
  var PLANS = [12, 14, 16, 18, 20];
  function fst() { var c = ctx(), f = c && c.settings && c.settings.fastT; return f && typeof f === 'object' ? f : { p: 16, s: 0, log: [] }; }
  function hm(ms) { var m = Math.max(0, Math.round(ms / 60000)); return Math.floor(m / 60) + ':' + pad(m % 60); }
  function fastStats(F) {
    var log = F.log || [], wk = Date.now() - 7 * 864e5, inW = log.filter(function (x) { return x.e >= wk; });
    var longest = inW.reduce(function (a, x) { return Math.max(a, (x.e - x.s) / 36e5); }, 0);
    var days = {}; log.forEach(function (x) { if ((x.e - x.s) / 36e5 >= x.p - 0.01) days[dstr(new Date(x.e))] = 1; });
    var st = 0, d = day0(new Date()); if (!days[dstr(d)]) d = new Date(d.getTime() - 864e5);
    while (days[dstr(d)]) { st++; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1); }
    return { n: inW.length, longest: longest, streak: st };
  }
  function renderFast() {
    var host = $('v-home'); if (!host || !ctx()) return;
    var c = $('xfast');
    if (!c) {
      c = document.createElement('div'); c.className = 'card'; c.id = 'xfast'; host.appendChild(c);
      c.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; var F = JSON.parse(JSON.stringify(fst()));
        if (b.dataset.p) { F.p = +b.dataset.p; setS({ fastT: F }); renderFast(); resched(); }
        if (b.dataset.a === 'start') { F.s = Date.now(); setS({ fastT: F }); renderFast(); resched(); }
        if (b.dataset.a === 'stop') {
          var done = (Date.now() - F.s) / 36e5;
          if (done < F.p && !confirm(t('faAsk'))) return;
          F.log = (F.log || []).concat([{ s: F.s, e: Date.now(), p: F.p }]).slice(-60); F.s = 0;
          setS({ fastT: F }); flash(t('faSaved', f1(done))); renderFast(); resched();
        }
      });
      c.addEventListener('change', function (e) {
        if (e.target.id !== 'xfst') return; var v = e.target.value; if (!v) return;
        var F = JSON.parse(JSON.stringify(fst())), now = new Date(), p = v.split(':'), d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), +p[0], +p[1]);
        if (d > now) d = new Date(d.getTime() - 864e5);
        F.s = d.getTime(); setS({ fastT: F }); renderFast(); resched();
      });
    }
    var F = fst(), on = !!F.s, el = on ? Date.now() - F.s : 0, goal = F.p * 36e5, pc = Math.min(1, el / goal), R = 84, L = 2 * Math.PI * R, st = fastStats(F);
    var ring = '<div class="ring"><svg viewBox="0 0 190 190"><circle cx="95" cy="95" r="' + R + '" fill="none" stroke="var(--line)" stroke-width="14"/><circle cx="95" cy="95" r="' + R + '" fill="none" stroke="' + (pc >= 1 ? '#16a34a' : 'url(#xfg)') + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + (L * pc).toFixed(1) + ' ' + L.toFixed(1) + '"/>' +
      '<defs><linearGradient id="xfg"><stop offset="0" stop-color="#f97316"/><stop offset="1" stop-color="#e11d48"/></linearGradient></defs></svg><div class="c"><b>' + hm(el) + '</b><span class="sub">' + t('faOf', F.p) + '</span></div></div>';
    var h = '<h2>' + t('faT') + '</h2><div class="sub">' + t('faSub') + '</div>' +
      '<div class="xpl">' + PLANS.map(function (p) { return '<button type="button" data-p="' + p + '" aria-pressed="' + (p === F.p) + '">' + p + ':' + (24 - p) + '</button>'; }).join('') + '</div>' + ring;
    if (!on) h += '<button type="button" data-a="start" style="width:100%">' + t('faStart') + '</button>';
    else {
      var end = new Date(F.s + goal), sd = new Date(F.s);
      h += '<div style="text-align:center;font-weight:700">' + (pc >= 1 ? t('faDone', F.p) : t('faOn', hm(goal - el), esc(timeL(end)))) + '</div>' +
        '<div class="nk" style="display:flex;gap:10px;align-items:center;margin:10px 0"><span class="sub">' + t('faStarted') + '</span><input type="time" id="xfst" value="' + pad(sd.getHours()) + ':' + pad(sd.getMinutes()) + '" style="flex:1"></div>' +
        '<button type="button" data-a="stop" style="width:100%"' + (pc >= 1 ? '' : ' class="ghost"') + '>' + t('faStop') + '</button>';
      if (self.WTApp) h += '<div class="sub" style="margin-top:8px">' + t('faNote') + '</div>';
    }
    if ((F.log || []).length) h += '<div class="sub" style="margin-top:10px">' + t('faWeek', st.n, f1(st.longest), st.streak) + '</div>';
    if (document.activeElement && document.activeElement.id === 'xfst') return;
    if (c.innerHTML !== h) c.innerHTML = h;
  }
  self.__xalerts = function () { var F = fst(); return F.s ? [{ id: 'fast-end', at: F.s + F.p * 36e5, title: t('faNT'), body: t('faNB', F.p) }] : []; };
  function resched() { setTimeout(function () { if (self.__xresched) self.__xresched(); }, 800); }
  var fastTick = 0, notified = 0;
  setInterval(function () {
    var F = fst(); if (!F.s || document.hidden) return;
    renderFast();
    if (Date.now() >= F.s + F.p * 36e5 && notified !== F.s) {
      notified = F.s;
      if (!self.WTApp && self.Notification && Notification.permission === 'granted' && navigator.serviceWorker) navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.showNotification(t('faNT'), { body: t('faNB', F.p), icon: 'icon-192.png' }); }).catch(function () {});
    }
  }, 30000);

  // ---------- daily habits ----------
  var DEF_H = ['waterAM', 'protlunch', 'lightdinner', 'walkfirst', 'nosugar', 'deficit'], ALL_H = Object.keys(S.H), editH = false;
  function habits() { var c = ctx(), h = c && c.settings && c.settings.habits; return Array.isArray(h) ? h : DEF_H.slice(); }
  function hName(id) { return id.slice(0, 2) === 'u:' ? id.slice(2) : hn(id); }
  function dayRec(d) { var c = ctx(); return ((c && c.daily) || []).filter(function (x) { return x.d === d; })[0]; }
  function streak(id) {
    var n = 0, d = day0(new Date()), has = function (dd) { var r = dayRec(dstr(dd)); return !!(r && r.hab && r.hab.indexOf(id) >= 0); };
    if (!has(d)) d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
    while (has(d) && n < 999) { n++; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1); }
    return n;
  }
  // some habits tick themselves from today's data (food, steps, weight, exercise)
  function auto(id) {
    var c = ctx(); if (!c) return false;
    var k = dstr(new Date()), r = dayRec(k) || {};
    if (id === 'weighin') return (c.weights || []).some(function (w) { return w.t.slice(0, 10) === k; });
    if (id === 'steps8k') return ((c.steps || []).filter(function (x) { return x.d === k; })[0] || {}).n >= 8000;
    if (id === 'workout') return (r.ex || []).length > 0;
    if (id === 'water3l') return (+r.water || 0) >= 12;
    if (id === 'deficit') { var f = (r.food || []).reduce(function (a, x) { return a + (+x.k || 0) * (+x.q || 1); }, 0), ex = (r.ex || []).reduce(function (a, x) { return a + (+x.k || 0); }, 0); return f > 0 && c.kcalTarget && f <= c.kcalTarget + ex && new Date().getHours() >= 20; }
    return false;
  }
  function tickHabit(id) {
    var c = ctx(); if (!c || !c.saveDaily) { flash(t('hbNeed')); return; }
    var k = dstr(new Date()), cur = dayRec(k), x = cur ? JSON.parse(JSON.stringify(cur)) : { id: k, d: k };
    x.id = x.id || k; x.d = k; x.hab = (x.hab || []).slice();
    var i = x.hab.indexOf(id); if (i >= 0) x.hab.splice(i, 1); else x.hab.push(id);
    c.saveDaily(x); var _a = (c.daily = c.daily || []).filter(function (y) { return y.d === k; })[0]; if (!_a) c.daily.push(x); else if (_a !== x) Object.assign(_a, x);
    renderHab();
    var H = habits(); if (i < 0 && H.every(function (h) { return x.hab.indexOf(h) >= 0; })) flash(t('hbAll'));
  }
  function renderHab() {
    var host = $('v-home'); if (!host || !ctx()) return;
    var c = $('xhab');
    if (!c) {
      c = document.createElement('div'); c.className = 'card'; c.id = 'xhab'; host.appendChild(c);
      c.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.h) { tickHabit(b.dataset.h); return; }
        if (b.dataset.a === 'edit') { editH = !editH; renderHab(); return; }
        if (b.dataset.a === 'addh') { var v = ($('xhnew').value || '').trim().slice(0, 40); if (!v) return; var H = habits().slice(); if (H.indexOf('u:' + v) < 0) H.push('u:' + v); setS({ habits: H }); renderHab(); return; }
        if (b.dataset.rm) { setS({ habits: habits().filter(function (h) { return h !== b.dataset.rm; }) }); renderHab(); }
      });
      c.addEventListener('change', function (e) {
        var id = e.target.dataset && e.target.dataset.hc; if (!id) return;
        var H = habits().slice(), i = H.indexOf(id); if (e.target.checked && i < 0) H.push(id); if (!e.target.checked && i >= 0) H.splice(i, 1);
        setS({ habits: H }); renderHab();
      });
    }
    var H = habits(), r = dayRec(dstr(new Date())), done = ((r && r.hab) || []).slice(); H.forEach(function (k) { if (done.indexOf(k) < 0 && auto(k)) done.push(k); }); var n = H.filter(function (h) { return done.indexOf(h) >= 0; }).length, h;
    h = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2 style="margin:0">' + t('hbT') + '</h2><button type="button" class="ghost" data-a="edit" style="min-height:34px;padding:0 12px">' + (editH ? t('hbDoneE') : t('hbEdit')) + '</button></div>';
    if (editH) {
      h += ALL_H.map(function (k) { return '<label><input type="checkbox" data-hc="' + k + '"' + (H.indexOf(k) >= 0 ? ' checked' : '') + '> ' + esc(hn(k)) + '</label>'; }).join('') +
        H.filter(function (k) { return k.slice(0, 2) === 'u:'; }).map(function (k) { return '<label><input type="checkbox" checked disabled> <span style="flex:1">' + esc(k.slice(2)) + '</span><button type="button" class="ghost" data-rm="' + esc(k) + '" style="min-height:30px;padding:0 10px">×</button></label>'; }).join('') +
        '<div class="addh"><input id="xhnew" maxlength="40" placeholder="' + esc(t('hbAdd')) + '"><button type="button" data-a="addh">' + t('hbAddB') + '</button></div>';
    } else {
      h += '<div class="sub">' + t('hbSub') + '</div><div style="display:flex;justify-content:space-between;margin-top:10px;font-weight:700"><span>' + t('hbToday', n, H.length) + '</span></div><div class="pb"><i style="width:' + (H.length ? Math.round(n / H.length * 100) : 0) + '%"></i></div><div style="margin-top:6px">' +
        H.map(function (k) { var on = done.indexOf(k) >= 0, s = streak(k); return '<div class="hb"><button type="button" class="ck" data-h="' + esc(k) + '" aria-pressed="' + on + '" aria-label="' + esc(hName(k)) + '">' + (on ? '✓' : '') + '</button><span>' + esc(hName(k)) + '</span>' + (s ? '<small>' + t('hbDays', s) + '</small>' : (on && auto(k) && (((r && r.hab) || []).indexOf(k) < 0) ? '<small style="color:#16a34a">' + t('hbAuto') + '</small>' : '')) + '</div>'; }).join('') + '</div>' +
        (H.length && n === H.length ? '<div style="margin-top:8px;font-weight:700;color:#16a34a">' + t('hbAll') + '</div>' : '');
    }
    if (document.activeElement && document.activeElement.id === 'xhnew') return;
    if (c.innerHTML !== h) c.innerHTML = h;
  }

  // ---------- body fat % ----------
  function renderBF() {
    var host = $('v-progress'), cx = ctx(); if (!host || !cx) return;
    var c = $('xbf');
    if (!c) {
      c = document.createElement('div'); c.className = 'card'; c.id = 'xbf'; host.appendChild(c);
      c.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.dataset.a !== 'neck') return; var v = +$('xneck').value; if (v >= 20 && v <= 70) { setS({ neck: Math.round(v * 100) / 100 }); setTimeout(renderBF, 300); } });
    }
    var st = cx.settings || {}, p = st.profile || {}, h = +p.height, f = p.sex === 'f', neck = +st.neck || 0;
    var M = (cx.meas || []).slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; }), last = function (k) { for (var i = M.length - 1; i >= 0; i--) if (M[i][k]) return +M[i][k]; return 0; };
    var waist = f ? (last('waist') || last('belly')) : (last('belly') || last('waist')), hip = last('hip');
    var out = '<h2>' + t('bfT') + '</h2>', pct = null;
    if (!h || !waist || !p.sex) out += '<div class="sub">' + t('bfNeed') + '</div>';
    else if (f && !hip) out += '<div class="sub">' + t('bfHip') + '</div>';
    else if (neck) {
      var lg = Math.log10;
      pct = f ? 495 / (1.29579 - 0.35004 * lg(waist + hip - neck) + 0.22100 * lg(h)) - 450 : 495 / (1.0324 - 0.19077 * lg(waist - neck) + 0.15456 * lg(h)) - 450;
      if (!(pct > 2 && pct < 70)) pct = null;
    }
    if (pct != null) {
      var B = f ? [10, 14, 21, 25, 32] : [2, 6, 14, 18, 25], cat = 0; for (var i = 0; i < 5; i++) if (pct >= B[i]) cat = i;
      var cols = ['#60a5fa', '#22c55e', '#16a34a', '#f59e0b', '#ef4444'], lo = B[0] - 2, hi = B[4] + 13, pos = Math.max(0, Math.min(100, (pct - lo) / (hi - lo) * 100));
      var w = cx.cur && cx.cur.w, fatKg = w ? w * pct / 100 : 0;
      out += '<div class="pct" style="color:' + cols[cat] + '">' + f1(pct) + '%</div><div style="font-weight:700">' + esc(t('bfC')[cat]) + '</div>' + (w ? '<div class="sub">' + t('bfFat', f1(fatKg), f1(w - fatKg)) + '</div>' : '') +
        '<div class="scale">' + B.map(function (b, i) { var nx = i < 4 ? B[i + 1] : hi; return '<i style="width:' + ((nx - Math.max(lo, i ? b : lo)) / (hi - lo) * 100) + '%;background:' + cols[i] + '"></i>'; }).join('') + '</div>' +
        '<div class="mk"><b style="left:' + pos + '%">▲</b></div><div class="lab">' + B.map(function (b) { return '<span>' + b + '%</span>'; }).join('') + '</div>';
    }
    if (h && waist && p.sex && !(f && !hip)) out += '<div class="nk"><div><label for="xneck">' + t('bfNeck') + '</label><input id="xneck" type="number" step="any" min="20" max="70" inputmode="decimal" value="' + (neck || '') + '"></div><button type="button" data-a="neck">' + t('bfSave') + '</button></div><div class="sub" style="margin-top:6px">' + t('bfNeckSub') + ' ' + t('bfHow') + '</div>';
    if (document.activeElement && document.activeElement.id === 'xneck') return;
    if (c.innerHTML !== out) c.innerHTML = out;
  }

  // ---------- before / after slider (photos are kept on this phone by extra.js) ----------
  var PH = null, phKey = '', baA = -1, baB = -1, baV = 50;
  function photos() {
    return new Promise(function (ok) {
      if (!self.indexedDB) return ok([]);
      var r = indexedDB.open('wt-photos', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('p', { keyPath: 'id' }); };
      r.onerror = function () { ok([]); };
      r.onsuccess = function () { try { var q = r.result.transaction('p', 'readonly').objectStore('p').getAll(); q.onsuccess = function () { ok((q.result || []).sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : a.id < b.id ? -1 : 1; })); }; q.onerror = function () { ok([]); }; } catch (e) { ok([]); } };
    });
  }
  function renderBA() {
    var host = $('v-progress'); if (!host) return;
    var c = $('xba');
    if (!c) {
      c = document.createElement('div'); c.className = 'card'; c.id = 'xba'; host.appendChild(c);
      c.addEventListener('input', function (e) { if (e.target.type !== 'range') return; baV = +e.target.value; place(); });
      c.addEventListener('change', function (e) { if (e.target.dataset.s === 'a') baA = +e.target.value; if (e.target.dataset.s === 'b') baB = +e.target.value; drawBA(); });
    }
    photos().then(function (P) { var k = P.map(function (p) { return p.id; }).join(',') + lang(); PH = P; if (k === phKey && c.innerHTML) return; phKey = k; drawBA(); });
  }
  function place() { var c = $('xba'); if (!c) return; var top = c.querySelector('.cmp .bf'), ln = c.querySelector('.cmp .ln'); if (top) top.style.clipPath = 'inset(0 ' + (100 - baV) + '% 0 0)'; if (ln) ln.style.left = baV + '%'; }
  function drawBA() {
    var c = $('xba'), P = PH || []; if (!c) return;
    var h = '<h2>' + t('baT') + '</h2>';
    if (P.length < 2) { c.innerHTML = h + '<div class="sub">' + t('baNone') + '</div>'; return; }
    if (baA < 0 || baA >= P.length) baA = 0; if (baB < 0 || baB >= P.length) baB = P.length - 1;
    var cap = function (p) { return p.d.split('-').reverse().join('/') + (p.w ? ' · ' + (+p.w).toFixed(2) + ' kg' : ''); }, a = P[baA], b = P[baB];
    var opts = function (sel) { return P.map(function (p, i) { return '<option value="' + i + '"' + (i === sel ? ' selected' : '') + '>' + esc(cap(p)) + '</option>'; }).join(''); };
    var diff = a.w && b.w ? b.w - a.w : null;
    c.innerHTML = h + '<div class="sub">' + t('baSub') + '</div><div class="sel"><select data-s="a" aria-label="' + t('baB') + '">' + opts(baA) + '</select><select data-s="b" aria-label="' + t('baA') + '">' + opts(baB) + '</select></div>' +
      '<div class="cmp"><img src="' + b.data + '" alt=""><img class="bf" src="' + a.data + '" alt=""><div class="ln"></div><span class="tg" style="left:10px">' + t('baB') + '</span><span class="tg" style="right:10px">' + t('baA') + '</span></div>' +
      '<input type="range" min="0" max="100" value="' + baV + '" aria-label="slider">' + (diff != null ? '<div style="text-align:center;font-weight:800;font-size:18px;margin-top:6px">' + (diff > 0 ? '+' : diff < 0 ? '−' : '') + f2(Math.abs(diff)) + ' kg</div>' : '');
    place();
  }

  // ---------- refresh ----------
  var tm = 0;
  function all() { try { renderForecast(); renderFast(); renderHab(); renderBF(); renderBA(); arrange(); } catch (e) { if (self.console) console.error(e); } }
  function later() { clearTimeout(tm); tm = setTimeout(all, 350); }
  window.addEventListener('wt-data', later);
  window.addEventListener('hashchange', later);
  if (self.I18N && self.I18N.on) self.I18N.on(function () { phKey = ''; setTimeout(all, 120); });
  if (self.__xctx) later();
  setTimeout(all, 1500); setTimeout(arrange, 4000);
  self.XTRA3 = { arrange: arrange, all: all, done: function () { var r = dayRec(dstr(new Date())), h = ((r && r.hab) || []).slice(); habits().forEach(function (k) { if (h.indexOf(k) < 0 && auto(k)) h.push(k); }); return h.length; } };

  ['extra4.js', 'gym.js'].forEach(function (f) { var d = document.createElement('script'); d.src = f; d.async = true; document.head.appendChild(d); });
})();
