// Sends a personal tip to everyone who turned reminders on, in their app language (English / Hindi / Gujarati).
// Run by GitHub Actions every 2 hours, 8 AM to 10 PM IST.
import admin from 'firebase-admin';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const SITE = 'https://myweighttraker.web.app';
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
const db = admin.firestore();

// The hosting deploy does not publish firestore.rules, so keep the live rules in step with the file here.
try {
  const src = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
  const live = await admin.securityRules().getFirestoreRuleset().catch(() => null);
  const liveSrc = live && live.source && live.source[0] ? live.source[0].content : '';
  if (liveSrc.trim() !== src.trim()) { await admin.securityRules().releaseFirestoreRulesetFromSource(src); console.log('Firestore rules updated'); }
} catch (e) { console.log('Firestore rules not updated:', e.message); }

// Tips shared with the app: Gujarati in tips.js, English and Hindi in content.*.js
const ctx = { self: {} };
for (const f of ['tips.js', 'content.en.js', 'content.hi.js'])
  vm.runInNewContext(readFileSync(new URL('../public/' + f, import.meta.url), 'utf8'), ctx);
const GU = ctx.self.GU, CONTENT = ctx.self.CONTENT;
const pack = l => (l === 'gu' || !CONTENT[l]) ? { tips: GU.tips, snacks: GU.snacks, meals: GU.meals } : CONTENT[l];

// IST time, rounded to the nearest 2-hour slot (8, 10 ... 22)
const ist = new Date(Date.now() + 5.5 * 3600e3);
const hNow = ist.getUTCHours() + ist.getUTCMinutes() / 60;
const slot = Math.min(22, Math.max(8, 8 + 2 * Math.round((hNow - 8) / 2)));
const day = Math.floor(ist / 864e5);
const todayStr = ist.toISOString().slice(0, 10);
const dayStr = k => new Date(ist.getTime() - k * 864e5).toISOString().slice(0, 10);
const weekFrom = dayStr(6);
const isSunday = ist.getUTCDay() === 0;
const pick = (arr, k = 0) => arr[(((day * 8 + slot + k) * 37) % arr.length + arr.length) % arr.length];
const f1 = n => (Math.round(n * 10) / 10).toFixed(1);
const f2 = n => (Math.round(n * 100) / 100).toFixed(2);
const sg = n => (n > 0 ? '+' : n < 0 ? '−' : '') + f2(Math.abs(n));
const fmt = n => Math.round(n).toLocaleString('en-IN');

