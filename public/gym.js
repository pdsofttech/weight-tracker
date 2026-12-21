// Gym & exercise section: a week plan (home or gym, beginner or regular), exercises by body part,
// gym care tips and a plain guide to supplements. Full page like the Diet Planner. Loaded by extra3.js.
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
    tabs: [['📅 Today', '🎯 Body part', '🛡️ Care', '💊 Supplements'], ['📅 आज', '🎯 शरीर का हिस्सा', '🛡️ सावधानी', '💊 सप्लीमेंट'], ['📅 આજે', '🎯 શરીરનો ભાગ', '🛡️ કાળજી', '💊 સપ્લીમેન્ટ']],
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

  // exercises: [en, hi, gu, how en, how hi, how gu, unit r reps / s seconds / m minutes / x rounds, MET, each side]
  var E = {
    squat: ['Squats', 'स्क्वैट', 'Squats (ઊઠ-બેસ)', 'Feet shoulder-width, sit back like on a chair, knees over toes, chest up, stand up.', 'पैर कंधे जितने खुले, कुर्सी पर बैठने जैसे पीछे बैठें, घुटने पंजों की सीध में, छाती ऊपर, फिर खड़े हों।', 'પગ ખભા જેટલા પહોળા, ખુરશી પર બેસતા હોય એમ પાછળ બેસો, ઘૂંટણ પંજાની સીધમાં, છાતી ઊંચી, પછી ઊભા થાઓ.', 'r', 5],
    sumo: ['Sumo squats', 'सूमो स्क्वैट', 'Sumo squats', 'Feet wide, toes out, go down slowly, squeeze the inner thighs and hips on the way up.', 'पैर चौड़े, पंजे बाहर, धीरे नीचे जाएँ, ऊपर आते समय अंदर की जाँघ और कूल्हे कसें।', 'પગ પહોળા, પંજા બહાર, ધીમે નીચે જાઓ, ઉપર આવતાં અંદરની સાથળ અને નિતંબ કસો.', 'r', 5],
    lunge: ['Lunges', 'लंजेस', 'Lunges', 'Step forward, lower until both knees are at 90°, front knee behind toes, push back up.', 'एक पैर आगे, दोनों घुटने 90° तक नीचे, आगे का घुटना पंजे से आगे नहीं, वापस आएँ।', 'એક પગ આગળ, બંને ઘૂંટણ 90° સુધી નીચે, આગળનો ઘૂંટણ પંજાથી આગળ નહીં, પાછા આવો.', 'r', 5, 1],
    glute: ['Glute bridge', 'ग्लूट ब्रिज', 'Glute bridge', 'Lie on your back, knees bent, lift hips up, squeeze hips for 2 seconds, lower slowly.', 'पीठ के बल लेटें, घुटने मोड़ें, कूल्हे ऊपर उठाएँ, 2 सेकंड कसें, धीरे नीचे।', 'ચત્તા સૂઓ, ઘૂંટણ વાળો, કમર ઉપર ઉઠાવો, 2 સેકન્ડ નિતંબ કસો, ધીમે નીચે.', 'r', 3.5],
    donkey: ['Donkey kicks', 'डंकी किक', 'Donkey kicks', 'On hands and knees, push one foot up to the ceiling with the knee bent, back flat.', 'हाथ-घुटनों के बल, घुटना मोड़कर एक पैर छत की ओर धकेलें, पीठ सीधी।', 'હાથ-ઘૂંટણ પર, ઘૂંટણ વાળીને એક પગ છત તરફ ધકેલો, પીઠ સીધી.', 'r', 3.5, 1],
    fire: ['Fire hydrants', 'फायर हाइड्रेंट', 'Fire hydrants', 'On hands and knees, lift one bent leg out to the side, keep the back still.', 'हाथ-घुटनों के बल, मुड़ा हुआ एक पैर बगल में उठाएँ, पीठ स्थिर।', 'હાથ-ઘૂંટણ પર, વાળેલો એક પગ બાજુમાં ઉઠાવો, પીઠ સ્થિર.', 'r', 3.5, 1],
    pushup: ['Push-ups (knees or wall is fine)', 'पुश-अप (घुटनों पर या दीवार से भी चलेगा)', 'Push-ups (ઘૂંટણ પર કે દીવાલ પર પણ ચાલે)', 'Hands under shoulders, body straight, lower chest to the floor, push up. Start on knees or against a wall.', 'हाथ कंधों के नीचे, शरीर सीधा, छाती ज़मीन तक, फिर ऊपर। शुरुआत घुटनों पर या दीवार से करें।', 'હાથ ખભા નીચે, શરીર સીધું, છાતી જમીન સુધી, પછી ઉપર. શરૂઆત ઘૂંટણ પર કે દીવાલ સામે કરો.', 'r', 4],
    dips: ['Chair dips', 'कुर्सी डिप्स', 'ખુરશી dips', 'Hands on a strong chair behind you, bend elbows to lower hips, push back up.', 'पीछे मज़बूत कुर्सी पर हाथ, कोहनी मोड़कर नीचे जाएँ, फिर ऊपर धकेलें।', 'પાછળ મજબૂત ખુરશી પર હાથ, કોણી વાળી નીચે જાઓ, પછી ઉપર ધકેલો.', 'r', 4],
    plank: ['Plank', 'प्लैंक', 'Plank', 'On elbows and toes, body in one straight line, tummy tight, breathe normally.', 'कोहनी और पंजों पर, शरीर एक सीधी लाइन में, पेट कसा, सामान्य साँस।', 'કોણી અને પંજા પર, શરીર એક સીધી લાઇનમાં, પેટ કસેલું, સામાન્ય શ્વાસ.', 's', 4],
    sideplank: ['Side plank', 'साइड प्लैंक', 'Side plank', 'On one elbow and the side of your foot, lift hips so the body is straight.', 'एक कोहनी और पैर की बगल पर, कूल्हे उठाएँ ताकि शरीर सीधा रहे।', 'એક કોણી અને પગની બાજુ પર, કમર ઉઠાવો જેથી શરીર સીધું રહે.', 's', 4, 1],
    crunch: ['Crunches', 'क्रंच', 'Crunches', 'Lie down, knees bent, hands by ears, lift shoulders a little using the tummy, not the neck.', 'लेटें, घुटने मोड़ें, हाथ कानों के पास, गर्दन नहीं, पेट से कंधे थोड़ा उठाएँ।', 'સૂઈ જાઓ, ઘૂંટણ વાળો, હાથ કાન પાસે, ગરદનથી નહીં, પેટથી ખભા થોડા ઉઠાવો.', 'r', 3.8],
    legraise: ['Leg raises', 'लेग रेज़', 'Leg raises', 'Lie flat, hands under hips, lift straight legs to 90°, lower slowly without touching the floor.', 'सीधे लेटें, हाथ कूल्हों के नीचे, सीधे पैर 90° तक उठाएँ, धीरे नीचे लाएँ।', 'સીધા સૂઓ, હાથ નિતંબ નીચે, સીધા પગ 90° સુધી ઉઠાવો, ધીમે નીચે લાવો.', 'r', 3.8],
    bicycle: ['Bicycle crunches', 'बाइसिकल क्रंच', 'Bicycle crunches', 'Lying down, bring the opposite elbow towards the opposite knee, like pedalling.', 'लेटकर उल्टी कोहनी को उल्टे घुटने की ओर लाएँ, साइकिल चलाने जैसा।', 'સૂઈને સામેની કોણી સામેના ઘૂંટણ તરફ લાવો, સાઇકલ ચલાવતા હોય એમ.', 'r', 4],
    russian: ['Russian twists', 'रशियन ट्विस्ट', 'Russian twists', 'Sit, lean back a little, feet down or up, turn the shoulders side to side.', 'बैठें, थोड़ा पीछे झुकें, पैर नीचे या ऊपर, कंधे दाएँ-बाएँ घुमाएँ।', 'બેસો, થોડા પાછળ નમો, પગ નીચે કે ઉપર, ખભા ડાબે-જમણે ફેરવો.', 'r', 4],
    mclimb: ['Mountain climbers', 'माउंटेन क्लाइंबर', 'Mountain climbers', 'In push-up position, bring knees to chest one by one, fast but controlled.', 'पुश-अप पोज़ में, घुटने बारी-बारी से छाती तक, तेज़ पर नियंत्रित।', 'Push-up સ્થિતિમાં, ઘૂંટણ વારાફરતી છાતી સુધી, ઝડપથી પણ કાબૂમાં.', 's', 8],
    jj: ['Jumping jacks', 'जंपिंग जैक', 'Jumping jacks', 'Jump feet out and arms up, then back. Knee pain? Step out instead of jumping.', 'पैर बाहर और हाथ ऊपर कूदें, फिर वापस। घुटने में दर्द हो तो कूदने की जगह कदम बाहर रखें।', 'પગ બહાર અને હાથ ઉપર કૂદો, પછી પાછા. ઘૂંટણમાં દુખાવો હોય તો કૂદવાને બદલે પગલું બહાર મૂકો.', 's', 8],
    burpee: ['Burpees (slow is fine)', 'बर्पी (धीरे भी चलेगा)', 'Burpees (ધીમે પણ ચાલે)', 'Squat, hands down, step or jump feet back, step in, stand up.', 'स्क्वैट, हाथ नीचे, पैर पीछे ले जाएँ, वापस लाएँ, खड़े हों।', 'Squat, હાથ નીચે, પગ પાછળ લઈ જાઓ, પાછા લાવો, ઊભા થાઓ.', 'r', 8],
    wallsit: ['Wall sit', 'वॉल सिट', 'Wall sit', 'Back on a wall, slide down until knees are at 90°, hold.', 'दीवार से पीठ लगाकर घुटने 90° तक नीचे, रुकें।', 'દીવાલને પીઠ અડાડી ઘૂંટણ 90° સુધી નીચે, રોકાઓ.', 's', 4],
    calf: ['Calf raises', 'काफ रेज़', 'Calf raises', 'Stand, rise up on toes, hold 1 second, lower slowly.', 'खड़े होकर पंजों पर ऊपर उठें, 1 सेकंड रुकें, धीरे नीचे।', 'ઊભા રહી પંજા પર ઊંચા થાઓ, 1 સેકન્ડ રોકાઓ, ધીમે નીચે.', 'r', 3],
    superman: ['Superman', 'सुपरमैन', 'Superman', 'Lie on your tummy, lift arms and legs a little, hold 2 seconds, lower.', 'पेट के बल लेटें, हाथ-पैर थोड़ा उठाएँ, 2 सेकंड रुकें, नीचे।', 'ઊંધા સૂઓ, હાથ-પગ થોડા ઉઠાવો, 2 સેકન્ડ રોકાઓ, નીચે.', 'r', 3.5],
    armcirc: ['Arm circles', 'हाथ घुमाना', 'હાથ ગોળ ફેરવવા', 'Arms out to the sides, small circles forward then backward.', 'हाथ बगल में फैलाएँ, छोटे गोल आगे फिर पीछे।', 'હાથ બાજુમાં ફેલાવો, નાના ગોળ આગળ પછી પાછળ.', 's', 3],
    bottle: ['Water-bottle shoulder press', 'पानी की बोतल से शोल्डर प्रेस', 'પાણીની બોટલથી shoulder press', 'Hold two full bottles at the shoulders, push up overhead, lower slowly.', 'दो भरी बोतलें कंधों पर, सिर के ऊपर धकेलें, धीरे नीचे।', 'બે ભરેલી બોટલ ખભા પાસે, માથા ઉપર ધકેલો, ધીમે નીચે.', 'r', 3.5],
    chin: ['Chin lifts & jaw stretch', 'चिन लिफ़्ट और जबड़े का स्ट्रेच', 'Chin lift અને જડબાનું stretch', 'Sit straight, look up at the ceiling, push the lower lip up and hold 10 seconds.', 'सीधे बैठें, छत की ओर देखें, निचला होंठ ऊपर धकेलें, 10 सेकंड रुकें।', 'સીધા બેસો, છત તરફ જુઓ, નીચલો હોઠ ઉપર ધકેલો, 10 સેકન્ડ રોકાઓ.', 'r', 1.5],
    walk: ['Brisk walk', 'तेज़ चलना', 'ઝડપથી ચાલવું', 'Walk fast enough that you can talk but not sing.', 'इतना तेज़ चलें कि बात कर सकें पर गा न सकें।', 'એટલું ઝડપથી ચાલો કે વાત થઈ શકે પણ ગાઈ ન શકાય.', 'm', 4.3],
    surya: ['Surya namaskar', 'सूर्य नमस्कार', 'સૂર્ય નમસ્કાર', 'Do the 12 steps slowly with the breath. One round = both legs.', 'साँस के साथ 12 स्टेप धीरे करें। एक राउंड = दोनों पैर।', 'શ્વાસ સાથે 12 પગલાં ધીમે કરો. એક રાઉન્ડ = બંને પગ.', 'x', 4],
    skip: ['Skipping rope', 'रस्सी कूदना', 'દોરડાં કૂદવાં', 'Small jumps on the front of the feet, wrists turn the rope.', 'पंजों पर छोटी कूद, कलाई से रस्सी घुमाएँ।', 'પંજા પર નાના કૂદકા, કાંડાથી દોરડું ફેરવો.', 's', 11],
    tread: ['Treadmill incline walk', 'ट्रेडमिल पर ढलान वाली वॉक', 'Treadmill પર incline walk', 'Speed 4.5–5.5 km/h, incline 6–10. Do not hold the handles.', 'स्पीड 4.5–5.5 km/h, ढलान 6–10। हैंडल न पकड़ें।', 'Speed 4.5–5.5 km/h, incline 6–10. Handle ન પકડો.', 'm', 6],
    cycle: ['Cycling machine', 'साइकिलिंग मशीन', 'Cycling machine', 'Medium resistance, steady pace; seat so the knee is a little bent at the bottom.', 'मध्यम रेज़िस्टेंस, एक जैसी स्पीड; सीट ऐसी कि नीचे घुटना थोड़ा मुड़ा रहे।', 'મધ્યમ resistance, એકસરખી ઝડપ; સીટ એવી કે નીચે ઘૂંટણ થોડો વળેલો રહે.', 'm', 6.8],
    legpress: ['Leg press', 'लेग प्रेस', 'Leg press', 'Feet shoulder-width on the plate, lower until knees are at 90°, push without locking the knees.', 'पैर प्लेट पर कंधों जितने खुले, घुटने 90° तक, घुटने लॉक किए बिना धकेलें।', 'પગ plate પર ખભા જેટલા પહોળા, ઘૂંટણ 90° સુધી, ઘૂંટણ lock કર્યા વગર ધકેલો.', 'r', 5],
    goblet: ['Goblet squat (dumbbell)', 'गॉबलेट स्क्वैट (डंबल)', 'Goblet squat (ડમ્બેલ)', 'Hold one dumbbell at the chest, squat down with chest up, stand up.', 'एक डंबल छाती पर, छाती ऊपर रखकर स्क्वैट, फिर खड़े हों।', 'એક ડમ્બેલ છાતી પાસે, છાતી ઊંચી રાખી squat, પછી ઊભા થાઓ.', 'r', 5],
    rdl: ['Dumbbell Romanian deadlift', 'डंबल रोमानियन डेडलिफ़्ट', 'Dumbbell Romanian deadlift', 'Knees soft, push hips back, dumbbells slide down the legs, back flat, stand up by squeezing hips.', 'घुटने हल्के मुड़े, कूल्हे पीछे, डंबल पैरों के साथ नीचे, पीठ सीधी, कूल्हे कसकर ऊपर आएँ।', 'ઘૂંટણ થોડા વળેલા, કમર પાછળ, ડમ્બેલ પગ સાથે નીચે, પીઠ સીધી, નિતંબ કસી ઉપર આવો.', 'r', 5],
    dbpress: ['Dumbbell chest press', 'डंबल चेस्ट प्रेस', 'Dumbbell chest press', 'Lie on a bench, dumbbells at chest level, push up, lower slowly to the chest.', 'बेंच पर लेटें, डंबल छाती के पास, ऊपर धकेलें, धीरे वापस।', 'Bench પર સૂઓ, ડમ્બેલ છાતી પાસે, ઉપર ધકેલો, ધીમે પાછા.', 'r', 5],
    latpull: ['Lat pulldown', 'लैट पुलडाउन', 'Lat pulldown', 'Pull the bar to the upper chest, elbows down, squeeze the back, return slowly.', 'बार को ऊपरी छाती तक खींचें, कोहनी नीचे, पीठ कसें, धीरे वापस।', 'Bar ઉપલી છાતી સુધી ખેંચો, કોણી નીચે, પીઠ કસો, ધીમે પાછી.', 'r', 5],
    row: ['Seated cable row', 'सीटेड केबल रो', 'Seated cable row', 'Sit tall, pull the handle to your tummy, shoulders back, return slowly.', 'सीधे बैठें, हैंडल पेट तक खींचें, कंधे पीछे, धीरे वापस।', 'સીધા બેસો, handle પેટ સુધી ખેંચો, ખભા પાછળ, ધીમે પાછું.', 'r', 5],
    shpress: ['Dumbbell shoulder press', 'डंबल शोल्डर प्रेस', 'Dumbbell shoulder press', 'Sitting, dumbbells at the ears, push up overhead, lower to ear level.', 'बैठकर डंबल कानों के पास, सिर के ऊपर धकेलें, वापस कानों तक।', 'બેસીને ડમ્બેલ કાન પાસે, માથા ઉપર ધકેલો, પાછા કાન સુધી.', 'r', 5],
    curl: ['Dumbbell biceps curl', 'डंबल बाइसेप्स कर्ल', 'Dumbbell biceps curl', 'Elbows by your sides, curl up, lower slowly — no swinging.', 'कोहनी बगल में, ऊपर मोड़ें, धीरे नीचे — झटका नहीं।', 'કોણી બાજુમાં, ઉપર વાળો, ધીમે નીચે — ઝટકો નહીં.', 'r', 4],
    tricep: ['Triceps pushdown', 'ट्राइसेप्स पुशडाउन', 'Triceps pushdown', 'Elbows fixed by your sides, push the rope or bar down, return slowly.', 'कोहनी बगल में स्थिर, रस्सी या बार नीचे धकेलें, धीरे ऊपर।', 'કોણી બાજુમાં સ્થિર, દોરડું કે bar નીચે ધકેલો, ધીમે ઉપર.', 'r', 4],
    flyes: ['Dumbbell flyes', 'डंबल फ़्लाई', 'Dumbbell flyes', 'Lie on a bench, arms open wide with a soft bend, bring dumbbells together over the chest.', 'बेंच पर लेटें, हाथ हल्के मुड़े हुए चौड़े खोलें, डंबल छाती के ऊपर मिलाएँ।', 'Bench પર સૂઓ, હાથ થોડા વાળી પહોળા ખોલો, ડમ્બેલ છાતી ઉપર ભેગા કરો.', 'r', 4]
  };
  // a workout = [name, kind: s strength / c cardio / w walk, items [id, sets, amount]]
  var W = {
    HA: [['Full body A', 'फ़ुल बॉडी A', 'આખું શરીર A'], 's', [['squat', 3, 12], ['pushup', 3, 8], ['glute', 3, 12], ['lunge', 3, 10], ['superman', 3, 12], ['plank', 3, 30]]],
    HB: [['Full body B', 'फ़ुल बॉडी B', 'આખું શરીર B'], 's', [['sumo', 3, 12], ['dips', 3, 10], ['donkey', 3, 12], ['bottle', 3, 12], ['wallsit', 3, 30], ['sideplank', 3, 20]]],
    HC: [['Cardio + belly', 'कार्डियो + पेट', 'Cardio + પેટ'], 'c', [['jj', 3, 40], ['mclimb', 3, 30], ['bicycle', 3, 16], ['legraise', 3, 12], ['russian', 3, 16], ['burpee', 3, 8]]],
    HW: [['Walk + yoga', 'वॉक + योग', 'ચાલવું + યોગ'], 'w', [['walk', 1, 30], ['surya', 1, 6]]],
    GA: [['Upper body', 'ऊपरी शरीर', 'ઉપલું શરીર'], 's', [['dbpress', 3, 12], ['latpull', 3, 12], ['shpress', 3, 10], ['row', 3, 12], ['curl', 3, 12], ['tricep', 3, 12], ['tread', 1, 15]]],
    GB: [['Lower body', 'निचला शरीर', 'નીચલું શરીર'], 's', [['goblet', 3, 12], ['legpress', 3, 12], ['rdl', 3, 10], ['lunge', 3, 10], ['calf', 3, 15], ['plank', 3, 40]]],
    GC: [['Cardio + core', 'कार्डियो + कोर', 'Cardio + પેટ'], 'c', [['tread', 1, 20], ['cycle', 1, 10], ['crunch', 3, 15], ['legraise', 3, 12], ['russian', 3, 16], ['plank', 3, 40]]],
    GD: [['Full body (gym)', 'फ़ुल बॉडी (जिम)', 'આખું શરીર (જિમ)'], 's', [['legpress', 3, 12], ['dbpress', 3, 10], ['latpull', 3, 12], ['rdl', 3, 10], ['shpress', 3, 10], ['plank', 3, 30], ['tread', 1, 10]]],
    R: [['Rest', 'आराम', 'આરામ'], 'r', []]
  };
  // week plans, Monday first
  var WEEK = { 'h-b': ['HA', 'HW', 'HB', 'HC', 'HA', 'HW', 'R'], 'h-r': ['HA', 'HC', 'HB', 'HW', 'HA', 'HC', 'R'], 'g-b': ['GD', 'HW', 'GD', 'GC', 'GD', 'HW', 'R'], 'g-r': ['GA', 'GB', 'GC', 'GA', 'GB', 'GC', 'R'] };
  var DAYS = [['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'], ['સોમ', 'મંગળ', 'બુધ', 'ગુરુ', 'શુક્ર', 'શનિ', 'રવિ']];

  // body parts: [name, exercises [id, sets, amount], tips]
  var PARTS = [
    [['Belly / tummy', 'पेट', 'પેટ'], [['plank', 3, 30], ['bicycle', 3, 16], ['legraise', 3, 12], ['mclimb', 3, 30], ['russian', 3, 16], ['crunch', 3, 15]], ['Belly fat goes last for most people — be patient. Cut sugar, fried snacks and late-night eating; walk 8,000+ steps; sleep 7–8 hours.', 'ज़्यादातर लोगों में पेट की चर्बी सबसे आखिर में जाती है — धैर्य रखें। चीनी, तला नाश्ता और देर रात खाना बंद; 8,000+ कदम; 7–8 घंटे नींद।', 'મોટાભાગના લોકોમાં પેટની ચરબી સૌથી છેલ્લે જાય છે — ધીરજ રાખો. ખાંડ, તળેલો નાસ્તો અને મોડી રાતનું ખાવાનું બંધ; 8,000+ steps; 7–8 કલાક ઊંઘ.']],
    [['Thighs', 'जाँघ', 'સાથળ'], [['squat', 3, 15], ['lunge', 3, 12], ['sumo', 3, 15], ['wallsit', 3, 40], ['skip', 3, 45]], ['Walking, cycling and stairs work the thighs every day.', 'चलना, साइकिल और सीढ़ियाँ रोज़ जाँघ पर काम करती हैं।', 'ચાલવું, સાઇકલ અને દાદરા રોજ સાથળ પર કામ કરે છે.']],
    [['Hips', 'कूल्हे', 'નિતંબ (હિપ)'], [['glute', 3, 15], ['donkey', 3, 15], ['fire', 3, 15], ['sumo', 3, 15], ['lunge', 3, 12]], ['Squeeze the hip muscles at the top of every move.', 'हर मूवमेंट में ऊपर पहुँचकर कूल्हे कसें।', 'દરેક હલનચલનમાં ઉપર પહોંચી નિતંબ કસો.']],
    [['Arms', 'बाँहें', 'હાથ (બાવડાં)'], [['pushup', 3, 10], ['dips', 3, 12], ['bottle', 3, 12], ['armcirc', 2, 45], ['curl', 3, 12], ['tricep', 3, 12]], ['Loose skin under the arm gets firmer with dips and triceps work.', 'बाँह के नीचे का ढीलापन डिप्स और ट्राइसेप्स से टाइट होता है।', 'હાથ નીચેનો ઢીલો ભાગ dips અને triceps થી ટાઇટ થાય છે.']],
    [['Waist sides / back', 'कमर की बगल / पीठ', 'કમરની બાજુ / પીઠ'], [['sideplank', 3, 25], ['russian', 3, 16], ['superman', 3, 12], ['mclimb', 3, 30], ['row', 3, 12], ['latpull', 3, 12]], ['A strong back improves posture and makes the waist look slimmer.', 'मज़बूत पीठ से पोस्चर सुधरता है और कमर पतली दिखती है।', 'મજબૂત પીઠથી posture સુધરે અને કમર પાતળી દેખાય.']],
    [['Chest', 'छाती', 'છાતી'], [['pushup', 3, 10], ['dbpress', 3, 12], ['flyes', 3, 12], ['burpee', 3, 8]], ['Do push-ups slowly — 2 seconds down, 1 second up.', 'पुश-अप धीरे करें — 2 सेकंड नीचे, 1 सेकंड ऊपर।', 'Push-ups ધીમે કરો — 2 સેકન્ડ નીચે, 1 સેકન્ડ ઉપર.']],
    [['Face / double chin', 'चेहरा / डबल चिन', 'ચહેરો / ડબલ ચિન'], [['chin', 3, 10], ['walk', 1, 30], ['surya', 1, 6]], ['Face fat goes with total fat loss. Less salt, more water and good sleep reduce puffiness.', 'चेहरे की चर्बी पूरे वज़न के साथ घटती है। कम नमक, ज़्यादा पानी और अच्छी नींद से सूजन कम होती है।', 'ચહેરાની ચરબી આખા વજન સાથે ઘટે છે. ઓછું મીઠું, વધુ પાણી અને સારી ઊંઘથી સોજો ઘટે.']]
  ];

  // gym care: [icon, en, hi, gu]
  var CARE = [
    ['🔥', 'Always warm up for 5 minutes and cool down with stretches.', 'हमेशा 5 मिनट वार्म-अप करें और आखिर में स्ट्रेच करें।', 'હંમેશાં 5 મિનિટ વોર્મ-અપ કરો અને છેલ્લે stretching કરો.'],
    ['🎯', 'Learn the right form with light weight first. Good form matters more than heavy weight.', 'पहले हल्के वज़न से सही तरीका सीखें। भारी वज़न से ज़्यादा सही फ़ॉर्म ज़रूरी है।', 'પહેલાં હળવા વજનથી સાચી રીત શીખો. ભારે વજન કરતાં સાચું form વધુ મહત્ત્વનું.'],
    ['📈', 'Increase slowly — 1–2 more reps or a little more weight each week.', 'धीरे बढ़ाएँ — हर हफ़्ते 1–2 रेप या थोड़ा वज़न ज़्यादा।', 'ધીમે વધારો — દર અઠવાડિયે 1–2 વાર વધુ કે થોડું વધુ વજન.'],
    ['😮‍💨', 'Breathe out while lifting, breathe in while lowering. Do not hold your breath.', 'उठाते समय साँस छोड़ें, नीचे लाते समय लें। साँस न रोकें।', 'ઉઠાવતી વખતે શ્વાસ છોડો, નીચે લાવતી વખતે લો. શ્વાસ રોકો નહીં.'],
    ['🛌', 'Give the same muscle 48 hours of rest. Keep at least 1 rest day a week and sleep 7–8 hours.', 'एक ही मसल को 48 घंटे आराम दें। हफ़्ते में कम से कम 1 दिन आराम और 7–8 घंटे नींद।', 'એક જ સ્નાયુને 48 કલાક આરામ આપો. અઠવાડિયે ઓછામાં ઓછો 1 દિવસ આરામ અને 7–8 કલાક ઊંઘ.'],
    ['🍌', 'Before workout (60–90 min): banana, poha, a roti with curd, or soaked chana. Do not train on a full stomach.', 'वर्कआउट से पहले (60–90 मिनट): केला, पोहा, दही के साथ रोटी, या भीगे चने। भरे पेट कसरत न करें।', 'Workout પહેલાં (60–90 મિનિટ): કેળું, પૌંઆ, દહીં સાથે રોટલી, કે પલાળેલા ચણા. ભરેલા પેટે કસરત ન કરો.'],
    ['🥛', 'After workout (within 1–2 hours): protein + carbs — dal-rice, paneer roti, curd with fruit, sprouts, or milk.', 'वर्कआउट के बाद (1–2 घंटे में): प्रोटीन + कार्ब्स — दाल-चावल, पनीर रोटी, फल के साथ दही, अंकुरित, या दूध।', 'Workout પછી (1–2 કલાકમાં): પ્રોટીન + carbs — દાળ-ભાત, પનીર રોટલી, ફળ સાથે દહીં, ફણગાવેલા કઠોળ, કે દૂધ.'],
    ['💧', 'Drink water before, during and after: 2–3 litres a day, more if you sweat a lot.', 'पहले, बीच में और बाद में पानी पिएँ: रोज़ 2–3 लीटर, पसीना ज़्यादा हो तो और।', 'પહેલાં, વચ્ચે અને પછી પાણી પીઓ: રોજ 2–3 લિટર, પરસેવો વધુ થાય તો વધારે.'],
    ['⚠️', 'Muscle soreness for 1–2 days is normal. Sharp pain, joint pain, chest pain, dizziness or breathlessness — stop at once and see a doctor.', '1–2 दिन मसल में दर्द सामान्य है। तेज़ दर्द, जोड़ों में दर्द, सीने में दर्द, चक्कर या साँस फूलना — तुरंत रुकें और डॉक्टर को दिखाएँ।', '1–2 દિવસ સ્નાયુનો દુખાવો સામાન્ય છે. તીવ્ર દુખાવો, સાંધાનો દુખાવો, છાતીમાં દુખાવો, ચક્કર કે શ્વાસ ચડે — તરત રોકાઓ અને ડૉક્ટરને બતાવો.'],
    ['🩺', 'BP, diabetes, heart problem, knee/back pain, recent surgery or pregnancy? Ask your doctor before starting.', 'BP, डायबिटीज़, दिल की समस्या, घुटने/पीठ दर्द, हाल की सर्जरी या प्रेगनेंसी? शुरू करने से पहले डॉक्टर से पूछें।', 'BP, diabetes, હૃદયની તકલીફ, ઘૂંટણ/પીઠનો દુખાવો, તાજેતરમાં ઓપરેશન કે pregnancy? શરૂ કરતાં પહેલાં ડૉક્ટરને પૂછો.'],
    ['👟', 'Wear proper sports shoes and comfortable clothes. Wipe and re-rack equipment; ask a trainer when unsure.', 'सही स्पोर्ट्स शूज़ और आरामदायक कपड़े पहनें। मशीन पोंछें और वज़न वापस रखें; शक हो तो ट्रेनर से पूछें।', 'સાચા sports shoes અને આરામદાયક કપડાં પહેરો. મશીન લૂછો અને વજન પાછું મૂકો; શંકા હોય તો trainer ને પૂછો.'],
    ['📏', 'Weight may stay the same while you build muscle — also check your waist and photos, not only the scale.', 'मसल बनने पर वज़न वही रह सकता है — सिर्फ़ वज़न नहीं, कमर का माप और फ़ोटो भी देखें।', 'સ્નાયુ બને ત્યારે વજન એ જ રહી શકે — ફક્ત વજન નહીં, કમરનું માપ અને ફોટા પણ જુઓ.']
  ];

  // supplements: [group ok/test/no, name en, hi, gu, text en, hi, gu]
  var SUP = [
    ['ok', 'Whey protein', 'व्हे प्रोटीन', 'Whey protein', 'Only if you cannot reach your protein from food. Usually 1 scoop (about 20–25 g protein) a day, after workout or with breakfast. Pick an FSSAI-approved, lab-tested brand. Milk upsets your stomach? Try whey isolate or a plant (pea) protein.', 'सिर्फ़ तब जब खाने से प्रोटीन पूरा न हो। आमतौर पर रोज़ 1 स्कूप (लगभग 20–25 g प्रोटीन), वर्कआउट के बाद या नाश्ते में। FSSAI वाला, लैब-टेस्टेड ब्रांड लें। दूध से पेट खराब होता है? व्हे आइसोलेट या प्लांट (मटर) प्रोटीन लें।', 'ફક્ત ત્યારે જ્યારે ખોરાકથી પ્રોટીન પૂરું ન થાય. સામાન્ય રીતે રોજ 1 scoop (આશરે 20–25 g પ્રોટીન), workout પછી કે નાસ્તામાં. FSSAI વાળી, lab-tested brand લો. દૂધથી પેટ બગડે? Whey isolate કે plant (વટાણા) protein લો.'],
    ['ok', 'Creatine monohydrate', 'क्रिएटिन मोनोहाइड्रेट', 'Creatine monohydrate', 'The most studied gym supplement — helps strength and muscle. Commonly 3–5 g once a day with water, any time; no “loading” needed. Drink enough water. It is not a steroid. Not for people with kidney disease.', 'सबसे ज़्यादा रिसर्च वाला जिम सप्लीमेंट — ताकत और मसल में मदद। आमतौर पर रोज़ एक बार 3–5 g पानी के साथ, कभी भी; “लोडिंग” ज़रूरी नहीं। पानी पूरा पिएँ। यह स्टेरॉयड नहीं है। किडनी की बीमारी में न लें।', 'સૌથી વધુ સંશોધન થયેલું gym supplement — તાકાત અને સ્નાયુમાં મદદ. સામાન્ય રીતે રોજ એક વાર 3–5 g પાણી સાથે, ગમે ત્યારે; “loading” જરૂરી નથી. પૂરતું પાણી પીઓ. આ steroid નથી. Kidney ની બીમારીમાં ન લેવું.'],
    ['test', 'Vitamin D3', 'विटामिन D3', 'Vitamin D3', 'Many Indians are low in it (tiredness, body ache). Get a blood test; take the dose your doctor gives. 15–20 minutes of morning sun also helps.', 'बहुत से भारतीयों में कम होता है (थकान, बदन दर्द)। ब्लड टेस्ट कराएँ; डॉक्टर की बताई मात्रा लें। सुबह 15–20 मिनट धूप भी मदद करती है।', 'ઘણા ભારતીયોમાં ઓછું હોય છે (થાક, શરીરનો દુખાવો). Blood test કરાવો; ડૉક્ટર કહે એટલી માત્રા લો. સવારનો 15–20 મિનિટ તડકો પણ મદદ કરે.'],
    ['test', 'Vitamin B12', 'विटामिन B12', 'Vitamin B12', 'Common in vegetarians (tingling hands/feet, low energy). Test first; your doctor will tell tablet or injection.', 'शाकाहारियों में आम (हाथ-पैर में झनझनाहट, कमज़ोरी)। पहले टेस्ट; गोली या इंजेक्शन डॉक्टर बताएँगे।', 'શાકાહારીઓમાં સામાન્ય (હાથ-પગમાં ઝણઝણાટી, નબળાઈ). પહેલાં test; ગોળી કે injection ડૉક્ટર કહેશે.'],
    ['test', 'Iron, calcium, multivitamin', 'आयरन, कैल्शियम, मल्टीविटामिन', 'Iron, calcium, multivitamin', 'Only if a test or your doctor says so. Too much iron or calcium can harm.', 'सिर्फ़ टेस्ट या डॉक्टर कहें तो। ज़्यादा आयरन या कैल्शियम नुकसान कर सकता है।', 'ફક્ત test કે ડૉક્ટર કહે તો. વધુ iron કે calcium નુકસાન કરી શકે.'],
    ['ok', 'Omega-3', 'ओमेगा-3', 'Omega-3', 'If you rarely eat walnuts, flax seeds (alsi) or fish. Vegetarians can use flax/chia seeds or algae omega-3. Ask your doctor if you take blood thinners.', 'अगर अखरोट, अलसी या मछली कम खाते हैं। शाकाहारी अलसी/चिया या एल्गी ओमेगा-3 ले सकते हैं। खून पतला करने की दवा हो तो डॉक्टर से पूछें।', 'જો અખરોટ, અળસી કે માછલી ઓછી ખાતા હો. શાકાહારી અળસી/ચિયા કે algae omega-3 લઈ શકે. લોહી પાતળું કરવાની દવા હોય તો ડૉક્ટરને પૂછો.'],
    ['ok', 'Black coffee before workout', 'वर्कआउट से पहले ब्लैक कॉफ़ी', 'Workout પહેલાં બ્લેક કૉફી', '1 cup 30–45 minutes before can give energy. Skip it in the evening, and if you have high BP or acidity.', '30–45 मिनट पहले 1 कप ऊर्जा दे सकता है। शाम को न लें, और हाई BP या एसिडिटी हो तो नहीं।', '30–45 મિનિટ પહેલાં 1 કપ energy આપી શકે. સાંજે ન લો, અને high BP કે acidity હોય તો નહીં.'],
    ['no', 'Fat burners & slimming pills', 'फ़ैट बर्नर और स्लिमिंग गोलियाँ', 'Fat burner અને slimming ગોળીઓ', 'Little real effect; many have high caffeine or hidden drugs that raise BP and heart rate.', 'असली असर कम; कई में बहुत कैफ़ीन या छुपी दवाएँ होती हैं जो BP और धड़कन बढ़ाती हैं।', 'સાચી અસર ઓછી; ઘણામાં વધુ caffeine કે છુપી દવાઓ હોય છે જે BP અને ધબકારા વધારે.'],
    ['no', 'Steroids & “muscle injections”', 'स्टेरॉयड और “मसल इंजेक्शन”', 'Steroid અને “muscle injection”', 'Serious harm to heart, liver and hormones. Never take them.', 'दिल, लिवर और हार्मोन को गंभीर नुकसान। कभी न लें।', 'હૃદય, liver અને hormones ને ગંભીર નુકસાન. ક્યારેય ન લો.'],
    ['no', 'Mass gainers (when losing weight)', 'मास गेनर (वज़न घटाते समय)', 'Mass gainer (વજન ઘટાડતી વખતે)', 'They are mostly sugar and calories — they work against weight loss.', 'इनमें ज़्यादातर शुगर और कैलोरी होती है — वज़न घटाने के उलट काम करते हैं।', 'એમાં મોટાભાગે શુગર અને calories હોય છે — વજન ઘટાડવાથી ઊંધું કામ કરે.'],
    ['no', 'Unknown or very cheap brands', 'अनजान या बहुत सस्ते ब्रांड', 'અજાણી કે બહુ સસ્તી brand', 'Fake products are common. Buy from the brand’s own store or a trusted seller; check the FSSAI number and seal.', 'नकली प्रोडक्ट आम हैं। ब्रांड के अपने स्टोर या भरोसेमंद विक्रेता से लें; FSSAI नंबर और सील देखें।', 'નકલી product સામાન્ય છે. Brand ના પોતાના store કે ભરોસાપાત્ર વેચનાર પાસેથી લો; FSSAI નંબર અને seal જુઓ.']
  ];

  // ---------- helpers ----------
  function opt() { var c = ctx(), g = c && c.settings && c.settings.gym; return { pl: g && g.pl === 'g' ? 'g' : 'h', lv: g && g.lv === 'r' ? 'r' : 'b' }; }
  function dow(d) { return (d.getDay() + 6) % 7; }
  function wid(o, di) { return WEEK[o.pl + '-' + o.lv][di]; }
  function amt(e, n) { var u = E[e][6]; return u === 's' ? t('secs', n) : u === 'm' ? t('mins', n) : u === 'x' ? t('rounds', n) : t('reps', n) + (E[e][8] ? t('each') : ''); }
  function setsFor(o, it) { return E[it[0]][6] === 'm' || E[it[0]][6] === 'x' ? 1 : (o.lv === 'b' ? Math.max(2, it[1] - 1) : it[1]); }
  // estimated minutes and kcal for a workout
  function est(o, id) {
    var w = W[id], c = ctx(), kg = (c && c.cur && c.cur.w) || 65, min = 10, kcal = 0, rest = o.pl === 'g' ? 75 : 45;
    w[2].forEach(function (it) {
      var e = E[it[0]], s = setsFor(o, it), m;
      if (e[6] === 'm') m = it[2]; else if (e[6] === 'x') m = it[2] * 1.5; else { var one = e[6] === 's' ? it[2] : it[2] * 3.5 * (e[8] ? 2 : 1); m = (s * one + (s - 1) * rest) / 60 + 0.5; }
      min += m; kcal += e[7] * kg * m / 60;
    });
    kcal += 3 * kg * 10 / 60;
    return { min: Math.round(min), kcal: Math.round(kcal) };
  }
  function ticks(d) { try { return JSON.parse(localStorage.getItem('wt-gym-' + d) || '{}'); } catch (e) { return {}; } }
  function saveTicks(d, v) { try { localStorage.setItem('wt-gym-' + d, JSON.stringify(v)); Object.keys(localStorage).forEach(function (k) { if (/^wt-gym-\d/.test(k) && k < 'wt-gym-' + dstr(new Date(Date.now() - 14 * 864e5))) localStorage.removeItem(k); }); } catch (e) {} }

  // ---------- page ----------
  var tab = 0, day = 0, part = 0;
  var css = document.createElement('style');
  css.textContent =
    '#xgym{position:fixed;inset:0;z-index:9000;background:var(--bg,#faf7f5);overflow:auto;-webkit-overflow-scrolling:touch}#xgym .in{max-width:620px;margin:0 auto;padding:14px 16px 40px}' +
    '#xgym .gtop{display:flex;align-items:center;gap:12px;position:sticky;top:0;background:var(--bg,#faf7f5);padding:8px 0;z-index:2}#xgym .gtop button{flex:none;min-height:42px;width:42px;padding:0;border-radius:12px;font-size:20px}' +
    '#xgym h1{margin:0;font:800 23px Manrope,Inter,sans-serif;background:linear-gradient(90deg,#2563eb,#7c3aed);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#xgym .tb{display:flex;gap:8px;overflow-x:auto;margin:12px 0 4px;scrollbar-width:none}#xgym .tb::-webkit-scrollbar{display:none}#xgym .tb button,#xgym .seg button{flex:none;min-height:38px;padding:0 14px;border-radius:999px;background:var(--card);color:var(--ink);border:1px solid var(--line);box-shadow:none;font-weight:700}' +
    '#xgym .tb button[aria-pressed=true],#xgym .seg button[aria-pressed=true]{background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;border-color:transparent}#xgym .seg{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}' +
    '#xgym .wd{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:12px}#xgym .wd button{min-height:52px;padding:4px 0;border-radius:12px;background:var(--card);color:var(--ink);border:1px solid var(--line);box-shadow:none;font-size:12px;line-height:1.25}#xgym .wd button b{display:block;font-size:13px}' +
    '#xgym .wd button[aria-pressed=true]{border:2px solid #2563eb}#xgym .wd button.td{background:#eff6ff}#xgym .card{margin-top:12px}#xgym .ex{display:flex;gap:10px;align-items:flex-start;padding:11px 0;border-top:1px solid var(--line)}' +
    '#xgym .ex:first-of-type{border-top:0}#xgym .ex button.ck{flex:none;width:32px;height:32px;min-height:0;padding:0;border-radius:9px;background:var(--card);border:2px solid var(--line);color:#fff;box-shadow:none}#xgym .ex button.ck[aria-pressed=true]{background:#16a34a;border-color:#16a34a}' +
    '#xgym .ex .b{flex:1}#xgym .ex small{display:block;color:#2563eb;font-weight:700}#xgym details summary{cursor:pointer;color:var(--mute);font-size:13px;margin-top:2px}#xgym details p{margin:4px 0 0;font-size:14px}' +
    '#xgym .pb{height:8px;border-radius:8px;background:var(--line);overflow:hidden;margin-top:8px}#xgym .pb i{display:block;height:100%;background:linear-gradient(90deg,#2563eb,#7c3aed)}' +
    '#xgym .note{background:#eff6ff;border:1px solid #bfdbfe;color:#1e3a8a;border-radius:14px;padding:12px;margin-top:12px;font-size:14px}#xgym ul.care{list-style:none;padding:0;margin:0}#xgym ul.care li{display:flex;gap:10px;padding:10px 0;border-top:1px solid var(--line)}#xgym ul.care li:first-child{border-top:0}' +
    '#xgym .sup h3{margin:0 0 4px;font-size:16px}#xgym .grp{font-weight:800;margin:18px 2px 0}#xgym .sup.no{border-left:4px solid #dc2626}#xgym .sup.ok{border-left:4px solid #16a34a}#xgym .sup.test{border-left:4px solid #f59e0b}' +
    'html.dark #xgym .note,[data-theme=dark] #xgym .note{background:#1e293b;border-color:#334155;color:#cbd5e1}html.dark #xgym .wd button.td,[data-theme=dark] #xgym .wd button.td{background:#1e293b}' +
    '#xgymh .gb{display:flex;gap:10px;align-items:center;margin-top:8px}#xgymh .gb span{font-size:34px}';
  document.head.appendChild(css);

  function page() {
    var p = $('xgym'); if (!p) { p = document.createElement('div'); p.id = 'xgym'; document.body.appendChild(p); p.addEventListener('click', onClick); try { history.pushState({ xgym: 1 }, ''); } catch (e) {} }
    document.documentElement.style.overflow = 'hidden'; return p;
  }
  function shut() { var p = $('xgym'); if (p) p.remove(); document.documentElement.style.overflow = ''; renderHome(); }
  function close() { if (history.state && history.state.xgym) history.back(); else shut(); }
  window.addEventListener('popstate', function () { if ($('xgym')) shut(); });

  function exRow(o, it, i, tk) {
    var e = E[it[0]], s = setsFor(o, it), on = !!(tk && tk[i]);
    var line = e[6] === 'm' || e[6] === 'x' ? amt(it[0], it[2]) : t('sets', s, amt(it[0], it[2]));
    return '<div class="ex">' + (tk ? '<button type="button" class="ck" data-tk="' + i + '" aria-pressed="' + on + '" aria-label="' + esc(L([e[0], e[1], e[2]])) + '">' + (on ? '✓' : '') + '</button>' : '') +
      '<div class="b"><b>' + esc(L([e[0], e[1], e[2]])) + '</b><small>' + esc(line) + '</small><details><summary>' + t('how') + '</summary><p>' + esc(L([e[3], e[4], e[5]])) + '</p></details></div></div>';
  }
  function viewToday() {
    var o = opt(), id = wid(o, day), w = W[id], todayI = dow(new Date()), isToday = day === todayI, d = new Date(); d.setDate(d.getDate() + (day - todayI));
    var dk = dstr(d), tk = isToday ? ticks(dk) : null, h = '';
    h += '<div class="seg"><button type="button" data-pl="h" aria-pressed="' + (o.pl === 'h') + '">' + t('home') + '</button><button type="button" data-pl="g" aria-pressed="' + (o.pl === 'g') + '">' + t('gym') + '</button>' +
      '<span style="width:8px"></span><button type="button" data-lv="b" aria-pressed="' + (o.lv === 'b') + '">' + t('beg') + '</button><button type="button" data-lv="r" aria-pressed="' + (o.lv === 'r') + '">' + t('reg') + '</button></div>';
    h += '<div class="wd">' + DAYS[li()].map(function (dn, i) { var x = W[wid(o, i)]; return '<button type="button" data-dy="' + i + '" aria-pressed="' + (i === day) + '"' + (i === todayI ? ' class="td"' : '') + '><b>' + dn + '</b>' + (x[1] === 'r' ? '😴' : x[1] === 'c' ? '🏃' : x[1] === 'w' ? '🚶' : '💪') + '</button>'; }).join('') + '</div>';
    if (w[1] === 'r') return h + '<div class="card"><h2>' + t('restDay') + '</h2><div class="sub">' + t('restT') + '</div></div>';
    var es = est(o, id), n = w[2].length, dn = tk ? w[2].filter(function (x, i) { return tk[i]; }).length : 0;
    h += '<div class="card"><h2 style="margin:0">' + esc(L(w[0])) + '</h2><div class="sub">' + t('about', n, es.min, es.kcal) + ' · ' + t('rest', o.pl === 'g' ? '60–90' : '30–45') + '</div>' +
      (tk ? '<div style="margin-top:8px;font-weight:700">' + t('done', dn, n) + '</div><div class="pb"><i style="width:' + Math.round(dn / n * 100) + '%"></i></div>' : '') + '</div>';
    h += '<div class="card"><b>' + t('warm') + '</b><div class="sub" style="margin-top:4px">' + t('warmT') + '</div></div>';
    h += '<div class="card">' + w[2].map(function (it, i) { return exRow(o, it, i, tk); }).join('') + '</div>';
    h += '<div class="card"><b>' + t('cool') + '</b><div class="sub" style="margin-top:4px">' + t('coolT') + '</div></div>';
    if (tk) h += '<button type="button" data-a="fin" style="width:100%;margin-top:14px"' + (tk.logged ? ' class="ghost"' : '') + '>' + (tk.logged ? t('already') : t('finish')) + '</button>';
    return h;
  }
  function viewParts() {
    var o = opt(), P = PARTS[part];
    var h = '<div class="note">' + t('spot') + '</div><div class="seg">' + PARTS.map(function (p, i) { return '<button type="button" data-pt="' + i + '" aria-pressed="' + (i === part) + '">' + esc(L(p[0])) + '</button>'; }).join('') + '</div>';
    var items = P[1].filter(function (it) { return o.pl === 'g' || ['dbpress', 'latpull', 'row', 'curl', 'tricep', 'flyes', 'legpress', 'goblet', 'rdl', 'shpress', 'tread', 'cycle'].indexOf(it[0]) < 0; });
    h += '<div class="card"><h2 style="margin:0">' + esc(L(P[0])) + '</h2><div class="sub">' + t('partPlan') + '</div>' + items.map(function (it, i) { return exRow(o, it, i, null); }).join('') + '<div class="sub" style="margin-top:10px">💡 ' + esc(L(P[2])) + '</div></div>';
    return h;
  }
  function viewCare() { return '<div class="card"><ul class="care">' + CARE.map(function (c) { return '<li><span style="font-size:22px">' + c[0] + '</span><span>' + esc(L([c[1], c[2], c[3]])) + '</span></li>'; }).join('') + '</ul></div>'; }
  function viewSup() {
    var c = ctx(), h = '<div class="note">' + t('supTop') + '</div>';
    if (c && c.cur && c.cur.w) {
      var td = ((c.daily || []).filter(function (x) { return x.d === dstr(new Date()); })[0]) || {}, p = (td.food || []).reduce(function (s, f) { return s + (+f.p || 0) * (+f.q || 1); }, 0);
      h += '<div class="card">💪 ' + t('protNow', Math.round(p), Math.round(c.cur.w)) + '</div>';
    }
    [['ok', 'gOk'], ['test', 'gTest'], ['no', 'gNo']].forEach(function (g) {
      h += '<div class="grp">' + t(g[1]) + '</div>' + SUP.filter(function (s) { return s[0] === g[0]; }).map(function (s) { return '<div class="card sup ' + g[0] + '"><h3>' + esc(L([s[1], s[2], s[3]])) + '</h3><div class="sub">' + esc(L([s[4], s[5], s[6]])) + '</div></div>'; }).join('');
    });
    return h;
  }
  function show() {
    var p = page(), tb = t('tabs');
    p.innerHTML = '<div class="in"><div class="gtop"><button type="button" class="ghost" data-a="close" aria-label="' + t('back') + '">←</button><h1>🏋️ ' + t('title') + '</h1></div><div class="sub">' + t('sub') + '</div>' +
      '<div class="tb">' + tb.map(function (x, i) { return '<button type="button" data-tb="' + i + '" aria-pressed="' + (i === tab) + '">' + x + '</button>'; }).join('') + '</div>' +
      [viewToday, viewParts, viewCare, viewSup][tab]() + '</div>';
  }
  function onClick(e) {
    var b = e.target.closest('button'); if (!b) return;
    var o = opt();
    if (b.dataset.a === 'close') { close(); return; }
    if (b.dataset.tb != null) { tab = +b.dataset.tb; show(); $('xgym').scrollTop = 0; return; }
    if (b.dataset.pl) { setS({ gym: { pl: b.dataset.pl, lv: o.lv } }); setTimeout(show, 50); return; }
    if (b.dataset.lv) { setS({ gym: { pl: o.pl, lv: b.dataset.lv } }); setTimeout(show, 50); return; }
    if (b.dataset.dy != null) { day = +b.dataset.dy; show(); return; }
    if (b.dataset.pt != null) { part = +b.dataset.pt; show(); return; }
    if (b.dataset.tk != null) { var k = dstr(new Date()), tk = ticks(k); tk[b.dataset.tk] = !tk[b.dataset.tk]; saveTicks(k, tk); show(); return; }
    if (b.dataset.a === 'fin') {
      var dk = dstr(new Date()), T = ticks(dk); if (T.logged) { flash(t('already')); return; }
      var c = ctx(); if (!c || !c.saveDaily) return;
      var id = wid(o, day), w = W[id], es = est(o, id), cur = (c.daily || []).filter(function (x) { return x.d === dk; })[0], x = cur ? JSON.parse(JSON.stringify(cur)) : { id: dk, d: dk };
      var a = w[1] === 'c' ? 17 : w[1] === 'w' ? 0 : 5;
      x.id = x.id || dk; x.d = dk; x.ex = x.ex || []; x.ex.push({ n: L(w[0]), a: a, m: es.min, k: es.kcal });
      c.saveDaily(x); var _a = (c.daily = c.daily || []).filter(function (y) { return y.d === dk; })[0]; if (!_a) c.daily.push(x); else if (_a !== x) Object.assign(_a, x);
      T.logged = 1; w[2].forEach(function (it, i) { T[i] = true; }); saveTicks(dk, T);
      flash(t('logged', es.min, es.kcal)); show();
    }
  }
  self.GYM = { open: function () { tab = 0; day = dow(new Date()); show(); } };

  // ---------- Home card ----------
  function renderHome() {
    var host = $('v-home'); if (!host || !ctx()) return;
    var c = $('xgymh');
    if (!c) { c = document.createElement('div'); c.className = 'card'; c.id = 'xgymh'; host.appendChild(c); c.addEventListener('click', function (e) { if (e.target.closest('button')) self.GYM.open(); }); }
    var o = opt(), id = wid(o, dow(new Date())), w = W[id], es = w[1] === 'r' ? null : est(o, id), tk = ticks(dstr(new Date()));
    var h = '<h2>' + t('homeT') + '</h2><div class="gb"><span>' + (w[1] === 'r' ? '😴' : w[1] === 'c' ? '🏃' : w[1] === 'w' ? '🚶' : '💪') + '</span><div>' + t('todayIs', esc(L(w[0]))) +
      (es ? '<div class="sub">' + t('about', w[2].length, es.min, es.kcal) + '</div>' : '<div class="sub">' + t('restT') + '</div>') + (tk.logged ? '<div style="color:#16a34a;font-weight:700">' + t('already') + '</div>' : '') + '</div></div>' +
      '<button type="button" style="width:100%;margin-top:10px">' + t('open') + '</button>';
    if (c.innerHTML !== h) c.innerHTML = h;
  }
  var tm = 0;
  function later() { clearTimeout(tm); tm = setTimeout(function () { renderHome(); if (self.XTRA3) self.XTRA3.arrange(); }, 380); }
  window.addEventListener('wt-data', later);
  if (self.I18N && self.I18N.on) self.I18N.on(function () { setTimeout(function () { renderHome(); if ($('xgym')) show(); }, 100); });
  if (self.__xctx) later();
  setTimeout(later, 1200);
})();
