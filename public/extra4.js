// Daily health quiz (points + streak) and steps challenge with friends (shared Firestore doc per challenge). Loaded by extra3.js.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var lang = function () { return (self.I18N && self.I18N.lang) || 'gu'; };
  var li = function () { return Math.max(0, ['en', 'hi', 'gu'].indexOf(lang())); };
  var loc = function () { return (self.I18N && self.I18N.loc) || ['en-IN', 'hi-IN', 'gu-IN'][li()]; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var dstr = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var fmt = function (n) { return Math.round(n).toLocaleString(loc()); };
  var ctx = function () { return self.__xctx || null; };
  var flash = function (m) { var c = ctx(); if (c && c.flash) c.flash(m); };
  var setS = function (o) { var c = ctx(); if (c && c.setSettings) c.setSettings(o); };
  var dayN = function (d) { return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime() / 864e5); };

  var S = {
    qT: ['🧠 Today’s health quiz', '🧠 आज का हेल्थ क्विज़', '🧠 આજનો હેલ્થ ક્વિઝ'], qSub: ['One question a day · +10 points for a right answer.', 'रोज़ एक सवाल · सही जवाब पर +10 पॉइंट।', 'રોજ એક સવાલ · સાચા જવાબના +10 પોઇન્ટ.'],
    qRight: ['✅ Right! +10 points', '✅ सही! +10 पॉइंट', '✅ સાચું! +10 પોઇન્ટ'], qWrong: ['❌ Not quite.', '❌ सही नहीं।', '❌ સાચું નથી.'],
    qPts: ['⭐ {0} points · 🔥 {1}-day streak', '⭐ {0} पॉइंट · 🔥 {1} दिन लगातार', '⭐ {0} પોઇન્ટ · 🔥 {1} દિવસ સતત'], qNext: ['New question tomorrow 🌅', 'नया सवाल कल 🌅', 'નવો સવાલ કાલે 🌅'],
    cT: ['🏁 Steps challenge with friends', '🏁 दोस्तों के साथ स्टेप्स चैलेंज', '🏁 મિત્રો સાથે Steps ચેલેન્જ'],
    cSub: ['Make a challenge, add friends by their email, and see who walks the most. Friends can add you by your email too.', 'चैलेंज बनाएँ, दोस्तों को उनके ईमेल से जोड़ें, और देखें कौन सबसे ज़्यादा चलता है। दोस्त भी आपको आपके ईमेल से जोड़ सकते हैं।', 'ચેલેન્જ બનાવો, મિત્રોને એમના email થી ઉમેરો, અને જુઓ કોણ સૌથી વધુ ચાલે છે. મિત્રો પણ તમને તમારા email થી ઉમેરી શકે છે.'],
    cLogin: ['Log in to make or join a challenge.', 'चैलेंज बनाने या जुड़ने के लिए लॉगिन करें।', 'ચેલેન્જ બનાવવા કે જોડાવા login કરો.'],
    cName: ['Your name in the challenge', 'चैलेंज में आपका नाम', 'ચેલેન્જમાં તમારું નામ'], cDays: ['Days', 'दिन', 'દિવસ'],
    cMake: ['＋ New challenge', '＋ नया चैलेंज', '＋ નવી ચેલેન્જ'], cJoin: ['Join', 'जुड़ें', 'જોડાઓ'], cCode: ['Friend’s code', 'दोस्त का कोड', 'મિત્રનો code'],
    cShare: ['📤 Invite on WhatsApp', '📤 WhatsApp पर बुलाएँ', '📤 WhatsApp પર બોલાવો'], cLeave: ['Leave', 'छोड़ें', 'છોડો'],
    cLeft: ['{0} days left', '{0} दिन बाकी', '{0} દિવસ બાકી'], cEnded: ['Ended — winner: {0} 🏆', 'खत्म — विजेता: {0} 🏆', 'પૂરી — વિજેતા: {0} 🏆'], cStarts: ['Code: {0} · {1} days · {2} people', 'कोड: {0} · {1} दिन · {2} लोग', 'Code: {0} · {1} દિવસ · {2} લોકો'],
    cYou: ['you', 'आप', 'તમે'], cNoFind: ['No challenge with this code.', 'इस कोड का कोई चैलेंज नहीं।', 'આ code ની કોઈ ચેલેન્જ નથી.'], cFull: ['This challenge is full (30 people).', 'यह चैलेंज भर गया (30 लोग)।', 'આ ચેલેન્જ ભરાઈ ગઈ (30 લોકો).'],
    cJoined: ['You joined the challenge ✅', 'आप चैलेंज से जुड़ गए ✅', 'તમે ચેલેન્જમાં જોડાયા ✅'], cMade: ['Challenge made ✅ Now invite friends.', 'चैलेंज बन गया ✅ अब दोस्तों को बुलाएँ।', 'ચેલેન્જ બની ગઈ ✅ હવે મિત્રોને બોલાવો.'],
    cErr: ['Could not connect right now. Please try again in a little while.', 'अभी कनेक्ट नहीं हुआ। थोड़ी देर बाद फिर कोशिश करें।', 'હમણાં connect ન થયું. થોડી વાર પછી ફરી પ્રયત્ન કરો.'],
    cInv: ['Join my {0}-day steps challenge in Weight Tracker! 🏁\nI added you by your email — open the app, log in with that email and tap Join.\nMy email: {1}\n{2}', 'Weight Tracker में मेरे {0} दिन के स्टेप्स चैलेंज से जुड़ें! 🏁\nमैंने आपको आपके ईमेल से जोड़ा है — ऐप खोलें, उसी ईमेल से लॉगिन करें और जुड़ें दबाएँ।\nमेरा ईमेल: {1}\n{2}', 'Weight Tracker માં મારી {0} દિવસની Steps ચેલેન્જમાં જોડાઓ! 🏁\nમેં તમને તમારા email થી ઉમેર્યા છે — એપ ખોલો, એ જ email થી login કરો અને જોડાઓ દબાવો.\nમારો email: {1}\n{2}'],
    cMe: ['Friends can add you with: <b>{0}</b>', 'दोस्त आपको इससे जोड़ सकते हैं: <b>{0}</b>', 'મિત્રો તમને આ email થી ઉમેરી શકે: <b>{0}</b>'],
    cMails: ['Friends’ emails (the email they log in with)', 'दोस्तों के ईमेल (जिससे वे लॉगिन करते हैं)', 'મિત્રોના email (જેનાથી એ login કરે છે)'],
    cMailPh: ['friend@gmail.com', 'friend@gmail.com', 'friend@gmail.com'], cAddF: ['＋ Add friend', '＋ दोस्त जोड़ें', '＋ મિત્ર ઉમેરો'], cAddB: ['Add', 'जोड़ें', 'ઉમેરો'],
    cAdded: ['{0} friend(s) added ✅ They will see the invite when they open the app.', '{0} दोस्त जुड़े ✅ ऐप खोलने पर उन्हें न्योता दिखेगा।', '{0} મિત્ર ઉમેરાયા ✅ એપ ખોલશે ત્યારે એમને આમંત્રણ દેખાશે.'],
    cBadMail: ['Please write a correct email.', 'सही ईमेल लिखें।', 'સાચો email લખો.'], cInvT: ['{0} invited you to a {1}-day steps challenge', '{0} ने आपको {1} दिन के स्टेप्स चैलेंज में बुलाया', '{0} એ તમને {1} દિવસની Steps ચેલેન્જમાં બોલાવ્યા'],
    cIgnore: ['Not now', 'अभी नहीं', 'હમણાં નહીં'], cInfo: ['{0} days · {1} people', '{0} दिन · {1} लोग', '{0} દિવસ · {1} લોકો'], cWaiting: ['{0} invited, not joined yet', '{0} बुलाए गए, अभी जुड़े नहीं', '{0} ને બોલાવ્યા, હજુ જોડાયા નથી'],
    cMax: ['You can be in up to 3 challenges.', 'आप ज़्यादा से ज़्यादा 3 चैलेंज में रह सकते हैं।', 'તમે વધુમાં વધુ 3 ચેલેન્જમાં રહી શકો.'], cLeaveQ: ['Leave this challenge?', 'यह चैलेंज छोड़ें?', 'આ ચેલેન્જ છોડવી છે?'],
    cWait: ['Please wait…', 'रुकिए…', 'થોડી રાહ જુઓ…']
  };
  function t(k) { var a = S[k], s = a[li()] || a[0], args = arguments; return typeof s === 'string' ? s.replace(/\{(\d)\}/g, function (m, i) { return args[+i + 1]; }) : s; }

  // [question, options, right index, why] per language: en, hi, gu
  var Q = [
    [['How much weight loss per week is healthy?', ['2–3 kg', '0.5–1 kg', '5 kg', 'No limit'], 1, 'Slow, steady loss (0.5–1 kg) keeps muscle and stays off.'], ['हर हफ़्ते कितना वज़न घटाना सही है?', ['2–3 kg', '0.5–1 kg', '5 kg', 'कोई सीमा नहीं'], 1, 'धीरे (0.5–1 kg) घटाने से मसल बचती है और वज़न वापस नहीं आता।'], ['દર અઠવાડિયે કેટલું વજન ઘટાડવું યોગ્ય છે?', ['2–3 kg', '0.5–1 kg', '5 kg', 'કોઈ મર્યાદા નહીં'], 1, 'ધીમે (0.5–1 kg) ઘટે તો સ્નાયુ બચે અને વજન પાછું ન આવે.']],
    [['Which has the most protein per bowl?', ['Rice', 'Moong dal', 'Potato sabzi', 'Poha'], 1, 'Dals are the best everyday veg protein.'], ['एक कटोरी में सबसे ज़्यादा प्रोटीन किसमें?', ['चावल', 'मूंग दाल', 'आलू सब्ज़ी', 'पोहा'], 1, 'दालें रोज़ का सबसे अच्छा शाकाहारी प्रोटीन हैं।'], ['એક વાટકીમાં સૌથી વધુ પ્રોટીન શેમાં?', ['ભાત', 'મગની દાળ', 'બટાકાનું શાક', 'પૌંઆ'], 1, 'દાળ રોજનું સૌથી સારું શાકાહારી પ્રોટીન છે.']],
    [['1 kg of body fat is about how many calories?', ['1,000', '3,500', '7,700', '20,000'], 2, 'About 7,700 kcal — so a 500 kcal daily cut ≈ 0.5 kg a week.'], ['1 kg चर्बी में लगभग कितनी कैलोरी?', ['1,000', '3,500', '7,700', '20,000'], 2, 'लगभग 7,700 kcal — रोज़ 500 kcal कम ≈ हफ़्ते में 0.5 kg।'], ['1 kg ચરબીમાં આશરે કેટલી calories?', ['1,000', '3,500', '7,700', '20,000'], 2, 'આશરે 7,700 kcal — રોજ 500 kcal ઓછી ≈ અઠવાડિયે 0.5 kg.']],
    [['Best drink to cut calories?', ['Fruit juice', 'Cold drink', 'Chaas / water', 'Sweet lassi'], 2, 'Chaas and water fill you up with almost no calories.'], ['कैलोरी कम करने के लिए सबसे अच्छा पेय?', ['फलों का जूस', 'कोल्ड ड्रिंक', 'छाछ / पानी', 'मीठी लस्सी'], 2, 'छाछ और पानी में लगभग कोई कैलोरी नहीं।'], ['Calories ઘટાડવા સૌથી સારું પીણું?', ['ફળનો જ્યુસ', 'કોલ્ડ ડ્રિંક', 'છાશ / પાણી', 'મીઠી લસ્સી'], 2, 'છાશ અને પાણીમાં લગભગ કોઈ calories નથી.']],
    [['Why walk 10 minutes after a meal?', ['It burns all the food', 'It lowers the blood-sugar spike', 'It is bad for digestion', 'No reason'], 1, 'A short walk helps muscles use the sugar from the meal.'], ['खाने के बाद 10 मिनट क्यों टहलें?', ['सारा खाना जल जाता है', 'ब्लड शुगर कम बढ़ती है', 'पाचन बिगड़ता है', 'कोई कारण नहीं'], 1, 'छोटी सैर से मसल खाने की शुगर इस्तेमाल करती हैं।'], ['જમ્યા પછી 10 મિનિટ કેમ ચાલવું?', ['બધું ખાવાનું બળી જાય', 'બ્લડ શુગર ઓછી વધે', 'પાચન બગડે', 'કોઈ કારણ નહીં'], 1, 'થોડું ચાલવાથી સ્નાયુ ખાવાની શુગર વાપરે છે.']],
    [['How many hours of sleep help weight loss?', ['4–5', '7–8', '11–12', 'Sleep does not matter'], 1, 'Short sleep raises hunger hormones.'], ['वज़न घटाने के लिए कितने घंटे नींद?', ['4–5', '7–8', '11–12', 'नींद से फ़र्क नहीं'], 1, 'कम नींद से भूख के हार्मोन बढ़ते हैं।'], ['વજન ઘટાડવા કેટલા કલાક ઊંઘ?', ['4–5', '7–8', '11–12', 'ઊંઘથી ફરક ન પડે'], 1, 'ઓછી ઊંઘથી ભૂખ વધારતા hormones વધે છે.']],
    [['Which snack is lowest in calories?', ['Farsan (100 g)', 'Roasted makhana (25 g)', 'Biscuits (5)', 'Samosa'], 1, 'Makhana is light, crunchy and filling.'], ['किस नाश्ते में सबसे कम कैलोरी?', ['फरसाण (100 g)', 'भुना मखाना (25 g)', 'बिस्किट (5)', 'समोसा'], 1, 'मखाना हल्का, कुरकुरा और पेट भरने वाला है।'], ['કયા નાસ્તામાં સૌથી ઓછી calories?', ['ફરસાણ (100 g)', 'શેકેલા મખાના (25 g)', 'બિસ્કિટ (5)', 'સમોસા'], 1, 'મખાના હળવા, કરકરા અને પેટ ભરે એવા છે.']],
    [['Which roti is the best choice?', ['Butter naan', 'Phulka without ghee', 'Puri', 'Paratha with butter'], 1, 'A plain phulka is about 70–80 kcal.'], ['कौन सी रोटी सबसे अच्छी?', ['बटर नान', 'बिना घी का फुलका', 'पूरी', 'मक्खन वाला पराठा'], 1, 'सादा फुलका लगभग 70–80 kcal।'], ['કઈ રોટલી સૌથી સારી?', ['બટર નાન', 'ઘી વગરની ફુલકા રોટલી', 'પૂરી', 'માખણવાળો પરોઠો'], 1, 'સાદી ફુલકા આશરે 70–80 kcal.']],
    [['How much water a day for most adults?', ['1 glass', '2–3 litres', '8 litres', 'Only when thirsty, 2 glasses'], 1, '2–3 litres (8–12 glasses), more in summer.'], ['ज़्यादातर बड़ों को रोज़ कितना पानी?', ['1 गिलास', '2–3 लीटर', '8 लीटर', 'सिर्फ़ 2 गिलास'], 1, '2–3 लीटर (8–12 गिलास), गर्मी में ज़्यादा।'], ['મોટાભાગના લોકોએ રોજ કેટલું પાણી?', ['1 ગ્લાસ', '2–3 લિટર', '8 લિટર', 'ફક્ત 2 ગ્લાસ'], 1, '2–3 લિટર (8–12 ગ્લાસ), ઉનાળામાં વધુ.']],
    [['What is a healthy waist for Indian men?', ['Below 90 cm', 'Below 110 cm', 'Any size', 'Below 120 cm'], 0, 'Waist over 90 cm (men) / 80 cm (women) raises health risks.'], ['भारतीय पुरुषों की स्वस्थ कमर?', ['90 cm से कम', '110 cm से कम', 'कुछ भी', '120 cm से कम'], 0, '90 cm (पुरुष) / 80 cm (महिला) से ज़्यादा कमर से जोखिम बढ़ता है।'], ['ભારતીય પુરુષોની સ્વસ્થ કમર?', ['90 cm થી ઓછી', '110 cm થી ઓછી', 'કોઈ પણ', '120 cm થી ઓછી'], 0, '90 cm (પુરુષ) / 80 cm (સ્ત્રી) થી વધુ કમરથી જોખમ વધે.']],
    [['Steps a day for good health?', ['1,000', '7,000–10,000', '50,000', 'Steps do not matter'], 1, '7,000–10,000 steps a day is a great target.'], ['अच्छी सेहत के लिए रोज़ कितने कदम?', ['1,000', '7,000–10,000', '50,000', 'कदम ज़रूरी नहीं'], 1, 'रोज़ 7,000–10,000 कदम बढ़िया लक्ष्य है।'], ['સારા સ્વાસ્થ્ય માટે રોજ કેટલાં steps?', ['1,000', '7,000–10,000', '50,000', 'Steps જરૂરી નથી'], 1, 'રોજ 7,000–10,000 steps સરસ target છે.']],
    [['Which oil amount is right for a day?', ['Half a cup', '3–4 teaspoons', '10 tablespoons', 'As much as you like'], 1, '3–4 teaspoons of oil/ghee a day is enough.'], ['रोज़ कितना तेल ठीक है?', ['आधा कप', '3–4 चम्मच', '10 बड़े चम्मच', 'जितना चाहें'], 1, 'रोज़ 3–4 छोटे चम्मच तेल/घी काफ़ी है।'], ['રોજ કેટલું તેલ યોગ્ય?', ['અડધો કપ', '3–4 ચમચી', '10 મોટા ચમચા', 'જેટલું ગમે'], 1, 'રોજ 3–4 નાની ચમચી તેલ/ઘી પૂરતું છે.']],
    [['Best way to eat a fruit?', ['As juice', 'Whole, with skin if edible', 'With sugar', 'Only at night'], 1, 'Whole fruit has fibre that keeps you full.'], ['फल खाने का सबसे अच्छा तरीका?', ['जूस बनाकर', 'पूरा, छिलके सहित (अगर खाने लायक)', 'चीनी के साथ', 'सिर्फ़ रात को'], 1, 'पूरे फल में फ़ाइबर होता है जो पेट भरा रखता है।'], ['ફળ ખાવાની સૌથી સારી રીત?', ['જ્યુસ બનાવીને', 'આખું, છાલ સાથે (જો ખવાય તો)', 'ખાંડ સાથે', 'ફક્ત રાત્રે'], 1, 'આખા ફળમાં fibre છે જે પેટ ભરેલું રાખે.']],
    [['Half your plate should be…', ['Rice', 'Vegetables & salad', 'Sweets', 'Fried items'], 1, 'Half vegetables, a quarter dal/protein, a quarter roti/rice.'], ['आपकी थाली का आधा हिस्सा…', ['चावल', 'सब्ज़ी और सलाद', 'मिठाई', 'तली चीज़ें'], 1, 'आधी सब्ज़ी, चौथाई दाल/प्रोटीन, चौथाई रोटी/चावल।'], ['તમારી થાળીનો અડધો ભાગ…', ['ભાત', 'શાક અને સલાડ', 'મીઠાઈ', 'તળેલું'], 1, 'અડધું શાક, પા ભાગ દાળ/પ્રોટીન, પા ભાગ રોટલી/ભાત.']],
    [['Weighing yourself is most accurate…', ['After dinner', 'Morning, after toilet, before food', 'After exercise', 'Any time'], 1, 'Same time each morning gives a fair comparison.'], ['वज़न सबसे सही कब नापें?', ['रात के खाने के बाद', 'सुबह, शौच के बाद, खाने से पहले', 'कसरत के बाद', 'कभी भी'], 1, 'रोज़ सुबह एक ही समय नापने से सही तुलना होती है।'], ['વજન સૌથી સાચું ક્યારે માપવું?', ['રાત્રે જમ્યા પછી', 'સવારે, toilet પછી, ખાતાં પહેલાં', 'કસરત પછી', 'ગમે ત્યારે'], 1, 'રોજ સવારે એક જ સમયે માપો તો સાચી સરખામણી થાય.']],
    [['Weight went up 1 kg after one heavy meal. It is mostly…', ['Fat', 'Water & food weight', 'Muscle', 'Bones'], 1, 'Salt and carbs hold water; it drops in 2–3 days.'], ['एक भारी खाने के बाद 1 kg बढ़ा। यह ज़्यादातर…', ['चर्बी', 'पानी और खाने का वज़न', 'मसल', 'हड्डी'], 1, 'नमक और कार्ब्स पानी रोकते हैं; 2–3 दिन में उतर जाता है।'], ['એક ભારે જમણ પછી 1 kg વધ્યું. એ મોટાભાગે…', ['ચરબી', 'પાણી અને ખાવાનું વજન', 'સ્નાયુ', 'હાડકાં'], 1, 'મીઠું અને carbs પાણી રોકે છે; 2–3 દિવસમાં ઊતરી જાય.']],
    [['Which breakfast keeps you full longest?', ['Biscuits & tea', 'Moong chilla with curd', 'White bread & jam', 'Only tea'], 1, 'Protein + fibre = full for longer.'], ['कौन सा नाश्ता सबसे देर तक पेट भरा रखता है?', ['बिस्किट और चाय', 'मूंग चीला और दही', 'सफ़ेद ब्रेड और जैम', 'सिर्फ़ चाय'], 1, 'प्रोटीन + फ़ाइबर = देर तक पेट भरा।'], ['કયો નાસ્તો સૌથી લાંબો સમય પેટ ભરેલું રાખે?', ['બિસ્કિટ અને ચા', 'મગના ચીલા અને દહીં', 'સફેદ બ્રેડ અને જામ', 'ફક્ત ચા'], 1, 'પ્રોટીન + fibre = લાંબો સમય પેટ ભરેલું.']],
    [['Daily protein for weight loss is about…', ['10 g', '0.8–1 g per kg body weight', '300 g', 'Not needed'], 1, 'Enough protein protects muscle while you lose fat.'], ['वज़न घटाते समय रोज़ प्रोटीन लगभग…', ['10 g', 'हर kg वज़न पर 0.8–1 g', '300 g', 'ज़रूरी नहीं'], 1, 'पर्याप्त प्रोटीन से मसल बचती है।'], ['વજન ઘટાડતી વખતે રોજ પ્રોટીન આશરે…', ['10 g', 'દરેક kg વજને 0.8–1 g', '300 g', 'જરૂરી નથી'], 1, 'પૂરતું પ્રોટીન સ્નાયુ બચાવે છે.']],
    [['Tea with 2 spoons sugar, 3 times a day adds about…', ['10 kcal', '120 kcal', '1,000 kcal', 'Nothing'], 1, 'About 40 kcal of sugar per cup — it adds up.'], ['2 चम्मच चीनी वाली चाय, दिन में 3 बार, जोड़ती है लगभग…', ['10 kcal', '120 kcal', '1,000 kcal', 'कुछ नहीं'], 1, 'हर कप में चीनी की लगभग 40 kcal — जुड़ती जाती है।'], ['2 ચમચી ખાંડવાળી ચા, દિવસમાં 3 વાર, ઉમેરે આશરે…', ['10 kcal', '120 kcal', '1,000 kcal', 'કંઈ નહીં'], 1, 'દરેક કપમાં ખાંડની આશરે 40 kcal — ભેગી થાય.']],
    [['Strength exercise (squats, push-ups) helps because…', ['It only builds big muscles', 'It keeps muscle so you burn more', 'It makes you gain fat', 'It is only for young people'], 1, 'Muscle burns more calories even at rest.'], ['ताकत वाली कसरत (स्क्वैट, पुश-अप) क्यों?', ['सिर्फ़ बड़ी मसल बनती है', 'मसल बचती है तो ज़्यादा कैलोरी जलती है', 'चर्बी बढ़ती है', 'सिर्फ़ जवानों के लिए'], 1, 'मसल आराम में भी ज़्यादा कैलोरी जलाती है।'], ['તાકાતની કસરત (squats, push-ups) કેમ?', ['ફક્ત મોટા સ્નાયુ બને', 'સ્નાયુ બચે તો વધુ calories બળે', 'ચરબી વધે', 'ફક્ત યુવાનો માટે'], 1, 'સ્નાયુ આરામમાં પણ વધુ calories બાળે છે.']],
    [['Eating slowly helps because…', ['Food gets cold', 'The brain needs ~20 min to feel full', 'It burns calories', 'It has no effect'], 1, 'Slow eating = you notice fullness and eat less.'], ['धीरे खाने से क्या फ़ायदा?', ['खाना ठंडा होता है', 'दिमाग को पेट भरने का एहसास ~20 मिनट में होता है', 'कैलोरी जलती है', 'कोई असर नहीं'], 1, 'धीरे खाने से पेट भरने का पता चलता है और कम खाते हैं।'], ['ધીમે જમવાથી શું ફાયદો?', ['ખાવાનું ઠંડું થાય', 'મગજને પેટ ભરાયાનો અહેસાસ ~20 મિનિટે થાય', 'Calories બળે', 'કોઈ અસર નહીં'], 1, 'ધીમે જમો તો પેટ ભરાયાની ખબર પડે અને ઓછું ખવાય.']],
    [['Which is a whole grain?', ['Maida', 'Bajra', 'Sugar', 'Sabudana'], 1, 'Bajra, jowar, ragi and whole wheat are whole grains.'], ['साबुत अनाज कौन सा है?', ['मैदा', 'बाजरा', 'चीनी', 'साबूदाना'], 1, 'बाजरा, ज्वार, रागी और गेहूं साबुत अनाज हैं।'], ['આખું અનાજ કયું?', ['મેંદો', 'બાજરી', 'ખાંડ', 'સાબુદાણા'], 1, 'બાજરી, જુવાર, રાગી અને ઘઉં આખાં અનાજ છે.']],
    [['A weight plateau for 2 weeks means you should…', ['Give up', 'Stay consistent and check portions', 'Stop eating', 'Eat sweets'], 1, 'Plateaus are normal — keep going, check portions and steps.'], ['2 हफ़्ते वज़न रुका रहे तो…', ['छोड़ दें', 'लगातार रहें और मात्रा जाँचें', 'खाना बंद करें', 'मिठाई खाएँ'], 1, 'रुकना आम है — जारी रखें, मात्रा और कदम जाँचें।'], ['2 અઠવાડિયાં વજન અટકી જાય તો…', ['છોડી દો', 'સતત રહો અને પ્રમાણ તપાસો', 'ખાવાનું બંધ કરો', 'મીઠાઈ ખાઓ'], 1, 'અટકવું સામાન્ય છે — ચાલુ રાખો, પ્રમાણ અને steps તપાસો.']],
    [['Sprouted moong is good because…', ['It has more sugar', 'It is high in protein and fibre', 'It has no nutrients', 'It must be fried'], 1, 'Sprouts are a cheap home protein snack.'], ['अंकुरित मूंग क्यों अच्छे?', ['उनमें ज़्यादा शुगर', 'उनमें प्रोटीन और फ़ाइबर ज़्यादा', 'कोई पोषण नहीं', 'तलने पड़ते हैं'], 1, 'अंकुरित मूंग सस्ता घरेलू प्रोटीन नाश्ता है।'], ['ફણગાવેલા મગ કેમ સારા?', ['એમાં વધુ શુગર', 'એમાં પ્રોટીન અને fibre વધુ', 'કોઈ પોષણ નહીં', 'તળવા પડે'], 1, 'ફણગાવેલા મગ સસ્તો ઘરનો પ્રોટીન નાસ્તો છે.']]
  ];

  // ---------- quiz ----------
  function qState() { var c = ctx(), q = c && c.settings && c.settings.quiz; return q && typeof q === 'object' ? q : { pts: 0, st: 0, d: '', a: -1, last: '' }; }
  function renderQuiz() {
    var host = $('v-home'); if (!host || !ctx()) return;
    var c = $('xquiz');
    if (!c) {
      c = document.createElement('div'); c.className = 'card'; c.id = 'xquiz'; host.appendChild(c);
      c.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-o]'); if (!b) return;
        var s = JSON.parse(JSON.stringify(qState())), today = dstr(new Date()); if (s.d === today) return;
        var dn = dayN(new Date()), q = Q[dn % Q.length][li()] || Q[dn % Q.length][0], ok = +b.dataset.o === q[2];
        var yest = dstr(new Date(Date.now() - 864e5));
        s.st = ok ? (s.last === yest ? (s.st || 0) + 1 : 1) : 0; if (ok) { s.pts = (s.pts || 0) + 10; s.last = today; }
        s.d = today; s.a = +b.dataset.o; setS({ quiz: s }); renderQuiz();
      });
    }
    var s = qState(), today = dstr(new Date()), dn = dayN(new Date()), q = Q[dn % Q.length][li()] || Q[dn % Q.length][0], ans = s.d === today;
    var st = s.last === today || s.last === dstr(new Date(Date.now() - 864e5)) ? (s.st || 0) : 0;
    var h = '<h2>' + t('qT') + '</h2><div class="sub">' + t('qSub') + '</div><div style="font-weight:700;font-size:17px;margin:12px 0 8px">' + esc(q[0]) + '</div><div class="xqo">' +
      q[1].map(function (o, i) {
        var cls = ans ? (i === q[2] ? ' ok' : i === s.a ? ' no' : '') : '';
        return '<button type="button" class="ghost' + cls + '" data-o="' + i + '"' + (ans ? ' disabled' : '') + '>' + esc(o) + '</button>';
      }).join('') + '</div>';
    if (ans) h += '<div style="margin-top:10px;font-weight:700">' + (s.a === q[2] ? t('qRight') : t('qWrong')) + '</div><div class="sub">💡 ' + esc(q[3]) + '</div><div class="sub" style="margin-top:6px">' + t('qNext') + '</div>';
    if (s.pts) h += '<div style="margin-top:10px;font-weight:700;color:#ea580c">' + t('qPts', fmt(s.pts), st) + '</div>';
    if (c.innerHTML !== h) c.innerHTML = h;
  }

  // ---------- friends challenge (invite by email) ----------
  // challenges/{id}: { owner, start, days, type, made, emails: [invited + joined, lower case], members: { uid: { n, v, at } } }
  var FB = 'https://www.gstatic.com/firebasejs/10.12.2/', fbP = null, CH = {}, lastFetch = 0, busy = false, err = '', hidden = {};
  try { hidden = JSON.parse(localStorage.getItem('wt-chal-hide') || '{}'); } catch (e) {}
  function fb() {
    if (!fbP) fbP = Promise.all([import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js'), import(FB + 'firebase-firestore.js')]).then(function (m) {
      var app = m[0].getApps()[0]; if (!app) throw new Error('no app');
      return { F: m[2], fs: m[2].getFirestore(app), auth: m[1].getAuth(app) };
    });
    return fbP.catch(function (e) { fbP = null; throw e; });
  }
  function user() { return fb().then(function (x) { var u = x.auth.currentUser; if (!u || !u.email) throw new Error('login'); x.u = u; x.em = u.email.toLowerCase(); return x; }); }
  function myName() { var c = ctx(), n = c && c.settings && c.settings.chalName; return n || ''; }
  function stepsBetween(a, b) { var c = ctx(); return ((c && c.steps) || []).reduce(function (s, x) { return x.d >= a && x.d <= b ? s + (+x.n || 0) : s; }, 0); }
  function endD(ch) { var p = ch.start.split('-'); return dstr(new Date(+p[0], +p[1] - 1, +p[2] + ch.days - 1)); }
  function mine(ch) { var today = dstr(new Date()), e = endD(ch); return stepsBetween(ch.start, today < e ? today : e); }
  function joined(ch) { return !!(ch.members && self.__xuid && ch.members[self.__xuid]); }
  var okMail = function (s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s); };
  function mails(txt) { return String(txt || '').toLowerCase().split(/[\s,;]+/).filter(okMail).filter(function (v, i, a) { return a.indexOf(v) === i; }); }
  // read every challenge my email is in, and keep my own steps up to date in the ones I joined
  function refresh(force) {
    if (busy) return;
    if (!force && Date.now() - lastFetch < 120000) return;
    lastFetch = Date.now();
    user().then(function (x) {
      self.__xuid = x.u.uid; self.__xem = x.em;
      return x.F.getDocs(x.F.query(x.F.collection(x.fs, 'challenges'), x.F.where('emails', 'array-contains', x.em))).then(function (snap) {
        CH = {}; var ups = [];
        snap.forEach(function (d) {
          var ch = d.data(); ch.id = d.id; CH[d.id] = ch;
          var me = ch.members && ch.members[x.u.uid];
          if (me) {
            var v = mine(ch), nm = myName() || me.n;
            if (me.v !== v || me.n !== nm) { var up = {}; up['members.' + x.u.uid] = { n: nm, v: v, at: Date.now() }; ch.members[x.u.uid] = up['members.' + x.u.uid]; ups.push(x.F.updateDoc(d.ref, up)); }
          }
        });
        return Promise.all(ups);
      });
    }).then(function () { err = ''; renderChal(); }, function (e) { err = e && e.message === 'login' ? '' : t('cErr'); renderChal(); });
  }
  function code6() { var A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', s = ''; for (var i = 0; i < 8; i++) s += A[Math.floor(Math.random() * A.length)]; return s; }
  function activeCount() { return Object.keys(CH).filter(function (k) { return joined(CH[k]) && dstr(new Date()) <= endD(CH[k]); }).length; }
  function make(days, name, friends) {
    if (activeCount() >= 3) { flash(t('cMax')); return; }
    busy = true; renderChal();
    user().then(function (x) {
      var m = {}; m[x.u.uid] = { n: name, v: 0, at: Date.now() };
      var em = [x.em].concat(friends.filter(function (e) { return e !== x.em; })).slice(0, 30);
      var ch = { owner: x.u.uid, start: dstr(new Date()), days: days, type: 'steps', made: Date.now(), emails: em, members: m };
      return x.F.setDoc(x.F.doc(x.fs, 'challenges/' + code6()), ch).then(function () { setS({ chalName: name }); flash(t('cMade')); });
    }).then(function () { busy = false; err = ''; refresh(true); }, function () { busy = false; err = t('cErr'); renderChal(); });
  }
  function join(id, name) {
    if (activeCount() >= 3) { flash(t('cMax')); return; }
    busy = true; renderChal();
    user().then(function (x) {
      var up = {}; up['members.' + x.u.uid] = { n: name, v: 0, at: Date.now() };
      return x.F.updateDoc(x.F.doc(x.fs, 'challenges/' + id), up).then(function () { setS({ chalName: name }); flash(t('cJoined')); });
    }).then(function () { busy = false; err = ''; refresh(true); }, function () { busy = false; err = t('cErr'); renderChal(); });
  }
  function invite(id, list) {
    if (!list.length) { flash(t('cBadMail')); return; }
    var ch = CH[id]; if (ch && (ch.emails || []).length + list.length > 30) { flash(t('cFull')); return; }
    busy = true; renderChal();
    user().then(function (x) { return x.F.updateDoc(x.F.doc(x.fs, 'challenges/' + id), { emails: x.F.arrayUnion.apply(null, list) }); })
      .then(function () { busy = false; err = ''; flash(t('cAdded', list.length)); refresh(true); }, function () { busy = false; err = t('cErr'); renderChal(); });
  }
  function leave(id) {
    if (!confirm(t('cLeaveQ'))) return;
    user().then(function (x) { var up = { emails: x.F.arrayRemove(x.em) }; up['members.' + x.u.uid] = x.F.deleteField(); return x.F.updateDoc(x.F.doc(x.fs, 'challenges/' + id), up); })
      .then(function () { delete CH[id]; renderChal(); }, function () { err = t('cErr'); renderChal(); });
  }
  function share(id) {
    var ch = CH[id], txt = t('cInv', ch ? ch.days : 7, self.__xem || '', 'https://myweighttraker.web.app'), url = 'https://wa.me/?text=' + encodeURIComponent(txt);
    if (self.WTApp && self.WTApp.openUrl) { try { self.WTApp.openUrl(url); return; } catch (e) {} }
    if (navigator.share) { navigator.share({ text: txt }).catch(function () {}); return; }
    window.open(url, '_blank');
  }
  var openAdd = '';
  function renderChal() {
    var host = $('v-home'), cx = ctx(); if (!host || !cx) return;
    var c = $('xchal');
    if (!c) {
      c = document.createElement('div'); c.className = 'card'; c.id = 'xchal'; host.appendChild(c);
      c.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || busy) return;
        var nm = (($('xcname') || {}).value || myName() || '').trim().slice(0, 20);
        if (b.dataset.a === 'make') { if (!nm) { $('xcname').focus(); return; } make(+(($('xcdays') || {}).value || 7), nm, mails(($('xcmails') || {}).value)); }
        if (b.dataset.jn) { if (!nm) { var n0 = $('xcname'); if (n0) n0.focus(); flash(t('cName')); return; } join(b.dataset.jn, nm); }
        if (b.dataset.ig) { hidden[b.dataset.ig] = 1; try { localStorage.setItem('wt-chal-hide', JSON.stringify(hidden)); } catch (e2) {} renderChal(); }
        if (b.dataset.ad) { openAdd = openAdd === b.dataset.ad ? '' : b.dataset.ad; renderChal(); }
        if (b.dataset.ads) { invite(b.dataset.ads, mails(($('xcadd') || {}).value)); openAdd = ''; }
        if (b.dataset.sh) share(b.dataset.sh);
        if (b.dataset.lv) leave(b.dataset.lv);
      });
    }
    var logged = !!(self.FIREBASE_CONFIG && $('acct') && !$('acct').hidden), h = '<h2>' + t('cT') + '</h2><div class="sub">' + t('cSub') + '</div>';
    if (!logged) { h += '<div class="sub" style="margin-top:8px">' + t('cLogin') + '</div>'; if (c.innerHTML !== h) c.innerHTML = h; return; }
    var today = dstr(new Date()), ids = Object.keys(CH).sort(function (a, b) { return (CH[b].made || 0) - (CH[a].made || 0); });
    var inv = ids.filter(function (id) { return !joined(CH[id]) && !hidden[id] && today <= endD(CH[id]); }), act = ids.filter(function (id) { return joined(CH[id]); });
    if (self.__xem) h += '<div class="sub" style="margin-top:6px">' + t('cMe', esc(self.__xem)) + '</div>';
    inv.forEach(function (id) {
      var ch = CH[id], ow = ch.members && ch.members[ch.owner];
      h += '<div class="xcb inv"><b>📩 ' + t('cInvT', esc(ow ? ow.n : '?'), ch.days) + '</b><div style="display:flex;gap:8px;margin-top:10px"><button type="button" data-jn="' + id + '" style="flex:2">' + t('cJoin') + '</button><button type="button" class="ghost" data-ig="' + id + '" style="flex:1">' + t('cIgnore') + '</button></div></div>';
    });
    act.forEach(function (id) {
      var ch = CH[id], M = Object.keys(ch.members || {}).map(function (k) { var m = ch.members[k]; return { k: k, n: m.n, v: +m.v || 0 }; }).sort(function (a, b) { return b.v - a.v; });
      var e = endD(ch), ended = today > e, left = Math.max(0, Math.round((new Date(e + 'T12:00') - new Date(today + 'T12:00')) / 864e5) + 1), top = M[0] ? M[0].v || 1 : 1;
      var waiting = (ch.emails || []).length - M.length;
      h += '<div class="xcb"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>' + (ended ? t('cEnded', esc(M[0] ? M[0].n : '')) : t('cLeft', left)) + '</b><span class="sub">' + t('cInfo', ch.days, M.length) + '</span></div>' +
        M.map(function (m, i) { var me = m.k === self.__xuid; return '<div class="xlb' + (me ? ' me' : '') + '"><span>' + (['🥇', '🥈', '🥉'][i] || (i + 1) + '.') + '</span><span style="flex:1">' + esc(m.n) + (me ? ' (' + t('cYou') + ')' : '') + '<i style="width:' + Math.round(m.v / top * 100) + '%"></i></span><b>' + fmt(m.v) + '</b></div>'; }).join('') +
        (waiting > 0 ? '<div class="sub" style="margin-top:4px">⏳ ' + t('cWaiting', waiting) + '</div>' : '') +
        (openAdd === id ? '<div style="display:flex;gap:8px;margin-top:10px"><input id="xcadd" type="email" inputmode="email" placeholder="' + esc(t('cMailPh')) + '" style="flex:1;min-width:0"><button type="button" data-ads="' + id + '">' + t('cAddB') + '</button></div>' : '') +
        '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">' + (ended ? '' : '<button type="button" data-ad="' + id + '" style="flex:1">' + t('cAddF') + '</button><button type="button" class="ghost" data-sh="' + id + '">' + t('cShare') + '</button>') + '<button type="button" class="ghost" data-lv="' + id + '">' + t('cLeave') + '</button></div></div>';
    });
    if (activeCount() < 3) {
      h += '<div class="xcf"><label for="xcname">' + t('cName') + '</label><input id="xcname" maxlength="20" value="' + esc(myName()) + '">' +
        '<label for="xcmails" style="margin-top:8px;display:block">' + t('cMails') + '</label><textarea id="xcmails" rows="2" inputmode="email" placeholder="friend1@gmail.com, friend2@gmail.com" style="width:100%"></textarea>' +
        '<div style="display:flex;gap:8px;margin-top:10px;align-items:end"><div style="flex:1"><label for="xcdays">' + t('cDays') + '</label><select id="xcdays"><option>7</option><option>14</option><option>30</option></select></div><button type="button" data-a="make" style="flex:2">' + t('cMake') + '</button></div></div>';
    }
    if (busy) h += '<div class="sub" style="margin-top:8px">' + t('cWait') + '</div>';
    if (err) h += '<div class="sub" style="margin-top:8px;color:#dc2626">' + esc(err) + '</div>';
    var ae = document.activeElement; if (ae && c.contains(ae) && ae.tagName !== 'BUTTON') return;
    if (c.innerHTML !== h) c.innerHTML = h;
  }
  function who() { user().then(function (x) { var ch = self.__xuid !== x.u.uid; self.__xuid = x.u.uid; self.__xem = x.em; if (ch) { if (!myName() && x.u.displayName) { var n = $('xcname'); if (n && !n.value) n.value = x.u.displayName.split(' ')[0]; } refresh(true); } }).catch(function () {}); }

  var css = document.createElement('style');
  css.textContent = '.xqo{display:grid;gap:8px}.xqo button{text-align:left;justify-content:flex-start;min-height:44px}.xqo button.ok{background:#dcfce7;border-color:#16a34a;color:#14532d;opacity:1}.xqo button.no{background:#fee2e2;border-color:#dc2626;color:#7f1d1d;opacity:1}' +
    '.xcb{border:1px solid var(--line);border-radius:14px;padding:12px;margin-top:12px}.xlb{display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid var(--line)}.xlb:first-of-type{border-top:0}.xlb.me{font-weight:800}' +
    '.xlb span i{display:block;height:5px;border-radius:5px;margin-top:4px;background:linear-gradient(90deg,#f97316,#e11d48)}.xcf{margin-top:12px}';
  document.head.appendChild(css);

  var tm = 0;
  function all() { try { renderQuiz(); renderChal(); who(); refresh(false); if (self.XTRA3) self.XTRA3.arrange(); } catch (e) { if (self.console) console.error(e); } }
  function later() { clearTimeout(tm); tm = setTimeout(all, 400); }
  window.addEventListener('wt-data', later);
  if (self.I18N && self.I18N.on) self.I18N.on(function () { setTimeout(all, 150); });
  if (self.__xctx) later();
  setTimeout(all, 1500);
})();