// Notification text: [en, hi, gu]
const S = {
  hiName: ['Good morning{0}!', 'सुप्रभात{0}!', 'સુપ્રભાત{0}!'],
  weighQ: ['Good morning! Did you weigh in today?', 'सुप्रभात! आज वज़न किया?', 'સુપ્રભાત! આજે વજન કર્યું?'],
  weighBody: ['Weigh yourself on an empty stomach and log it in the app.', 'खाली पेट वज़न करके ऐप में लिखें।', 'ખાલી પેટે વજન કરીને એપમાં લખો.'],
  toGoal: [' {0} kg to your goal.', ' गोल तक {0} kg बाकी।', ' ગોલ સુધી {0} kg બાકી.'],
  weighed: ['Today’s weight is done. ', 'आज का वज़न हो गया। ', 'આજનું વજન થઈ ગયું. '],
  dayTarget: ['Today’s target: ~{0} kcal and 8,000+ steps.', 'आज का टारगेट: ~{0} kcal और 8,000+ steps।', 'આજનો ટાર્ગેટ ~{0} kcal અને 8,000+ steps.'],
  stepsTarget: ['Aim for 8,000+ steps today.', 'आज 8,000+ steps का टारगेट रखें।', 'આજે 8,000+ steps નો ટાર્ગેટ રાખો.'],
  nagTitle: ['Logged today’s weight?', 'आज का वज़न लिखा?', 'આજનું વજન લખ્યું?'],
  nagBody: ['Today’s entry is still missing. Weigh yourself and log it in the app.', 'आज की एंट्री अभी बाकी है। वज़न करके ऐप में लिखें।', 'હજુ આજની entry બાકી છે. વજન કરીને એપમાં લખો.'],
  tipN: ['Today’s tip ({0}/{1})', 'आज की टिप ({0}/{1})', 'આજની ટિપ ({0}/{1})'],
  fastStartT: ['Time to start fasting', 'फ़ास्टिंग शुरू करने का समय', 'ફાસ્ટિંગ શરૂ કરવાનો સમય'],
  fastStartB: ['16 hours of fasting now. Water, green tea or black coffee are fine. Eat again tomorrow at {0}:00.', 'अब 16 घंटे फ़ास्टिंग। पानी, ग्रीन टी या ब्लैक कॉफ़ी चलेगी। कल {0}:00 बजे खाना।', 'હવે 16 કલાક ફાસ્ટિંગ. પાણી, ગ્રીન ટી કે બ્લેક કૉફી ચાલે. કાલે {0}:00 વાગ્યે ખાવાનું.'],
  fastEndT: ['Fast over! Start healthy', 'फ़ास्ट पूरा! हेल्दी शुरुआत करें', 'ફાસ્ટિંગ પૂરું! હેલ્ધી શરૂઆત કરો'],
  tryThis: ['Try this today: {0}.', 'आज यह ट्राई करें: {0}।', 'આજે આ ટ્રાય કરો: {0}.'],
  nearT: ['Target is close!', 'टारगेट क़रीब है!', 'ટાર્ગેટ નજીક છે!'],
  nearB: ['{0}only {1} kg to go. Focus on calories and steps this week — you can do it.', '{0}सिर्फ़ {1} kg बाकी। इस हफ़्ते calories और steps पर ध्यान — आप कर सकते हैं।', '{0}ફક્ત {1} kg બાકી. આ અઠવાડિયે calories અને steps પર ધ્યાન — તમે કરી શકો છો.'],
  doneT: ['Goal reached! Congratulations!', 'गोल पूरा! बधाई हो!', 'ગોલ પૂરો થયો! અભિનંદન!'],
  doneB: ['Now keep the weight steady. You can turn on Maintain mode in the app.', 'अब वज़न बनाए रखें। ऐप में Maintain mode चालू कर सकते हैं।', 'હવે વજન જાળવી રાખો. એપમાં Maintain mode ચાલુ કરી શકો.'],
  waterT: ['Time to drink water 💧', 'पानी पीने का समय 💧', 'પાણી પીવાનો સમય 💧'],
  waterB: ['So far today: {0} / {1} glasses. Drink a big glass now and tap + in the app.', 'आज अब तक {0} / {1} गिलास। अभी एक बड़ा गिलास पिएँ और ऐप में + दबाएँ।', 'આજે અત્યાર સુધી {0} / {1} ગ્લાસ. હમણાં એક મોટો ગ્લાસ પી લો અને એપમાં + દબાવો.'],
  nightT: ['Good day!', 'अच्छा दिन!', 'સરસ દિવસ!'],
  ate: ['You ate ~{0} kcal today{1}. ', 'आज ~{0} kcal खाया{1}। ', 'આજે ~{0} kcal ખાધું{1}. '],
  ateT: [' (target {0})', ' (टारगेट {0})', ' (ટાર્ગેટ {0})'],
  nightB: ['Time to rest. 7–8 hours of sleep helps weight loss. Do not forget to weigh in tomorrow morning.', 'अब आराम। 7–8 घंटे की नींद वज़न घटाने में मदद करती है। कल सुबह वज़न करना न भूलें।', 'હવે આરામ. 7–8 કલાકની ઊંઘ વજન ઘટાડવામાં મદદ કરે છે. કાલે સવારે વજન કરવાનું ભૂલતા નહીં.'],
  snackT: ['Snack time? A low-calorie option', 'नाश्ते का समय? कम calories वाला विकल्प', 'નાસ્તાનો સમય? ઓછી calories નો વિકલ્પ'],
  kcalT: ['Today’s calorie target', 'आज का calories टारगेट', 'આજનો calories ટાર્ગેટ'],
  kcalB: ['{0}stay under ~{1} kcal today. {2}', '{0}आज ~{1} kcal के अंदर रहें। {2}', '{0}આજે ~{1} kcal ની અંદર રહો. {2}'],
  tipT: ['Tip', 'टिप', 'ટિપ'],
  repT: ['This week’s report 📊', 'इस हफ़्ते की रिपोर्ट 📊', 'આ અઠવાડિયાનો report 📊'],
  repB: ['{0}. More details in the app’s Progress tab.', '{0}। ज़्यादा जानकारी ऐप के Progress टैब में।', '{0}. વધુ વિગત એપના Progress ટેબમાં.'],
  rW: ['weight {0} kg', 'वज़न {0} kg', 'વજન {0} kg'],
  rS: ['steps average {0} ({1}/7 days on target)', 'steps औसत {0} ({1}/7 दिन टारगेट)', 'steps સરેરાશ {0} ({1}/7 દિવસ target)'],
  rWa: ['water {0} glasses', 'पानी {0} गिलास', 'પાણી {0} ગ્લાસ'],
  rF: ['food {0} kcal/day', 'खाना {0} kcal/दिन', 'ખાવાનું {0} kcal/દિવસ'],
  rSl: ['sleep {0} hours', 'नींद {0} घंटे', 'ઊંઘ {0} કલાક']
};
const tr = (L, k, ...a) => S[k][['en', 'hi', 'gu'].indexOf(L)].replace(/\{(\d)\}/g, (m, n) => a[+n] ?? '');
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
// Same rule as the app: a chosen language, else Gujarati for people who used the app before languages existed.
const langOf = (st, ws) => ['en', 'hi', 'gu'].includes(st.lang) ? st.lang : (ws.some(e => e.t < '2026-12-18') ? 'gu' : 'en');

