// Picture-style tip cards for the Gym & exercise section (own content). Loaded by gym.js. self.GYMTIPS.html() gives the cards.
(function () {
  'use strict';
  var lang = function () { return (self.I18N && self.I18N.lang) || 'gu'; };
  var li = function () { return Math.max(0, ['en', 'hi', 'gu'].indexOf(lang())); };
  var L = function (a) { return a[li()] || a[0]; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  // each card: c colour, t title, s subtitle, type + rows; rows hold [icon, en, hi, gu] or richer
  var CARDS = [
    { c: '#16a34a', t: ['Healthy vs unhealthy habits', 'सेहतमंद बनाम नुकसान वाली आदतें', 'સ્વસ્થ અને નુકસાનકારક ટેવો'], type: 'vs',
      h: [['😟 Avoid', '😟 इनसे बचें', '😟 આનાથી બચો'], ['😊 Choose', '😊 यह चुनें', '😊 આ પસંદ કરો']],
      rows: [
        [['🍔', 'Fast food, outside food', 'फ़ास्ट फ़ूड, बाहर का खाना', 'ફાસ્ટ ફૂડ, બહારનું ખાવાનું'], ['🥗', 'Home food: dal, sabzi, salad', 'घर का खाना: दाल, सब्ज़ी, सलाद', 'ઘરનું ખાવાનું: દાળ, શાક, સલાડ']],
        [['🍟', 'Deep-fried snacks', 'तले हुए नाश्ते', 'તળેલો નાસ્તો'], ['🥘', 'Steamed, roasted, little oil', 'भाप में, भुना, कम तेल', 'બાફેલું, શેકેલું, ઓછું તેલ']],
        [['📺', 'Phone / TV till late night', 'देर रात तक फ़ोन / टीवी', 'મોડી રાત સુધી ફોન / ટીવી'], ['📖', 'Read, plan tomorrow, sleep on time', 'पढ़ें, कल की योजना, समय पर सोएँ', 'વાંચો, કાલનું આયોજન, સમયસર સૂઓ']],
        [['🪑', 'Sitting all day', 'दिनभर बैठे रहना', 'આખો દિવસ બેસી રહેવું'], ['🏋️', 'Exercise + walk every hour', 'कसरत + हर घंटे टहलना', 'કસરત + દર કલાકે ચાલવું']],
        [['😴', 'Less than 6 hours of sleep', '6 घंटे से कम नींद', '6 કલાકથી ઓછી ઊંઘ'], ['🛌', '7–8 hours of sleep', '7–8 घंटे नींद', '7–8 કલાક ઊંઘ']],
        [['🚗', 'Vehicle for every short trip', 'हर छोटे काम के लिए गाड़ी', 'દરેક નાના કામ માટે વાહન'], ['🚲', 'Walk, cycle, take the stairs', 'पैदल, साइकिल, सीढ़ियाँ', 'ચાલવું, સાઇકલ, દાદરા']]
      ] },
    { c: '#ea580c', t: ['Flatten belly fat: 5 habits that work', 'पेट की चर्बी घटाएँ: 5 आदतें जो काम करती हैं', 'પેટની ચરબી ઘટાડો: 5 ટેવો જે કામ કરે છે'], type: 'list',
      rows: [
        ['🍗', ['Protein in every meal', 'हर खाने में प्रोटीन', 'દરેક ભોજનમાં પ્રોટીન'], ['Dal, paneer, curd, sprouts, chana, soya, eggs if you eat them. Keeps hunger down and saves muscle.', 'दाल, पनीर, दही, अंकुरित, चना, सोया, अंडे अगर खाते हैं। भूख कम और मसल बचती है।', 'દાળ, પનીર, દહીં, ફણગાવેલા કઠોળ, ચણા, સોયા, ઈંડાં જો ખાતા હો. ભૂખ ઓછી અને સ્નાયુ બચે.']],
        ['🥤', ['Cut liquid calories', 'पीने वाली कैलोरी बंद', 'પીવાની calories બંધ'], ['Cold drinks, sweet tea/coffee, packet juice. Choose water, chaas, lemon water without sugar, green tea.', 'कोल्ड ड्रिंक, मीठी चाय/कॉफ़ी, पैकेट जूस। पानी, छाछ, बिना चीनी नींबू पानी, ग्रीन टी लें।', 'કોલ્ડ ડ્રિંક, મીઠી ચા/કૉફી, પેકેટ જ્યુસ. પાણી, છાશ, ખાંડ વગરનું લીંબુ પાણી, ગ્રીન ટી લો.']],
        ['🥜', ['Good fats, small amounts', 'अच्छी चर्बी, थोड़ी मात्रा', 'સારી ચરબી, થોડી માત્રા'], ['A handful of nuts, seeds (alsi, til), 1 tsp ghee. They keep you full longer.', 'मुट्ठी भर मेवे, बीज (अलसी, तिल), 1 चम्मच घी। देर तक पेट भरा रहता है।', 'મુઠ્ઠીભર સૂકો મેવો, બીજ (અળસી, તલ), 1 ચમચી ઘી. લાંબો સમય પેટ ભરેલું રહે.']],
        ['🥦', ['Whole foods first', 'साबुत खाना पहले', 'આખું, ઘરનું ખાવાનું પહેલાં'], ['Vegetables, fruit, dal, whole grains (bajra, jowar, wheat). Fewer packets and biscuits.', 'सब्ज़ी, फल, दाल, साबुत अनाज (बाजरा, ज्वार, गेहूं)। पैकेट और बिस्किट कम।', 'શાક, ફળ, દાળ, આખાં અનાજ (બાજરી, જુવાર, ઘઉં). પેકેટ અને બિસ્કિટ ઓછાં.']],
        ['👟', ['Move every day', 'रोज़ हिलें-डुलें', 'રોજ હલનચલન'], ['8,000–10,000 steps, strength training 2–4 times a week. Being regular beats going hard once.', '8,000–10,000 कदम, हफ़्ते में 2–4 बार ताकत वाली कसरत। रोज़ थोड़ा, एक बार बहुत से बेहतर।', '8,000–10,000 steps, અઠવાડિયે 2–4 વાર તાકાતની કસરત. રોજ થોડું, એક વાર ઘણા કરતાં સારું.']]
      ],
      bad: [['Biggest mistakes', 'सबसे बड़ी गलतियाँ', 'સૌથી મોટી ભૂલો'], [['Skipping meals', 'खाना छोड़ना', 'ભોજન છોડવું'], ['Too little protein', 'बहुत कम प्रोटीन', 'બહુ ઓછું પ્રોટીન'], ['Drinking calories', 'कैलोरी पीना', 'Calories પીવી'], ['Poor sleep', 'खराब नींद', 'ખરાબ ઊંઘ'], ['“Detox” teas and pills', '“डिटॉक्स” चाय और गोलियाँ', '“Detox” ચા અને ગોળીઓ']]],
      f: ['🍗 Protein + 🥦 home food + 🏃 movement + 😴 sleep + 🔁 regularity = results', '🍗 प्रोटीन + 🥦 घर का खाना + 🏃 कसरत + 😴 नींद + 🔁 नियमितता = नतीजा', '🍗 પ્રોટીન + 🥦 ઘરનું ખાવાનું + 🏃 કસરત + 😴 ઊંઘ + 🔁 નિયમિતતા = પરિણામ'],
      note: ['You cannot burn fat from the belly alone — the whole body’s fat goes down, and the waist shrinks with it.', 'सिर्फ़ पेट की चर्बी अलग से नहीं घटती — पूरे शरीर की चर्बी घटती है, साथ में कमर भी।', 'ફક્ત પેટની ચરબી અલગથી નથી ઘટતી — આખા શરીરની ચરબી ઘટે છે, સાથે કમર પણ.'] },
    { c: '#dc2626', t: ['Signs your insulin may be high', 'इंसुलिन ज़्यादा होने के संकेत', 'ઇન્સ્યુલિન વધારે હોવાના સંકેતો'], s: ['(insulin resistance — often before diabetes)', '(इंसुलिन रेज़िस्टेंस — अक्सर डायबिटीज़ से पहले)', '(insulin resistance — ઘણી વાર diabetes પહેલાં)'], type: 'grid',
      rows: [['🫃', 'Belly fat', 'पेट की चर्बी', 'પેટની ચરબી'], ['🥱', 'Sleepy after rice / roti', 'चावल / रोटी के बाद नींद', 'ભાત / રોટલી પછી ઊંઘ'], ['📏', 'Belly fat won’t go', 'पेट की चर्बी नहीं जाती', 'પેટની ચરબી ન જાય'], ['🫀', 'PCOS or fatty liver', 'PCOS या फैटी लिवर', 'PCOS કે fatty liver'], ['🍪', 'Frequent hunger, sweet cravings', 'बार-बार भूख, मीठे की तलब', 'વારંવાર ભૂખ, ગળ્યું ખાવાનું મન'], ['🧪', 'High uric acid', 'हाई यूरिक एसिड', 'High uric acid'], ['🩸', 'High triglycerides', 'हाई ट्राइग्लिसराइड', 'High triglycerides'], ['🟫', 'Dark, velvety skin on the neck', 'गर्दन पर काली, मखमली त्वचा', 'ગરદન પર કાળી, મખમલી ચામડી'], ['🩺', 'High blood pressure', 'हाई ब्लड प्रेशर', 'High blood pressure']],
      bad: [['What to do', 'क्या करें', 'શું કરવું'], [['Ask your doctor for: fasting sugar, HbA1c, lipid profile (and fasting insulin if advised)', 'डॉक्टर से टेस्ट पूछें: फ़ास्टिंग शुगर, HbA1c, लिपिड प्रोफ़ाइल (और ज़रूरत हो तो फ़ास्टिंग इंसुलिन)', 'ડૉક્ટરને test પૂછો: fasting sugar, HbA1c, lipid profile (અને જરૂર હોય તો fasting insulin)'], ['Less sugar and refined flour (maida)', 'चीनी और मैदा कम', 'ખાંડ અને મેંદો ઓછો'], ['Walk 10 minutes after every meal', 'हर खाने के बाद 10 मिनट टहलें', 'દરેક ભોજન પછી 10 મિનિટ ચાલો'], ['Strength exercise 3 times a week', 'हफ़्ते में 3 बार ताकत वाली कसरत', 'અઠવાડિયે 3 વાર તાકાતની કસરત'], ['Sleep 7–8 hours', '7–8 घंटे नींद', '7–8 કલાક ઊંઘ']]],
      note: ['These signs can have other causes too. Only a doctor and blood tests can say for sure.', 'ये संकेत दूसरी वजहों से भी हो सकते हैं। पक्का सिर्फ़ डॉक्टर और ब्लड टेस्ट बता सकते हैं।', 'આ સંકેતો બીજાં કારણોથી પણ હોઈ શકે. પાકું ફક્ત ડૉક્ટર અને blood test કહી શકે.'] },
    { c: '#7c3aed', t: ['15-minute sleep routine for recovery', 'रिकवरी के लिए 15 मिनट की नींद की आदत', 'Recovery માટે 15 મિનિટનો ઊંઘનો નિયમ'], type: 'list',
      rows: [
        ['📵', ['Screens off · 5 min', 'स्क्रीन बंद · 5 मिनट', 'Screen બંધ · 5 મિનિટ'], ['Put the phone away; bright screens keep the brain awake.', 'फ़ोन दूर रखें; तेज़ स्क्रीन दिमाग को जगाए रखती है।', 'ફોન દૂર રાખો; તેજ screen મગજને જાગતું રાખે.']],
        ['❄️', ['Cool, dark room · 1 min', 'ठंडा, अँधेरा कमरा · 1 मिनट', 'ઠંડો, અંધારો રૂમ · 1 મિનિટ'], ['Fan or AC on, lights off — deeper sleep.', 'पंखा या AC चालू, लाइट बंद — गहरी नींद।', 'પંખો કે AC ચાલુ, લાઇટ બંધ — ઊંડી ઊંઘ.']],
        ['🧘', ['Light stretch · 3 min', 'हल्का स्ट्रेच · 3 मिनट', 'હળવું stretching · 3 મિનિટ'], ['Child’s pose, lying twist — loosens the body.', 'बालासन, लेटकर ट्विस्ट — शरीर ढीला होता है।', 'બાલાસન, સૂઈને twist — શરીર ઢીલું થાય.']],
        ['📝', ['Plan tomorrow · 3 min', 'कल की योजना · 3 मिनट', 'કાલનું આયોજન · 3 મિનિટ'], ['Write 3 things for tomorrow — fewer thoughts in bed.', 'कल के 3 काम लिखें — बिस्तर में कम विचार।', 'કાલનાં 3 કામ લખો — પથારીમાં ઓછા વિચારો.']],
        ['🥛', ['Light, calm food (optional)', 'हल्का, शांत खाना (चाहें तो)', 'હળવું ખાવાનું (ઇચ્છા હોય તો)'], ['A few almonds or warm milk; no tea/coffee after 4 PM.', 'कुछ बादाम या गुनगुना दूध; शाम 4 बजे के बाद चाय/कॉफ़ी नहीं।', 'થોડી બદામ કે નવશેકું દૂધ; સાંજે 4 પછી ચા/કૉફી નહીં.']],
        ['⏰', ['Same bedtime every day', 'रोज़ एक ही समय पर सोएँ', 'રોજ એક જ સમયે સૂઓ'], ['Even on Sunday — the body learns the rhythm.', 'रविवार को भी — शरीर लय सीख लेता है।', 'રવિવારે પણ — શરીર લય શીખી જાય.']]
      ],
      f: ['✅ Better recovery · ✅ more energy · ✅ fewer cravings', '✅ बेहतर रिकवरी · ✅ ज़्यादा ऊर्जा · ✅ कम क्रेविंग', '✅ સારી recovery · ✅ વધુ શક્તિ · ✅ ઓછી ભૂખ-તલપ'] },
    { c: '#0891b2', t: ['14-day belly fat challenge 🔥', '14 दिन का पेट की चर्बी चैलेंज 🔥', '14 દિવસની પેટની ચરબી ચેલેન્જ 🔥'], type: 'check', habit: 1,
      rows: [['🚶', '10,000 steps', '10,000 कदम', '10,000 steps'], ['🧱', 'Plank — 5 min in total', 'प्लैंक — कुल 5 मिनट', 'Plank — કુલ 5 મિનિટ'], ['🚫', 'No sugary drinks', 'मीठे पेय नहीं', 'ગળ્યાં પીણાં નહીં'], ['🏠', '20-min home workout', '20 मिनट होम वर्कआउट', '20 મિનિટ ઘરે workout'], ['🍳', 'Protein in every meal', 'हर खाने में प्रोटीन', 'દરેક ભોજનમાં પ્રોટીન'], ['💧', '3 litres of water', '3 लीटर पानी', '3 લિટર પાણી'], ['😴', 'Sleep 7–8 hours', '7–8 घंटे नींद', '7–8 કલાક ઊંઘ']],
      f: ['No excuses — tick them every day for 14 days.', 'कोई बहाना नहीं — 14 दिन रोज़ टिक करें।', 'કોઈ બહાનું નહીં — 14 દિવસ રોજ ✓ કરો.'] },
    { c: '#65a30d', t: ['A healthy Indian eating day', 'एक सेहतमंद भारतीय खाने का दिन', 'એક સ્વસ્થ ભારતીય ખાવાનો દિવસ'], type: 'time',
      rows: [
        ['7:00', '🍋', ['Warm water / lemon water (no sugar)', 'गुनगुना पानी / नींबू पानी (बिना चीनी)', 'નવશેકું પાણી / લીંબુ પાણી (ખાંડ વગર)']],
        ['8:30', '🥣', ['Breakfast: poha with peanuts or moong chilla + curd', 'नाश्ता: मूंगफली वाला पोहा या मूंग चीला + दही', 'નાસ્તો: સિંગવાળા પૌંઆ કે મગના ચીલા + દહીં']],
        ['11:00', '🍎', ['A fruit or a glass of chaas', 'एक फल या एक गिलास छाछ', 'એક ફળ કે એક ગ્લાસ છાશ']],
        ['1:30', '🍛', ['Lunch: dal + sabzi + 2 rotli + salad + a little rice', 'दोपहर: दाल + सब्ज़ी + 2 रोटी + सलाद + थोड़ा चावल', 'બપોરે: દાળ + શાક + 2 રોટલી + સલાડ + થોડો ભાત']],
        ['5:00', '🥜', ['Roasted chana or makhana + tea without sugar', 'भुने चने या मखाना + बिना चीनी चाय', 'શેકેલા ચણા કે મખાના + ખાંડ વગરની ચા']],
        ['7:30', '🥗', ['Light dinner: khichdi + kadhi, or soup + sabzi-rotli', 'हल्का खाना: खिचड़ी + कढ़ी, या सूप + सब्ज़ी-रोटी', 'હળવું જમવાનું: ખીચડી + કઢી, કે સૂપ + શાક-રોટલી']],
        ['9:30', '🌙', ['Haldi milk (optional), then sleep by 10:30–11', 'हल्दी वाला दूध (चाहें तो), फिर 10:30–11 तक सोएँ', 'હળદરવાળું દૂધ (ઇચ્છા હોય તો), પછી 10:30–11 સુધીમાં સૂઓ']]
      ],
      note: ['Open Diet Planner for a full plan in grams made for your calories.', 'अपनी कैलोरी के हिसाब से ग्राम वाला पूरा प्लान डाइट प्लानर में देखें।', 'તમારી calories પ્રમાણે ગ્રામ સાથેનો પૂરો પ્લાન Diet Planner માં જુઓ.'] },
    { c: '#2563eb', t: ['First 4 weeks in the gym', 'जिम के पहले 4 हफ़्ते', 'જિમનાં પહેલાં 4 અઠવાડિયાં'], type: 'list',
      rows: [
        ['📅', ['3 days a week, full body', 'हफ़्ते में 3 दिन, पूरा शरीर', 'અઠવાડિયે 3 દિવસ, આખું શરીર'], ['Mon–Wed–Fri works well; walk on the other days.', 'सोम–बुध–शुक्र अच्छा है; बाकी दिन टहलें।', 'સોમ–બુધ–શુક્ર સારું રહે; બાકીના દિવસ ચાલો.']],
        ['🎯', ['Form before weight', 'वज़न से पहले सही तरीका', 'વજન કરતાં પહેલાં સાચી રીત'], ['Start light. Ask the trainer to check your squat and row.', 'हल्के से शुरू करें। ट्रेनर से स्क्वैट और रो चेक कराएँ।', 'હળવાથી શરૂ કરો. Trainer પાસે squat અને row તપાસાવો.']],
        ['🔢', ['2–3 sets of 10–15 reps', '10–15 रेप के 2–3 सेट', '10–15 વારના 2–3 set'], ['When 15 reps feel easy, add a little weight.', 'जब 15 रेप आसान लगें, थोड़ा वज़न बढ़ाएँ।', 'જ્યારે 15 વાર સહેલું લાગે, થોડું વજન વધારો.']],
        ['📓', ['Write it down', 'लिखकर रखें', 'લખી રાખો'], ['Note the weight and reps — you will see progress.', 'वज़न और रेप लिखें — प्रगति दिखेगी।', 'વજન અને વાર લખો — પ્રગતિ દેખાશે.']],
        ['🤕', ['Soreness is normal', 'दर्द सामान्य है', 'દુખાવો સામાન્ય છે'], ['Mild ache for 1–2 days is fine; sharp pain is not — stop.', '1–2 दिन हल्का दर्द ठीक है; तेज़ दर्द नहीं — रुकें।', '1–2 દિવસ હળવો દુખાવો ઠીક છે; તીવ્ર દુખાવો નહીં — અટકો.']]
      ] },
    { c: '#475569', t: ['Desk job? Move more', 'बैठने वाली नौकरी? ज़्यादा हिलें', 'બેઠાડુ નોકરી? વધુ હલનચલન'], type: 'grid',
      rows: [['⏱️', 'Stand up every 30–60 min', 'हर 30–60 मिनट में उठें', 'દર 30–60 મિનિટે ઊભા થાઓ'], ['📞', 'Walk during phone calls', 'फ़ोन पर बात करते हुए टहलें', 'ફોન પર વાત કરતાં ચાલો'], ['🪜', 'Stairs, not the lift', 'लिफ़्ट नहीं, सीढ़ियाँ', 'લિફ્ટ નહીં, દાદરા'], ['🙆', 'Neck & shoulder rolls', 'गर्दन और कंधे घुमाएँ', 'ગરદન અને ખભા ફેરવો'], ['💧', 'Water bottle on the desk', 'मेज़ पर पानी की बोतल', 'ટેબલ પર પાણીની બોટલ'], ['🪑', 'Sit straight, screen at eye level', 'सीधे बैठें, स्क्रीन आँखों के सामने', 'સીધા બેસો, screen આંખની સામે']] }
  ];

  var css = document.createElement('style');
  css.textContent =
    '.xtc{border-radius:18px;overflow:hidden;margin-top:14px;background:var(--card);border:1px solid var(--line);box-shadow:var(--sh)}.xtc .hd{padding:14px 16px;color:#fff}.xtc .hd b{display:block;font:800 19px/1.3 Manrope,Inter,"Hind Vadodara","Hind",sans-serif}.xtc .hd span{font-size:13px;opacity:.9}' +
    '.xtc .bd{padding:6px 14px 14px}.xtc .vs{display:grid;grid-template-columns:1fr 1fr;gap:8px}.xtc .vs .h{font-weight:800;text-align:center;padding:6px;border-radius:10px;margin-top:8px}.xtc .vs .c{display:flex;gap:8px;align-items:center;border-radius:12px;padding:8px;font-size:13px;line-height:1.3}' +
    '.xtc .vs .c i{font-style:normal;font-size:24px}.xtc .vs .bad{background:#fef2f2}.xtc .vs .good{background:#f0fdf4}.xtc .ls{display:flex;gap:12px;padding:10px 0;border-top:1px solid var(--line)}.xtc .ls:first-child{border-top:0}' +
    '.xtc .ls i{font-style:normal;font-size:26px;flex:none;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:var(--soft,#f3f4f6)}.xtc .ls b{display:block}.xtc .ls small{color:var(--mute);font-size:13px}' +
    '.xtc .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}.xtc .gr div{border-radius:12px;padding:10px 6px;text-align:center;font-size:12px;font-weight:700;line-height:1.3;background:var(--soft,#f3f4f6)}.xtc .gr div i{display:block;font-style:normal;font-size:28px;margin-bottom:4px}' +
    '.xtc .bad2{margin-top:10px;border-radius:12px;padding:10px 12px;background:#fff7ed}.xtc .bad2 b{display:block;margin-bottom:4px}.xtc .bad2 div{font-size:13px;padding:2px 0}.xtc .fm{margin-top:10px;font-weight:800;text-align:center;font-size:14px;line-height:1.5}' +
    '.xtc .nt{margin-top:10px;font-size:13px;color:var(--mute);border-top:1px dashed var(--line);padding-top:8px}.xtc .tm{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-left:3px solid #84cc16;margin-left:22px;padding-left:14px;position:relative}' +
    '.xtc .tm:before{content:"";position:absolute;left:-7px;top:13px;width:11px;height:11px;border-radius:50%;background:#65a30d}.xtc .tm b{flex:none;width:46px}.xtc .tm i{font-style:normal;font-size:20px}.xtc .ck{display:flex;gap:10px;align-items:center;padding:7px 0;font-weight:700}.xtc .ck i{font-style:normal;font-size:22px}' +
    'html.dark .xtc .vs .bad,[data-theme=dark] .xtc .vs .bad{background:#3f1d1d}html.dark .xtc .vs .good,[data-theme=dark] .xtc .vs .good{background:#14321f}html.dark .xtc .bad2,[data-theme=dark] .xtc .bad2{background:#3b2a1a}';
  document.head.appendChild(css);

  function three(r, k) { return r[li() + k] || r[k]; }
  function card(c, ci) {
    var h = '<div class="xtc"><div class="hd" style="background:linear-gradient(135deg,' + c.c + ',' + c.c + 'cc)"><b>' + esc(L(c.t)) + '</b>' + (c.s ? '<span>' + esc(L(c.s)) + '</span>' : '') + '</div><div class="bd">';
    if (c.type === 'vs') h += '<div class="vs"><div class="h" style="background:#fee2e2;color:#991b1b">' + esc(L(c.h[0])) + '</div><div class="h" style="background:#dcfce7;color:#166534">' + esc(L(c.h[1])) + '</div>' +
      c.rows.map(function (r) { return '<div class="c bad"><i>' + r[0][0] + '</i>' + esc(three(r[0], 1)) + '</div><div class="c good"><i>' + r[1][0] + '</i>' + esc(three(r[1], 1)) + '</div>'; }).join('') + '</div>';
    if (c.type === 'list') h += c.rows.map(function (r) { return '<div class="ls"><i>' + r[0] + '</i><div><b>' + esc(L(r[1])) + '</b><small>' + esc(L(r[2])) + '</small></div></div>'; }).join('');
    if (c.type === 'grid') h += '<div class="gr">' + c.rows.map(function (r) { return '<div><i>' + r[0] + '</i>' + esc(three(r, 1)) + '</div>'; }).join('') + '</div>';
    if (c.type === 'time') h += c.rows.map(function (r) { return '<div class="tm"><b>' + r[0] + '</b><i>' + r[1] + '</i><span>' + esc(L(r[2])) + '</span></div>'; }).join('');
    if (c.type === 'check') h += c.rows.map(function (r) { return '<div class="ck">✅ <i>' + r[0] + '</i>' + esc(three(r, 1)) + '</div>'; }).join('') +
      '<button type="button" data-th="' + ci + '" style="width:100%;margin-top:10px">' + esc(L(['＋ Add to my daily habits', '＋ मेरी रोज़ की आदतों में जोड़ें', '＋ મારી રોજની ટેવોમાં ઉમેરો'])) + '</button>';
    if (c.bad) h += '<div class="bad2"><b>' + esc(L(c.bad[0])) + '</b>' + c.bad[1].map(function (x) { return '<div>• ' + esc(L(x)) + '</div>'; }).join('') + '</div>';
    if (c.f) h += '<div class="fm" style="color:' + c.c + '">' + esc(L(c.f)) + '</div>';
    if (c.note) h += '<div class="nt">ℹ️ ' + esc(L(c.note)) + '</div>';
    return h + '</div></div>';
  }
  self.GYMTIPS = {
    html: function () { return CARDS.map(card).join(''); },
    // the challenge card's button: add its rules to the daily habits (Home)
    habits: function (ci) {
      var c = CARDS[ci], ctx = self.__xctx; if (!c || !ctx || !ctx.setSettings) return false;
      var H = Array.isArray(ctx.settings && ctx.settings.habits) ? ctx.settings.habits.slice() : ['nosugar', 'walkmeal', 'no8pm'];
      c.rows.forEach(function (r) { var k = 'u:' + three(r, 1).slice(0, 40); if (H.indexOf(k) < 0) H.push(k); });
      ctx.setSettings({ habits: H }); return true;
    }
  };
})();
