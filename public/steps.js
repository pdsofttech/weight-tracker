// Steps tab: daily step log, analysis, charts and motivation (Gujarati).
(function () {
  if (typeof document === 'undefined') return;
  var DAY = 864e5, ctx = null, view = 7, editDate = null;
  var $ = function (i) { return document.getElementById(i); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var dstr = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var pd = function (s) { var a = s.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]); };
  var fmt = function (n) { return Math.round(n).toLocaleString('en-IN'); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var addD = function (d, k) { var x = new Date(d); x.setDate(x.getDate() + k); return x; };

  var TIPS = [
    'ફોન પર વાત કરતી વખતે ઊભા થઈને ચાલતાં ચાલતાં વાત કરો.',
    'જમ્યા પછી 10–15 મિનિટ ચાલો — 1,000–1,500 steps સહેલાઈથી થાય.',
    'લિફ્ટને બદલે દાદરા વાપરો.',
    'નજીકની દુકાને વાહનને બદલે ચાલીને જાઓ.',
    'દર કલાકે 5 મિનિટ ઊભા થઈને આંટો મારો — દિવસમાં 3,000 steps વધે.',
    'ગાડી થોડી દૂર પાર્ક કરો અને બાકીનું ચાલો.',
    'સવારે 20 મિનિટ walk — આખા દિવસનો ત્રીજો ભાગ પૂરો.',
    'ગમતું ગીત કે podcast સાંભળતાં ચાલો — સમય ખબર નહીં પડે.',
    'મિત્ર કે પરિવાર સાથે સાંજે walk નો સમય નક્કી કરો.',
    'TV જોતી વખતે જાહેરાત આવે ત્યારે ઘરમાં આંટો મારો.',
    'દર અઠવાડિયે ફક્ત 500–1,000 steps વધારો — ધીમું પણ પાકું.',
    'રવિવારે બગીચામાં લાંબી walk નો પ્લાન રાખો.'
  ];

  var css = '#v-steps .stin{display:flex;gap:8px;align-items:center;margin-top:8px}#v-steps .stin>*{margin:0}' +
    '#v-steps .stin input{flex:1;width:auto;height:48px;min-height:48px;font:700 20px/1.2 Manrope,Inter,sans-serif;text-align:center;background:var(--tint);border:1.5px solid transparent;color:var(--hero2);border-radius:12px}' +
    '#v-steps .stin input[type=date]{font:600 13px Inter,sans-serif;flex:0 0 36%;padding:0 6px;color:var(--ink);background:var(--soft)}' +
    '#v-steps .stin input:focus{border-color:var(--hero);background:var(--card)}#v-steps .stin button{flex:none;height:48px;min-height:48px;border-radius:12px;padding:0 16px}' +
    '.sring{display:flex;gap:16px;align-items:center}.sring .ringb{width:96px;height:96px}.sring .ringb svg{width:96px;height:96px}.sring .ringb span{font-size:20px}' +
    '.sbig{font:800 30px Manrope,Inter,sans-serif}.sbig small{font-size:14px;color:var(--mute);font-weight:600}' +
    '.sperf{display:inline-block;margin-top:6px;font-size:13px;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--tint);color:var(--hero)}.sperf.lo{background:#fff4e5;color:#b45309}' +
    '.sgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}.sgrid .st .num{font-size:20px}' +
    '#schart{width:100%;height:220px;display:block;margin-top:8px}#schart text{font:11px Inter,sans-serif;fill:var(--mute)}' +
    '.mot{list-style:none;margin:8px 0 0;padding:0}.mot li{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--line);line-height:1.5}.mot li:last-child{border:0}.mot .ic{font-size:20px;flex:none}' +
    '.chal{margin-top:4px;border-radius:14px;padding:16px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff}.chal b{display:block;font:800 22px Manrope,Inter,sans-serif;margin:4px 0}' +
    '.sbad{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,130px),1fr));gap:8px;margin-top:10px}' +
    '.sbad div{border-radius:12px;padding:12px;background:var(--soft);color:var(--mute);font-size:13px}.sbad div b{display:block;font:800 15px Manrope,Inter,\'Hind Vadodara\',sans-serif}' +
    '.sbad div.on{background:linear-gradient(135deg,var(--hero),var(--hero2));color:#fff}' +
    '.slist{list-style:none;margin:0;padding:0}.slist li{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--line)}' +
    '.slist b{font:800 17px Manrope,Inter,sans-serif}.slist .acts{display:flex;gap:6px}.slist button{min-height:36px;padding:0 12px;font-size:13px}';

  function built() {
    var sec = $('v-steps'); if (!sec || $('sform')) return !!sec;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    sec.innerHTML =
      '<form class="card" id="sform" style="margin-top:20px"><h2>આજના steps</h2><div class="sub" id="sfsub">ફોન કે ઘડિયાળમાંથી આજના steps જોઈને લખો.</div>' +
      '<div class="stin"><input type="date" id="sdate" aria-label="તારીખ"><input type="number" id="sval" min="0" max="100000" inputmode="numeric" placeholder="0" aria-label="Steps" required><button type="submit" id="ssave">Save</button></div></form>' +
      '<div class="card" id="stoday"></div>' +
      '<div class="card" id="scarry"></div>' +
      '<div class="card"><h2>વિશ્લેષણ</h2><div class="sub" id="sansub"></div><div class="sgrid" id="san"></div></div>' +
      '<div class="card"><h2>Steps ગ્રાફ</h2><div class="rng" id="srng" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button type="button" data-v="7" aria-pressed="true">7 દિવસ</button><button type="button" data-v="30" aria-pressed="false">30 દિવસ</button><button type="button" data-v="w" aria-pressed="false">12 અઠવાડિયાં</button></div><div class="sub" id="schsub"></div><svg id="schart" role="img" aria-label="Steps chart"></svg></div>' +
      '<div class="card"><h2>મોટિવેશન</h2><div id="schal"></div><ul class="mot" id="smot"></ul></div>' +
      '<div class="card"><h2>Steps બેજ</h2><div class="sub" id="sbsum"></div><div class="sbad" id="sbad"></div></div>' +
      '<div class="card"><h2>Steps target</h2><div class="sub">રોજ કેટલા steps ચાલવાનો ગોલ?</div><div class="stin"><input type="number" id="sgoal" min="1000" max="50000" step="500" inputmode="numeric" aria-label="Daily steps goal"><button type="button" id="sgsave" class="ghost">Save</button></div></div>' +
      '<div class="card"><h2>બધી entries</h2><ul class="slist" id="slist"></ul></div>';
    $('sdate').value = dstr(new Date());
    $('sform').addEventListener('submit', function (e) {
      e.preventDefault(); var n = Math.round(+$('sval').value), d = $('sdate').value || dstr(new Date());
      if (!(n >= 0) || !ctx) return;
      ctx.save({ id: d, d: d, n: n }); editDate = null; $('sval').value = ''; $('sval').blur(); $('ssave').textContent = 'Save'; $('sdate').value = dstr(new Date());
      ctx.flash(fmt(n) + ' steps સેવ થયા 👍');
    });
    $('sdate').addEventListener('change', function () { var x = find($('sdate').value); $('sval').value = x ? x.n : ''; $('ssave').textContent = x ? 'Update' : 'Save'; });
    $('srng').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; view = b.dataset.v === 'w' ? 'w' : +b.dataset.v; Array.prototype.forEach.call($('srng').children, function (x) { x.setAttribute('aria-pressed', x === b); }); chart(); });
    $('sgsave').addEventListener('click', function () { var g = Math.round(+$('sgoal').value); if (g >= 1000 && ctx) { ctx.setGoal(g); ctx.flash('નવો target: ' + fmt(g) + ' steps'); } });
    $('slist').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !ctx) return;
      if (b.dataset.ed) { var x = find(b.dataset.ed); $('sdate').value = x.d; $('sval').value = x.n; $('ssave').textContent = 'Update'; window.scrollTo(0, 0); $('sval').focus(); }
      if (b.dataset.del) { ctx.del(b.dataset.del); ctx.flash('Entry delete થઈ'); }
    });
    new ResizeObserver(function () { chart(); }).observe($('schart'));
    return true;
  }
  function find(d) { return ctx && ctx.steps.filter(function (x) { return x.d === d; })[0]; }
  function goal() { return (ctx && +ctx.settings.stepGoal) || 10000; }
  function nOn(d) { var x = find(dstr(d)); return x ? x.n : null; }
  function sumRange(from, days) { var t = 0, c = 0; for (var i = 0; i < days; i++) { var v = nOn(addD(from, i)); if (v != null) { t += v; c++; } } return { t: t, c: c, avg: c ? t / c : 0 }; }
  function kcalOf(n) {
    var p = ctx.settings.profile || {}, h = +p.height, w = ctx.cur ? ctx.cur.w : null; if (!(h && w)) return null;
    return 0.5 * w * (n * h * (p.sex === 'f' ? 0.413 : 0.415) / 100 / 1000);
  }
  // Carry forward: a missed day's shortfall is added to the next day's target; resets on the 1st of every month.
  var memo = {};
  function plan(d) {
    var key = dstr(d); if (memo[key]) return memo[key];
    var g = goal(), first = null; ctx.steps.forEach(function (x) { if (!first || x.d < first) first = x.d; });
    var ms = new Date(d.getFullYear(), d.getMonth(), 1), st = first && pd(first) > ms ? pd(first) : ms, carry = 0, todayK = dstr(new Date()), r = null;
    for (var c = new Date(st); c <= d; c = addD(c, 1)) {
      var k = dstr(c), n = nOn(c), tgt = g + carry, live = k === todayK, out = live ? 0 : Math.max(0, tgt - (n || 0));
      r = { base: g, carryIn: carry, tgt: tgt, n: n, met: (n || 0) >= tgt, short: out, live: live, before: !first || k < first };
      if (!memo[k]) memo[k] = r;
      carry = out;
    }
    if (!r || dstr(d) !== key) r = { base: g, carryIn: 0, tgt: g, n: nOn(d), met: (nOn(d) || 0) >= g, short: 0, live: key === todayK, before: true };
    memo[key] = r; return r;
  }
  function streak() { var d = new Date(), g = goal(); if ((nOn(d) || 0) < g) d = addD(d, -1); var k = 0; while ((nOn(d) || 0) >= g) { k++; d = addD(d, -1); } return k; }

  function render() {
    if (!ctx || !built()) return;
    memo = {};
    var g0 = goal(), today = new Date(), tp = plan(today), g = tp.tgt, tn = nOn(today), C = 263.9;
    if (document.activeElement !== $('sgoal')) $('sgoal').value = g0;
    // today ring
    var pc = Math.min(100, (tn || 0) / g * 100), left = Math.max(0, g - (tn || 0)), kc = kcalOf(tn || 0);
    $('stoday').innerHTML = '<div class="sring"><div class="ringb"><svg viewBox="0 0 96 96"><circle class="rb" cx="48" cy="48" r="42"/><circle class="rf" cx="48" cy="48" r="42" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - pc / 100)) + '"/></svg><span>' + Math.round(pc) + '%</span></div>' +
      '<div><div class="sub">આજે' + (tp.carryIn ? ' · target ' + fmt(g0) + ' + <b style="color:#d97706">' + fmt(tp.carryIn) + ' carry</b>' : '') + '</div><div class="sbig">' + (tn == null ? '—' : fmt(tn)) + ' <small>/ ' + fmt(g) + '</small></div>' +
      '<div class="sub">' + (tn == null ? 'હજુ આજની entry નથી.' : left ? 'હજુ ' + fmt(left) + ' બાકી · ~' + Math.ceil(left / 100) + ' મિનિટ ચાલો' : 'આજનો target પૂરો! 🎉') + (kc ? ' · ' + Math.round(kc) + ' kcal' : '') + '</div></div></div>';
    // analysis
    var w0 = addD(today, -6), w1 = sumRange(w0, 7), wp = sumRange(addD(today, -13), 7);
    var met = 0; for (var i = 0; i < 7; i++) if (plan(addD(w0, i)).met) met++;
    var ms = new Date(today.getFullYear(), today.getMonth(), 1), md = today.getDate(), m = sumRange(ms, md);
    var best = null; ctx.steps.forEach(function (x) { if (!best || x.n > best.n) best = x; });
    var chg = wp.c && w1.c ? (w1.avg - wp.avg) / wp.avg * 100 : null, ratio = w1.c ? w1.avg / g0 : 0;
    var perf = !w1.c ? '' : ratio >= 1 ? 'ઉત્તમ 🔥 target કરતાં વધુ' : ratio >= .8 ? 'સારું 👍 target ની નજીક' : ratio >= .6 ? 'ઠીક છે — થોડું વધારો' : 'શરૂઆત છે — ધીમે ધીમે વધારો';
    $('sansub').innerHTML = w1.c ? 'છેલ્લા 7 દિવસનું પરફોર્મન્સ: <span class="sperf' + (ratio < .8 ? ' lo' : '') + '">' + perf + '</span>' : 'થોડા દિવસની entries પછી વિશ્લેષણ દેખાશે.';
    var wk = kcalOf(w1.t);
    var A = [['7 દિવસ સરેરાશ', w1.c ? fmt(w1.avg) : '—'], ['Target પૂરો', met + ' / 7 દિવસ'],
      ['ગયા અઠવાડિયા કરતાં', chg == null ? '—' : (chg >= 0 ? '+' : '−') + Math.abs(chg).toFixed(0) + '%'], ['Streak', streak() + ' દિવસ'],
      ['આ મહિને કુલ', fmt(m.t)], ['આ મહિને સરેરાશ', m.c ? fmt(m.avg) : '—'],
      ['સૌથી વધુ' + (best ? ' (' + pd(best.d).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) + ')' : ''), best ? fmt(best.n) : '—'],
      ['7 દિવસમાં બળી', wk != null ? fmt(wk) + ' kcal' : '—']];
    $('san').innerHTML = A.map(function (a) { return '<div class="st"><div class="sub">' + a[0] + '</div><div class="num">' + esc(a[1]) + '</div></div>'; }).join('');
    carryCard(today, tp, g0);
    motivate(g, tn, w1, met, ratio, wk, g0);
    badges(g0);
    var L = ctx.steps.slice().sort(function (a, b) { return a.d < b.d ? 1 : -1; }).slice(0, 30);
    $('slist').innerHTML = L.length ? L.map(function (x) { return '<li><div><b>' + fmt(x.n) + '</b> <span class="sub">' + pd(x.d).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) + (function () { var q = plan(pd(x.d)); return (q.met ? ' · ✅' : '') + (q.carryIn ? ' · target ' + fmt(q.tgt) : '') + (q.short ? ' · <span style="color:#d97706;font-weight:700">⏩ ' + fmt(q.short) + ' carry</span>' : ''); })() + '</span></div><div class="acts"><button type="button" class="ghost" data-ed="' + x.d + '">Edit</button><button type="button" class="ghost" data-del="' + x.d + '">Delete</button></div></li>'; }).join('') : '<li class="sub">હજુ કોઈ entry નથી.</li>';
    chart();
  }

  function motivate(g, tn, w1, met, ratio, wk, g0) {
    var ch = w1.c ? Math.min(g0, Math.max(3000, Math.round((w1.avg + 1000) / 500) * 500)) : Math.min(g0, 6000);
    $('schal').innerHTML = '<div class="chal"><span style="font-size:13px;font-weight:700;opacity:.9">આ અઠવાડિયાની ચેલેન્જ</span><b>રોજ ' + fmt(ch) + ' steps</b><span style="font-size:14px">' +
      (!w1.c ? 'નાની શરૂઆત — પછી દર અઠવાડિયે થોડું વધારીશું.' : w1.avg >= g0 ? 'સરેરાશ ' + fmt(w1.avg) + ' — તમે target થી ઉપર છો! તૈયાર હો તો target ' + fmt(g0 + 1000) + ' કરી જુઓ.' : 'તમારી સરેરાશ ' + fmt(w1.avg) + ' છે — ફક્ત ' + fmt(Math.max(0, ch - w1.avg)) + ' વધારે.') + '</span></div>';
    var M = [];
    if (tn == null) M.push(['📝', 'આજના steps લખવાનું ભૂલતા નહીં — રોજ લખવાથી જ પ્રગતિ દેખાય છે.']);
    else if (tn < g) { var r = g - tn; M.push(['🚶', 'આજે હજુ ' + fmt(r) + ' steps — જમ્યા પછી ' + Math.ceil(r / 100) + ' મિનિટની walk થી પૂરું થઈ જશે.']); }
    else M.push(['🏆', 'આજનો target પૂરો! કાલે પણ આ જ જોશ રાખો.']);
    var s = streak(); if (s >= 2) M.push(['🔥', s + ' દિવસથી સતત target પૂરો — streak તૂટવા ન દેતા!']);
    if (w1.c && met < 7) M.push(['📅', 'આ અઠવાડિયે ' + met + '/7 દિવસ target પૂરો. આગળ ' + Math.min(7, met + 2) + '/7 નો પ્રયત્ન કરો.']);
    if (wk != null && wk > 0) M.push(['🔥', 'છેલ્લા 7 દિવસમાં ચાલીને ' + fmt(wk) + ' kcal બાળી ≈ ' + Math.round(wk / 7.7) + ' ગ્રામ ચરબી.']);
    if (w1.c && ratio < 0.8) M.push(['💡', 'સીધું ' + fmt(g0) + ' નહીં — દર અઠવાડિયે 1,000 વધારો. 4–6 અઠવાડિયામાં target સહેલો લાગશે.']);
    var dn = Math.floor(Date.now() / DAY);
    for (var i = 0; i < 2; i++) M.push(['✨', TIPS[(dn * 3 + i * 5) % TIPS.length]]);
    $('smot').innerHTML = M.map(function (x) { return '<li><span class="ic">' + x[0] + '</span><span>' + esc(x[1]) + '</span></li>'; }).join('');
  }

  function carryCard(today, tp, g0) {
    var ms = new Date(today.getFullYear(), today.getMonth(), 1), tot = 0;
    for (var c2 = new Date(ms); c2 < today; c2 = addD(c2, 1)) { var q2 = plan(c2); if (!q2.before && !q2.live && !q2.met) tot++; }
    var nm = new Date(today.getFullYear(), today.getMonth() + 1, 1).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
    $('scarry').innerHTML = '<h2>Carry forward ⏩</h2><div class="sub">ચૂકી ગયેલા steps બીજા દિવસના target માં ઉમેરાય છે. દર મહિનાની 1 તારીખે ફરી ' + fmt(g0) + ' થી શરૂ.</div>' +
      '<div class="sgrid"><div class="st" style="' + (tp.carryIn ? 'background:#fff4e5' : '') + '"><div class="sub">આજે ઉમેરાયેલ carry</div><div class="num" style="' + (tp.carryIn ? 'color:#d97706' : '') + '">' + (tp.carryIn ? '+' + fmt(tp.carryIn) : '0') + '</div></div>' +
      '<div class="st"><div class="sub">આજનો કુલ target</div><div class="num">' + fmt(tp.tgt) + '</div></div>' +
      '<div class="st"><div class="sub">આ મહિને target ચૂક્યા</div><div class="num">' + tot + ' દિવસ</div></div>' +
      '<div class="st"><div class="sub">Reset</div><div class="num">' + nm + '</div></div></div>' +
      (tp.carryIn ? '<p class="sub" style="margin-bottom:0">આજે ' + fmt(tp.tgt) + ' પૂરા કરશો તો carry શૂન્ય થઈ જશે. નહીં તો બાકી રહેલા steps કાલના target માં જશે.</p>' : '<p class="sub" style="margin-bottom:0">હાલ કોઈ carry બાકી નથી — સરસ! 👏</p>');
  }

  function badges(g) {
    var S = ctx.steps, mx = 0, tot = 0; S.forEach(function (x) { mx = Math.max(mx, x.n); tot += x.n; });
    var bestWeek = 0, bestMonth = 0, mm = {};
    S.forEach(function (x) { var t = 0, d = pd(x.d); for (var i = 0; i < 7; i++) t += nOn(addD(d, -i)) || 0; bestWeek = Math.max(bestWeek, t); var k = x.d.slice(0, 7); mm[k] = (mm[k] || 0) + x.n; });
    for (var k in mm) bestMonth = Math.max(bestMonth, mm[k]);
    var maxStreak = 0; S.forEach(function (x) { var d = pd(x.d), k2 = 0; while ((nOn(d) || 0) >= g) { k2++; d = addD(d, -1); } maxStreak = Math.max(maxStreak, k2); });
    var B = [['પહેલું પગલું', 'પહેલી entry', S.length > 0], ['5K દિવસ', 'એક દિવસમાં 5,000', mx >= 5000], ['10K દિવસ', 'એક દિવસમાં 10,000', mx >= 10000], ['15K દિવસ', 'એક દિવસમાં 15,000', mx >= 15000],
      ['3 દિવસ streak', 'સતત 3 દિવસ target', maxStreak >= 3], ['7 દિવસ streak', 'આખું અઠવાડિયું', maxStreak >= 7], ['50K અઠવાડિયું', '7 દિવસમાં 50,000', bestWeek >= 50000], ['70K અઠવાડિયું', '7 દિવસમાં 70,000', bestWeek >= 70000],
      ['2 લાખ મહિનો', 'એક મહિનામાં 2,00,000', bestMonth >= 200000], ['3 લાખ મહિનો', 'એક મહિનામાં 3,00,000', bestMonth >= 300000], ['10 લાખ club', 'કુલ 10,00,000 steps', tot >= 1000000]];
    $('sbsum').textContent = B.filter(function (b) { return b[2]; }).length + ' / ' + B.length + ' મેળવ્યા · કુલ ' + fmt(tot) + ' steps';
    $('sbad').innerHTML = B.map(function (b) { return '<div class="' + (b[2] ? 'on' : '') + '"><b>' + b[0] + '</b>' + b[1] + '</div>'; }).join('');
  }

  function chart() {
    var svg = $('schart'); if (!svg || !ctx || $('v-steps').hidden) return;
    var W = svg.clientWidth || 360, H = 220, g = goal(), today = new Date(), bars = [];
    if (view === 'w') {
      for (var i = 11; i >= 0; i--) { var st = addD(today, -i * 7 - 6), r = sumRange(st, 7); bars.push({ v: r.c ? r.avg : 0, l: i % 3 === 0 ? addD(st, 6).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : '' }); }
      $('schsub').textContent = 'દરેક અઠવાડિયાની રોજની સરેરાશ';
    } else {
      for (var j = view - 1; j >= 0; j--) { var d = addD(today, -j), v = nOn(d), q = plan(d); bars.push({ v: v || 0, t: q.tgt, met: q.met, l: view === 7 ? d.toLocaleDateString(undefined, { weekday: 'short' }) : (j % 5 === 0 ? d.getDate() + '' : '') }); }
      $('schsub').textContent = 'નારંગી = target પૂરો · ગ્રે = બાકી · તૂટક લાઇન = ' + fmt(g) + ' · નાની જાંબલી લાઇન = carry સાથેનો target';
    }
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var L = 36, R = 8, T = 12, B = 24, raw = Math.max(g * 1.1, Math.max.apply(null, bars.map(function (b) { return Math.max(b.v, b.t || 0); })) * 1.05), stp = [500, 1000, 2000, 2500, 4000, 5000, 10000].filter(function (x) { return x * 4 >= raw; })[0] || Math.ceil(raw / 40000) * 10000, mx = stp * 4;
    var Y = function (v) { return T + (1 - v / mx) * (H - T - B); }, bw = (W - L - R) / bars.length, o = '';
    for (var k = 0; k <= 4; k++) { var v = mx * k / 4, y = Y(v); o += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" stroke="var(--line)"/><text x="' + (L - 4) + '" y="' + (y + 4) + '" text-anchor="end">' + (v >= 1000 ? (v % 1000 ? (v / 1000).toFixed(1) : v / 1000) + 'k' : Math.round(v)) + '</text>'; }
    bars.forEach(function (b, i) {
      var x = L + i * bw + bw * 0.15, w = bw * 0.7, y = Y(b.v);
      if (b.v > 0) o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (H - B - y) + '" rx="' + Math.min(6, w / 2) + '" fill="' + ((b.met != null ? b.met : b.v >= g) ? 'var(--hero)' : '#cbd5e1') + '"/>';
      if (b.t && b.t > g) { var ty = Y(b.t); o += '<line x1="' + (x - 1) + '" x2="' + (x + w + 1) + '" y1="' + ty + '" y2="' + ty + '" stroke="#4338ca" stroke-width="2.5" stroke-linecap="round"/>'; }
      if (b.l) o += '<text x="' + (x + w / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(b.l) + '</text>';
    });
    var gy = Y(g); o += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + gy + '" y2="' + gy + '" stroke="var(--acc)" stroke-width="2" stroke-dasharray="6 5"/>';
    svg.innerHTML = o;
  }

  self.STEPS = { render: function (c) { ctx = c; render(); }, chart: chart };
})();