function kcal(p, w) {
  if (!(p.height && p.age && w)) return null;
  const bmr = 10 * w + 6.25 * p.height - 5 * p.age + (p.sex === 'f' ? -161 : 5);
  return Math.round(Math.max(p.sex === 'f' ? 1200 : 1500, bmr * (+p.act || 1.2) - 500));
}

// Weekly summary (last 7 days) from weights, steps and daily water/food/sleep.
function weekly(L, st, ws, steps, daily) {
  const inW = ws.filter(e => e.t.slice(0, 10) >= weekFrom);
  const before = ws.filter(e => e.t.slice(0, 10) < weekFrom).slice(-1)[0];
  const base = before || inW[0], last = inW[inW.length - 1];
  const parts = [];
  if (base && last && base !== last) parts.push(tr(L, 'rW', sg(last.w - base.w)));
  else if (last) parts.push(tr(L, 'rW', f2(last.w)));
  const sw = steps.filter(s => s.d >= weekFrom && s.d <= todayStr), g = +st.stepGoal || 10000;
  if (sw.length) parts.push(tr(L, 'rS', fmt(sw.reduce((t, s) => t + s.n, 0) / sw.length), sw.filter(s => s.n >= g).length));
  const dw = daily.filter(x => x.d >= weekFrom && x.d <= todayStr);
  const avg = (f) => { const v = dw.map(f).filter(x => x > 0); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  const wa = avg(x => x.water || 0), sl = avg(x => x.sleep || 0), fk = avg(x => (x.food || []).reduce((t, f) => t + f.k * f.q, 0));
  if (wa) parts.push(tr(L, 'rWa', f1(wa)));
  if (fk) parts.push(tr(L, 'rF', fmt(fk)));
  if (sl) parts.push(tr(L, 'rSl', f1(sl)));
  if (!parts.length) return null;
  return { title: tr(L, 'repT'), body: tr(L, 'repB', cap(parts.join(' · '))) };
}

function message(L, st, ws, today) {
  const P = pack(L);
  const p = st.profile || {}, g = st.goal || {}, r = st.remind || {};
  const cur = ws.length ? ws[ws.length - 1] : null;
  const left = cur && g.target && (g.mode || 'lose') === 'lose' ? cur.w - g.target : null;
  const kc = kcal(p, cur && cur.w);
  const es = +(((st.fast && st.fast.start) || '12:00').split(':')[0]);
  const ee = (es + 8) % 24;
  const near = s => Math.abs(slot - s) < 1.01;
  const done = cur && cur.t.slice(0, 10) === todayStr;
  const wslot = r.weight == null ? 8 : +r.weight;
  const toGoal = left > 0 ? tr(L, 'toGoal', f2(left)) : '';
  const name = p.name ? p.name + ', ' : '';

  const tip = GU.dayTip(day);
  if (slot === 8) {
    if (!done && wslot === 8) return { title: tr(L, 'weighQ'), body: tr(L, 'weighBody') + toGoal };
    return { title: tr(L, 'hiName', p.name ? ' ' + p.name : ''), body: (done ? tr(L, 'weighed') : '') + (kc ? tr(L, 'dayTarget', kc) : tr(L, 'stepsTarget')) };
  }
  if (wslot && slot === wslot && !done) return { title: tr(L, 'nagTitle'), body: tr(L, 'nagBody') + toGoal };
  if (slot === 10) return { title: tr(L, 'tipN', tip.n + 1, P.tips.length), body: P.tips[tip.n] };
  if (near(ee)) return { title: tr(L, 'fastStartT'), body: tr(L, 'fastStartB', String(es).padStart(2, '0')) };
  if (near(es)) return { title: tr(L, 'fastEndT'), body: tr(L, 'tryThis', pick(P.meals)) };
  if (left !== null && left > 0 && left <= 2 && (slot === 12 || slot === 18))
    return { title: tr(L, 'nearT'), body: cap(tr(L, 'nearB', name, f2(left))) };
  if (left !== null && left <= 0 && slot === 18) return { title: tr(L, 'doneT'), body: tr(L, 'doneB') };
  if (r.water !== false && (slot === 12 || slot === 18)) {
    const wg = +st.waterGoal || 8, w = (today && today.water) || 0;
    if (w < wg * (slot === 12 ? 0.4 : 0.7)) return { title: tr(L, 'waterT'), body: tr(L, 'waterB', w, wg) };
  }
  if (slot === 22) {
    const fk = today && today.food && today.food.length ? today.food.reduce((t, f) => t + f.k * f.q, 0) : 0;
    return { title: tr(L, 'nightT'), body: (fk ? tr(L, 'ate', fmt(fk), kc ? tr(L, 'ateT', kc) : '') : '') + tr(L, 'nightB') };
  }
  if (slot === 16) return { title: tr(L, 'snackT'), body: tr(L, 'tryThis', pick(P.snacks)) };
  if (slot === 14 && kc) return { title: tr(L, 'kcalT'), body: cap(tr(L, 'kcalB', name, kc, pick(P.tips, 3))) };
  return { title: tr(L, 'tipT'), body: pick(P.tips) };
}

const users = await db.collection('users').listDocuments();
console.log('Users found:', users.length);

// One-time move of data from the Claude-hosted copy into Firebase.
// Goes into every account that has no profile yet; marks itself done per account.
const MIG = new URL('./migrate.json', import.meta.url);
if (existsSync(MIG)) {
  const mig = JSON.parse(readFileSync(MIG, 'utf8'));
  for (const u of users) {
    try {
      const mark = u.collection('meta').doc('migrated');
      if ((await mark.get()).exists) { console.log(u.id.slice(0, 6), 'already migrated'); continue; }
      const sRef = u.collection('meta').doc('settings');
      const cur = (await sRef.get()).data() || {};
      const p = cur.profile || {}, g = cur.goal || {};
      for (const e of mig.weights) await u.collection('weights').doc(e.id).set(e, { merge: true });
      await sRef.set({ ...cur, profile: (p.name || p.height) ? p : mig.settings.profile, goal: g.target ? g : mig.settings.goal });
      await mark.set({ at: Date.now(), weights: mig.weights.length });
      console.log(u.id.slice(0, 6), 'migrated', mig.weights.length, 'entries + profile');
    } catch (e) { console.error(u.id.slice(0, 6), 'MIGRATION ERROR:', e.code || '', e.message); }
  }
}

let sent = 0;
for (const u of users) {
  try {
    const pushRef = u.collection('meta').doc('push');
    const push = (await pushRef.get()).data();
    if (!push || !push.on || !(push.tokens || []).length) { console.log(u.id.slice(0, 6), 'notifications off'); continue; }
    const st = (await u.collection('meta').doc('settings').get()).data() || {};
    const ws = (await u.collection('weights').get()).docs.map(d => d.data()).filter(e => e && e.t).sort((a, b) => (a.t < b.t ? -1 : 1));
    const L = langOf(st, ws);
    const daily = (await u.collection('daily').where('d', '>=', weekFrom).get()).docs.map(d => d.data());
    const today = daily.find(x => x.d === todayStr) || null;
    const msgs = [message(L, st, ws, today)];
    if (isSunday && slot === 20 && (st.remind || {}).weekly !== false) {
      const steps = (await u.collection('steps').where('d', '>=', weekFrom).get()).docs.map(d => d.data());
      const w = weekly(L, st, ws, steps, daily);
      if (w) msgs.push(w);
    }
    for (const m of msgs) {
      const res = await admin.messaging().sendEachForMulticast({
        tokens: push.tokens,
        notification: m,
        webpush: { notification: { icon: SITE + '/icon.svg' }, fcmOptions: { link: SITE } }
      });
      sent += res.successCount;
      res.responses.forEach(r => { if (!r.success) console.error(u.id.slice(0, 6), 'SEND ERROR:', r.error && r.error.code, r.error && r.error.message); });
      const bad = push.tokens.filter((t, i) => !res.responses[i].success && /not-registered|invalid-registration|invalid-argument/.test((res.responses[i].error || {}).code || ''));
      if (bad.length) { await pushRef.update({ tokens: admin.firestore.FieldValue.arrayRemove(...bad) }); push.tokens = push.tokens.filter(t => !bad.includes(t)); if (!push.tokens.length) break; }
    }
    console.log(u.id.slice(0, 6), 'lang', L);
  } catch (e) { console.error(u.id.slice(0, 6), 'ERROR:', e.code || '', e.message); }
}
console.log('IST slot', slot, isSunday ? '(Sunday)' : '', '- notifications sent:', sent);
