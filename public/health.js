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
  var FOODS = null, FL = null;
  function foods() {
    var lang = self.I18N.lang;
    if (FOODS && FL === lang) return FOODS;
    var gu = (self.GU && self.GU.foods) || [], home = self.GU && self.GU.home, names = {};
    FOODS = gu.map(function (f) { var m = /≈\s*(\d+)/.exec(f[1]); names[f[0]] = 1; return { n: f[0], u: f[1].split('≈')[0].trim(), k: m ? +m[1] : f[2] }; });
    MEALS.forEach(function (m, i) { var n = home ? home[i][0] : m[0], u = home ? home[i][1] : m[1]; if (!names[n]) FOODS.push({ n: n, u: u, k: m[2] }); });
    FOODS.sort(function (a, b) { return a.n.localeCompare(b.n, lang); });
    FL = lang; return FOODS;
  }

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
      '<div class="mform"><div><label for="hmd" data-t="date"></label><input id="hmd" type="date"></div><div><label for="hmw"><span data-t="hWaist"></span> (cm)</label><input id="hmw" type="number" step="0.5" min="40" max="200" inputmode="decimal"></div>' +
      '<div><label for="hmb"><span data-t="hBelly"></span> (cm)</label><input id="hmb" type="number" step="0.5" min="40" max="200" inputmode="decimal"></div><div><label for="hmh"><span data-t="hHip"></span> (cm)</label><input id="hmh" type="number" step="0.5" min="40" max="200" inputmode="decimal"></div></div>' +
      '<button type="submit" style="margin-top:12px" data-t="hMeasSave"></button>' +
      '<div id="hmsum"></div><svg id="hmchart" role="img" data-ta="hMeasChart"></svg><ul class="mlist" id="hmlist"></ul></form>';

    self.I18N.statics(home); self.I18N.statics(prog);
    $('hmd').value = dstr(new Date());
    home.addEventListener('click', onHomeClick);
    $('hfq').addEventListener('input', function () { fq = $('hfq').value.trim(); listFoods(); });
    $('hfcadd').addEventListener('click', function () {
      var n = $('hfcn').value.trim(), k = Math.round(+$('hfck').value);
      if (!n || !(k > 0)) { ctx.flash(T('hNeedNameKcal')); return; }
      addFood({ n: n, u: T('hCustom'), k: k }); $('hfcn').value = ''; $('hfck').value = '';
    });
    $('hslsave').addEventListener('click', function () { var h = +$('hslv').value; if (!(h > 0 && h <= 16)) return; setSleep(h); $('hslv').value = ''; $('hslv').blur(); });
    $('hmform').addEventListener('submit', function (e) {
      e.preventDefault();
      var d = $('hmd').value || dstr(new Date()), v = function (id) { var x = +$(id).value; return x > 0 ? Math.round(x * 10) / 10 : null; };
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
      if (ex) ex.q = Math.round((ex.q + 1) * 2) / 2; else x.food.push({ n: f.n, u: f.u, k: f.k, q: 1 });
    });
    ctx.flash(T('hAdded', f.n, f.k));
  }
  function setSleep(h) { upd(function (x) { x.sleep = Math.round(h * 2) / 2; }); ctx.flash(T('hSleepSaved', f1(h))); }

  function onHomeClick(e) {
    var b = e.target.closest('button'); if (!b || !ctx) return;
    if (b.dataset.w) { var dlt = +b.dataset.w; upd(function (x) { x.water = Math.max(0, (x.water || 0) + dlt); }); if (dlt > 0) { var n = ((day(new Date()) || {}).water || 0); if (n === wGoal()) ctx.flash(T('hWaterGoalDone')); } }
    if (b.dataset.wg) { ctx.setSettings({ waterGoal: +b.dataset.wg }); }
    if (b.id === 'hfadd') { var p = $('hfpanel'); p.hidden = !p.hidden; b.textContent = p.hidden ? T('hFoodAdd') : T('hClose'); if (!p.hidden) { listFoods(); $('hfq').focus(); } }
    if (b.dataset.fa != null) { addFood(foods()[+b.dataset.fa]); }
    if (b.dataset.fq != null) {
      var i = +b.dataset.fq, dq = +b.dataset.d;
      upd(function (x) { var f = x.food && x.food[i]; if (!f) return; f.q = Math.round((f.q + dq) * 2) / 2; if (f.q <= 0) x.food.splice(i, 1); });
    }
    if (b.dataset.sl) setSleep(+b.dataset.sl);
  }

  function listFoods() {
    var q = fq.toLowerCase(), L = foods().map(function (f, i) { return [f, i]; }).filter(function (p) { return !q || p[0].n.toLowerCase().indexOf(q) >= 0; }).slice(0, 60);
    $('hflist').innerHTML = L.length ? L.map(function (p) { var f = p[0]; return '<li><div><b>' + esc(f.n) + '</b><div class="sub">' + esc(f.u) + ' · ' + f.k + ' kcal</div></div><button type="button" data-fa="' + p[1] + '" aria-label="' + esc(T('hAdd') + ' ' + f.n) + '">+</button></li>'; }).join('')
      : '<li class="sub">' + T('hNoMatch') + '</li>';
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
    var tgt = ctx.kcalTarget, tot = foodTotal(td), pc = tgt ? Math.min(100, tot / tgt * 100) : 0;
    $('hfsum').innerHTML = '<div class="wbig">' + fmt(tot) + ' <small>' + (tgt ? '/ ' + fmt(tgt) + ' kcal' : 'kcal') + '</small></div>' +
      (tgt ? '<div class="hbar"><i class="' + (tot > tgt ? 'over' : '') + '" style="width:' + pc + '%"></i></div><div class="sub">' + (tot > tgt ? T('hOver', fmt(tot - tgt)) : T('hKcalLeft', fmt(tgt - tot))) + '</div>'
        : '<div class="sub">' + T('hNeedProfile') + '</div>');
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
      out.push('<div class="st"><div class="sub">' + p[1] + '</div><div class="num">' + f1(b) + ' <small style="font-size:13px">cm</small></div><div class="sub ' + (L.length < 2 ? '' : b - a <= 0 ? 'dn' : 'up') + '">' + (L.length > 1 ? T('hFromStart', sg(b - a)) : T('hFirstMeas')) + '</div></div>');
    });
    $('hmsum').innerHTML = out.length ? '<div class="rep">' + out.join('') + '</div>' : '<p class="sub" style="margin:12px 0 0">' + T('hMeasEmpty') + '</p>';
    var R = M.slice().reverse().slice(0, 20);
    $('hmlist').innerHTML = R.map(function (m) { return '<li><div><b>' + esc(sd(pd(m.d))) + '</b> <span class="sub">' + parts.filter(function (p) { return m[p[0]]; }).map(function (p) { return p[1] + ' ' + f1(m[p[0]]); }).join(' · ') + '</span></div><div style="display:flex;gap:6px"><button type="button" class="ghost" data-med="' + m.d + '">' + T('edit') + '</button><button type="button" class="ghost" data-mdel="' + m.d + '">' + T('del') + '</button></div></li>'; }).join('');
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

  self.HEALTH = { render: function (c) { ctx = c; if (built()) render(); }, chart: mchart };
})();
