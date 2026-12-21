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
    readySub: ['Simple food made at home — amounts in grams. A new menu every day. Tap a dish to see how to make it.', 'घर में बनने वाला सादा खाना — मात्रा ग्राम में। हर दिन नया मेन्यू। बनाने का तरीका देखने के लिए डिश दबाएँ।', 'ઘરમાં બનતું સાદું જમવાનું — માપ ગ્રામમાં. રોજ નવું મેનુ. બનાવવાની રીત જોવા ડિશ દબાવો.'],
    total: ['Day total', 'दिन का कुल', 'દિવસનું કુલ'], of: ['of {0}', '{0} में से', '{0} માંથી'],
    swap: ['🔄 Swap', '🔄 बदलें', '🔄 બદલો'], add: ['＋ Add to today', '＋ आज में जोड़ें', '＋ આજમાં ઉમેરો'],
    groBtn: ['Shopping list for this plan', 'इस प्लान की सामान सूची', 'આ પ્લાન માટે ખરીદીની યાદી'],
    groT: ['🛒 Shopping list', '🛒 सामान की सूची', '🛒 ખરીદીની યાદી'],
    groSub: ['For 1 person, {0} day(s) of this plan. Raw (uncooked) amounts, rounded up.', '1 व्यक्ति, इस प्लान के {0} दिन के लिए। कच्चा सामान, अंदाज़े से।', '1 વ્યક્તિ માટે, આ પ્લાનના {0} દિવસ. કાચો સામાન, અંદાજે.'],
    groShare: ['📤 Share on WhatsApp', '📤 WhatsApp पर भेजें', '📤 WhatsApp પર મોકલો'],
    groCat: [['🥦 Vegetables', '🫘 Dal, grains & flour', '🥛 Milk & curd', '🍎 Fruit & others'], ['🥦 सब्ज़ियाँ', '🫘 दाल, अनाज और आटा', '🥛 दूध और दही', '🍎 फल और अन्य'], ['🥦 શાકભાજી', '🫘 દાળ, અનાજ અને લોટ', '🥛 દૂધ અને દહીં', '🍎 ફળ અને બીજું']],
    pcs: ['pcs', 'नग', 'નંગ'],
    addedBtn: ['Added to today', 'आज में जुड़ गया', 'આજમાં ઉમેરાયું'],
    needLogin: ['Please log in first.', 'पहले लॉगिन करें।', 'પહેલાં login કરો.'],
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

  // Everyday home food (what most Indian homes cook). Each item:
  // [en, hi, gu, unit en, unit hi, unit gu, grams (or ml) per serving, kcal, protein g, roles, cuisine, type, recipe index or -1, 'ml' for drinks]
  // roles: E early, B breakfast, M mid-morning, L lunch, D dinner, S snack · cuisine: g Gujarati, n North, s South, x any
  var F = {
    poha: ['Poha', 'पोहा', 'પૌંઆ', '1 plate', '1 प्लेट', '1 પ્લેટ', 180, 250, 5, 'BS', 'x', 'main', 2],
    upma: ['Veg upma', 'वेज उपमा', 'વેજ ઉપમા', '1 plate', '1 प्लेट', '1 પ્લેટ', 180, 230, 6, 'B', 'x', 'main', 42],
    dhokla: ['Dhokla', 'ढोकला', 'ઢોકળાં', '4 pcs', '4 नग', '4 નંગ', 120, 180, 8, 'BS', 'g', 'main', 10],
    idli: ['Idli with sambar', 'इडली सांभर', 'ઇડલી સાંભાર', '3 idli + 1 bowl', '3 इडली + 1 कटोरी', '3 ઇડલી + 1 વાટકી', 300, 260, 9, 'BD', 's', 'main', 43],
    dosa: ['Plain dosa with sambar', 'सादा डोसा सांभर', 'સાદા ઢોંસા સાંભાર', '1 dosa + 1 bowl', '1 डोसा + 1 कटोरी', '1 ઢોંસા + 1 વાટકી', 280, 250, 8, 'BD', 's', 'main', -1],
    uttapam: ['Uttapam', 'उत्तपम', 'ઉત્તપમ', '1 pc', '1 नग', '1 નંગ', 150, 180, 5, 'B', 's', 'main', 23],
    pesarattu: ['Moong dosa', 'मूँग डोसा', 'મગના ઢોંસા', '2 pcs', '2 नग', '2 નંગ', 160, 170, 11, 'BD', 's', 'main', 56],
    mchilla: ['Moong dal chilla', 'मूँग दाल चीला', 'મગની દાળનો ચિલ્લો', '2 pcs', '2 नग', '2 નંગ', 130, 240, 12, 'BD', 'x', 'main', 0],
    bchilla: ['Besan chilla', 'बेसन चीला', 'બેસનનો ચિલ્લો', '2 pcs', '2 नग', '2 નંગ', 130, 250, 11, 'B', 'n', 'main', 31],
    thepla: ['Methi thepla', 'मेथी थेपला', 'મેથીના થેપલા', '2 pcs', '2 नग', '2 નંગ', 70, 200, 6, 'BD', 'g', 'main', 19],
    paratha: ['Aloo paratha (little oil)', 'आलू पराठा (कम तेल)', 'આલુ પરોઠા (ઓછું તેલ)', '1 pc', '1 नग', '1 નંગ', 100, 230, 5, 'B', 'n', 'main', -1],
    handvo: ['Handvo', 'हांडवो', 'હાંડવો', '2 pieces', '2 टुकड़े', '2 ટુકડા', 150, 250, 9, 'BD', 'g', 'main', -1],
    muthiya: ['Steamed muthiya', 'भाप वाले मुठिया', 'બાફેલા મુઠીયા', '4 pcs', '4 नग', '4 નંગ', 120, 190, 6, 'BS', 'g', 'main', 38],
    dalia: ['Veg dalia', 'वेज दलिया', 'વેજ દલિયા', '1 bowl', '1 कटोरी', '1 વાટકી', 200, 220, 7, 'B', 'x', 'main', 14],
    usal: ['Sprouts usal', 'अंकुरित उसल', 'ફણગાવેલા કઠોળનું શાક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 170, 11, 'BLD', 'x', 'sabzi', 35],
    tuvar: ['Gujarati tuvar dal', 'गुजराती तुअर दाल', 'ગુજરાતી તુવેર દાળ', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 130, 6, 'LD', 'g', 'dal', -1],
    moongd: ['Moong dal', 'मूँग दाल', 'મગની દાળ', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 150, 9, 'LD', 'x', 'dal', 9],
    palakd: ['Palak moong dal', 'पालक मूँग दाल', 'પાલક-મગની દાળ', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 160, 10, 'LD', 'x', 'dal', 30],
    masoor: ['Masoor dal', 'मसूर दाल', 'મસૂરની દાળ', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 160, 10, 'LD', 'n', 'dal', 50],
    tadka: ['Dal tadka', 'दाल तड़का', 'દાળ તડકા', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 150, 7, 'LD', 'n', 'dal', -1],
    laukichana: ['Lauki chana dal', 'लौकी चना दाल', 'દૂધી-ચણાની દાળ', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 170, 8, 'LD', 'n', 'dal', 36],
    sambar: ['Sambar', 'सांभर', 'સાંભાર', '1 bowl', '1 कटोरी', '1 વાટકી', 200, 130, 6, 'LD', 's', 'dal', -1],
    kadhi: ['Kadhi', 'कढ़ी', 'કઢી', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 90, 4, 'LD', 'g', 'dal', 29],
    rajma: ['Rajma', 'राजमा', 'રાજમા', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 200, 10, 'L', 'n', 'dal', -1],
    chole: ['Chole', 'छोले', 'છોલે', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 210, 10, 'L', 'n', 'dal', -1],
    chanapalak: ['Chana palak', 'चना पालक', 'ચણા-પાલક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 210, 11, 'LD', 'n', 'dal', 41],
    bhindi: ['Bhindi sabzi', 'भिंडी की सब्ज़ी', 'ભીંડાનું શાક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 110, 3, 'LD', 'x', 'sabzi', 16],
    dudhi: ['Dudhi sabzi', 'लौकी की सब्ज़ी', 'દૂધીનું શાક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 70, 2, 'LD', 'x', 'sabzi', -1],
    turiya: ['Turiya sabzi', 'तोरई की सब्ज़ी', 'તુરિયાનું શાક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 80, 2, 'LD', 'g', 'sabzi', 17],
    cabpeas: ['Cabbage-peas sabzi', 'पत्ता गोभी-मटर', 'કોબી-વટાણાનું શાક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 100, 4, 'LD', 'x', 'sabzi', 59],
    aloogobi: ['Aloo gobi', 'आलू गोभी', 'ફ્લાવર-બટાકાનું શાક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 140, 4, 'LD', 'n', 'sabzi', -1],
    aloomatar: ['Aloo matar', 'आलू मटर', 'બટાકા-વટાણાનું શાક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 160, 5, 'L', 'n', 'sabzi', -1],
    methialoo: ['Methi aloo', 'मेथी आलू', 'મેથી-બટાકાનું શાક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 130, 4, 'LD', 'x', 'sabzi', -1],
    ringan: ['Ringan no olo (baingan bharta)', 'बैंगन भरता', 'રીંગણનો ઓળો', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 110, 3, 'LD', 'g', 'sabzi', -1],
    guvar: ['Guvar sabzi', 'ग्वार की सब्ज़ी', 'ગુવારનું શાક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 100, 4, 'LD', 'g', 'sabzi', -1],
    tindora: ['Tindora sabzi', 'कुंदरू की सब्ज़ी', 'ટીંડોળાનું શાક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 90, 2, 'LD', 'g', 'sabzi', -1],
    mixveg: ['Mix veg sabzi', 'मिक्स वेज', 'મિક્સ શાક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 120, 4, 'LD', 'x', 'sabzi', -1],
    palakpaneer: ['Palak paneer (little oil)', 'पालक पनीर (कम तेल)', 'પાલક પનીર (ઓછું તેલ)', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 220, 11, 'LD', 'n', 'sabzi', 58],
    methimoong: ['Methi-moong sabzi', 'मेथी-मूँग', 'મેથી-મગનું શાક', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 170, 10, 'LD', 'g', 'sabzi', 62],
    paneerb: ['Paneer bhurji', 'पनीर भुर्जी', 'પનીર ભુરજી', '1 bowl', '1 कटोरी', '1 વાટકી', 120, 220, 13, 'BD', 'n', 'sabzi', 6],
    poriyal: ['Cabbage poriyal', 'पत्ता गोभी पोरियल', 'કોબીનો સંભારો', '1 bowl', '1 कटोरी', '1 વાટકી', 120, 70, 2, 'LD', 's', 'sabzi', 24],
    khichdi: ['Moong dal khichdi', 'मूँग दाल खिचड़ी', 'મગની દાળની ખીચડી', '1 bowl', '1 कटोरी', '1 વાટકી', 200, 250, 9, 'D', 'x', 'onepot', 15],
    bkhichdi: ['Bajra veg khichdi', 'बाजरा वेज खिचड़ी', 'બાજરીની વેજ ખીચડી', '1 bowl', '1 कटोरी', '1 વાટકી', 200, 240, 9, 'D', 'g', 'onepot', 34],
    dhokli: ['Dal dhokli', 'दाल ढोकली', 'દાળ ઢોકળી', '1 bowl', '1 कटोरी', '1 વાટકી', 250, 300, 11, 'D', 'g', 'onepot', -1],
    pulao: ['Veg pulao', 'वेज पुलाव', 'વેજ પુલાવ', '1 bowl', '1 कटोरी', '1 વાટકી', 180, 230, 5, 'D', 'x', 'onepot', -1],
    phulka: ['Phulka', 'फुलका', 'ફુલકા રોટલી', '1 pc', '1 नग', '1 નંગ', 30, 70, 2.5, '', 'x', 'bread', -1],
    bhakri: ['Bhakri', 'भाखरी', 'ભાખરી', '1 pc', '1 नग', '1 નંગ', 50, 150, 3.5, '', 'g', 'bread', -1],
    rotla: ['Bajra rotla', 'बाजरे की रोटी', 'બાજરીનો રોટલો', '1 pc', '1 नग', '1 નંગ', 60, 160, 4, '', 'g', 'bread', -1],
    rice: ['Rice (cooked)', 'चावल (पके)', 'ભાત', '', '', '', 75, 100, 2, '', 'x', 'rice', -1],
    curd: ['Curd', 'दही', 'દહીં', '1 bowl', '1 कटोरी', '1 વાટકી', 100, 60, 3.5, '', 'x', 'side', -1],
    salad: ['Salad (cucumber, tomato, carrot)', 'सलाद (खीरा, टमाटर, गाजर)', 'સલાડ (કાકડી, ટામેટું, ગાજર)', '1 bowl', '1 कटोरी', '1 વાટકી', 100, 30, 1, '', 'x', 'side', 27],
    raita: ['Cucumber raita', 'खीरे का रायता', 'કાકડીનું રાયતું', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 90, 5, '', 'x', 'side', 7],
    chaas: ['Chaas (buttermilk)', 'छाछ', 'છાશ', '1 glass', '1 गिलास', '1 ગ્લાસ', 200, 40, 2.5, 'MS', 'x', 'drink', 8, 'ml'],
    milk: ['Toned milk', 'टोन्ड दूध', 'ટોન્ડ દૂધ', '1 glass', '1 गिलास', '1 ગ્લાસ', 200, 120, 6.5, '', 'x', 'drink', -1, 'ml'],
    nariyel: ['Coconut water', 'नारियल पानी', 'નાળિયેર પાણી', '1 glass', '1 गिलास', '1 ગ્લાસ', 200, 45, 0.5, 'M', 'x', 'drink', -1, 'ml'],
    fruit: ['1 seasonal fruit (apple / guava / orange / papaya)', '1 मौसमी फल (सेब / अमरूद / संतरा / पपीता)', '1 મોસમી ફળ (સફરજન / જામફળ / સંતરું / પપૈયું)', '1 medium', '1 मध्यम', '1 મધ્યમ', 150, 70, 1, 'MS', 'x', 'fruit', -1],
    chana: ['Roasted chana', 'भुने चने', 'શેકેલા ચણા', '1 handful', '1 मुट्ठी', '1 મુઠ્ઠી', 30, 110, 6, 'S', 'x', 'snack', -1],
    makhana: ['Roasted makhana', 'भुने मखाने', 'શેકેલા મખાના', '1 bowl', '1 कटोरी', '1 વાટકી', 25, 100, 3, 'S', 'x', 'snack', 13],
    sprouts: ['Sprouts chaat', 'अंकुरित चाट', 'ફણગાવેલા મગની ચાટ', '1 bowl', '1 कटोरी', '1 વાટકી', 120, 110, 7, 'S', 'x', 'snack', 1],
    chanachaat: ['Chana chaat', 'चना चाट', 'ચણા ચાટ', '1 bowl', '1 कटोरी', '1 વાટકી', 150, 180, 9, 'S', 'x', 'snack', 12],
    bhel: ['Murmura bhel (dry)', 'मुरमुरा भेल (सूखी)', 'મમરાની ભેળ (સૂકી)', '1 bowl', '1 कटोरी', '1 વાટકી', 40, 150, 4, 'S', 'x', 'snack', -1],
    khakhra: ['Khakhra', 'खाखरा', 'ખાખરા', '2 pcs', '2 नग', '2 નંગ', 30, 120, 4, 'S', 'g', 'snack', -1],
    peanuts: ['Roasted peanuts', 'भुनी मूँगफली', 'શેકેલી સીંગ', '1 small handful', '1 छोटी मुट्ठी', '1 નાની મુઠ્ઠી', 20, 115, 5, 'S', 'x', 'snack', -1],
    soup: ['Moong soup', 'मूँग सूप', 'મગનો સૂપ', '1 bowl', '1 कटोरी', '1 વાટકી', 250, 120, 7, 'SD', 'x', 'snack', 57],
    vegsoup: ['Mixed veg soup', 'मिक्स वेज सूप', 'મિક્સ વેજ સૂપ', '1 bowl', '1 कटोरी', '1 વાટકી', 250, 80, 3, 'S', 'x', 'snack', 5],
    lemon: ['Warm lemon water', 'गुनगुना नींबू पानी', 'હૂંફાળું લીંબુ પાણી', '1 glass', '1 गिलास', '1 ગ્લાસ', 250, 6, 0, 'E', 'x', 'drink', -1, 'ml'],
    almonds: ['Soaked almonds', 'भीगे बादाम', 'પલાળેલી બદામ', '5 pcs', '5 नग', '5 નંગ', 6, 35, 1.3, 'E', 'x', 'snack', -1],
    paneer: ['Paneer', 'पनीर', 'પનીર', '1 piece', '1 टुकड़ा', '1 ટુકડો', 50, 130, 9, '', 'x', 'side', -1]
  };
  var SPLIT = { early: 0.04, b: 0.23, mid: 0.06, l: 0.33, s: 0.10, d: 0.24 };
  var SLOTS = { 1: ['l'], 2: ['l', 'd'], 3: ['b', 'l', 'd'], 4: ['b', 'l', 's', 'd'], 5: ['b', 'mid', 'l', 's', 'd'], 6: ['early', 'b', 'mid', 'l', 's', 'd'] };
  var ICON = { early: '🌅', b: '🍳', mid: '🍎', l: '🍛', s: '🥗', d: '🍲' };
  var CU_KEY = ['g', 'n', 's', 'x'];

  function mix(n) { n = (n ^ 61) ^ (n >>> 16); n = (n + (n << 3)) | 0; n = n ^ (n >>> 4); n = Math.imul(n, 0x27d4eb2d); n = n ^ (n >>> 15); return n >>> 0; }
  function rnd(seed) { var a = mix(mix(seed | 0) ^ 0x9e3779b9); return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function item(id, q) {
    var f = F[id], i = li(); q = q || 1;
    var g = id === 'rice' ? Math.round(f[6] * q / 25) * 25 : Math.round(f[6] * q), unit = f[3 + i], ml = f[13] === 'ml';
    if (f[11] === 'bread' && q !== 1) unit = q + ' ' + unit.replace(/^1\s*/, '').replace(/^pc$/, 'pcs');
    var lbl = id === 'rice' ? g + ' g' : (unit ? unit + ' · ' : '') + g + (ml ? ' ml' : ' g');
    return { id: id, n: f[i], u: lbl, g: g, k: Math.round(f[7] * q), p: Math.round(f[8] * q * 10) / 10, q: q, r: f[12] >= 0 ? f[12] : null };
  }
  function dayNum(d) { return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12) / 864e5); }

  function needs() {
    var c = ctx() || {}, w = c.weights || [], cur = (c.cur && c.cur.w) || (w.length ? w[w.length - 1].w : 0) || 60;
    return { kcal: Math.round(c.kcalTarget || 1500), prot: Math.round(cur * 1.0), w: cur };
  }

  // One day of home meals; a different day number gives a different (but repeatable) menu.
  function buildDay(o, dn) {
    var N = needs(), slots = SLOTS[o.meals] || SLOTS[3], cu = CU_KEY[o.cu] || 'x';
    var ok = function (id) { var c = F[id][10]; return cu === 'x' || c === 'x' || c === cu; };
    var list = function (role, type) { return Object.keys(F).filter(function (id) { var f = F[id]; return (!role || f[9].indexOf(role) >= 0) && (!type || f[11] === type) && ok(id); }); };
    var sw = o.swaps || {}, wsum = slots.reduce(function (a, k) { return a + SPLIT[k]; }, 0), used = {};
    var meals = slots.map(function (k, si) {
      var g = rnd((o.seed || 1) * 131 + dn * 7919 + si * 104729 + (sw[dn + '-' + k] || 0) * 15485863);
      var pick = function (arr) { arr = arr.length ? arr : Object.keys(F); for (var n = 0; n < 30; n++) { var id = arr[Math.floor(g() * arr.length)]; if (!used[id]) { used[id] = 1; return id; } } return arr[Math.floor(g() * arr.length)]; };
      var target = N.kcal * SPLIT[k] / wsum, items = [];
      var push0 = items.push; items.push = function () { for (var z = 0; z < arguments.length; z++) used[arguments[z].id] = 1; return push0.apply(items, arguments); };
      var sum = function () { return items.reduce(function (a, x) { return a + x.k; }, 0); };
      var breads = function (room, kind) { var per = F[kind][7]; var q = Math.max(1, Math.min(4, Math.round(room / per))); items.push(item(kind, q)); };
      if (k === 'early') items.push(item('lemon'), item('almonds'));
      else if (k === 'mid') items.push(item(pick(list('M').filter(function (id) { return !used[id]; }))));
      else if (k === 'b') {
        var bm = pick(list('B')); items.push(item(bm));
        if (bm === 'thepla' || bm === 'paratha') items.push(item('curd'));
        if (target - sum() > 90) items.push(item(g() < 0.5 || used.fruit ? 'milk' : 'fruit'));
      } else if (k === 's') {
        items.push(item(pick(list('S'))));
        if (target - sum() > 70 && !used.chaas) items.push(item('chaas'));
      } else if (k === 'l') {
        var dal = pick(list('L', 'dal')), sab = pick(list('L', 'sabzi'));
        items.push(item(dal), item(sab), item('salad'));
        if (cu === 's') { items.push(item('rice', 2)); if (target - sum() > 70) items.push(item('phulka', 1)); }
        else {
          items.push(item('rice', cu === 'n' ? 2 / 3 : 1));
          breads(target - sum() - (cu === 'g' ? 40 : 60), 'phulka');
        }
        items.push(item(cu === 'g' ? 'chaas' : 'curd'));
      } else if (k === 'd') {
        var style = g(), dish;
        if (style < 0.35) { dish = pick(list('D', 'onepot')); items.push(item(dish), item(dish === 'pulao' ? 'raita' : (cu === 'g' && g() < 0.5 ? 'kadhi' : 'curd'))); }
        else if (style < 0.55 && list('D', 'main').length) { dish = pick(list('D', 'main')); items.push(item(dish)); if (target - sum() > 50) items.push(item('salad')); }
        else {
          var sb = pick(list('D', 'sabzi')); items.push(item(sb));
          if (g() < 0.5) items.push(item(pick(list('D', 'dal'))));
          if (cu === 's') items.push(item('rice', Math.max(1, Math.min(2, Math.round((target - sum() - 30) / 100)))));
          else { var bread = cu === 'g' && g() < 0.4 ? (g() < 0.5 ? 'bhakri' : 'rotla') : 'phulka'; breads(target - sum() - 30, bread); }
          items.push(item('salad'));
        }
      }
      return { slot: k, items: items };
    });
    var tot = function (f) { return meals.reduce(function (a, m) { return a + m.items.reduce(function (b, x) { return b + x[f]; }, 0); }, 0); };
    // more protein at home: curd, sprouts, roasted chana, paneer
    var boost = ['curd', 'sprouts', 'chana', 'paneer'], bi = 0, main = meals.filter(function (m) { return m.slot !== 'early' && m.slot !== 'mid'; });
    while (tot('p') < N.prot * 0.9 && bi < 3 && main.length) {
      var inDay = function (id) { return meals.some(function (mm) { return mm.items.some(function (x) { return x.id === id; }); }); };
      var bid = null; for (var z = 0; z < boost.length; z++) { var cand = boost[(dn + bi + z) % boost.length]; if (!inDay(cand)) { bid = cand; break; } }
      if (!bid) break;
      main[bi % main.length].items.push(item(bid)); bi++;
    }
    // fit the calories: add or remove phulka / rotla / rice (rice in 25 g steps)
    var adj = function (x) { return F[x.id][11] === 'bread' || x.id === 'rice'; };
    var step = function (x) { return x.id === 'rice' ? 1 / 3 : 1; };
    for (var f = 0; f < 8; f++) {
      var k2 = tot('k'), lo = null, hi = null;
      meals.forEach(function (mm) { mm.items.forEach(function (x, i) { if (!adj(x)) return; var c = { m: mm, i: i, x: x }; if (!lo || x.k < lo.x.k || (x.k === lo.x.k && mm.slot === 'l')) lo = c; if (!hi || x.k > hi.x.k) hi = c; }); });
      if (!lo) break;
      var cap = function (c) { return c.x.id === 'rice' ? 2 : c.m.slot === 'd' ? 3 : 4; };
      if (k2 > N.kcal * 1.05 && hi.x.q - step(hi.x) >= step(hi.x) - 1e-9) hi.m.items[hi.i] = item(hi.x.id, hi.x.q - step(hi.x));
      else if (k2 < N.kcal * 0.92 && lo.x.q + step(lo.x) <= cap(lo) + 1e-9) lo.m.items[lo.i] = item(lo.x.id, lo.x.q + step(lo.x));
      else break;
    }
    return { dn: dn, meals: meals, kcal: tot('k'), prot: tot('p') };
  }
  function buildPlan(o) { var n = o.dur === 'week' ? 7 : 1, t0 = dayNum(new Date()), out = []; for (var d = 0; d < n; d++) out.push(buildDay(o, t0 + d)); return out; }

  // ---------- page ----------
  var css = document.createElement('style');
  css.textContent =
    '#xdp{position:fixed;inset:0;z-index:9000;background:var(--bg,#faf7f5);overflow:auto;-webkit-overflow-scrolling:touch}#xdp .in{max-width:620px;margin:0 auto;padding:14px 16px 40px}' +
    '#xdp .top::before,#xdp .top::after{display:none}#xdp .top{display:flex;align-items:center;gap:12px;position:sticky;top:0;background:var(--bg,#faf7f5);padding:8px 0;z-index:2}#xdp .top button{min-height:42px;width:42px;padding:0;border-radius:12px;font-size:20px}' +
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
    '#xdp ul.gro{list-style:none;margin:8px 0 0;padding:0}#xdp ul.gro li{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-top:1px solid var(--line,#eee)}#xdp ul.gro label{display:flex;gap:8px;align-items:center}#xdp ul.gro input{width:18px;height:18px;min-height:0}' +
    '#xdpn{position:fixed;left:16px;right:16px;bottom:24px;z-index:9600;background:#16a34a;color:#fff;border-radius:14px;padding:12px 14px;font-weight:700;text-align:center;opacity:0;transform:translateY(12px);transition:all .3s;pointer-events:none}#xdpn.on{opacity:1;transform:none}' +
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
    var head = '<summary><span><b>' + esc(x.n) + '</b><br><small>' + esc(x.u) + ' · ' + Math.round(x.k) + ' kcal · 💪 ' + Math.round(x.p) + ' g</small></span>' + (x.r != null ? '<span>›</span>' : '') + '</summary>';
    if (x.r == null) return '<div class="it"><details>' + head + '</details></div>';
    var r = self.GU.recipes[x.r];
    return '<div class="it"><details>' + head + '<div class="sub" style="margin-top:6px">⏱ ' + t('min', r[3]) + ' · <b>' + t('ing') + ':</b> ' + esc(r[4]) + '</div><ol>' + r[5].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></details></div>';
  }

  // ---------- shopping list: raw ingredients for each dish (per serving) ----------
  // ingredient: [en, hi, gu, group 0 veg / 1 dal-grain / 2 dairy / 3 other, unit g / ml / pc]
  var ING = {
    onion: ['Onion', 'प्याज़', 'ડુંગળી', 0], tomato: ['Tomato', 'टमाटर', 'ટામેટાં', 0], potato: ['Potato', 'आलू', 'બટાકા', 0], peas: ['Green peas', 'हरी मटर', 'લીલા વટાણા', 0],
    carrot: ['Carrot', 'गाजर', 'ગાજર', 0], cucumber: ['Cucumber', 'खीरा', 'કાકડી', 0], bhindi: ['Bhindi (okra)', 'भिंडी', 'ભીંડા', 0], dudhi: ['Dudhi (bottle gourd)', 'लौकी', 'દૂધી', 0],
    turiya: ['Turiya (ridge gourd)', 'तुरई', 'તુરિયાં', 0], cabbage: ['Cabbage', 'पत्ता गोभी', 'કોબી', 0], cauli: ['Cauliflower', 'फूल गोभी', 'ફ્લાવર', 0], methi: ['Methi leaves', 'मेथी', 'મેથીની ભાજી', 0],
    palak: ['Palak (spinach)', 'पालक', 'પાલક', 0], ringan: ['Ringan (brinjal)', 'बैंगन', 'રીંગણ', 0], guvar: ['Guvar (cluster beans)', 'ग्वार फली', 'ગુવાર', 0], tindora: ['Tindora', 'टिंडोरा / कुंदरू', 'ટીંડોરા', 0],
    mixveg: ['Mixed vegetables', 'मिक्स सब्ज़ियाँ', 'મિક્સ શાકભાજી', 0], lemon: ['Lemon', 'नींबू', 'લીંબુ', 0, 'pc'],
    poha: ['Poha', 'पोहा', 'પૌંઆ', 1], rava: ['Rava (sooji)', 'रवा / सूजी', 'રવો', 1], besan: ['Besan', 'बेसन', 'ચણાનો લોટ (બેસન)', 1], moongdal: ['Yellow moong dal', 'पीली मूंग दाल', 'મગની દાળ', 1],
    tuvar: ['Tuvar dal', 'तुअर दाल', 'તુવેરની દાળ', 1], masoor: ['Masoor dal', 'मसूर दाल', 'મસૂરની દાળ', 1], chanadal: ['Chana dal', 'चना दाल', 'ચણાની દાળ', 1], rajma: ['Rajma', 'राजमा', 'રાજમા', 1],
    chole: ['Kabuli chana', 'काबुली चना', 'કાબુલી ચણા', 1], moong: ['Whole moong', 'साबुत मूंग', 'આખા મગ', 1], rice: ['Rice', 'चावल', 'ચોખા', 1], wheat: ['Wheat flour (atta)', 'गेहूं का आटा', 'ઘઉંનો લોટ', 1],
    bajra: ['Bajra flour', 'बाजरे का आटा', 'બાજરીનો લોટ', 1], dalia: ['Dalia', 'दलिया', 'ફાડા (દલિયા)', 1], idlib: ['Idli / dosa batter', 'इडली / डोसा बैटर', 'ઇડલી / ઢોસાનું ખીરું', 1],
    murmura: ['Murmura', 'मुरमुरे', 'મમરા', 1], khakhra: ['Khakhra', 'खाखरा', 'ખાખરા', 1], chana: ['Roasted chana', 'भुने चने', 'શેકેલા ચણા', 3], makhana: ['Makhana', 'मखाना', 'મખાના', 3],
    peanuts: ['Peanuts', 'मूंगफली', 'સિંગદાણા', 3], almonds: ['Almonds', 'बादाम', 'બદામ', 3, 'pc'], fruit: ['Seasonal fruit', 'मौसमी फल', 'મોસમી ફળ', 3, 'pc'], coconut: ['Tender coconut', 'नारियल पानी वाला नारियल', 'લીલું નાળિયેર', 3, 'pc'],
    curd: ['Curd', 'दही', 'દહીં', 2], milk: ['Toned milk', 'टोंड दूध', 'દૂધ', 2, 'ml'], paneer: ['Paneer', 'पनीर', 'પનીર', 2]
  };
  // dish id -> 'ingredient amount ...' for one serving
  var RAW = {
    poha: 'poha 50 onion 30 peas 15', upma: 'rava 45 onion 20 carrot 20 peas 15', dhokla: 'besan 40 curd 30', idli: 'idlib 150 tuvar 15 mixveg 50 tomato 20', dosa: 'idlib 120 tuvar 15 mixveg 50 tomato 20',
    uttapam: 'idlib 120 onion 30 tomato 30', pesarattu: 'moong 50 onion 20', mchilla: 'moongdal 45 onion 20 tomato 20', bchilla: 'besan 45 onion 20 tomato 20', thepla: 'wheat 40 methi 15 curd 10',
    paratha: 'wheat 50 potato 60', handvo: 'rice 25 chanadal 20 dudhi 50 curd 20', muthiya: 'wheat 30 besan 15 methi 30', dalia: 'dalia 45 mixveg 60', usal: 'moong 50 onion 20 tomato 30',
    tuvar: 'tuvar 35 tomato 20', moongd: 'moongdal 35', palakd: 'moongdal 30 palak 50', masoor: 'masoor 35 onion 20 tomato 20', tadka: 'tuvar 20 moongdal 15 onion 20 tomato 20',
    laukichana: 'chanadal 25 dudhi 70', sambar: 'tuvar 25 mixveg 70 tomato 25', kadhi: 'curd 120 besan 12', rajma: 'rajma 40 onion 30 tomato 40', chole: 'chole 40 onion 30 tomato 40',
    chanapalak: 'chole 30 palak 80', bhindi: 'bhindi 160 onion 20', dudhi: 'dudhi 180 tomato 20', turiya: 'turiya 180', cabpeas: 'cabbage 140 peas 30', aloogobi: 'cauli 120 potato 50',
    aloomatar: 'potato 100 peas 50 tomato 30', methialoo: 'methi 80 potato 80', ringan: 'ringan 200 onion 30 tomato 30', guvar: 'guvar 160', tindora: 'tindora 160', mixveg: 'mixveg 160',
    palakpaneer: 'palak 150 paneer 40 onion 20', methimoong: 'methi 60 moong 40', paneerb: 'paneer 80 onion 30 tomato 30', poriyal: 'cabbage 130', khichdi: 'rice 30 moongdal 25 mixveg 30',
    bkhichdi: 'bajra 30 moongdal 15 mixveg 50', dhokli: 'tuvar 30 wheat 35', pulao: 'rice 50 mixveg 60', phulka: 'wheat 22', bhakri: 'wheat 38', rotla: 'bajra 45', rice: 'rice 25',
    curd: 'curd 100', salad: 'cucumber 50 tomato 30 carrot 20', raita: 'curd 110 cucumber 40', chaas: 'curd 70', milk: 'milk 200', nariyel: 'coconut 1', fruit: 'fruit 1', chana: 'chana 30',
    makhana: 'makhana 25', sprouts: 'moong 50 onion 15 tomato 20', chanachaat: 'chole 40 onion 20 tomato 20', bhel: 'murmura 30 onion 15 tomato 15 peanuts 5', khakhra: 'khakhra 30',
    peanuts: 'peanuts 20', soup: 'moongdal 30', vegsoup: 'mixveg 120 tomato 30', lemon: 'lemon 0.5', almonds: 'almonds 6', paneer: 'paneer 50'
  };
  function groList() {
    var tot = {};
    (plan || []).forEach(function (D) { D.meals.forEach(function (m) { m.items.forEach(function (x) {
      var r = (RAW[x.id] || '').split(' '); for (var i = 0; i + 1 < r.length; i += 2) tot[r[i]] = (tot[r[i]] || 0) + (+r[i + 1]) * (+x.q || 1);
    }); }); });
    var g = [[], [], [], []], L = li();
    Object.keys(tot).forEach(function (k) {
      var I = ING[k]; if (!I) return; var v = tot[k], u = I[4] || 'g', txt;
      if (u === 'pc') txt = Math.ceil(v) + ' ' + t('pcs');
      else { var r = v < 100 ? Math.ceil(v / 10) * 10 : v < 1000 ? Math.ceil(v / 50) * 50 : Math.ceil(v / 100) * 100; txt = r >= 1000 ? (r / 1000).toFixed(1).replace(/\.0$/, '') + (u === 'ml' ? ' L' : ' kg') : r + ' ' + u; }
      g[I[3]].push({ n: I[L] || I[0], q: txt, v: v });
    });
    g.forEach(function (a) { a.sort(function (x, y) { return y.v - x.v; }); });
    return g;
  }
  function showGro() {
    var g = groList(), C = t('groCat');
    page().innerHTML = '<div class="in"><div class="top"><button type="button" class="ghost" data-a="groback" aria-label="' + t('back') + '">←</button></div>' +
      '<h1 style="font-size:24px">' + t('groT') + '</h1><div class="sub">' + t('groSub', plan.length) + '</div>' +
      g.map(function (a, i) { return a.length ? '<div class="card" style="margin-top:12px"><b>' + C[i] + '</b><ul class="gro">' + a.map(function (x) { return '<li><label><input type="checkbox"> ' + esc(x.n) + '</label><b>' + esc(x.q) + '</b></li>'; }).join('') + '</ul></div>' : ''; }).join('') +
      '<button type="button" data-a="groshare" style="width:100%;margin-top:14px">' + t('groShare') + '</button></div>';
    $('xdp').scrollTop = 0;
  }
  function shareGro() {
    var g = groList(), C = t('groCat'), txt = t('groT') + '\n';
    g.forEach(function (a, i) { if (a.length) txt += '\n' + C[i] + '\n' + a.map(function (x) { return '• ' + x.n + ' — ' + x.q; }).join('\n') + '\n'; });
    txt += '\n— Weight Tracker · myweighttraker.web.app';
    var url = 'https://wa.me/?text=' + encodeURIComponent(txt);
    if (self.WTApp && self.WTApp.openUrl) { try { self.WTApp.openUrl(url); return; } catch (e) {} }
    if (navigator.share) { navigator.share({ text: txt }).catch(function () {}); return; }
    window.open(url, '_blank');
  }
  function showPlan() {
    var N = needs(), D = plan[day], dn = t('days');
    var tabs = plan.length > 1 ? '<div class="tabs">' + plan.map(function (x, i) { var dt = new Date(x.dn * 864e5); return '<button type="button" data-dy="' + i + '" aria-pressed="' + (i === day) + '">' + dn[(dt.getDay() + 6) % 7] + ' ' + dt.getDate() + '</button>'; }).join('') + '</div>' : '';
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
      '<button type="button" class="ghost" data-a="gro" style="width:100%;margin-top:12px">🛒 ' + t('groBtn') + '</button>' +
      '<div class="tipx">💡 ' + t('tip') + '</div>' +
      '<div class="foot"><button type="button" class="ghost" data-a="form">' + t('again') + '</button><button type="button" data-a="save">' + t('save') + '</button></div></div>';
  }

  // a message shown on top of the planner page (the app's own message sits behind this page)
  function note(m) {
    var p = $('xdp'); if (!p) { flash(m); return; }
    var n = $('xdpn'); if (!n) { n = document.createElement('div'); n.id = 'xdpn'; p.appendChild(n); }
    n.textContent = m; n.className = 'on'; clearTimeout(note.t); note.t = setTimeout(function () { n.className = ''; }, 2600);
  }
  function addMeal(mi, btn) {
    var c = ctx();
    if (!c || !c.saveDaily) { note('⚠️ ' + t('needLogin')); return; }
    try {
      var k = dstr(new Date()), cur = (c.daily || []).filter(function (x) { return x.d === k; })[0], x = cur ? JSON.parse(JSON.stringify(cur)) : { id: k, d: k };
      x.id = x.id || k; x.d = k; x.food = x.food || [];
      plan[day].meals[mi].items.forEach(function (it) { x.food.push({ n: String(it.n), u: String(it.u), k: Math.round(+it.k || 0), p: Math.round((+it.p || 0) * 10) / 10, q: 1 }); });
      var r = c.saveDaily(x);
      if (r && r.then) r.then(null, function (e) { note('⚠️ ' + (e && (e.code || e.message) || 'error')); });
      // keep our copy current, so a second meal added right away is not lost
      var _a = (c.daily = c.daily || []).filter(function (y) { return y.d === k; })[0]; if (!_a) c.daily.push(x); else if (_a !== x) Object.assign(_a, x);
      var nm = sl(plan[day].meals[mi].slot);
      note(t('added', nm));
      if (btn) { btn.textContent = '✅ ' + t('addedBtn'); btn.disabled = true; }
    } catch (e) { note('⚠️ ' + (e && e.message || 'error')); }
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
    if (a === 'gro') { showGro(); return; }
    if (a === 'groback') { showPlan(); return; }
    if (a === 'groshare') { shareGro(); return; }
    if (b.dataset.cu != null) { opt.cu = +b.dataset.cu; showForm(); return; }
    if (b.dataset.ml != null) { opt.meals = +b.dataset.ml; showForm(); return; }
    if (b.dataset.du) { opt.dur = b.dataset.du; showForm(); return; }
    if (b.dataset.dy != null) { day = +b.dataset.dy; showPlan(); return; }
    if (b.dataset.sw) { var dn0 = plan[day].dn, key = dn0 + '-' + b.dataset.sw; opt.swaps[key] = (opt.swaps[key] || 0) + 1; plan[day] = buildDay(opt, dn0); showPlan(); return; }
    if (b.dataset.ad != null) { addMeal(+b.dataset.ad, b); return; }
  }
  self.DIETPLAN = {
    open: function () { opt = defaults(); day = 0; if (saved()) { plan = buildPlan(opt); showPlan(); } else { plan = null; showForm(); } },
    form: function () { opt = defaults(); plan = null; showForm(); }
  };

  // ---------- Home and Tips cards ----------
  function renderHome() {
    var food = $('hfood'), c0 = ctx(); if (!food || !c0) return;
    var h = $('xdph');
    if (!h) { h = document.createElement('div'); h.className = 'card'; h.id = 'xdph'; food.parentNode.insertBefore(h, food); h.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) self.DIETPLAN.open(); }); }
    var sp = saved();
    if (!sp) { h.innerHTML = '<h2>' + t('homeNone') + '</h2><div class="sub">' + t('homeSub') + '</div><button type="button" style="width:100%;margin-top:10px">✨ ' + t('make') + '</button>'; return; }
    var o = { cu: sp.cu, meals: sp.meals, dur: sp.dur, seed: sp.seed, swaps: sp.swaps || {} }, D = buildDay(o, dayNum(new Date()));
    h.innerHTML = '<h2>' + t('homeT') + '</h2><ul>' + D.meals.map(function (m) { return '<li><b>' + ICON[m.slot] + ' ' + sl(m.slot) + ':</b> ' + esc(m.items.filter(function (x) { return x.id !== 'salad'; }).map(function (x) { return x.n + ' (' + x.g + (F[x.id][13] === 'ml' ? ' ml' : ' g') + ')'; }).slice(0, 4).join(', ')) + '</li>'; }).join('') + '</ul>' +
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
  (function () { var d = document.createElement('script'); d.src = 'extra3.js'; d.async = true; document.head.appendChild(d); })();
})();
