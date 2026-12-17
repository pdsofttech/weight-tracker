// Sends a personal tip to everyone who turned reminders on.
// Run by GitHub Actions every 2 hours, 8 AM to 10 PM IST.
import admin from 'firebase-admin';
import { readFileSync, existsSync } from 'node:fs';

const SITE = 'https://myweighttraker.web.app';
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
const db = admin.firestore();

const TIPS = [
  'Roj ~500 kcal ochhu khao — week ma ~0.5 kg ochhu thay.',
  'Aaje 8,000–10,000 steps no target. Jamya pachi 10 minute chalo.',
  'Jamva pehla 1 glass paani pivo — pet jaldi bharay.',
  'Darek meal ma protein rakho: dal, paneer, tofu, chana, dahi.',
  'Bhookh lage to papaya, jamfal ke safarjan khao — 60–100 kcal.',
  'Samosa (~260 kcal) ni jagya e 2 dhokla (~150 kcal).',
  'Cold drink ni jagya e chaas ke lemon water (khaand vagar).',
  'Biscuit ni jagya e shekela chana ke makhana.',
  'Plate rule: ardhi plate shaak/salad, 1/4 dal-paneer, 1/4 roti-bhaat.',
  'Chaa ma khaand ochhi karo — 2 cup ma ~60 kcal bachshe.',
  'Tadka ma tel mapi ne nakho — 1 chamcha tel ~120 kcal.',
  'Dheme dheme jamo — pet bharayu che e 20 minute pachi khabar pade.',
  'Jamva pehla ek katori salad khao.',
  'Lift ni jagya e daadra vaparo.',
  'Raat nu jaman halku ane vehlu rakho.',
  'Kantalo aave to 10 minute chalo, pachi nakki karo ke bhookh che ke nahi.'
];
const SNACKS = ['papaya 1 cup (~60 kcal)', 'jamfal (~60 kcal)', 'chaas (~40 kcal)', 'shekela makhana 25 g (~90 kcal)', 'fangavela mag salad (~100 kcal)', 'kakdi-tameta salad (~40 kcal)', 'shekela chana 30 g (~110 kcal)'];
const MEALS = ['mag nu chilla + dahi', 'dal + 2 phulka + shaak + salad', 'idli + sambhar', 'paneer bhurji + jowar roti', 'mixed veg soup + fangavela mag', 'tofu-shaak + brown rice (ardhi katori)'];

// IST time, rounded to the nearest 2-hour slot (8, 10 ... 22)
const ist = new Date(Date.now() + 5.5 * 3600e3);
const hNow = ist.getUTCHours() + ist.getUTCMinutes() / 60;
const slot = Math.min(22, Math.max(8, 8 + 2 * Math.round((hNow - 8) / 2)));
const day = Math.floor(ist / 864e5);
const todayStr = ist.toISOString().slice(0, 10);
const pick = (arr, k = 0) => arr[(day * 8 + slot + k) % arr.length];
const f1 = n => (Math.round(n * 10) / 10).toFixed(1);

function kcal(p, w) {
  if (!(p.height && p.age && w)) return null;
  const bmr = 10 * w + 6.25 * p.height - 5 * p.age + (p.sex === 'f' ? -161 : 5);
  return Math.round(Math.max(p.sex === 'f' ? 1200 : 1500, bmr * (+p.act || 1.2) - 500));
}

function message(st, ws) {
  const p = st.profile || {}, g = st.goal || {};
  const cur = ws.length ? ws[ws.length - 1] : null;
  const name = p.name ? p.name + ', ' : '';
  const left = cur && g.target && (g.mode || 'lose') === 'lose' ? cur.w - g.target : null;
  const kc = kcal(p, cur && cur.w);
  const es = +(((st.fast && st.fast.start) || '12:00').split(':')[0]);
  const ee = (es + 8) % 24;
  const near = s => Math.abs(slot - s) < 1.01;

  if (slot === 8) {
    const done = cur && cur.t.slice(0, 10) === todayStr;
    return done
      ? { title: 'Subh savar ' + name.replace(/, $/, '') + '!', body: 'Aaje weight thai gayu. ' + (kc ? 'Aaje no target ~' + kc + ' kcal ane 8,000+ steps.' : 'Aaje 8,000+ steps no target rakho.') }
      : { title: 'Subh savar! Aaje weight karyu?', body: 'Khali pet weight kari ne app ma nakho.' + (left > 0 ? ' Goal sudhi ' + f1(left) + ' kg baaki.' : '') };
  }
  if (near(ee)) return { title: 'Fasting sharu karvano samay', body: 'Have 16 kalak fasting. Paani, green tea ke black coffee chale. Kale ' + String(es).padStart(2, '0') + ':00 vage khavanu.' };
  if (near(es)) return { title: 'Fasting puru! Healthy sharuaat karo', body: 'Aaje aa try karo: ' + pick(MEALS) + '.' };
  if (left !== null && left > 0 && left <= 2 && (slot === 12 || slot === 18))
    return { title: 'Target najik che!', body: name + 'fakt ' + f1(left) + ' kg baaki. Aa week calorie ane steps par dhyan — tame kari shako cho.' };
  if (left !== null && left <= 0 && slot === 18)
    return { title: 'Goal pahonchi gaya!', body: 'Have weight maintain karo. App ma Maintain mode chalu kari shako.' };
  if (slot === 22) return { title: 'Saras divas!', body: 'Have oongh. 7–8 kalak ni oongh weight loss ma madad kare. Kale savare weight karvanu bhulta nahi.' };
  if (slot === 16) return { title: 'Snack time? Ochhi calorie no option', body: 'Try karo: ' + pick(SNACKS) + '.' };
  if (slot === 14 && kc) return { title: 'Aaje no calorie target', body: name + 'aaje ~' + kc + ' kcal ni andar raho. ' + pick(TIPS, 3) };
  return { title: 'Aaj ni tip', body: pick(TIPS) };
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
    const m = message(st, ws);
    const res = await admin.messaging().sendEachForMulticast({
      tokens: push.tokens,
      notification: m,
      webpush: { notification: { icon: SITE + '/icon.svg' }, fcmOptions: { link: SITE } }
    });
    sent += res.successCount;
    res.responses.forEach((r, i) => { if (!r.success) console.error(u.id.slice(0, 6), 'SEND ERROR:', r.error && r.error.code, r.error && r.error.message); });
    const bad = push.tokens.filter((t, i) => !res.responses[i].success && /not-registered|invalid-registration|invalid-argument/.test((res.responses[i].error || {}).code || ''));
    if (bad.length) await pushRef.update({ tokens: admin.firestore.FieldValue.arrayRemove(...bad) });
  } catch (e) { console.error(u.id.slice(0, 6), 'ERROR:', e.code || '', e.message); }
}
console.log('IST slot', slot, '- notifications sent:', sent);
