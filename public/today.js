// Home as a daily loop: a "Today" card (5 small rings, streak, week strip, one next step), a small celebration,
// tidy fold-open rows for the detail cards, and the shared look of cards / header. Loaded early by extra.js.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var li = function () { return Math.max(0, ['en', 'hi', 'gu'].indexOf((self.I18N && self.I18N.lang) || 'gu')); };
  var loc = function () { return ['en-IN', 'hi-IN', 'gu-IN'][li()]; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var dstr = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var back = function (n) { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() - n, 12); };
  var fmt = function (n) { return Math.round(n).toLocaleString('en-IN'); };
  var ctx = function () { return self.__xctx || null; };
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };

  var S = {
    today: ['Today', 'आज', 'આજે'], of: ['{0} of 5 done', '5 में से {0} पूरे', '5 માંથી {0} પૂરાં'],
    w: ['Weight', 'वज़न', 'વજન'], wa: ['Water', 'पानी', 'પાણી'], f: ['Food', 'खाना', 'ખોરાક'], s: ['Steps', 'Steps', 'Steps'], h: ['Habits', 'आदतें', 'ટેવો'],
    m0: ['Do any 3 and the day counts.', 'कोई भी 3 करें, दिन गिना जाएगा।', 'કોઈ પણ 3 કરો એટલે દિવસ ગણાશે.'], m1: ['Good start. {0} more and the day counts.', 'अच्छी शुरुआत। {0} और, फिर दिन गिना जाएगा।', 'સારી શરૂઆત. હજુ {0} કરો એટલે દિવસ ગણાશે.'],
    m3: ['Today counts! Go for all 5?', 'आज का दिन गिन लिया! पाँचों करें?', 'આજનો દિવસ ગણાઈ ગયો! પાંચેય પૂરાં કરશો?'], m5: ['A perfect day. See you tomorrow.', 'पूरा दिन शानदार। कल मिलते हैं।', 'આખો દિવસ સરસ ગયો. કાલે મળીએ.'],
    day: ['day streak', 'दिन लगातार', 'દિવસ સળંગ'], next: ['{0} days to your {1}-day mark', '{1} दिन पूरे होने में {0} दिन बाकी', '{1} દિવસ પૂરા થવામાં {0} દિવસ બાકી'], next1: ['1 day to your {1}-day mark', '{1} दिन पूरे होने में 1 दिन बाकी', '{1} દિવસ પૂરા થવામાં 1 દિવસ બાકી'],
    s0: ['Start your streak today', 'आज से सिलसिला शुरू करें', 'આજથી સિલસિલો શરૂ કરો'], frz: ['One missed day a week does not break it.', 'हफ़्ते में एक दिन छूटे तो भी सिलसिला नहीं टूटता।', 'અઠવાડિયે એક દિવસ ચૂકો તો પણ સિલસિલો નહીં તૂટે.'],
    nw: ['Log today’s weight', 'आज का वज़न लिखें', 'આજનું વજન લખો'], nwa: ['Drink a glass of water now', 'अभी एक गिलास पानी पिएँ', 'હમણાં એક ગ્લાસ પાણી પીઓ'], nf: ['Log what you ate', 'जो खाया वह लिखें', 'જે ખાધું એ લખો'],
    ns: ['{0} steps to go. Take a walk', '{0} steps बाकी। टहल आएँ', 'હજુ {0} steps. ચાલવા જાઓ'], nh: ['Tick today’s habits', 'आज की आदतों पर ✓ करें', 'આજની ટેવો પર ✓ કરો'], ok: ['Done', 'किया', 'પૂરું'],
    det: ['Details', 'विवरण', 'વિગતવાર'], jr: ['Your journey', 'आपका सफ़र', 'તમારી સફર'],
    ff: ['Food today', 'आज का खाना', 'આજનું ખાવાનું'], fw: ['Water', 'पानी', 'પાણી'], fg: ['Workout and yoga', 'वर्कआउट और योग', 'Workout અને યોગ'], fe: ['Exercise log', 'कसरत लिखें', 'કસરત લખો'], fs: ['Sleep', 'नींद', 'ઊંઘ'], fd: ['Diet plan', 'डाइट प्लान', 'ડાયટ પ્લાન'],
    gl: ['{0} of {1} glasses', '{1} में से {0} गिलास', '{1} માંથી {0} ગ્લાસ'], hr: ['{0} hours', '{0} घंटे', '{0} કલાક'], no: ['Not logged yet', 'अभी नहीं लिखा', 'હજુ લખ્યું નથી'], see: ['Today’s menu', 'आज का मेनू', 'આજનું મેનૂ'], seeg: ['Today’s plan', 'आज का प्लान', 'આજનો પ્લાન'],
    left: ['{0} kg to go', '{0} kg बाकी', 'હજુ {0} kg'], goal: ['Goal {0} kg', 'गोल {0} kg', 'ગોલ {0} kg'], c3: ['Today counts', 'आज का दिन गिना गया', 'આજનો દિવસ ગણાઈ ગયો'], c5: ['All 5 done!', 'पाँचों पूरे!', 'પાંચેય પૂરાં!'], cs: ['{0}-day streak', '{0} दिन लगातार', '{0} દિવસ સળંગ'], cok: ['Great', 'बढ़िया', 'સરસ'],
    n1T: ['Keep your {0}-day streak', '{0} दिन का सिलसिला बचाएँ', '{0} દિવસનો સિલસિલો બચાવો'], n1B: ['Just {0} more today: water, weight or a short walk.', 'आज बस {0} और: पानी, वज़न या थोड़ी सैर।', 'આજે ફક્ત {0} બાકી: પાણી, વજન કે થોડું ચાલવું.'], n2B: ['Two minutes is enough. Open the app and do any 3.', 'दो मिनट काफ़ी हैं। ऐप खोलें और कोई भी 3 करें।', 'બે મિનિટ પૂરતી છે. એપ ખોલો અને કોઈ પણ 3 કરો.']
  };
  function t(k) { var a = S[k], s = a[li()] || a[0], g = arguments; return s.replace(/\{(\d)\}/g, function (m, i) { return g[+i + 1]; }); }

  var IC = {
    w: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M7.5 10a6.4 6.4 0 0 1 9 0l-2.4 2.6h-4.2z"/><path d="M12 12.4l1.4-3"/>', wa: '<path d="M12 3s6.5 6.6 6.5 11.2a6.5 6.5 0 0 1-13 0C5.5 9.6 12 3 12 3z"/><path d="M9 15a3 3 0 0 0 2.5 2.7"/>',
    f: '<path d="M7 3v7M4.5 3v4.500a2.5 2.5 0 0 0 5 0V3M7 10v11M17 21v-7M17 14c-2 0-3-2-3-5s1.3-6 3-6z"/>', s: '<path d="M4 15.500l.6-7c1.2 1.2 2.7 1.2 3.9 0l3 3.500c1.5 1.7 3.5 2 5.5 2.4 1.9.4 3 1.5 3 3.600H5.500A1.5 1.5 0 0 1 4 16.500z"/><path d="M11 11.500l-1.5 1.400M13.2 13.200l-1.3 1.3"/>',
    h: '<path d="M9.5 6.500H20M9.5 12H20M9.5 17.500H20"/><path d="M3.5 6.500l1.2 1.200L7 5.300M3.5 12l1.2 1.200L7 10.800M3.5 17.500l1.2 1.200L7 16.3"/>', g: '<path d="M6.5 7v10M3.5 9.500v5M17.5 7v10M20.5 9.500v5M6.5 12h11"/>', e: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 1.500M9.5 2.500h5"/>',
    z: '<path d="M20 14.500A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.500z"/>', d: '<rect x="5" y="4.5" width="14" height="16" rx="2.5"/><path d="M9 3h6v3H9zM8.5 11h7M8.5 15h5"/>', fl: '<path d="M12 2.500c.6 3.3 5.7 5.7 5.7 11a5.7 5.7 0 0 1-11.4 0c0-2.3 1.1-3.9 2.3-5 .2 1.7.9 2.6 1.8 3 .1-3.6.4-6.3 1.6-9z"/>', ck: '<path d="M5 12.500l4.5 4.500L19 7.5"/>', ar: '<path d="M9 5l7 7-7 7"/>'
  };
  var svg = function (k, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>'; };
  var COL = { w: '#f97316', wa: '#0ea5e9', f: '#16a34a', s: '#7c5cf0', h: '#e5466b' };

  // ---------- what counts ----------
  function idx(list) { var m = {}; (list || []).forEach(function (x) { m[x.d] = x; }); return m; }
  function data() {
    var c = ctx() || {}, W = {}; (c.weights || []).forEach(function (e) { W[e.t.slice(0, 10)] = e.w; });
    return { c: c, set: c.settings || {}, W: W, D: idx(c.daily), T: idx(c.steps) };
  }
  // the 5 parts of a day: [key, progress 0..1, done]
  function parts(X, k, live) {
    var r = X.D[k] || {}, wg = +X.set.waterGoal || 8, sg = +X.set.stepGoal || 10000, st = (X.T[k] || {}).n || 0, fd = (r.food || []).length;
    var hb = live && self.XTRA3 && self.XTRA3.done ? self.XTRA3.done() : (r.hab || []).length;
    return { w: X.W[k] != null ? 1 : 0, wa: Math.min(1, (+r.water || 0) / wg), f: Math.min(1, fd / 2), s: Math.min(1, st / sg), h: Math.min(1, hb / 3), n: { wa: +r.water || 0, wg: wg, f: fd, s: st, sg: sg, h: hb } };
  }
  var KS = ['w', 'wa', 'f', 's', 'h'];
  function count(p) { return KS.filter(function (k) { return p[k] >= 1; }).length; }
  // days in a row with 3 or more parts done; one missed day in any 7 is forgiven
  function streak(X) {
    var won = function (i) { var k = dstr(back(i)); return count(parts(X, k, i === 0)) >= 3; };
    var n = 0, i = 0, fz = {}, last = -99; if (won(0)) n = 1; i = 1;
    for (; i < 800; i++) { if (won(i)) { n++; continue; } if (i - last >= 7 && won(i + 1)) { last = i; fz[dstr(back(i))] = 1; continue; } break; }
    return { n: n, fz: fz };
  }
  var MARK = [3, 7, 14, 21, 30, 50, 75, 100, 150, 200, 300, 365, 500, 730, 1000];

  // ---------- look ----------
  var css = document.createElement('style');
  css.textContent =
    // shared polish
    ':root{--r:20px;--sh:0 1px 2px rgba(40,20,8,.04),0 6px 20px rgba(40,20,8,.05)}.card{border-radius:var(--r);border-color:color-mix(in srgb,var(--line) 70%,transparent)}h2{letter-spacing:-.015em}button{transition:transform .12s ease,opacity .12s ease}button:active{transform:scale(.97)}' +
    'body:not([data-v=home]) .top{padding:14px 0!important}body:not([data-v=home]) .top .hi,body:not([data-v=home]) .top .big,body:not([data-v=home]) .top .lastl,body:not([data-v=home]) #tgb{display:none}' +
    'body .toast{width:max-content}body .xchips{margin:0 -16px;padding:10px 16px}body nav.tabs a{transition:color .15s;gap:3px}body nav.tabs a[aria-current=page]{background:none}body nav.tabs a svg{width:52px;height:28px;padding:3px 15px;border-radius:999px;transition:background .2s}body nav.tabs a[aria-current=page] svg{background:var(--tint)}' +
    // header on Home
    '#xhab>.sub{display:none}body[data-v=home] .top{padding:14px 0 76px}body[data-v=home] .hi{margin-top:16px}body[data-v=home] .top .big{font-size:60px}body[data-v=home] .top .big small{font-size:.32em}' +
    '#tgb{margin-top:14px}#tgb .l{display:flex;justify-content:space-between;font-size:13px;font-weight:600}#tgb .b{height:8px;border-radius:9px;background:rgba(255,255,255,.28);margin-top:6px;overflow:hidden}#tgb .b i{display:block;height:100%;border-radius:9px;background:#fff;transition:width .8s}' +
    // Home order; hide what lives elsewhere until it has moved
    '#v-home{display:flex;flex-direction:column}#v-home[hidden]{display:none}#v-home>#h-home{display:contents}#v-home>.xchips,#v-home>.xch,#v-home>.dtip,#v-home>.msg,#v-home>#rcp,#v-home>#rsearch,#v-home>#xchal,#v-home>#xquiz,#v-home>#xfast{display:none!important}' +
    '#v-home .addc{margin-top:-52px;padding:16px 16px 10px}body.tdw #v-home .addc:not(.op){display:none}body.tdw #v-home #tdc{margin-top:-52px}body.tdw #v-home .addc.op{margin-top:14px}' +
    '#v-home .fbody{margin-top:0;border-top:0;border-radius:0 0 var(--r) var(--r);padding-top:6px}#v-home .fclosed{display:none!important}#v-home .fbody>h2:first-child,#v-home .fbody .wtop h2{display:none}' +
    // today card
    '#tdc{padding:18px 16px 16px;box-shadow:0 10px 30px rgba(40,20,8,.10)}#tdc .hd{display:flex;justify-content:space-between;align-items:center;gap:12px}#tdc .hd h2{font-size:24px;font-weight:800;margin:0}#tdc .hd p{margin:3px 0 0;color:var(--mute);font-size:14px;line-height:1.4}' +
    '#tdc .stk{flex:none;display:flex;flex-direction:column;align-items:center;min-width:76px;padding:8px 10px;border-radius:16px;background:var(--soft);color:var(--mute)}#tdc .stk.on{background:linear-gradient(145deg,#ffb347,#f97316 60%,#ef4444);color:#fff}#tdc .stk b{display:flex;align-items:center;gap:3px;font:800 24px/1.1 Manrope,Inter,sans-serif}#tdc .stk svg{width:21px;height:21px}#tdc .stk.on svg{fill:rgba(255,255,255,.35)}#tdc .stk span{font-size:11px;font-weight:600;white-space:nowrap}' +
    '#tdc .rg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin-top:18px}#tdc .rg button{background:none;color:var(--ink);padding:0;min-height:0;display:flex;flex-direction:column;align-items:center;border-radius:14px;position:relative}' +
    '#tdc .r{position:relative;width:56px;height:56px;color:var(--c)}#tdc .r>svg:first-child{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}#tdc .r circle{fill:none;stroke-width:5}#tdc .r .bg{stroke:color-mix(in srgb,var(--c) 16%,transparent)}#tdc .r .fg{stroke:var(--c);stroke-linecap:round;transition:stroke-dashoffset .7s cubic-bezier(.3,.9,.3,1)}' +
    '#tdc .r span{position:absolute;inset:9px;border-radius:50%;display:grid;place-items:center;transition:background .3s,color .3s}#tdc .r span svg{width:21px;height:21px}#tdc .dn .r span{background:var(--c);color:#fff}#tdc .rg b{font-size:13px;font-weight:600;margin-top:7px;line-height:1.2}#tdc .rg small{font-size:11.5px;color:var(--mute);font-weight:500;line-height:1.35;white-space:nowrap}#tdc .dn small{color:var(--c);font-weight:700}' +
    '#tdc .pl{position:absolute;right:calc(50% - 32px);top:-3px;width:20px;height:20px;border-radius:50%;background:var(--c);color:#fff;font:700 15px/18px Inter,sans-serif;border:2px solid var(--card);box-sizing:content-box;margin:-2px}' +
    '#tdc .nx{width:100%;margin-top:18px;min-height:54px;border-radius:16px;display:flex;align-items:center;gap:12px;text-align:left;padding:0 16px;background:color-mix(in srgb,var(--c) 11%,var(--card));color:var(--ink);font-size:16px;line-height:1.3}#tdc .nx>svg{width:22px;height:22px;flex:none;color:var(--c)}#tdc .nx span{flex:1}#tdc .nx svg:last-child{width:18px;height:18px}' +
    '#tdc .wk{display:grid;grid-template-columns:repeat(7,1fr);margin-top:18px;padding-top:14px;border-top:1px solid var(--line)}#tdc .wk div{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11.5px;color:var(--mute);font-weight:500}#tdc .wk i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--soft);font:700 12px Inter,sans-serif;color:var(--mute)}#tdc .wk i svg{width:15px;height:15px}' +
    '#tdc .wk .y i{background:#f97316;color:#fff}#tdc .wk .p i{background:#f59e0b;box-shadow:0 0 0 3px color-mix(in srgb,#f59e0b 25%,transparent)}#tdc .wk .z i{background:color-mix(in srgb,#0ea5e9 18%,var(--card));color:#0284c7}#tdc .wk .t{color:var(--ink);font-weight:700}#tdc .wk .t:not(.y):not(.p) i{background:var(--card);box-shadow:inset 0 0 0 2px #f97316;color:#ea580c}#tdc .mk{margin-top:12px;font-size:13px;color:var(--mute);text-align:center}' +
    // section titles and fold rows
    '.tdh{margin:26px 2px 0;font:700 17px Manrope,Inter,"Hind Vadodara","Hind",sans-serif}.tdf{width:100%;display:flex;align-items:center;gap:12px;text-align:left;background:var(--card);color:var(--ink);border:1px solid color-mix(in srgb,var(--line) 70%,transparent);border-radius:var(--r);padding:11px 16px 11px 12px;margin-top:10px;min-height:64px;box-shadow:var(--sh)}.tdf:active{transform:none;opacity:.8}' +
    '.tdf[aria-expanded=true]{border-radius:var(--r) var(--r) 0 0;border-bottom:0;box-shadow:none}.tdf .i{flex:none;width:40px;height:40px;border-radius:13px;display:grid;place-items:center;color:var(--c);background:color-mix(in srgb,var(--c) 13%,transparent)}.tdf .i svg{width:21px;height:21px}.tdf .x{flex:1}.tdf .x b{display:block;font-size:15.5px;font-weight:600;line-height:1.3}.tdf .x small{font-size:13px;font-weight:400;color:var(--mute)}.tdf>svg{width:18px;height:18px;color:var(--mute);transition:transform .2s;flex:none}.tdf[aria-expanded=true]>svg{transform:rotate(90deg)}' +
    // loading
    'body.ldg .lastl{visibility:hidden}body.ldg #v-home>*:not(#tdc),body.ldg #v-home #h-home>*{display:none!important}body.ldg #v-home #tdc{margin-top:-52px}#tdc .sk{height:16px;border-radius:9px;margin-top:14px;background:linear-gradient(90deg,var(--soft) 25%,var(--line) 45%,var(--soft) 65%);background-size:300% 100%;animation:tdsk 1.3s linear infinite}@keyframes tdsk{from{background-position:100% 0}to{background-position:0 0}}' +
    // celebration
    '#tdce{position:fixed;inset:0;z-index:9800;display:grid;place-items:center;background:rgba(28,14,6,.45);animation:tdin .25s}#tdce canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}#tdce .bx{background:var(--card);border-radius:28px;padding:28px 26px 22px;text-align:center;width:min(310px,84vw);animation:tdup .45s cubic-bezier(.2,1.4,.4,1)}#tdce .fl{width:84px;height:84px;margin:0 auto;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,#ffb347,#f97316 60%,#ef4444)}#tdce .fl svg{width:46px;height:46px;fill:rgba(255,255,255,.35)}#tdce b{display:block;font:800 24px/1.25 Manrope,Inter,"Hind Vadodara",sans-serif;margin-top:14px}#tdce p{margin:6px 0 18px;color:var(--mute)}#tdce button{width:100%;min-height:50px;border-radius:15px}@keyframes tdin{from{opacity:0}}@keyframes tdup{from{transform:translateY(30px) scale(.9);opacity:0}}';
  (document.head || document.documentElement).appendChild(css);

  // ---------- pieces ----------
  function ring(p) { var L = 2 * Math.PI * 25; return '<svg viewBox="0 0 56 56"><circle class="bg" cx="28" cy="28" r="25"/>' + (p > 0 ? '<circle class="fg" cx="28" cy="28" r="25" stroke-dasharray="' + L.toFixed(1) + '" stroke-dashoffset="' + (L * (1 - p)).toFixed(1) + '"/>' : '') + '</svg>'; }
  function nextStep(p) {
    var h = new Date().getHours(), n = p.n, wantW = n.wg * Math.max(0, Math.min(1, (h - 7) / 13)), o = [];
    // the weight box is already open right above this card, so suggest the next thing
    if (p.wa < 1) o.push([n.wa < wantW - 1 ? 1 : 4, 'wa']);
    if (p.f < 1) o.push([h >= 9 ? 2 : 6, 'f']);
    if (p.s < 1) o.push([h >= 17 ? 1.5 : 4.5, 's']);
    if (p.h < 1) o.push([h >= 20 ? 1.2 : 3, 'h']);
    o.sort(function (a, b) { return a[0] - b[0]; });
    return o.length ? o[0][1] : null;
  }
  function kg(n) { return (Math.round(n * 100) / 100).toFixed(2); }
  function isLoading() { var s = $('status'); return !!(s && self.FIREBASE_CONFIG && self.I18N && self.I18N.t && s.textContent === self.I18N.t('loading')); }
  var last = '', first = true;
  function render() {
    var host = $('v-home'); if (!host) return;
    var el = $('tdc'); if (!el) { el = document.createElement('div'); el.className = 'card'; el.id = 'tdc'; host.appendChild(el); el.addEventListener('click', click); }
    var ld = isLoading() || !ctx(); document.body.classList.toggle('ldg', ld);
    if (ld) { last = ''; el.innerHTML = '<div class="sk" style="width:45%;height:24px;margin-top:2px"></div><div class="sk" style="width:75%"></div><div class="sk" style="height:62px"></div><div class="sk" style="height:50px"></div>'; return; }
    var X = data(), k = dstr(new Date()), p = parts(X, k, true), n = count(p), st = streak(X), N = p.n;
    document.body.classList.toggle('tdw', p.w >= 1);
    var a = $('addf'), eb = $('editbar'); if (a) a.classList.toggle('op', openW || !!(eb && !eb.hidden));
    var val = { w: p.w ? kg(X.W[k]) : '—', wa: N.wa + '/' + N.wg, f: p.f >= 1 ? t('ok') : N.f + '/2', s: N.s >= 1000 ? (Math.floor(N.s / 100) / 10) + 'k' : String(N.s), h: Math.min(N.h, 99) + (N.h < 3 ? '/3' : ' ✓') };
    var nx = nextStep(p), nl = { w: 'nw', wa: 'nwa', f: 'nf', s: 'ns', h: 'nh' }, mark = MARK.filter(function (m) { return m > st.n; })[0] || st.n + 100, lf = mark - st.n;
    var h = '<div class="hd"><div><h2>' + t('of', n) + '</h2><p>' + (n >= 5 ? t('m5') : n >= 3 ? t('m3') : n ? t('m1', 3 - n) : t('m0')) + '</p></div><div class="stk' + (n >= 3 ? ' on' : '') + '"><b>' + svg('fl') + st.n + '</b><span>' + t('day') + '</span></div></div><div class="rg">' +
      KS.map(function (q) { var dn = p[q] >= 1; return '<button type="button" data-q="' + q + '" class="' + (dn ? 'dn' : '') + '" style="--c:' + COL[q] + '"><span class="r">' + ring(p[q]) + '<span>' + svg(dn ? 'ck' : q, dn ? 2.6 : 1.9) + '</span></span>' + (q === 'wa' && !dn ? '<i class="pl" style="font-style:normal">+</i>' : '') + '<b>' + t(q) + '</b><small>' + val[q] + '</small></button>'; }).join('') + '</div>' +
      (nx ? '<button type="button" class="nx" data-q="' + nx + '" style="--c:' + COL[nx] + '">' + svg(nx) + '<span>' + t(nl[nx], fmt(N.sg - N.s)) + '</span>' + svg('ar') + '</button>' : '') + '<div class="wk">';
    for (var i = 6; i >= 0; i--) {
      var d = back(i), kk = dstr(d), c = i ? count(parts(X, kk, false)) : n, cl = c >= 5 ? 'y p' : c >= 3 ? 'y' : st.fz[kk] ? 'z' : '';
      h += '<div class="' + cl + (i ? '' : ' t') + '"><i>' + (c >= 3 ? svg('ck', 3) : st.fz[kk] ? '❄' : c || '') + '</i>' + esc(d.toLocaleDateString(loc(), { weekday: 'short' })) + '</div>';
    }
    h += '</div><div class="mk">' + (st.n ? t(lf === 1 ? 'next1' : 'next', lf, mark) : t('s0')) + (Object.keys(st.fz).some(function (z) { return z >= dstr(back(6)); }) || !st.n ? '. ' + t('frz') : '') + '</div>';
    if (h !== last) { last = h; el.innerHTML = h; }
    header(X); rows(X, k); arrange(); celebrate(n, st.n, k); alerts(n, st.n);
    first = false;
  }
  function header(X) {
    var g = X.set.goal || {}, W = X.c.weights || [], cur = W.length ? W[W.length - 1].w : null, L = $('last'), b = $('tgb'), st = +g.start || (W[0] && W[0].w), ok = cur && g.target && (g.mode || 'lose') === 'lose' && st > g.target;
    if (!L) return; if (!b) { b = document.createElement('div'); b.id = 'tgb'; L.parentNode.appendChild(b); }
    b.hidden = !ok; if (!ok) return;
    var pc = Math.max(3, Math.min(100, (st - cur) / (st - g.target) * 100));
    b.innerHTML = '<div class="l"><span>' + (cur > g.target ? t('left', kg(cur - g.target)) : '🎉') + '</span><span>' + t('goal', kg(+g.target)) + '</span></div><div class="b"><i style="width:' + pc.toFixed(1) + '%"></i></div>';
  }

  // ---------- detail rows that open and close ----------
  var F = [['hfood', 'f', 'ff', '#16a34a'], ['hwater', 'wa', 'fw', '#0ea5e9'], ['xgymh', 'g', 'fg', '#2563eb'], ['xex', 'e', 'fe', '#ea580c'], ['hsleep', 'z', 'fs', '#6d5bd0'], ['xdph', 'd', 'fd', '#0d9488']], open = {}, openW = false;
  function rows(X, k) {
    var host = $('v-home'), r = X.D[k] || {}, fk = (r.food || []).reduce(function (a, x) { return a + (+x.k || 0) * (+x.q || 1); }, 0), ex = (r.ex || []).reduce(function (a, x) { return [a[0] + (+x.m || 0), a[1] + (+x.k || 0)]; }, [0, 0]), tg = X.c.kcalTarget ? X.c.kcalTarget + ex[1] : 0;
    var sub = { hfood: fk || tg ? fmt(fk) + (tg ? ' / ' + fmt(tg) : '') + ' kcal' : t('no'), hwater: t('gl', +r.water || 0, +X.set.waterGoal || 8), xgymh: t('seeg'), xex: ex[0] ? ex[0] + ' min · ' + fmt(ex[1]) + ' kcal' : t('no'), hsleep: r.sleep ? t('hr', r.sleep) : t('no'), xdph: t('see') };
    [['tdh1', 'det'], ['tdh2', 'jr']].forEach(function (z) { var e = $(z[0]); if (!e) { e = document.createElement('div'); e.id = z[0]; e.className = 'tdh'; host.appendChild(e); } e.textContent = t(z[1]); });
    F.forEach(function (f) {
      var card = $(f[0]), b = $('tdf-' + f[0]); if (!card) return;
      if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'tdf'; b.id = 'tdf-' + f[0]; b.style.setProperty('--c', f[3]); b.addEventListener('click', function () { fold(f[0], !open[f[0]]); }); host.appendChild(b); }
      var h = '<span class="i">' + svg(f[1]) + '</span><span class="x"><b>' + t(f[2]) + '</b><small>' + esc(sub[f[0]]) + '</small></span>' + svg('ar'); if (b.dataset.h !== h) { b.dataset.h = h; b.innerHTML = h; }
      b.setAttribute('aria-expanded', !!open[f[0]]); card.classList.add('fbody'); card.classList.toggle('fclosed', !open[f[0]]);
    });
  }
  function fold(id, on) { open[id] = on; var c = $(id), b = $('tdf-' + id); if (c) c.classList.toggle('fclosed', !on); if (b) b.setAttribute('aria-expanded', on); }
  function show(id) { var e = $(id); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  function click(e) {
    var b = e.target.closest('button[data-q]'); if (!b) return; var q = b.dataset.q;
    if (q === 'w') { openW = document.body.classList.contains('tdw') ? !openW : true; $('addf').classList.toggle('op', openW); if (openW) $('fw').focus(); }
    if (q === 'wa') { var w = document.querySelector('#hwater [data-w="1"]'); if (w && !b.classList.contains('dn')) { w.click(); try { if (navigator.vibrate) navigator.vibrate(15); } catch (x) {} } else { fold('hwater', true); show('tdf-hwater'); } }
    if (q === 'f') { fold('hfood', true); var p = $('hfpanel'); if (p && p.hidden && $('hfadd')) $('hfadd').click(); show('tdf-hfood'); }
    if (q === 's') location.hash = '#steps';
    if (q === 'h') show('xhab');
  }
  function arrange() {
    var host = $('v-home'); if (!host) return; host.classList.add('xcat');
    var o = 0, put = function (e) { if (e) e.style.order = ++o; }, q = function (s) { return host.querySelector(s); };
    if (document.body.classList.contains('tdw')) { put($('tdc')); put($('addf')); } else { put($('addf')); put($('tdc')); }
    put($('cele')); put($('near')); put($('xhab')); put($('tdh1')); F.forEach(function (f) { put($('tdf-' + f[0])); put($(f[0])); }); put($('tdh2')); put($('xfc')); put(q(':scope>.three')); put($('goalc'));
    // the goal card repeats the header's goal line once a goal is set
    var g = $('goalc'), b = $('tgb'); if (g) g.hidden = !!(b && !b.hidden);
  }

  // ---------- small celebration, at 3 and at 5, once a day each ----------
  function celebrate(n, st, k) {
    var lv = n >= 5 ? 5 : n >= 3 ? 3 : 0, was = (ls('wt-cele') || '').split('|'), seen = was[0] === k ? +was[1] : 0;
    if (!lv || lv <= seen) return; ls('wt-cele', k + '|' + lv);
    if (first || document.hidden || document.body.dataset.v !== 'home') return;   // only right after the user did something here
    var d = document.createElement('div'); d.id = 'tdce'; d.innerHTML = '<div class="bx"><div class="fl">' + svg('fl') + '</div><b>' + t(lv === 5 ? 'c5' : 'c3') + '</b><p>' + t('cs', st) + '</p><button type="button">' + t('cok') + '</button></div><canvas></canvas>';
    d.addEventListener('click', function () { d.remove(); }); document.body.appendChild(d);
    try { if (navigator.vibrate) navigator.vibrate([30, 60, 30]); } catch (e) {}
    if (self.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var cv = d.querySelector('canvas'), g = cv.getContext('2d'), W = cv.width = innerWidth, H = cv.height = innerHeight, C = Object.keys(COL).map(function (x) { return COL[x]; }), P = [], t0 = performance.now();
    for (var i = 0; i < (lv === 5 ? 130 : 70); i++) P.push({ x: W / 2, y: H * 0.42, vx: (Math.random() - 0.5) * 13, vy: -Math.random() * 13 - 3, r: Math.random() * 6, s: 5 + Math.random() * 5, c: C[i % 5] });
    (function fr(now) { if (!d.isConnected || now - t0 > 2600) { g.clearRect(0, 0, W, H); return; } g.clearRect(0, 0, W, H); P.forEach(function (q) { q.x += q.vx; q.y += q.vy; q.vy += 0.38; q.vx *= 0.985; q.r += 0.12; g.save(); g.translate(q.x, q.y); g.rotate(q.r); g.fillStyle = q.c; g.fillRect(-q.s / 2, -q.s / 3, q.s, q.s * 0.66); g.restore(); }); requestAnimationFrame(fr); })(t0);
  }

  // ---------- phone alerts: tonight only if the day is not done yet, and tomorrow evening (moved on when the app is opened) ----------
  var sig = '';
  function alerts(n, st) {
    if (!self.WTApp) return; var s = [n >= 3, 3 - n, st, dstr(new Date()), li()].join(); if (s === sig) return; sig = s;
    if (!alerts.w) { alerts.w = 1; }
    self.__tdalerts = function () { var a = [], at = function (d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 20, 40).getTime(); }; if (st < 2) return a; if (n < 3) a.push({ id: 'streak-0', at: at(new Date()), title: t('n1T', st), body: t('n1B', 3 - n) }); a.push({ id: 'streak-1', at: at(back(-1)), title: t('n1T', st), body: t('n2B') }); return a; };
    setTimeout(function () { if (self.__xresched) self.__xresched(); }, 1200);
  }

  var tm = 0; function later() { clearTimeout(tm); tm = setTimeout(render, 30); }
  window.addEventListener('wt-data', later); window.addEventListener('hashchange', function () { openW = false; later(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) later(); });
  document.addEventListener('submit', function (e) { if (e.target.id === 'addf') { openW = false; setTimeout(render, 60); } });
  function boot() { render(); if (self.I18N && self.I18N.on) self.I18N.on(function () { last = ''; setTimeout(render, 60); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  self.TODAY = { arrange: function () { render(); }, streak: function () { return streak(data()).n; } };
})();
