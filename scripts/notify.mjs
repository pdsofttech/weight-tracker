// Sends a personal tip to everyone who turned reminders on.
// Run by GitHub Actions every 2 hours, 8 AM to 10 PM IST.
import admin from 'firebase-admin';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const SITE = 'https://myweighttraker.web.app';
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
const db = admin.firestore();

// Gujarati tips, shared with the app (public/tips.js)
const ctx = { self: {} };
vm.runInNewContext(readFileSync(new URL('../public/tips.js', import.meta.url), 'utf8'), ctx);
const GU = ctx.self.GU;
const TIPS = GU.tips, SNACKS = GU.snacks, MEALS = GU.meals;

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
const sg = n => (n > 0 ? '+' : n < 0 ? '−' : '') + f1(Math.abs(n));
const fmt = n => Math.round(n).toLocaleString('en-IN');

function kcal(p, w) {
  if (!(p.height && p.age && w)) return null;
  const bmr = 10 * w + 6.25 * p.height - 5 * p.age + (p.sex === 'f' ? -161 : 5);
  return Math.round(Math.max(p.sex === 'f' ? 1200 : 1500, bmr * (+p.act || 1.2) - 500));
}

// Weekly summary (last 7 days) from weights, steps and daily water/food/sleep.
function weekly(st, ws, steps, daily) {
  const inW = ws.filter(e => e.t.slice(0, 10) >= weekFrom);
  const before = ws.filter(e => e.t.slice(0, 10) < weekFrom).slice(-1)[0];
  const base = before || inW[0], last = inW[inW.length - 1];
  const parts = [];
  if (base && last && base !== last) parts.push('વજન ' + sg(last.w - base.w) + ' kg');
  else if (last) parts.push('વજન ' + f1(last.w) + ' kg');
  const sw = steps.filter(s => s.d >= weekFrom && s.d <= todayStr), g = +st.stepGoal || 10000;
  if (sw.length) parts.push('steps સરેરાશ ' + fmt(sw.reduce((t, s) => t + s.n, 0) / sw.length) + ' (' + sw.filter(s => s.n >= g).length + '/7 દિવસ target)');
  const dw = daily.filter(x => x.d >= weekFrom && x.d <= todayStr);
  const avg = (f) => { const v = dw.map(f).filter(x => x > 0); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  const wa = avg(x => x.water || 0), sl = avg(x => x.sleep || 0), fk = avg(x => (x.food || []).reduce((t, f) => t + f.k * f.q, 0));
  if (wa) parts.push('પાણી ' + f1(wa) + ' ગ્લાસ');
  if (fk) parts.push('ખાવાનું ' + fmt(fk) + ' kcal/દિવસ');
  if (sl) parts.push('ઊંઘ ' + f1(sl) + ' કલાક');
  if (!parts.length) return null;
  return { title: 'આ અઠવાડિયાનો report 📊', body: parts.join(' · ') + '. વધુ વિગત એપના Progress ટેબમાં.' };
}

function message(st, ws, today) {
  const p = st.profile || {}, g = st.goal || {}, r = st.remind || {};
  const cur = ws.length ? ws[ws.length - 1] : null;
  const left = cur && g.target && (g.mode || 'lose') === 'lose' ? cur.w - g.target : null;
  const kc = kcal(p, cur && cur.w);
  const es = +(((st.fast && st.fast.start) || '12:00').split(':')[0]);
  const ee = (es + 8) % 24;
  const near = s => Math.abs(slot - s) < 1.01;
  const done = cur && cur.t.slice(0, 10) === todayStr;
  const wslot = r.weight == null ? 8 : +r.weight;
  const nag = { title: 'આજનું વજન લખ્યું?', body: 'હજુ આજની entry બાકી છે. વજન કરીને એપમાં લખો.' + (left > 0 ? ' ગોલ સુધી ' + f1(left) + ' kg બાકી.' : '') };

  const tip = GU.dayTip(day);
  if (slot === 8) {
    if (!done && wslot === 8) return { title: 'સુપ્રભાત! આજે વજન કર્યું?', body: 'ખાલી પેટે વજન કરીને એપમાં લખો.' + (left > 0 ? ' ગોલ સુધી ' + f1(left) + ' kg બાકી.' : '') };
    return { title: 'સુપ્રભાત' + (p.name ? ' ' + p.name : '') + '!', body: (done ? 'આજનું વજન થઈ ગયું. ' : '') + (kc ? 'આજનો ટાર્ગેટ ~' + kc + ' kcal અને 8,000+ steps.' : 'આજે 8,000+ steps નો ટાર્ગેટ રાખો.') };
  }
  if (wslot && slot === wslot && !done) return nag;
  if (slot === 10) return { title: 'આજની ટિપ (' + (tip.n + 1) + '/' + TIPS.length + ')', body: tip.text };
  if (near(ee)) return { title: 'ફાસ્ટિંગ શરૂ કરવાનો સમય', body: 'હવે 16 કલાક ફાસ્ટિંગ. પાણી, ગ્રીન ટી કે બ્લેક કૉફી ચાલે. કાલે ' + String(es).padStart(2, '0') + ':00 વાગ્યે ખાવાનું.' };
  if (near(es)) return { title: 'ફાસ્ટિંગ પૂરું! હેલ્ધી શરૂઆત કરો', body: 'આજે આ ટ્રાય કરો: ' + pick(MEALS) + '.' };
  if (left !== null && left > 0 && left <= 2 && (slot === 12 || slot === 18))
    return { title: 'ટાર્ગેટ નજીક છે!', body: (p.name ? p.name + ', ' : '') + 'ફક્ત ' + f1(left) + ' kg બાકી. આ અઠવાડિયે calories અને steps પર ધ્યાન — તમે કરી શકો છો.' };
  if (left !== null && left <= 0 && slot === 18)
    return { title: 'ગોલ પૂરો થયો! અભિનંદન!', body: 'હવે વજન જાળવી રાખો. એપમાં Maintain mode ચાલુ કરી શકો.' };
  if (r.water !== false && (slot === 12 || slot === 18)) {
    const wg = +st.waterGoal || 8, w = (today && today.water) || 0;
    if (w < wg * (slot === 12 ? 0.4 : 0.7))
      return { title: 'પાણી પીવાનો સમય 💧', body: 'આજે અત્યાર સુધી ' + w + ' / ' + wg + ' ગ્લાસ. હમણાં એક મોટો ગ્લાસ પી લો અને એપમાં + દબાવો.' };
  }
  if (slot === 22) {
    const fk = today && today.food && today.food.length ? today.food.reduce((t, f) => t + f.k * f.q, 0) : 0;
    return { title: 'સરસ દિવસ!', body: (fk ? 'આજે ~' + fmt(fk) + ' kcal ખાધું' + (kc ? ' (ટાર્ગેટ ' + kc + ')' : '') + '. ' : '') + 'હવે આરામ. 7–8 કલાકની ઊંઘ વજન ઘટાડવામાં મદદ કરે છે. કાલે સવારે વજન કરવાનું ભૂલતા નહીં.' };
  }
  if (slot === 16) return { title: 'નાસ્તાનો સમય? ઓછી calories નો વિકલ્પ', body: 'ટ્રાય કરો: ' + pick(SNACKS) + '.' };
  if (slot === 14 && kc) return { title: 'આજનો calories ટાર્ગેટ', body: (p.name ? p.name + ', ' : '') + 'આજે ~' + kc + ' kcal ની અંદર રહો. ' + pick(TIPS, 3) };
  return { title: 'ટિપ', body: pick(TIPS) };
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
    const daily = (await u.collection('daily').where('d', '>=', weekFrom).get()).docs.map(d => d.data());
    const today = daily.find(x => x.d === todayStr) || null;
    const msgs = [message(st, ws, today)];
    if (isSunday && slot === 20 && (st.remind || {}).weekly !== false) {
      const steps = (await u.collection('steps').where('d', '>=', weekFrom).get()).docs.map(d => d.data());
      const w = weekly(st, ws, steps, daily);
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
  } catch (e) { console.error(u.id.slice(0, 6), 'ERROR:', e.code || '', e.message); }
}
console.log('IST slot', slot, isSunday ? '(Sunday)' : '', '- notifications sent:', sent);
