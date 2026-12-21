// Health extras (Gujarati): water, food log, sleep on Home; weekly report and body measurements on Progress.
(function () {
  if (typeof document === 'undefined') return;
  var ctx = null, DAY = 864e5, fq = '';
  var T = function () { return self.I18N.t.apply(null, arguments); };
  var LOC = function () { return self.I18N.loc; };
  var $ = function (i) { return document.getElementById(i); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var dstr = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var pd = function (s) { var a = s.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]); };
  var addD = function (d, k) { var x = new Date(d); x.setDate(x.getDate() + k); return x; };
  var fmt = function (n) { return Math.round(n).toLocaleString('en-IN'); };
  var f1 = function (n) { return (Math.round(n * 10) / 10).toFixed(1); };
  var f2 = function (n) { return (Math.round(n * 100) / 100).toFixed(2); };
  var sg = function (n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + f1(Math.abs(n)); };
  var sg2 = function (n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + f2(Math.abs(n)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sd = function (d) { return d.toLocaleDateString(LOC(), { day: 'numeric', month: 'short' }); };

  // Everyday Gujarati home food, approximate kcal for one serving.
  var MEALS = [
    ['રોટલી (ઘી સાથે)', '1 નંગ', 100], ['ભાખરી', '1 નંગ', 130], ['થેપલા', '1 નંગ', 120], ['પરોઠા', '1 નંગ', 220], ['પૂરી', '1 નંગ', 100], ['બાજરીનો રોટલો', '1 નંગ', 160],
    ['ભાત', '1 વાટકી (150 ગ્રામ)', 195], ['ખીચડી', '1 વાટકી (200 ગ્રામ)', 230], ['ગુજરાતી દાળ', '1 વાટકી (150 ml)', 130], ['કઢી', '1 વાટકી (150 ml)', 110],
    ['બટાકાનું શાક', '1 વાટકી', 180], ['મિક્સ શાક', '1 વાટકી', 140], ['ભીંડાનું શાક', '1 વાટકી', 130], ['રીંગણ ઓળો', '1 વાટકી', 120], ['ઉંધિયું', '1 વાટકી', 250], ['પનીરનું શાક', '1 વાટકી', 280],
    ['છોલે', '1 વાટકી', 240], ['રાજમા', '1 વાટકી', 220], ['બાફેલા મગ', '1 વાટકી', 150], ['સલાડ', '1 પ્લેટ', 40], ['દહીં', '1 વાટકી (100 ગ્રામ)', 100], ['પાપડ (શેકેલો)', '1 નંગ', 40],
    ['ચા (ખાંડ સાથે)', '1 કપ', 90], ['કૉફી (દૂધ-ખાંડ)', '1 કપ', 110], ['દૂધ', '1 ગ્લાસ (200 ml)', 130], ['લસ્સી (મીઠી)', '1 ગ્લાસ', 220], ['કોલ્ડ ડ્રિંક', '1 ગ્લાસ (250 ml)', 105], ['ફ્રૂટ જ્યુસ', '1 ગ્લાસ', 120],
    ['ખમણ', '4 નંગ (100 ગ્રામ)', 170], ['હાંડવો', '1 ટુકડો', 180], ['ઢોંસા', '1 નંગ', 170], ['મેંદુવડા', '1 નંગ', 100], ['સેવ ખમણી', '1 પ્લેટ', 230], ['પાઉંભાજી', '1 પ્લેટ', 400],
    ['ભજીયા', '5 નંગ', 250], ['સમોસા', '1 નંગ', 260], ['કચોરી', '1 નંગ', 190], ['ગાંઠિયા', '50 ગ્રામ', 270], ['ફાફડા', '50 ગ્રામ', 260], ['ચેવડો', '50 ગ્રામ', 260], ['બિસ્કિટ', '2 નંગ', 80],
    ['સેન્ડવીચ', '1 નંગ', 250], ['પિઝા', '1 સ્લાઇસ', 270], ['મેગી', '1 પેકેટ', 350], ['બાફેલું ઈંડું', '1 નંગ', 78], ['ઓમલેટ', '2 ઈંડાં', 190],
    ['કેળું', '1 નંગ', 105], ['કેરી', '1 નંગ', 150], ['ચીકુ', '1 નંગ', 80], ['દ્રાક્ષ', '1 કપ', 100], ['બદામ', '10 નંગ', 70], ['અખરોટ', '2 નંગ', 90],
    ['મીઠાઈ (બરફી/પેંડા)', '1 નંગ', 150], ['ગુલાબ જાંબુ', '1 નંગ', 150], ['શ્રીખંડ', '1 વાટકી', 280], ['આઇસક્રીમ', '1 સ્કૂપ', 140], ['ચોકલેટ', '1 નાની', 110]
  ];
  // More everyday Indian / Gujarati foods and restaurant (hotel) dishes: [gu, gu serving, en, en serving, hi, hi serving, kcal]
  var EXTRA = [["મેથીના થેપલા","1 નંગ","Methi thepla","1 pc","मेथी थेपला","1 नग",130],["આલુ પરોઠા","1 નંગ","Aloo paratha","1 pc","आलू पराठा","1 नग",290],["પનીર પરોઠા","1 નંગ","Paneer paratha","1 pc","पनीर पराठा","1 नग",320],["નાન","1 નંગ","Naan","1 pc","नान","1 नग",260],["બટર નાન","1 નંગ","Butter naan","1 pc","बटर नान","1 नग",330],["તંદૂરી રોટી","1 નંગ","Tandoori roti","1 pc","तंदूरी रोटी","1 नग",120],["મકાઈનો રોટલો","1 નંગ","Makai rotla (maize)","1 pc","मक्के की रोटी","1 नग",170],["ભટુરે","1 નંગ","Bhature","1 pc","भटूरे","1 नग",300],["જીરા રાઇસ","1 વાટકી (150 ગ્રામ)","Jeera rice","1 bowl (150 g)","जीरा राइस","1 कटोरी (150 ग्राम)",230],["વેજ પુલાવ","1 વાટકી (150 ગ્રામ)","Veg pulao","1 bowl (150 g)","वेज पुलाव","1 कटोरी (150 ग्राम)",210],["વેજ બિરયાની","1 પ્લેટ (250 ગ્રામ)","Veg biryani","1 plate (250 g)","वेज बिरयानी","1 प्लेट (250 ग्राम)",380],["દાળ ભાત","1 પ્લેટ","Dal rice","1 plate","दाल चावल","1 प्लेट",330],["વઘારેલી ખીચડી","1 વાટકી (200 ગ્રામ)","Masala khichdi","1 bowl (200 g)","मसाला खिचड़ी","1 कटोरी (200 ग्राम)",260],["દાળ ઢોકળી","1 વાટકી (250 ગ્રામ)","Dal dhokli","1 bowl (250 g)","दाल ढोकली","1 कटोरी (250 ग्राम)",300],["તુવેર દાળ ફ્રાય","1 વાટકી (150 ml)","Dal fry (toor)","1 bowl (150 ml)","दाल फ्राई (तुअर)","1 कटोरी (150 ml)",160],["દાળ મખની","1 વાટકી (150 ml)","Dal makhani","1 bowl (150 ml)","दाल मखनी","1 कटोरी (150 ml)",250],["સાંભાર","1 વાટકી (150 ml)","Sambar","1 bowl (150 ml)","सांभर","1 कटोरी (150 ml)",110],["ગુજરાતી ખાટી-મીઠી દાળ","1 વાટકી (150 ml)","Sweet-sour Gujarati dal","1 bowl (150 ml)","खट्टी-मीठी गुजराती दाल","1 कटोरी (150 ml)",140],["સેવ ટામેટાનું શાક","1 વાટકી","Sev tameta sabzi","1 bowl","सेव टमाटर की सब्ज़ी","1 कटोरी",220],["ગુવારનું શાક","1 વાટકી","Guvar (cluster beans) sabzi","1 bowl","ग्वार फली की सब्ज़ी","1 कटोरी",110],["કોબીજનું શાક","1 વાટકી","Cabbage sabzi","1 bowl","पत्ता गोभी की सब्ज़ी","1 कटोरी",100],["ફ્લાવરનું શાક","1 વાટકી","Cauliflower sabzi","1 bowl","फूलगोभी की सब्ज़ी","1 कटोरी",120],["આલુ ગોબી","1 વાટકી","Aloo gobi","1 bowl","आलू गोभी","1 कटोरी",160],["ભરેલા રીંગણ","1 વાટકી","Stuffed brinjal","1 bowl","भरवां बैंगन","1 कटोरी",180],["તુરિયાનું શાક","1 વાટકી","Ridge gourd sabzi","1 bowl","तोरई की सब्ज़ी","1 कटोरी",80],["ટીંડોળાનું શાક","1 વાટકી","Tindora (ivy gourd) sabzi","1 bowl","कुंदरू की सब्ज़ी","1 कटोरी",100],["કારેલાનું શાક","1 વાટકી","Karela sabzi","1 bowl","करेले की सब्ज़ी","1 कटोरी",120],["વાલનું શાક","1 વાટકી","Val (field beans) sabzi","1 bowl","वाल की सब्ज़ी","1 कटोरी",180],["ચોળીનું શાક","1 વાટકી","Chori (cowpea) sabzi","1 bowl","लोबिया की सब्ज़ी","1 कटोरी",170],["દેશી ચણાનું શાક","1 વાટકી","Kala chana sabzi","1 bowl","काले चने की सब्ज़ी","1 कटोरी",210],["પાલક પનીર","1 વાટકી","Palak paneer","1 bowl","पालक पनीर","1 कटोरी",230],["મટર પનીર","1 વાટકી","Matar paneer","1 bowl","मटर पनीर","1 कटोरी",260],["શાહી પનીર","1 વાટકી","Shahi paneer","1 bowl","शाही पनीर","1 कटोरी",330],["દમ આલુ","1 વાટકી","Dum aloo","1 bowl","दम आलू","1 कटोरी",240],["મિસળ પાઉં","1 પ્લેટ","Misal pav","1 plate","मिसल पाव","1 प्लेट",450],["વડાપાઉં","1 નંગ","Vada pav","1 pc","वड़ा पाव","1 नग",290],["દાબેલી","1 નંગ","Dabeli","1 pc","दाबेली","1 नग",250],["પાણીપુરી","6 નંગ","Pani puri","6 pcs","पानी पूरी","6 नग",180],["સેવપુરી","1 પ્લેટ","Sev puri","1 plate","सेव पूरी","1 प्लेट",300],["ભેળ","1 પ્લેટ","Bhel","1 plate","भेल","1 प्लेट",250],["દહીંપુરી","1 પ્લેટ","Dahi puri","1 plate","दही पूरी","1 प्लेट",280],["ચાટ (આલુ ટિક્કી)","1 પ્લેટ","Aloo tikki chaat","1 plate","आलू टिक्की चाट","1 प्लेट",320],["ખાંડવી","5 નંગ (100 ગ્રામ)","Khandvi","5 pcs (100 g)","खांडवी","5 नग (100 ग्राम)",160],["પાતરા","4 નંગ (100 ગ્રામ)","Patra","4 pcs (100 g)","पात्रा","4 नग (100 ग्राम)",200],["મુઠીયા (બાફેલા)","4 નંગ (100 ગ્રામ)","Muthiya (steamed)","4 pcs (100 g)","मुठिया (भाप वाले)","4 नग (100 ग्राम)",180],["મુઠીયા (તળેલા)","4 નંગ (100 ગ્રામ)","Muthiya (fried)","4 pcs (100 g)","मुठिया (तले हुए)","4 नग (100 ग्राम)",280],["સફેદ ઢોકળાં (ઈદડા)","2 નંગ (90 ગ્રામ)","White dhokla (idada)","2 pcs (90 g)","सफ़ेद ढोकला (इदड़ा)","2 नग (90 ग्राम)",140],["લોચો","1 પ્લેટ (150 ગ્રામ)","Locho","1 plate (150 g)","लोचो","1 प्लेट (150 ग्राम)",280],["સુરતી ઉંધિયું","1 વાટકી","Surti undhiyu","1 bowl","सूरती उंधियू","1 कटोरी",280],["ખીચું","1 વાટકી (150 ગ્રામ)","Khichu","1 bowl (150 g)","खीचू","1 कटोरी (150 ग्राम)",200],["ખાખરા","1 નંગ","Khakhra","1 pc","खाखरा","1 नग",60],["મસાલા ઢોંસા","1 નંગ","Masala dosa","1 pc","मसाला डोसा","1 नग",300],["ઉત્તપમ","1 નંગ","Uttapam","1 pc","उत्तपम","1 नग",200],["ઈડલી સાંભાર","2 ઈડલી + સાંભાર","Idli sambar","2 idli + sambar","इडली सांभर","2 इडली + सांभर",230],["સાબુદાણા ખીચડી","1 વાટકી (150 ગ્રામ)","Sabudana khichdi","1 bowl (150 g)","साबूदाना खिचड़ी","1 कटोरी (150 ग्राम)",330],["સાબુદાણા વડા","1 નંગ","Sabudana vada","1 pc","साबूदाना वड़ा","1 नग",130],["ફરાળી ચેવડો","50 ગ્રામ","Farali chevdo","50 g","फलाहारी चिवड़ा","50 ग्राम",270],["બટાકા પૌંઆ","1 પ્લેટ (180 ગ્રામ)","Batata poha","1 plate (180 g)","आलू पोहा","1 प्लेट (180 ग्राम)",270],["ખારી બિસ્કિટ","2 નંગ","Khari biscuit","2 pcs","खारी बिस्किट","2 नग",110],["ટોસ્ટ (રસ્ક)","2 નંગ","Toast (rusk)","2 pcs","रस्क / टोस्ट","2 नग",90],["બ્રેડ બટર","2 સ્લાઇસ","Bread butter","2 slices","ब्रेड बटर","2 स्लाइस",220],["બ્રાઉન બ્રેડ","1 સ્લાઇસ","Brown bread","1 slice","ब्राउन ब्रेड","1 स्लाइस",70],["વેજ ફ્રેન્કી","1 નંગ","Veg frankie","1 pc","वेज फ्रैंकी","1 नग",350],["વેજ બર્ગર","1 નંગ","Veg burger","1 pc","वेज बर्गर","1 नग",350],["ફ્રેન્ચ ફ્રાઈસ","1 નાની પ્લેટ (100 ગ્રામ)","French fries","1 small plate (100 g)","फ्रेंच फ्राइज़","1 छोटी प्लेट (100 ग्राम)",310],["વેજ મંચુરિયન","1 વાટકી","Veg manchurian","1 bowl","वेज मंचूरियन","1 कटोरी",300],["હક્કા નૂડલ્સ","1 પ્લેટ","Hakka noodles","1 plate","हक्का नूडल्स","1 प्लेट",400],["ફ્રાઈડ રાઇસ","1 પ્લેટ","Fried rice","1 plate","फ्राइड राइस","1 प्लेट",380],["પાસ્તા (વ્હાઇટ સૉસ)","1 પ્લેટ","Pasta (white sauce)","1 plate","पास्ता (व्हाइट सॉस)","1 प्लेट",450],["મસાલા છાશ","1 ગ્લાસ (200 ml)","Masala chaas","1 glass (200 ml)","मसाला छाछ","1 गिलास (200 ml)",45],["લસ્સી (મીઠા વગર)","1 ગ્લાસ","Lassi (no sugar)","1 glass","लस्सी (बिना चीनी)","1 गिलास",120],["હળદરવાળું દૂધ","1 ગ્લાસ (200 ml)","Haldi milk","1 glass (200 ml)","हल्दी वाला दूध","1 गिलास (200 ml)",140],["ચા (ખાંડ વગર)","1 કપ","Tea (no sugar)","1 cup","चाय (बिना चीनी)","1 कप",50],["કોલ્ડ કૉફી","1 ગ્લાસ","Cold coffee","1 glass","कोल्ड कॉफ़ी","1 गिलास",250],["શેરડીનો રસ","1 ગ્લાસ (250 ml)","Sugarcane juice","1 glass (250 ml)","गन्ने का रस","1 गिलास (250 ml)",180],["મિલ્કશેક","1 ગ્લાસ","Milkshake","1 glass","मिल्कशेक","1 गिलास",300],["ઘી","1 ચમચી (5 ગ્રામ)","Ghee","1 tsp (5 g)","घी","1 चम्मच (5 ग्राम)",45],["માખણ","1 ચમચી (10 ગ્રામ)","Butter","1 tsp (10 g)","मक्खन","1 चम्मच (10 ग्राम)",72],["ખાંડ","1 ચમચી (5 ગ્રામ)","Sugar","1 tsp (5 g)","चीनी","1 चम्मच (5 ग्राम)",20],["ગોળ","1 ટુકડો (10 ગ્રામ)","Jaggery","1 piece (10 g)","गुड़","1 टुकड़ा (10 ग्राम)",38],["અથાણું","1 ચમચી","Pickle (achar)","1 tsp","अचार","1 चम्मच",30],["લીલી ચટણી","2 ચમચી","Green chutney","2 tsp","हरी चटनी","2 चम्मच",15],["આમળા","1 નંગ","Amla","1 pc","आंवला","1 नग",10],["ખજૂર","2 નંગ","Dates (khajur)","2 pcs","खजूर","2 नग",60],["કાજુ","10 નંગ","Cashews","10 pcs","काजू","10 नग",90],["મગફળી (શેકેલી)","30 ગ્રામ","Peanuts (roasted)","30 g","मूंगफली (भुनी)","30 ग्राम",170],["સિંગ ચીક્કી","1 ટુકડો","Peanut chikki","1 piece","मूंगफली चिक्की","1 टुकड़ा",120],["દાળિયા","30 ગ્રામ","Daliya (roasted chana dal)","30 g","भुनी चना दाल","30 ग्राम",110],["સીતાફળ","1 નંગ","Sitafal (custard apple)","1 pc","सीताफल","1 नग",120],["અનાનસ","1 કપ","Pineapple","1 cup","अनानास","1 कप",80],["જાંબુ","1 કપ","Jamun","1 cup","जामुन","1 कप",80],["ગાજરનો હલવો","1 વાટકી","Gajar halwa","1 bowl","गाजर का हलवा","1 कटोरी",300],["શીરો (સોજીનો)","1 વાટકી","Sheera (suji halwa)","1 bowl","सूजी का हलवा","1 कटोरी",330],["ખીર","1 વાટકી","Kheer","1 bowl","खीर","1 कटोरी",250],["જલેબી","2 નંગ","Jalebi","2 pcs","जलेबी","2 नग",300],["રસગુલ્લા","1 નંગ","Rasgulla","1 pc","रसगुल्ला","1 नग",125],["મોહનથાળ","1 ટુકડો","Mohanthal","1 piece","मोहनथाल","1 टुकड़ा",180],["બાસુંદી","1 વાટકી","Basundi","1 bowl","बासुंदी","1 कटोरी",300],["લાડુ (ચુરમા/બુંદી)","1 નંગ","Laddu (churma/boondi)","1 pc","लड्डू (चूरमा/बूंदी)","1 नग",200],["સુખડી","1 ટુકડો","Sukhdi","1 piece","सुखड़ी","1 टुकड़ा",180],["કેક","1 ટુકડો","Cake","1 slice","केक","1 टुकड़ा",250],["ગુજરાતી થાળી (હોટલ)","1 થાળી","Gujarati thali (restaurant)","1 thali","गुजराती थाली (होटल)","1 थाली",1100],["પંજાબી થાળી (હોટલ)","1 થાળી","Punjabi thali (restaurant)","1 thali","पंजाबी थाली (होटल)","1 थाली",1200],["કાઠિયાવાડી થાળી (હોટલ)","1 થાળી","Kathiyawadi thali (restaurant)","1 thali","काठियावाड़ी थाली (होटल)","1 थाली",1250],["સાઉથ ઇન્ડિયન થાળી","1 થાળી","South Indian thali","1 thali","साउथ इंडियन थाली","1 थाली",900],["પનીર બટર મસાલા","1 વાટકી (હોટલ)","Paneer butter masala","1 restaurant bowl","पनीर बटर मसाला","1 कटोरी (होटल)",400],["પનીર ટિક્કા મસાલા","1 વાટકી (હોટલ)","Paneer tikka masala","1 restaurant bowl","पनीर टिक्का मसाला","1 कटोरी (होटल)",380],["કડાઈ પનીર","1 વાટકી (હોટલ)","Kadai paneer","1 restaurant bowl","कड़ाही पनीर","1 कटोरी (होटल)",360],["પનીર ભુરજી","1 વાટકી (હોટલ)","Paneer bhurji","1 restaurant bowl","पनीर भुर्जी","1 कटोरी (होटल)",350],["પનીર ટિક્કા (સ્ટાર્ટર)","6 ટુકડા","Paneer tikka (starter)","6 pieces","पनीर टिक्का (स्टार्टर)","6 टुकड़े",350],["વેજ કોલ્હાપુરી","1 વાટકી (હોટલ)","Veg kolhapuri","1 restaurant bowl","वेज कोल्हापुरी","1 कटोरी (होटल)",300],["વેજ જયપુરી","1 વાટકી (હોટલ)","Veg jaipuri","1 restaurant bowl","वेज जयपुरी","1 कटोरी (होटल)",320],["વેજ કડાઈ","1 વાટકી (હોટલ)","Veg kadai","1 restaurant bowl","वेज कड़ाही","1 कटोरी (होटल)",300],["મલાઈ કોફતા","1 વાટકી (હોટલ)","Malai kofta","1 restaurant bowl","मलाई कोफ़्ता","1 कटोरी (होटल)",450],["મશરૂમ મસાલા","1 વાટકી (હોટલ)","Mushroom masala","1 restaurant bowl","मशरूम मसाला","1 कटोरी (होटल)",260],["દાળ તડકા (હોટલ)","1 વાટકી","Dal tadka (restaurant)","1 bowl","दाल तड़का (होटल)","1 कटोरी",220],["છોલે ભટુરે","1 પ્લેટ (2 ભટુરે)","Chole bhature","1 plate (2 bhature)","छोले भटूरे","1 प्लेट (2 भटूरे)",750],["કુલ્ચા","1 નંગ","Kulcha","1 pc","कुलचा","1 नग",250],["લચ્છા પરોઠા","1 નંગ","Lachha paratha","1 pc","लच्छा पराठा","1 नग",300],["ગાર્લિક નાન","1 નંગ","Garlic naan","1 pc","गार्लिक नान","1 नग",330],["બટર રોટી","1 નંગ","Butter roti","1 pc","बटर रोटी","1 नग",160],["પાપડ મસાલા","1 નંગ","Masala papad","1 pc","मसाला पापड़","1 नग",90],["વેજ સૂપ (હોટલ)","1 બાઉલ","Veg soup (restaurant)","1 bowl","वेज सूप (होटल)","1 बाउल",120],["મનચાઉ સૂપ","1 બાઉલ","Manchow soup","1 bowl","मनचाऊ सूप","1 बाउल",160],["ટામેટા સૂપ (હોટલ)","1 બાઉલ","Tomato soup (restaurant)","1 bowl","टमाटर सूप (होटल)","1 बाउल",130],["હરાભરા કબાબ","4 નંગ","Hara bhara kabab","4 pcs","हरा भरा कबाब","4 नग",280],["વેજ ક્રિસ્પી","1 પ્લેટ","Veg crispy","1 plate","वेज क्रिस्पी","1 प्लेट",450],["ચીલી પનીર","1 પ્લેટ","Chilli paneer","1 plate","चिली पनीर","1 प्लेट",450],["ચીલી પોટેટો","1 પ્લેટ","Chilli potato","1 plate","चिली पोटैटो","1 प्लेट",420],["સ્પ્રિંગ રોલ","2 નંગ","Spring roll","2 pcs","स्प्रिंग रोल","2 नग",300],["શેઝવાન નૂડલ્સ","1 પ્લેટ","Schezwan noodles","1 plate","शेज़वान नूडल्स","1 प्लेट",480],["શેઝવાન ફ્રાઈડ રાઇસ","1 પ્લેટ","Schezwan fried rice","1 plate","शेज़वान फ्राइड राइस","1 प्लेट",450],["વેજ મોમોઝ (બાફેલા)","6 નંગ","Veg momos (steamed)","6 pcs","वेज मोमोज़ (भाप वाले)","6 नग",250],["વેજ મોમોઝ (તળેલા)","6 નંગ","Veg momos (fried)","6 pcs","वेज मोमोज़ (तले हुए)","6 नग",400],["માર્ગેરિટા પિઝા","1 મીડિયમ પિઝા","Margherita pizza","1 medium pizza","मार्गेरिटा पिज़्ज़ा","1 मीडियम पिज़्ज़ा",1000],["ચીઝ બર્સ્ટ / લોડેડ પિઝા","1 મીડિયમ પિઝા","Cheese burst / loaded pizza","1 medium pizza","चीज़ बर्स्ट पिज़्ज़ा","1 मीडियम पिज़्ज़ा",1500],["ગાર્લિક બ્રેડ","4 નંગ","Garlic bread","4 pcs","गार्लिक ब्रेड","4 नग",380],["ચીઝ સેન્ડવીચ (ગ્રીલ)","1 નંગ","Grilled cheese sandwich","1 pc","ग्रिल्ड चीज़ सैंडविच","1 नग",380],["બોમ્બે મસાલા સેન્ડવીચ","1 નંગ","Bombay masala sandwich","1 pc","बॉम्बे मसाला सैंडविच","1 नग",320],["ચીઝ બર્ગર","1 નંગ","Cheese burger","1 pc","चीज़ बर्गर","1 नग",450],["પેરી પેરી ફ્રાઈસ","1 મીડિયમ","Peri peri fries","1 medium","पेरी पेरी फ्राइज़","1 मीडियम",400],["રેડ સૉસ પાસ્તા","1 પ્લેટ","Red sauce pasta","1 plate","रेड सॉस पास्ता","1 प्लेट",380],["વેજ રેપ / રોલ","1 નંગ","Veg wrap / roll","1 pc","वेज रैप / रोल","1 नग",400],["ટાકોઝ","2 નંગ","Tacos","2 pcs","टैकोज़","2 नग",350],["નાચોઝ ચીઝ","1 પ્લેટ","Nachos with cheese","1 plate","नाचोज़ चीज़","1 प्लेट",550],["પાઉંભાજી (બટર, હોટલ)","1 પ્લેટ","Butter pav bhaji (restaurant)","1 plate","बटर पाव भाजी (होटल)","1 प्लेट",600],["ચીઝ પાઉંભાજી","1 પ્લેટ","Cheese pav bhaji","1 plate","चीज़ पाव भाजी","1 प्लेट",700],["પુલાવ (હોટલ)","1 પ્લેટ","Pulao (restaurant)","1 plate","पुलाव (होटल)","1 प्लेट",450],["વેજ બિરયાની (હોટલ)","1 પ્લેટ","Veg biryani (restaurant)","1 plate","वेज बिरयानी (होटल)","1 प्लेट",550],["દમ બિરયાની (પનીર)","1 પ્લેટ","Paneer dum biryani","1 plate","पनीर दम बिरयानी","1 प्लेट",650],["ખીચડી કઢી (હોટલ)","1 પ્લેટ","Khichdi kadhi (restaurant)","1 plate","खिचड़ी कढ़ी (होटल)","1 प्लेट",500],["વઘારેલી ખીચડી (હોટલ)","1 પ્લેટ","Masala khichdi (restaurant)","1 plate","मसाला खिचड़ी (होटल)","1 प्लेट",550],["રવા ઢોંસા","1 નંગ","Rava dosa","1 pc","रवा डोसा","1 नग",280],["મૈસૂર મસાલા ઢોંસા","1 નંગ","Mysore masala dosa","1 pc","मैसूर मसाला डोसा","1 नग",380],["ચીઝ ઢોંસા","1 નંગ","Cheese dosa","1 pc","चीज़ डोसा","1 नग",450],["પેપર ઢોંસા","1 નંગ","Paper dosa","1 pc","पेपर डोसा","1 नग",250],["મેંદુવડા સાંભાર","2 વડા + સાંભાર","Medu vada sambar","2 vada + sambar","मेदु वड़ा सांभर","2 वड़ा + सांभर",320],["ઈડલી ફ્રાય","1 પ્લેટ","Fried idli","1 plate","फ्राइड इडली","1 प्लेट",350],["પનીર ચિલ્લા","1 નંગ","Paneer chilla","1 pc","पनीर चीला","1 नग",220],["ચીઝ સેવ ખમણી","1 પ્લેટ","Cheese sev khamni","1 plate","चीज़ सेव खमणी","1 प्लेट",330],["ફાફડા જલેબી","100 ગ્રામ ફાફડા + 2 જલેબી","Fafda jalebi","100 g fafda + 2 jalebi","फाफड़ा जलेबी","100 ग्राम फाफड़ा + 2 जलेबी",820],["આલુ પુરી (હોટલ)","1 પ્લેટ","Aloo puri (restaurant)","1 plate","आलू पूरी (होटल)","1 प्लेट",550],["રાજમા ચાવલ","1 પ્લેટ","Rajma chawal","1 plate","राजमा चावल","1 प्लेट",500],["છોલે કુલ્ચા","1 પ્લેટ","Chole kulche","1 plate","छोले कुलचे","1 प्लेट",550],["ફાલૂદા","1 ગ્લાસ","Falooda","1 glass","फालूदा","1 गिलास",450],["કુલ્ફી","1 નંગ","Kulfi","1 pc","कुल्फ़ी","1 नग",200],["રબડી","1 વાટકી","Rabdi","1 bowl","रबड़ी","1 कटोरी",350],["સિઝલિંગ બ્રાઉની (આઇસક્રીમ સાથે)","1 પ્લેટ","Sizzling brownie with ice cream","1 plate","सिज़लिंग ब्राउनी (आइसक्रीम के साथ)","1 प्लेट",600],["ગુલાબ જાંબુ (હોટલ)","2 નંગ","Gulab jamun (restaurant)","2 pcs","गुलाब जामुन (होटल)","2 नग",300],["મોકટેલ / મોજીટો","1 ગ્લાસ","Mocktail / mojito","1 glass","मॉकटेल / मोजीटो","1 गिलास",180],["થીક શેક (હોટલ)","1 ગ્લાસ","Thick shake (restaurant)","1 glass","थिक शेक (होटल)","1 गिलास",500],["કૅપુચીનો","1 કપ","Cappuccino","1 cup","कैपुचीनो","1 कप",130],["કૅફે લાટ્ટે","1 કપ","Caffe latte","1 cup","कैफ़े लाटे","1 कप",190],["મીઠી લસ્સી (હોટલ)","1 મોટો ગ્લાસ","Sweet lassi (restaurant)","1 large glass","मीठी लस्सी (होटल)","1 बड़ा गिलास",350]];
  // Protein (g) per serving, same order as the lists above: GU.foods, MEALS, EXTRA.
  var PF = [0, 0.3, 0, 0.7, 1, 0.5, 3, 2, 1, 0.7, 1.5, 1.2, 0.5, 4, 4, 7, 2.3, 7, 1.4, 2.5, 12, 5, 6, 4, 6, 6, 2.5, 9, 3, 2.5, 6];
  var PM = [3, 3.5, 3.5, 5, 2, 4.5, 4, 8, 6, 4, 3, 3.5, 2.5, 2.5, 6, 12, 10, 10, 10, 1.5, 3.5, 2.5, 2, 3, 6.5, 6, 0, 0.5, 8, 6, 4, 3.5, 9, 10, 5, 4, 4, 7, 7, 5, 1, 7, 10, 7, 6.3, 13, 1.3, 1.5, 0.5, 1, 2.5, 2, 3, 2, 6, 2.5, 1.5];
  var PE = [4, 6, 11, 8, 8, 4, 4, 6, 4, 4.5, 8, 11, 9, 11, 8, 10, 5, 5, 6, 4, 3, 3.5, 4, 4, 1.5, 2, 2.5, 8, 9, 10, 11, 12, 12, 4, 15, 7, 6, 4, 6, 6, 6, 7, 7, 5, 6, 6, 5, 10, 7, 4, 2, 6, 5, 8, 3, 1.5, 4, 5, 2, 2, 5, 3, 9, 9, 3.5, 6, 9, 7, 12, 2.5, 6, 6.5, 2, 7, 0.5, 8, 0, 0.1, 0, 0, 0, 0.3, 0.2, 0.5, 2.5, 7.5, 3, 6.5, 2.5, 0.9, 1, 6, 5, 7, 2, 2, 3, 9, 3, 3, 3, 30, 32, 30, 25, 16, 16, 15, 18, 20, 6, 7, 6, 9, 7, 9, 20, 7, 6, 8, 4, 3, 3, 4, 2, 7, 6, 16, 5, 5, 10, 8, 7, 8, 40, 55, 10, 14, 8, 13, 5, 11, 11, 9, 14, 13, 18, 8, 11, 20, 15, 15, 5, 7, 14, 5, 11, 7, 14, 13, 14, 10, 16, 17, 10, 5, 10, 7, 4, 0, 12, 6, 9, 10];
  var FOODS = null, FL = null, PMAP = null, SK = {};
  function low(x) { return String(x || '').toLowerCase().normalize('NFC'); }
  // Every food with its name in all three languages, so search works in any language.
  function foods() {
    var lang = self.I18N.lang;
    var mine = (ctx && ctx.settings && ctx.settings.myFoods) || [], key = lang + '|' + mine.length + '|' + (self.GU_MORE || []).length;
    if (FOODS && FL === key) return FOODS;
    var C = self.CONTENT || {}, en = C.en || {}, hi = C.hi || {}, g0 = self.GU_FOODS0 || [];
    var gu = (self.GU && self.GU.foods) || [], home = self.GU && self.GU.home, names = {};
    PMAP = {};
    // Same food, different words or spellings: a search for any of them finds the others.
    var SYN = [['bhajiya', 'bhajia', 'pakoda', 'pakora', 'भजिया', 'पकौड़', 'पकोड़', 'ભજીયા', 'ભજિયા', 'ગોટા'], ['curd', 'dahi', 'yogurt', 'दही', 'દહીં', 'દહી'],
      ['roti', 'chapati', 'phulka', 'रोटी', 'चपाती', 'રોટલી', 'રોટી'], ['chai', 'tea', 'चाय'], ['bun', 'pav', 'પાઉં', 'પાવ', 'पाव'], ['chaas', 'buttermilk', 'छाछ', 'છાશ'], ['egg', 'anda', 'अंडा', 'ઈંડા', 'ઇંડા'], ['chips', 'wafer', 'વેફર', 'चिप्स'], ['namkeen', 'નમકીન', 'नमकीन', 'farsan', 'ફરસાણ'], ['chevdo', 'chivda', 'chiwda', 'ચેવડો', 'चिवड़ा'], ['bhujia', 'ભુજીયા', 'ભુજિયા', 'भुजिया'], ['sing', 'peanut', 'મગફળી', 'સીંગ', 'मूँगफली'], ['fryums', 'ફ્રાયમ્સ', 'फ्रायम्स', 'papad'],
      ['guava', 'gawava', 'jamfal', 'jamfad', 'jamrukh', 'amrood', 'amrud', 'જામફળ', 'જમરૂખ', 'अमरूद'], ['cucumber', 'kakdi', 'kakadi', 'kheera', 'khira', 'કાકડી', 'खीरा'],
      ['tomato', 'tameta', 'tametu', 'tamatar', 'ટામેટ', 'टमाटर'], ['watermelon', 'tarbuch', 'tarbooj', 'tarbuj', 'તરબૂચ', 'तरबूज़'], ['papaya', 'papaiyu', 'papayu', 'papita', 'પપૈયું', 'पपीता'],
      ['orange', 'santra', 'santru', 'narangi', 'સંતરું', 'संतरा'], ['apple', 'safarjan', 'seb', 'સફરજન', 'सेब'], ['pomegranate', 'dadam', 'anar', 'દાડમ', 'अनार'],
      ['banana', 'kela', 'kelu', 'કેળ', 'केला'], ['mango', 'keri', 'aam', 'કેરી', 'आम'], ['chikoo', 'chiku', 'sapota', 'ચીકુ', 'चीकू'], ['grapes', 'draksh', 'angoor', 'angur', 'દ્રાક્ષ', 'अंगूर'],
      ['coconut', 'naliyer', 'nariyal', 'નાળિયેર', 'नारियल'], ['spinach', 'palak', 'પાલક', 'पालक'], ['bottle gourd', 'dudhi', 'lauki', 'દૂધી', 'लौकी'], ['salad', 'kachumber', 'kachumbar', 'સલાડ', 'सलाद']];
    var reg = function (list, p) {
      list.forEach(function (n) { if (n) PMAP[low(n)] = p; });
      var k = low(list.join(' | '));
      SYN.forEach(function (g) { if (g.some(function (w) { return k.indexOf(w) >= 0; })) k += ' ' + g.join(' '); });
      SK[k] = self.WTSearch ? self.WTSearch.skel(k) : k; // sound skeleton for Hinglish/Gujlish search
      return k;
    };
    FOODS = gu.map(function (f, i) {
      var m = /≈\s*(\d+)/.exec(f[1]); names[f[0]] = 1;
      var all = [f[0], g0[i] && g0[i][0], en.foods && en.foods[i] && en.foods[i][0], hi.foods && hi.foods[i] && hi.foods[i][0]];
      return { n: f[0], u: f[1].split('≈')[0].trim(), k: m ? +m[1] : f[2], p: PF[i] || 0, s: reg(all, PF[i] || 0) };
    });
    MEALS.forEach(function (m, i) {
      var n = home ? home[i][0] : m[0], u = home ? home[i][1] : m[1];
      var all = [n, m[0], en.home && en.home[i] && en.home[i][0], hi.home && hi.home[i] && hi.home[i][0]], sk = reg(all, PM[i] || 0);
      if (!names[n]) { names[n] = 1; FOODS.push({ n: n, u: u, k: m[2], p: PM[i] || 0, s: sk }); }
    });
    var li = lang === 'en' ? 2 : lang === 'hi' ? 4 : 0;
    EXTRA.forEach(function (x, i) {
      var n = x[li], sk = reg([x[0], x[2], x[4]], PE[i] || 0);
      if (!names[n]) { names[n] = 1; FOODS.push({ n: n, u: x[li + 1], k: x[6], p: PE[i] || 0, s: sk }); }
    });
    (self.GU_MORE || []).forEach(function (x) {
      var n = x[li], sk = reg([x[0], x[2], x[4], x[8] || ''], x[7] || 0);
      if (!names[n]) { names[n] = 1; FOODS.push({ n: n, u: x[li + 1], k: x[6], p: x[7] || 0, s: sk }); }
    });
    mine.forEach(function (f) { if (f && f.n && !names[f.n]) { names[f.n] = 1; PMAP[low(f.n)] = f.p || 0; FOODS.push({ n: f.n, u: f.u || '', k: +f.k || 0, p: +f.p || 0, s: low(f.n + ' ' + (f.b || '')), my: 1 }); } });
    FOODS.sort(function (a, b) { return a.n.localeCompare(b.n, lang); });
    FL = key; return FOODS;
  }
  // Protein of one logged item (older entries have no p saved, so look the name up in any language).
  function protOf(f) { if (f.p != null) return f.p; if (!PMAP) foods(); var v = PMAP[low(f.n)]; return v == null ? 0 : v; }
  function protTotal(x) { return x && x.food ? x.food.reduce(function (t, f) { return t + protOf(f) * f.q; }, 0) : 0; }
  var PL = {
    prot: ['💪 Protein', '💪 प्रोटीन', '💪 પ્રોટીન'],
    left: ['{0} g more protein today — dal, paneer, curd, sprouts, chana help.', 'आज {0} ग्राम और प्रोटीन — दाल, पनीर, दही, अंकुरित, चना लें।', 'આજે {0} ગ્રામ પ્રોટીન બાકી — દાળ, પનીર, દહીં, ફણગાવેલા કઠોળ, ચણા લો.'],
    onlineErr: ['Online search did not answer — check internet, or use Google below.', 'ऑनलाइन खोज नहीं हुई — इंटरनेट देखें, या नीचे Google इस्तेमाल करें।', 'ઓનલાઇન શોધ ન થઈ — internet તપાસો, અથવા નીચે Google વાપરો.'],
    online: ['🌐 Searching online…', '🌐 ऑनलाइन खोज रहे हैं…', '🌐 ઓનલાઇન શોધી રહ્યા છીએ…'],
    onlineH: ['🌐 Online (Open Food Facts) — mostly packed / branded food', '🌐 ऑनलाइन (Open Food Facts) — ज़्यादातर पैक्ड / ब्रांडेड खाना', '🌐 ઓનલાઇન (Open Food Facts) — મોટે ભાગે પેક્ડ / બ્રાન્ડેડ ખાવાનું'],
    onlineNone: ['No online result.', 'ऑनलाइन कुछ नहीं मिला।', 'ઓનલાઇન કંઈ ન મળ્યું.'],
    google: ['🔍 Search calories on Google', '🔍 Google पर कैलोरी खोजें', '🔍 Google પર calories શોધો'],
    googleSub: ['Then type the name and kcal below — it is saved to your list for next time.', 'फिर नीचे नाम और kcal लिखें — अगली बार के लिए आपकी लिस्ट में सेव हो जाएगा।', 'પછી નીચે નામ અને kcal લખો — આગલી વખત માટે તમારી યાદીમાં સેવ થઈ જશે.'],
    per100: ['100 g', '100 ग्राम', '100 ગ્રામ'],
    mine: ['⭐ my food', '⭐ मेरा', '⭐ મારું'],
    done: ['Protein goal done for today ✅', 'आज का प्रोटीन लक्ष्य पूरा ✅', 'આજનું પ્રોટીન લક્ષ્ય પૂરું ✅']
  };
  function PT(k, v) { var a = PL[k]; var t = a[Math.max(0, ['en', 'hi', 'gu'].indexOf(self.I18N.lang))] || a[0]; return v == null ? t : t.replace('{0}', v); }

  var css =
    '.hrow{display:flex;gap:8px;align-items:center;margin-top:10px}.hrow>*{margin:0}.hrow input{flex:1;width:auto;height:46px;min-height:46px}.hrow button{flex:none;height:46px;min-height:46px}' +
    '.wtop{display:flex;justify-content:space-between;align-items:center;gap:10px}.wbig{font:800 30px Manrope,Inter,sans-serif}.wbig small{font-size:14px;color:var(--mute);font-weight:600}' +
    '.wbtn{display:flex;gap:8px}.wbtn button{width:52px;min-height:52px;padding:0;font-size:24px;border-radius:14px}.wbtn .ghost{font-size:26px}' +
    '.drops{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.drops i{width:26px;height:32px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:var(--soft);border:1.5px solid var(--line)}' +
    '.drops i.on{background:linear-gradient(180deg,#38bdf8,#0284c7);border-color:#0284c7}' +
    '.hbar{height:12px;background:var(--soft);border-radius:999px;overflow:hidden;margin:10px 0 6px}.hbar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--hero),var(--hero2))}.hbar i.over{background:#64748b}' +
    '.flist{list-style:none;margin:8px 0 0;padding:0;max-height:320px;overflow:auto;border:1px solid var(--line);border-radius:12px}' +
    '.flist li{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid var(--line)}.flist li:last-child{border:0}' +
    '.flist button{min-height:36px;width:40px;padding:0;font-size:20px;border-radius:10px}' +
    '.ftd{list-style:none;margin:10px 0 0;padding:0}.ftd li{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)}' +
    '.qty{display:flex;align-items:center;gap:6px;flex:none}.qty button{min-height:34px;width:34px;padding:0;font-size:18px;border-radius:9px}.qty b{min-width:2.2em;text-align:center;font:800 15px Manrope,Inter,sans-serif}' +
    '.mini{display:flex;align-items:flex-end;gap:6px;height:70px;margin-top:10px}.mini div{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;color:var(--mute);height:100%;justify-content:flex-end}' +
    '.mini i{display:block;width:100%;max-width:26px;border-radius:6px 6px 2px 2px;background:var(--hero);min-height:2px}.mini i.lo{background:var(--line)}.mini i.over{background:#64748b}.mini i.sl{background:#6366f1}' +
    '.hchips{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.hchips button{background:transparent;color:var(--ink);border:1px solid var(--line);min-height:38px;padding:0 12px;font-size:13px;border-radius:999px}' +
    '.hchips button[aria-pressed=true]{background:var(--hero);color:#fff;border-color:var(--hero)}' +
    '.rep{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}.rep .st .num{font-size:20px}' +
    '.mform{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 10px}.mform label{margin:8px 0 4px}' +
    '#hmchart{width:100%;height:180px;display:block;margin-top:8px}#hmchart text{font:11px Inter,sans-serif;fill:var(--mute)}' +
    '.mlist{list-style:none;margin:8px 0 0;padding:0}.mlist li{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--line);font-size:14px}.mlist button{min-height:34px;padding:0 12px;font-size:13px}';

  function built() {
    var home = $('h-home'), prog = $('h-prog');
    if (!home || !prog) return false;
    if ($('hwater')) return true;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    home.innerHTML =
      '<div class="card" id="hwater"></div>' +
      '<div class="card" id="hfood"><h2 data-t="hFood"></h2><div id="hfsum"></div>' +
      '<button type="button" id="hfadd" class="ghost" style="width:100%;margin-top:6px" data-t="hFoodAdd"></button>' +
      '<div id="hfpanel" hidden><input type="search" id="hfq" data-tp="hSearchPh" data-ta="hSearch" style="margin-top:10px">' +
      '<ul class="flist" id="hflist"></ul>' +
      '<div class="sub" style="margin-top:10px" data-t="hNotListed"></div><div class="hrow"><input id="hfcn" type="text" maxlength="40" data-tp="hNamePh"><input id="hfck" type="number" min="1" max="3000" inputmode="numeric" placeholder="kcal" style="flex:0 0 28%"><button type="button" id="hfcadd" data-t="hAdd"></button></div></div>' +
      '<ul class="ftd" id="hftoday"></ul><div class="sub" style="margin-top:12px" data-t="hFood7"></div><div class="mini" id="hf7"></div></div>' +
      '<div class="card" id="hsleep"><h2 data-t="hSleep"></h2><div class="sub" id="hslsub"></div><div class="hchips" id="hslc"></div>' +
      '<div class="hrow"><input id="hslv" type="number" step="0.5" min="0" max="16" inputmode="decimal" data-tp="hHoursPh" data-ta="hSleepHours"><button type="button" id="hslsave" data-t="save"></button></div>' +
      '<div class="sub" style="margin-top:12px" data-t="hSleep7"></div><div class="mini" id="hsl7"></div></div>';
    prog.innerHTML =
      '<div class="card" id="hrep"></div>' +
      '<form class="card" id="hmform"><h2 data-t="hMeas"></h2><div class="sub" data-t="hMeasSub"></div>' +
      '<div class="mform"><div><label for="hmd" data-t="date"></label><input id="hmd" type="date"></div><div><label for="hmw"><span data-t="hWaist"></span> (cm)</label><input id="hmw" type="number" step="any" min="40" max="200" inputmode="decimal"></div>' +
      '<div><label for="hmb"><span data-t="hBelly"></span> (cm)</label><input id="hmb" type="number" step="any" min="40" max="200" inputmode="decimal"></div><div><label for="hmh"><span data-t="hHip"></span> (cm)</label><input id="hmh" type="number" step="any" min="40" max="200" inputmode="decimal"></div></div>' +
      '<button type="submit" style="margin-top:12px" data-t="hMeasSave"></button>' +
      '<div id="hmsum"></div><svg id="hmchart" role="img" data-ta="hMeasChart"></svg><ul class="mlist" id="hmlist"></ul></form>';

    self.I18N.statics(home); self.I18N.statics(prog);
    $('hmd').value = dstr(new Date());
    home.addEventListener('click', onHomeClick);
    $('hfq').addEventListener('input', function () { fq = $('hfq').value.trim(); listFoods(); });
    $('hfcadd').addEventListener('click', function () {
      var n = $('hfcn').value.trim(), k = Math.round(+$('hfck').value);
      if (!n || !(k > 0)) { ctx.flash(T('hNeedNameKcal')); return; }
      addFood({ n: n, u: T('hCustom'), k: k }); saveMine({ n: n, u: T('hCustom'), k: k }); $('hfcn').value = ''; $('hfck').value = '';
    });
    $('hslsave').addEventListener('click', function () { var h = +$('hslv').value; if (!(h > 0 && h <= 16)) return; setSleep(h); $('hslv').value = ''; $('hslv').blur(); });
    $('hmform').addEventListener('submit', function (e) {
      e.preventDefault();
      var d = $('hmd').value || dstr(new Date()), v = function (id) { var x = +$(id).value; return x > 0 ? Math.round(x * 100) / 100 : null; };
      var m = { id: d, d: d, waist: v('hmw'), belly: v('hmb'), hip: v('hmh') };
      if (!m.waist && !m.belly && !m.hip) { ctx.flash(T('hMeasNeed')); return; }
      ctx.saveMeas(m); ['hmw', 'hmb', 'hmh'].forEach(function (i) { $(i).value = ''; }); $('hmd').value = dstr(new Date());
      ctx.flash(T('hMeasSaved'));
    });
    $('hmlist').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.med) { var m = findMeas(b.dataset.med); if (!m) return; $('hmd').value = m.d; $('hmw').value = m.waist || ''; $('hmb').value = m.belly || ''; $('hmh').value = m.hip || ''; $('hmw').focus(); }
      if (b.dataset.mdel) { ctx.delMeas(b.dataset.mdel); ctx.flash(T('hMeasDeleted')); }
    });
    new ResizeObserver(function () { mchart(); }).observe($('hmchart'));
    return true;
  }

  function day(d) { var k = typeof d === 'string' ? d : dstr(d); return ctx.daily.filter(function (x) { return x.d === k; })[0] || null; }
  function findMeas(d) { return ctx.meas.filter(function (x) { return x.d === d; })[0] || null; }
  function upd(fn) {
    var k = dstr(new Date()), cur = day(k), x = cur ? JSON.parse(JSON.stringify(cur)) : { id: k, d: k };
    fn(x); ctx.saveDaily(x);
  }
  function wGoal() { return +ctx.settings.waterGoal || 8; }
  function foodTotal(x) { return x && x.food ? x.food.reduce(function (t, f) { return t + f.k * f.q; }, 0) : 0; }
  function addFood(f) {
    upd(function (x) {
      x.food = x.food || [];
      var ex = x.food.filter(function (y) { return y.n === f.n && y.k === f.k; })[0];
      if (ex) ex.q = Math.round((ex.q + 1) * 2) / 2; else x.food.push({ n: f.n, u: f.u, k: f.k, p: f.p || 0, q: 1 });
    });
    ctx.flash(T('hAdded', f.n, f.k));
  }
  function setSleep(h) { upd(function (x) { x.sleep = Math.round(h * 2) / 2; }); ctx.flash(T('hSleepSaved', f1(h))); }

  function onHomeClick(e) {
    var g = e.target.closest && e.target.closest('a.xgl');
    if (g && self.WTApp && typeof self.WTApp.openUrl === 'function') { e.preventDefault(); self.WTApp.openUrl(g.href); return; }
    var b = e.target.closest('button'); if (!b || !ctx) return;
    if (b.dataset.w) { var dlt = +b.dataset.w; upd(function (x) { x.water = Math.max(0, (x.water || 0) + dlt); }); if (dlt > 0) { var n = ((day(new Date()) || {}).water || 0); if (n === wGoal()) ctx.flash(T('hWaterGoalDone')); } }
    if (b.dataset.wg) { ctx.setSettings({ waterGoal: +b.dataset.wg }); }
    if (b.id === 'hfadd') { var p = $('hfpanel'); p.hidden = !p.hidden; b.textContent = p.hidden ? T('hFoodAdd') : T('hClose'); if (!p.hidden) { listFoods(); $('hfq').focus(); } }
    if (b.dataset.fa != null) { addFood(foods()[+b.dataset.fa]); }
    if (b.dataset.fo != null) { var of = ONL[+b.dataset.fo]; if (of) { addFood(of); saveMine(of); } }
    if (b.dataset.fq != null) {
      var i = +b.dataset.fq, dq = +b.dataset.d;
      upd(function (x) { var f = x.food && x.food[i]; if (!f) return; f.q = Math.round((f.q + dq) * 2) / 2; if (f.q <= 0) x.food.splice(i, 1); });
    }
    if (b.dataset.sl) setSleep(+b.dataset.sl);
  }

  // Foods the user adds (typed or found online) are kept in settings, so they show in search next time, on web and app.
  function saveMine(f) {
    var mine = ((ctx.settings && ctx.settings.myFoods) || []).filter(function (x) { return x.n !== f.n; });
    mine.unshift({ n: String(f.n).slice(0, 60), u: String(f.u || '').slice(0, 40), k: Math.round(+f.k) || 0, p: Math.round((+f.p || 0) * 10) / 10, b: String(f.b || '').slice(0, 40) });
    ctx.setSettings({ myFoods: mine.slice(0, 200) }); FOODS = null;
  }
  var ONL = [], onlT = 0, onlQ = '';
  // Online lookup in Open Food Facts: the fast search service first, the older one if that fails.
  var ONLC = {};
  function getJson(url, ms) {
    var ctl = self.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, ms);
    return fetch(url, ctl ? { signal: ctl.signal } : {}).then(function (r) { clearTimeout(tm); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  function offItems(list) {
    return (list || []).map(function (p) {
      var n = p.nutriments || {}, ks = +n['energy-kcal_serving'], k1 = +n['energy-kcal_100g'] || (+n['energy_100g'] ? +n['energy_100g'] / 4.184 : 0);
      var name = String(p.product_name || p.product_name_en || '').trim(); if (Array.isArray(p.brands)) p.brands = p.brands.join(',');
      if (!name || !(ks > 0 || k1 > 0)) return null;
      var serv = ks > 0 && p.serving_size;
      return { n: name, b: String(p.brands || '').split(',')[0].trim(), u: serv ? String(p.serving_size) : PT('per100'), k: Math.round(serv ? ks : k1), p: Math.round(((serv ? +n.proteins_serving : +n.proteins_100g) || 0) * 10) / 10 };
    }).filter(Boolean).slice(0, 8);
  }
  function showOnline(q, items, failed) {
    if (q !== onlQ) return;
    ONL = items || [];
    var el = $('hfon'); if (!el) return;
    el.outerHTML = ONL.length ? '<li class="sub"><b>' + PT('onlineH') + '</b></li>' + ONL.map(function (f, i) {
      return '<li><div><b>' + esc(f.n) + '</b>' + (f.b ? ' <span class="sub">' + esc(f.b) + '</span>' : '') + '<div class="sub">' + esc(f.u) + ' · ' + f.k + ' kcal' + (f.p ? ' · 💪 ' + f.p + ' g' : '') + '</div></div><button type="button" data-fo="' + i + '" aria-label="+">+</button></li>';
    }).join('') : '<li class="sub">' + PT(failed ? 'onlineErr' : 'onlineNone') + '</li>';
  }
  function online(q) {
    clearTimeout(onlT); onlQ = q;
    if (ONLC[q]) { setTimeout(function () { showOnline(q, ONLC[q]); }, 0); return; }
    onlT = setTimeout(function () {
      var F = 'product_name,product_name_en,brands,nutriments,serving_size';
      getJson('https://search.openfoodfacts.org/search?page_size=15&fields=' + F + '&q=' + encodeURIComponent(q), 9000)
        .then(function (j) { var it = offItems(j.hits || j.products); if (!it.length) throw new Error('none'); return it; })
        .catch(function () {
          return getJson('https://world.openfoodfacts.org/cgi/search.pl?search_simple=1&action=process&json=1&page_size=15&fields=' + F + '&search_terms=' + encodeURIComponent(q), 12000)
            .then(function (j) { return offItems(j.products); });
        })
        .then(function (it) { ONLC[q] = it; showOnline(q, it); }, function () { showOnline(q, [], true); });
    }, 500);
  }

  function listFoods() {
    var q = low(fq).trim(), ws = q ? q.split(/\s+/) : [], L = foods().map(function (f, i) { return [f, i]; }).filter(function (p) { return !q || (self.WTSearch ? self.WTSearch.match(p[0].s, SK[p[0].s] || (SK[p[0].s] = self.WTSearch.skel(p[0].s)), q) : ws.every(function (w) { return p[0].s.indexOf(w) >= 0; })); }).sort(function (a, b) { var x = ws.every(function (w) { return a[0].s.indexOf(w) >= 0; }) ? 0 : 1, y = ws.every(function (w) { return b[0].s.indexOf(w) >= 0; }) ? 0 : 1; return x - y || a[1] - b[1]; }).slice(0, 60);
    $('hflist').innerHTML = L.length ? L.map(function (p) { var f = p[0]; return '<li><div><b>' + esc(f.n) + '</b>' + (f.my ? ' <span class="sub">' + PT('mine') + '</span>' : '') + '<div class="sub">' + esc(f.u) + ' · ' + f.k + ' kcal' + (f.p ? ' · 💪 ' + f.p + ' g' : '') + '</div></div><button type="button" data-fa="' + p[1] + '" aria-label="' + esc(T('hAdd') + ' ' + f.n) + '">+</button></li>'; }).join('')
      : '<li class="sub">' + T('hNoMatch') + '</li>';
    if (q.length >= 3 && L.length < 5) {
      $('hflist').innerHTML += '<li id="hfon" class="sub">' + PT('online') + '</li>' +
        '<li><div><a class="xgl" href="https://www.google.com/search?q=' + encodeURIComponent(fq + ' calories per serving') + '" target="_blank" rel="noopener"><b>' + PT('google') + '</b></a><div class="sub">' + PT('googleSub') + '</div></div></li>';
      online(fq);
    }
  }

  function render() {
    var today = new Date(), td = day(today) || {}, g = wGoal(), w = td.water || 0;
    // water
    var dr = ''; for (var i = 0; i < Math.max(g, w); i++) dr += '<i class="' + (i < w ? 'on' : '') + '"></i>';
    var w7 = 0, wc = 0; for (var j = 1; j <= 7; j++) { var x = day(addD(today, -j)); if (x && x.water) { w7 += x.water; wc++; } }
    $('hwater').innerHTML = '<div class="wtop"><div><h2>' + T('hWater') + '</h2><div class="wbig">' + w + ' <small>' + T('hGlassUnit', g, f1(w * 0.25)) + '</small></div></div>' +
      '<div class="wbtn"><button type="button" class="ghost" data-w="-1" aria-label="' + T('hGlassLess') + '">−</button><button type="button" data-w="1" aria-label="' + T('hGlassMore') + '">+</button></div></div>' +
      '<div class="drops">' + dr + '</div><div class="sub" style="margin-top:8px">' + (w >= g ? T('hWaterDone') : T('hWaterLeft', g - w)) + (wc ? T('hWater7', f1(w7 / wc)) : '') + '</div>' +
      '<div class="hchips">' + [6, 8, 10, 12].map(function (n) { return '<button type="button" data-wg="' + n + '" aria-pressed="' + (n === g) + '">' + T('hGlasses', n) + '</button>'; }).join('') + '</div>';
    // food
    // Exercise logged today (extra.js) raises today's calorie target by the calories burned.
    var burn = (td.ex || []).reduce(function (t, e) { return t + (+e.k || 0); }, 0);
    var tgt = ctx.kcalTarget ? ctx.kcalTarget + burn : null, tot = foodTotal(td), pc = tgt ? Math.min(100, tot / tgt * 100) : 0;
    $('hfsum').innerHTML = '<div class="wbig">' + fmt(tot) + ' <small>' + (tgt ? '/ ' + fmt(tgt) + ' kcal' : 'kcal') + '</small></div>' +
      (tgt ? '<div class="hbar"><i class="' + (tot > tgt ? 'over' : '') + '" style="width:' + pc + '%"></i></div><div class="sub">' + (tot > tgt ? T('hOver', fmt(tot - tgt)) : T('hKcalLeft', fmt(tgt - tot))) + '</div>'
        : '<div class="sub">' + T('hNeedProfile') + '</div>');
    var pr = Math.round(protTotal(td)), pg = ctx.cur && ctx.cur.w ? Math.round(ctx.cur.w) : 0;
    $('hfsum').innerHTML += '<div style="margin-top:12px"><b>' + PT('prot') + '</b> <span class="wbig" style="font-size:20px">' + pr + ' <small>' + (pg ? '/ ' + pg + ' g' : 'g') + '</small></span></div>' +
      (pg ? '<div class="hbar"><i style="width:' + Math.min(100, pr / pg * 100) + '%;background:linear-gradient(90deg,#22c55e,#16a34a)"></i></div><div class="sub">' + (pr >= pg ? PT('done') : PT('left', pg - pr)) + '</div>' : '');
    var F = td.food || [];
    $('hftoday').innerHTML = F.length ? F.map(function (f, i) { return '<li><div><b>' + esc(f.n) + '</b><div class="sub">' + esc(f.u) + ' · ' + fmt(f.k * f.q) + ' kcal</div></div><div class="qty"><button type="button" class="ghost" data-fq="' + i + '" data-d="-0.5" aria-label="' + T('hLess') + '">−</button><b>' + f.q + '</b><button type="button" class="ghost" data-fq="' + i + '" data-d="0.5" aria-label="' + T('hMore') + '">+</button></div></li>'; }).join('')
      : '<li class="sub">' + T('hNoFood') + '</li>';
    mini('hf7', 7, function (x) { return foodTotal(x); }, tgt, '');
    // sleep
    var sl = td.sleep, s7 = 0, sc = 0; for (var k = 0; k < 7; k++) { var y = day(addD(today, -k)); if (y && y.sleep) { s7 += y.sleep; sc++; } }
    var avg = sc ? s7 / sc : null;
    $('hslsub').innerHTML = (sl ? T('hSlept', f1(sl)) + (sl < 6 ? T('hSleepLow') : sl <= 9 ? T('hSleepOk') : T('hSleepHigh')) : T('hSleepQ')) +
      (avg ? T('hSleep7avg', f1(avg)) : '');
    $('hslc').innerHTML = [5, 6, 6.5, 7, 7.5, 8, 9].map(function (h) { return '<button type="button" data-sl="' + h + '" aria-pressed="' + (sl === h) + '">' + T('hHoursN', h) + '</button>'; }).join('');
    mini('hsl7', 7, function (x) { return x && x.sleep || 0; }, 7, 'sl');
    if (!$('hfpanel').hidden) listFoods();
    report(today);
    measures();
  }

  function mini(id, n, val, tgt, cls) {
    var today = new Date(), V = [], mx = tgt || 0;
    for (var i = n - 1; i >= 0; i--) { var d = addD(today, -i), v = val(day(d)); V.push([d, v]); mx = Math.max(mx, v); }
    mx = mx || 1;
    $(id).innerHTML = V.map(function (p) {
      var v = p[1], c = cls || (!v ? 'lo' : tgt && v > tgt ? 'over' : '');
      return '<div><span>' + (v ? (v >= 1000 ? f1(v / 1000) + 'k' : (v % 1 ? f1(v) : v)) : '') + '</span><i class="' + (v ? c : 'lo') + '" style="height:' + Math.max(3, v / mx * 46) + 'px"></i><span>' + p[0].toLocaleDateString(LOC(), { weekday: 'narrow' }) + '</span></div>';
    }).join('');
  }

  function report(today) {
    var from = dstr(addD(today, -6)), to = dstr(today), ws = ctx.weights;
    var inW = ws.filter(function (e) { var d = e.t.slice(0, 10); return d >= from && d <= to; });
    var before = ws.filter(function (e) { return e.t.slice(0, 10) < from; }).slice(-1)[0];
    var base = before || inW[0], last = inW[inW.length - 1], wch = base && last && base !== last ? last.w - base.w : null;
    var sg0 = +ctx.settings.stepGoal || 10000, st = 0, sc = 0, sm = 0, wt = 0, wd = 0, fk = 0, fd = 0, sl = 0, sd2 = 0;
    for (var i = 0; i < 7; i++) {
      var k = dstr(addD(today, -i)), s = ctx.steps.filter(function (x) { return x.d === k; })[0];
      if (s) { st += s.n; sc++; if (s.n >= sg0) sm++; }
      var x = day(k); if (x) { if (x.water) { wt += x.water; wd++; } if (x.food && x.food.length) { fk += foodTotal(x); fd++; } if (x.sleep) { sl += x.sleep; sd2++; } }
    }
    var R = [[T('hrWeight'), wch == null ? (last ? f2(last.w) + ' kg' : '—') : sg2(wch) + ' kg'], [T('hrSteps'), sc ? fmt(st / sc) : '—'], [T('hrStepsMet'), T('sMetVal', sm)], [T('hrWater'), wd ? T('hGlasses', f1(wt / wd)) : '—'],
      [T('hrFood'), fd ? fmt(fk / fd) + ' kcal' : '—'], [T('hrSleep'), sd2 ? T('hrHours', f1(sl / sd2)) : '—']];
    var good = [], tip = '';
    if (wch != null && wch < 0) good.push(T('hrGoodW', f2(-wch)));
    if (sm >= 5) good.push(T('hrGoodS', sm));
    if (wd && wt / wd >= wGoal()) good.push(T('hrGoodWa'));
    if (sd2 && sl / sd2 < 6.5) tip = T('hrTipSleep');
    else if (wd && wt / wd < wGoal() * 0.7) tip = T('hrTipWater');
    else if (sc && sm < 4) tip = T('hrTipSteps', sm);
    else if (wch != null && wch > 0.2) tip = T('hrTipWeight');
    $('hrep').innerHTML = '<h2>' + T('hReport') + '</h2><div class="sub">' + sd(addD(today, -6)) + ' – ' + sd(today) + '</div>' +
      '<div class="rep">' + R.map(function (r) { return '<div class="st"><div class="sub">' + r[0] + '</div><div class="num">' + esc(r[1]) + '</div></div>'; }).join('') + '</div>' +
      (good.length ? '<p style="margin:12px 0 0">✅ ' + esc(good.join(' · ')) + '</p>' : '') + (tip ? '<p class="sub" style="margin:8px 0 0">💡 ' + esc(tip) + '</p>' : '') +
      '<p class="sub" style="margin:8px 0 0">' + T('hrNote') + '</p>';
  }

  function measures() {
    var M = ctx.meas.slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    var parts = [['waist', T('hWaist')], ['belly', T('hBelly')], ['hip', T('hHip')]], out = [];
    parts.forEach(function (p) {
      var L = M.filter(function (m) { return m[p[0]]; }); if (!L.length) return;
      var a = L[0][p[0]], b = L[L.length - 1][p[0]];
      out.push('<div class="st"><div class="sub">' + p[1] + '</div><div class="num">' + f2(b) + ' <small style="font-size:13px">cm</small></div><div class="sub ' + (L.length < 2 ? '' : b - a <= 0 ? 'dn' : 'up') + '">' + (L.length > 1 ? T('hFromStart', sg2(b - a)) : T('hFirstMeas')) + '</div></div>');
    });
    $('hmsum').innerHTML = out.length ? '<div class="rep">' + out.join('') + '</div>' : '<p class="sub" style="margin:12px 0 0">' + T('hMeasEmpty') + '</p>';
    var R = M.slice().reverse().slice(0, 20);
    $('hmlist').innerHTML = R.map(function (m) { return '<li><div><b>' + esc(sd(pd(m.d))) + '</b> <span class="sub">' + parts.filter(function (p) { return m[p[0]]; }).map(function (p) { return p[1] + ' ' + f2(m[p[0]]); }).join(' · ') + '</span></div><div style="display:flex;gap:6px"><button type="button" class="ghost" data-med="' + m.d + '">' + T('edit') + '</button><button type="button" class="ghost" data-mdel="' + m.d + '">' + T('del') + '</button></div></li>'; }).join('');
    mchart();
  }

  function mchart() {
    var svg = $('hmchart'); if (!svg || !ctx) return;
    var M = ctx.meas.slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    var key = M.filter(function (m) { return m.waist; }).length >= 2 ? 'waist' : M.filter(function (m) { return m.belly; }).length >= 2 ? 'belly' : null;
    if (!key) { svg.style.display = 'none'; return; }
    svg.style.display = '';
    var W = svg.clientWidth || 340, H = 180; if (!svg.clientWidth) return; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var P = M.filter(function (m) { return m[key]; }), vs = P.map(function (m) { return m[key]; }), lo = Math.min.apply(null, vs) - 1, hi = Math.max.apply(null, vs) + 1;
    var t0 = pd(P[0].d).getTime(), t1 = Math.max(t0 + DAY, pd(P[P.length - 1].d).getTime()), L = 34, R = 10, TP = 12, B = 22;
    var X = function (d) { return L + (pd(d).getTime() - t0) / (t1 - t0) * (W - L - R); }, Y = function (v) { return TP + (hi - v) / (hi - lo) * (H - TP - B); };
    var o = '';
    for (var i = 0; i <= 3; i++) { var v = lo + (hi - lo) * i / 3, y = Y(v); o += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" stroke="var(--line)"/><text x="' + (L - 4) + '" y="' + (y + 4) + '" text-anchor="end">' + Math.round(v) + '</text>'; }
    o += '<polyline points="' + P.map(function (m) { return X(m.d) + ',' + Y(m[key]); }).join(' ') + '" fill="none" stroke="#6366f1" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
    P.forEach(function (m) { o += '<circle cx="' + X(m.d) + '" cy="' + Y(m[key]) + '" r="4" fill="var(--card)" stroke="#6366f1" stroke-width="2"/>'; });
    o += '<text x="' + L + '" y="' + (H - 5) + '">' + esc(sd(pd(P[0].d))) + '</text><text x="' + (W - R) + '" y="' + (H - 5) + '" text-anchor="end">' + (key === 'waist' ? T('hWaist') : T('hBelly')) + ' (cm) · ' + esc(sd(pd(P[P.length - 1].d))) + '</text>';
    svg.innerHTML = o;
  }

  self.HEALTH = { render: function (c) { ctx = c; if (built()) render(); }, chart: mchart,
    // used by extra.js (barcode scan): add to today's food and remember it
    addFood: function (f) { if (!ctx) return; addFood(f); saveMine(f); } };
})();
