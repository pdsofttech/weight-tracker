// Small looping animations of each exercise and yoga pose: a simple figure drawn in SVG from key poses.
// Used by gym.js and yoga.js. self.MOVES.el(id) gives an <svg> that plays the move.
(function () {
  'use strict';
  // body sizes (viewBox 160 x 120, floor at y 108)
  var TOR = 36, NECK = 10, HEAD = 7.5, UA = 19, FA = 18, TH = 25, SH = 25, FOOT = 7;
  var R = Math.PI / 180;
  var dir = function (a) { return [Math.sin(a * R), Math.cos(a * R)]; };
  var ang = function (dx, dy) { return Math.atan2(dx, dy) / R; };
  var add = function (p, a, l) { var d = dir(a); return [p[0] + d[0] * l, p[1] + d[1] * l]; };
  // two-bone reach: root -> target with bend side s (+1 / -1); returns [upper angle, lower angle]
  function ik(root, tg, a, b, s) {
    var dx = tg[0] - root[0], dy = tg[1] - root[1], d = Math.sqrt(dx * dx + dy * dy);
    d = Math.max(Math.abs(a - b) + 0.01, Math.min(a + b - 0.01, d));
    var phi = ang(dx, dy), al = Math.acos((a * a + d * d - b * b) / (2 * a * d)) / R, up = phi + s * al, el = add(root, up, a);
    return [up, ang(tg[0] - el[0], tg[1] - el[1])];
  }
  // key pose -> angles. limb spec: [a1, a2] angles, [x, y, s] reach, or 'fr' / 'fl' / 'kr' / 'kl' (reach that foot / knee)
  var BASE = { x: 80, y: 58, t: 180, n: 0, ar: [0, 0], lr: [0, 0] };
  function solve(k) {
    var p = {}, o; for (o in BASE) p[o] = BASE[o]; for (o in k) p[o] = k[o];
    var hip = [p.x, p.y], neck = add(hip, p.t, TOR), m = p.m;
    var mir = function (s) { if (!s || typeof s === 'string') return s; return s.length === 3 ? [2 * p.x - s[0], s[1], -s[2]] : [-s[0], -s[1]]; };
    var al = p.al || (m ? mir(p.ar) : p.ar), ll = p.ll || (m ? mir(p.lr) : p.lr);
    var leg = function (s) { return s.length === 3 ? ik(hip, s, TH, SH, s[2]) : s; };
    var L = { lr: leg(p.lr), ll: leg(ll) };
    var pt = function (nm) { var lg = L['l' + nm[1]], kn = add(hip, lg[0], TH); return nm[0] === 'k' ? kn : add(kn, lg[1], SH); };
    var arm = function (s) { if (typeof s === 'string') s = pt(s).concat([1]); return s.length === 3 ? ik(neck, s, UA, FA, s[2]) : s; };
    return { x: p.x, y: p.y, t: p.t, n: p.n, ar: arm(p.ar), al: arm(al), lr: L.lr, ll: L.ll, fv: !!(m || p.fv) };
  }
  var lerpA = function (a, b, f) { var d = ((b - a + 540) % 360) - 180; return a + d * f; };
  function mix(A, B, f) {
    var r = { x: A.x + (B.x - A.x) * f, y: A.y + (B.y - A.y) * f, t: lerpA(A.t, B.t, f), n: A.n + (B.n - A.n) * f, fv: A.fv };
    ['ar', 'al', 'lr', 'll'].forEach(function (k) { r[k] = [lerpA(A[k][0], B[k][0], f), lerpA(A[k][1], B[k][1], f)]; });
    return r;
  }

  // ---------- moves: f = key poses, d = ms per change, h = ms hold at each pose, p = props ----------
  var ST = {}; // standing
  var sq = { x: 66, y: 84, t: 150, ar: [92, 92], lr: [80, 108, 1] };
  var stand2 = { lr: [80, 108, 1] };
  var hiPlank = { x: 69, y: 86, t: 116, ar: [104, 108, -1], lr: [24, 108, -1] };
  var prone = { x: 72, y: 102, t: 90, ar: [-88, -88], lr: [-90, -90] };
  var supine = { x: 92, y: 102, t: -90, ar: [90, 90], lr: [90, 90] };
  var supKnees = { x: 92, y: 102, t: -90, ar: [90, 90], lr: [114, 108, 1] };
  var quad = { x: 60, y: 77, t: 90, ar: [96, 108, -1], lr: [0, -86] };
  var seated = { x: 64, y: 102, t: 180, ar: [10, 10], lr: [90, 90] };
  var lungeB = { x: 78, y: 82, t: 180, ar: [0, 0], lr: [104, 108, 1], ll: [52, 106, 1] };
  var walkA = { y: 57, ar: [-30, -10], al: [30, 60], lr: [22, 0], ll: [-22, -35] };
  var walkB = { y: 57, ar: [30, 60], al: [-30, -10], lr: [-22, -35], ll: [22, 0] };
  var M = {
    squat: { f: [stand2, sq], d: 900, h: 250 },
    goblet: { f: [{ lr: [80, 108, 1], ar: [92, 32, -1] }, { x: 66, y: 84, t: 150, lr: [80, 108, 1], ar: [96, 62, -1] }], d: 900, h: 250, p: ['db'] },
    sumo: { f: [{ m: 1, lr: [98, 108, 1], ar: [83, 44, 1] }, { m: 1, y: 80, lr: [100, 108, 1], ar: [83, 64, 1] }], d: 900, h: 250 },
    lunge: { f: [stand2, lungeB], d: 900, h: 300 },
    glute: { f: [supKnees, { x: 92, y: 84, t: -64, ar: [96, 96], lr: [114, 108, 1] }], d: 800, h: 600 },
    donkey: { f: [quad, { x: 60, y: 77, t: 90, ar: [96, 108, -1], lr: [-92, 178], ll: [0, -86] }], d: 700, h: 300 },
    fire: { f: [quad, { x: 60, y: 77, t: 90, ar: [96, 108, -1], lr: [-60, 40], ll: [0, -86] }], d: 700, h: 300 },
    pushup: { f: [hiPlank, { x: 69, y: 99, t: 102, ar: [104, 108, -1], lr: [24, 108, -1] }], d: 900, h: 150 },
    dips: { f: [{ x: 62, y: 70, t: 180, ar: [56, 72, -1], lr: [112, 108, 1] }, { x: 62, y: 86, t: 180, ar: [56, 72, -1], lr: [112, 108, 1] }], d: 900, h: 150, p: ['chair'] },
    plank: { f: [{ x: 70, y: 95, t: 100, ar: [0, 90], lr: [22, 108, 1] }, { x: 70, y: 93, t: 101, ar: [0, 90], lr: [22, 108, 1] }], d: 1500 },
    sideplank: { f: [{ x: 76, y: 97, t: 104, ar: [0, 90], al: [180, 180], lr: [28, 108, 1] }, { x: 76, y: 90, t: 100, ar: [0, 90], al: [180, 180], lr: [28, 108, 1] }], d: 1100, h: 400 },
    crunch: { f: [{ x: 92, y: 102, t: -90, ar: [46, 96, -1], lr: [114, 108, 1] }, { x: 92, y: 102, t: -122, ar: [50, 74, -1], lr: [114, 108, 1] }], d: 700, h: 300 },
    legraise: { f: [{ x: 92, y: 102, t: -90, ar: [90, 90], lr: [86, 86] }, { x: 92, y: 102, t: -90, ar: [90, 90], lr: [176, 176] }], d: 1100, h: 200 },
    bicycle: { f: [{ x: 92, y: 102, t: -115, ar: [50, 80, -1], lr: [-155, 95], ll: [98, 98] }, { x: 92, y: 102, t: -115, ar: [50, 80, -1], ll: [-155, 95], lr: [98, 98] }], d: 600, h: 100 },
    russian: { f: [{ x: 84, y: 102, t: -150, ar: [80, 74, 1], lr: [112, 96, 1] }, { x: 84, y: 102, t: -150, ar: [58, 88, 1], lr: [112, 96, 1] }], d: 600, h: 100 },
    mclimb: { f: [{ x: 66, y: 80, t: 103, ar: [104, 108, -1], lr: [82, 100, 1], ll: [26, 108, 1] }, { x: 66, y: 80, t: 103, ar: [104, 108, -1], ll: [82, 100, 1], lr: [26, 108, 1] }], d: 380, h: 60 },
    jj: { f: [{ m: 1, ar: [12, 15], lr: [84, 108, 1] }, { m: 1, y: 55, ar: [160, 168], lr: [100, 108, 1] }], d: 420, h: 60 },
    burpee: { f: [{}, { x: 68, y: 86, t: 140, ar: [102, 108, -1], lr: [82, 108, 1] }, hiPlank, { x: 68, y: 86, t: 140, ar: [102, 108, -1], lr: [82, 108, 1] }, { y: 50, ar: [175, 175], lr: [80, 102, 1] }], d: 520, h: 120 },
    wallsit: { f: [{ x: 56, y: 84, t: 180, ar: [90, 90], lr: [90, 0] }, { x: 56, y: 83, t: 180, ar: [88, 88], lr: [90, 0] }], d: 1400, p: ['wall:47'] },
    calf: { f: [stand2, { y: 52, lr: [80, 103, 1] }], d: 700, h: 300 },
    superman: { f: [{ x: 72, y: 102, t: 90, ar: [90, 90], lr: [-90, -90] }, { x: 72, y: 102, t: 100, ar: [102, 102], lr: [-102, -102] }], d: 900, h: 500 },
    armcirc: { f: [{ m: 1, ar: [82, 82] }, { m: 1, ar: [92, 96] }, { m: 1, ar: [98, 98] }, { m: 1, ar: [88, 84] }], d: 260 },
    bottle: { f: [{ m: 1, ar: [100, 182] }, { m: 1, ar: [160, 175] }], d: 800, h: 200, p: ['db'] },
    shpress: { f: [{ m: 1, ar: [100, 182] }, { m: 1, ar: [160, 175] }], d: 800, h: 200, p: ['db'] },
    walk: { f: [walkA, walkB], d: 520 },
    tread: { f: [walkA, walkB], d: 480, p: ['tread'] },
    skip: { f: [{ ar: [25, 95], lr: [80, 108, 1] }, { y: 52, ar: [25, 95], lr: [80, 103, 1] }], d: 260 },
    cycle: { f: [0, 90, 180, 270].map(function (a) { var c = dir(a), o = dir(a + 180); return { x: 66, y: 64, t: 150, ar: [104, 52, -1], lr: [80 + c[0] * 11, 94 + c[1] * 11, 1], ll: [80 + o[0] * 11, 94 + o[1] * 11, 1] }; }), d: 220, p: ['bike'] },
    legpress: { f: [{ x: 64, y: 88, t: -130, ar: [60, 60], lr: [90, 64, 1] }, { x: 64, y: 88, t: -130, ar: [60, 60], lr: [101, 54, 1] }], d: 900, h: 200, p: ['plate'] },
    rdl: { f: [{ ar: [0, 0], lr: [80, 108, 1] }, { x: 70, y: 60, t: 100, ar: [0, 0], lr: [80, 108, 1] }], d: 1000, h: 200, p: ['db'] },
    dbpress: { f: [{ x: 88, y: 80, t: -90, ar: [180, 180], lr: [112, 108, 1] }, { x: 88, y: 80, t: -90, ar: [56, 68, 1], lr: [112, 108, 1] }], d: 900, h: 150, p: ['bench', 'db'] },
    flyes: { f: [{ m: 1, ar: [92, 100] }, { m: 1, ar: [165, 185] }], d: 900, h: 150, p: ['db'] },
    latpull: { f: [{ m: 1, y: 80, ar: [165, 178], lr: [94, 108, 1] }, { m: 1, y: 80, ar: [94, 42, -1], lr: [94, 108, 1] }], d: 800, h: 200, p: ['bar'] },
    row: { f: [{ x: 60, y: 90, t: 180, ar: [95, 95], lr: [106, 98, 1] }, { x: 60, y: 90, t: 185, ar: [74, 70, 1], lr: [106, 98, 1] }], d: 800, h: 200, p: ['cable'] },
    curl: { f: [{ ar: [0, 0] }, { ar: [4, 160] }], d: 800, h: 150, p: ['db'] },
    tricep: { f: [{ ar: [5, 120] }, { ar: [5, 5] }], d: 800, h: 150, p: ['rope'] },
    chin: { f: [{ x: 80, y: 98, t: 180, n: 0, ar: [40, 80], lr: [75, -100] }, { x: 80, y: 98, t: 180, n: 40, ar: [40, 80], lr: [75, -100] }], d: 1200, h: 800 },
    // cardio circuit
    highknee: { f: [{ ar: [-30, 60], al: [45, 120], lr: [95, 0], ll: [0, 0] }, { al: [-30, 60], ar: [45, 120], ll: [95, 0], lr: [0, 0] }], d: 300, h: 40 },
    buttkick: { f: [{ ar: [-20, 60], al: [30, 110], lr: [-8, -150], ll: [0, 0] }, { al: [-20, 60], ar: [30, 110], ll: [-8, -150], lr: [0, 0] }], d: 300, h: 40 },
    squatjump: { f: [sq, { y: 46, ar: [170, 175], lr: [80, 100, 1] }], d: 500, h: 120 },
    skater: { f: [{ fv: 1, x: 92, y: 66, t: 170, ar: [60, 80], al: [-40, -30], lr: [100, 108, 1], ll: [118, 104, 1] }, { fv: 1, x: 68, y: 66, t: 190, ar: [40, 30], al: [-60, -80], lr: [42, 104, -1], ll: [60, 108, -1] }], d: 500, h: 120 },
    sidelunge: { f: [{ fv: 1, x: 96, y: 76, ar: [30, 60], al: [-30, -60], lr: [114, 108, 1], ll: [44, 108, -1] }, { fv: 1, x: 64, y: 76, ar: [30, 60], al: [-30, -60], lr: [116, 108, 1], ll: [46, 108, -1] }], d: 700, h: 200 },
    stepup: { f: [stand2, { x: 92, y: 46, t: 180, lr: [104, 92, 1], ll: [92, 94, 1], ar: [-30, 0], al: [30, 60] }], d: 700, h: 200, p: ['box'] },
    punch: { f: [{ ar: [92, 92], al: [40, 150], lr: [92, 108, 1], ll: [66, 108, 1] }, { al: [92, 92], ar: [40, 150], lr: [92, 108, 1], ll: [66, 108, 1] }], d: 250, h: 120 },
    kneedrive: { f: [{ ar: [165, 170], lr: [0, 0], ll: [-30, -10] }, { ar: [40, 120], lr: [100, 10], ll: [-30, -10] }], d: 380, h: 80 },
    shuffle: { f: [{ fv: 1, x: 66, y: 66, t: 180, ar: [30, 110], al: [-30, -110], lr: [82, 108, 1], ll: [48, 108, -1] }, { fv: 1, x: 94, y: 66, t: 180, ar: [30, 110], al: [-30, -110], lr: [112, 108, 1], ll: [78, 108, 1] }], d: 400, h: 60 },
    legswing: { f: [{ ar: [80, 80], lr: [65, 65] }, { ar: [80, 80], lr: [-40, -40] }], d: 650 },
    fastfeet: { f: [{ y: 64, t: 165, ar: [30, 110], lr: [90, 108, 1], ll: [70, 103, 1] }, { y: 64, t: 165, ar: [40, 120], lr: [90, 103, 1], ll: [70, 108, 1] }], d: 140 },
    toetouch: { f: [{ ar: [178, 178] }, { x: 70, t: 32, ar: [90, 106, 1], lr: [80, 108, 1] }], d: 800, h: 200 },
    // yoga
    surya: { f: [{ ar: [90, 34, -1] }, { t: 192, ar: [192, 192] }, { x: 70, t: 32, ar: [94, 108, 1], lr: [80, 108, 1] }, { x: 70, y: 82, t: 125, ar: [104, 108, -1], lr: [98, 108, 1], ll: [34, 106, 1] }, hiPlank,
      { x: 66, y: 92, t: 72, ar: [100, 108, -1], lr: [26, 106, 1] }, { x: 64, y: 102, t: 128, ar: [92, 108, -1], lr: [-90, -90] }, { x: 70, y: 64, t: 52, ar: [114, 108, 1], lr: [44, 108, 1] },
      { x: 70, y: 82, t: 125, ar: [104, 108, -1], lr: [98, 108, 1], ll: [34, 106, 1] }, { x: 70, t: 32, ar: [94, 108, 1], lr: [80, 108, 1] }, { t: 192, ar: [192, 192] }, { ar: [90, 34, -1] }], d: 700, h: 900 },
    boat: { f: [{ x: 80, y: 100, t: -170, ar: [20, 20], lr: [90, 90] }, { x: 80, y: 100, t: -148, ar: [100, 100], lr: [148, 148] }], d: 1200, h: 2200 },
    downdog: { f: [quad, { x: 70, y: 62, t: 52, ar: [114, 108, 1], lr: [46, 108, 1] }], d: 1200, h: 2200 },
    bow: { f: [{ x: 76, y: 102, t: 92, ar: [-88, -88], lr: [-90, -90] }, { x: 76, y: 102, t: 112, ar: 'fr', lr: [-112, 150] }], d: 1300, h: 2200 },
    fold: { f: [{ ar: [178, 178] }, { x: 70, t: 32, ar: [92, 108, 1], lr: [80, 108, 1] }], d: 1300, h: 2200 },
    cobra: { f: [{ x: 64, y: 102, t: 92, ar: [92, 108, -1], lr: [-90, -90] }, { x: 64, y: 102, t: 128, ar: [92, 108, -1], lr: [-90, -90] }], d: 1200, h: 2200 },
    windrel: { f: [supine, { x: 92, y: 102, t: -108, ar: 'kr', lr: [-140, 85] }], d: 1200, h: 2200 },
    kneechest: { f: [supine, { x: 92, y: 102, t: -96, ar: 'kr', lr: [-140, 85], ll: [90, 90] }], d: 1200, h: 2200 },
    camel: { f: [{ x: 82, y: 81, t: 180, ar: [0, 0], lr: [0, -88] }, { x: 86, y: 81, t: -150, ar: 'fr', lr: [-12, -88] }], d: 1400, h: 2200 },
    child: { f: [{ x: 56, y: 82, t: 180, ar: [10, 10], lr: [0, -88] }, { x: 52, y: 90, t: 80, n: 10, ar: [92, 92], lr: [60, -95] }], d: 1300, h: 2500 },
    pelvic: { f: [supKnees, { x: 92, y: 99, t: -86, ar: [90, 90], lr: [114, 108, 1] }], d: 900, h: 500 },
    bridge: { f: [supKnees, { x: 92, y: 84, t: -64, ar: [96, 96], lr: [114, 108, 1] }], d: 1200, h: 1500 },
    catcow: { f: [{ x: 60, y: 77, t: 88, n: 35, ar: [96, 108, -1], lr: [0, -86] }, { x: 60, y: 79, t: 96, n: -40, ar: [96, 108, -1], lr: [0, -86] }], d: 1400, h: 500 },
    twist: { f: [{ x: 70, y: 102, t: 180, ar: [-30, -10], al: [60, 60], lr: [94, 106, 1], ll: [90, 90] }, { x: 70, y: 102, t: 172, n: -30, ar: [-50, -20], al: 'kr', lr: [94, 106, 1], ll: [90, 90] }], d: 1300, h: 2200 },
    hipflex: { f: [lungeB, { x: 78, y: 86, t: 188, ar: [182, 182], lr: [104, 108, 1], ll: [48, 106, 1] }], d: 1300, h: 2200 },
    legswall: { f: [{ x: 112, y: 102, t: -90, ar: [90, 90], lr: [178, 178] }, { x: 112, y: 101, t: -90, ar: [88, 88], lr: [178, 178] }], d: 2000, p: ['wall:122'] },
    supinetwist: { f: [supKnees, { x: 92, y: 102, t: -90, ar: [-160, -160], lr: [-150, 90] }], d: 1300, h: 2200 },
    sphinx: { f: [prone, { x: 66, y: 102, t: 115, ar: [0, 90], lr: [-90, -90] }], d: 1200, h: 2200 },
    seatfold: { f: [{ x: 60, y: 102, t: 180, ar: [178, 178], lr: [90, 90] }, { x: 60, y: 102, t: 98, ar: [93, 93], lr: [90, 90] }], d: 1400, h: 2200 },
    thread: { f: [quad, { x: 60, y: 80, t: 70, n: 30, ar: [-35, -60], al: [96, 108, -1], lr: [0, -86] }], d: 1200, h: 2000 },
    corpse: { f: [{ x: 96, y: 102, t: -90, ar: [96, 96], lr: [92, 92] }, { x: 96, y: 101, t: -90, ar: [96, 96], lr: [92, 92] }], d: 2200 },
    tree: { f: [{ ar: [90, 34, -1], ll: [0, 0], lr: [80, 108, 1] }, { ar: [180, 180], ll: [0, 0], lr: [60, -40] }], d: 1300, h: 2200 },
    sukhasana: { f: [{ x: 80, y: 98, t: 180, ar: [74, 108, -1], lr: [75, -100] }, { x: 80, y: 97, t: 180, ar: [74, 107, -1], lr: [75, -100] }], d: 2200 },
    triangle: { f: [{ fv: 1, ar: [90, 90], al: [-90, -90], lr: [112, 108, 1], ll: [48, 108, -1] }, { fv: 1, t: 128, ar: [110, 90, 1], al: [-155, -155], lr: [112, 108, 1], ll: [48, 108, -1] }], d: 1300, h: 2200 },
    tadasana: { f: [{}, { y: 54, ar: [180, 180], lr: [80, 104, 1] }], d: 1200, h: 2000 }
  };

  // ---------- drawing ----------
  var NS = 'http://www.w3.org/2000/svg';
  function props(p, pose) {
    var s = '';
    (p || []).forEach(function (k) {
      if (k.indexOf('wall:') === 0) { var x = +k.slice(5); s += '<rect x="' + x + '" y="10" width="6" height="98" fill="#cbd5e1" rx="2"/>'; }
      if (k === 'chair') s += '<rect x="30" y="70" width="28" height="5" rx="2" fill="#94a3b8"/><rect x="31" y="75" width="3" height="33" fill="#94a3b8"/><rect x="54" y="75" width="3" height="33" fill="#94a3b8"/>';
      if (k === 'bench') s += '<rect x="34" y="84" width="76" height="6" rx="3" fill="#94a3b8"/><rect x="44" y="90" width="4" height="18" fill="#94a3b8"/><rect x="96" y="90" width="4" height="18" fill="#94a3b8"/>';
      if (k === 'box') s += '<rect x="94" y="92" width="34" height="16" rx="3" fill="#94a3b8"/>';
      if (k === 'tread') s += '<rect x="40" y="108" width="84" height="5" rx="2" fill="#64748b"/><line x1="120" y1="108" x2="126" y2="62" stroke="#64748b" stroke-width="3"/>';
      if (k === 'bike') s += '<line x1="64" y1="66" x2="80" y2="94" stroke="#64748b" stroke-width="3"/><line x1="80" y1="94" x2="106" y2="56" stroke="#64748b" stroke-width="3"/><rect x="56" y="62" width="16" height="4" rx="2" fill="#475569"/><circle cx="80" cy="94" r="11" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="80" y1="94" x2="80" y2="108" stroke="#64748b" stroke-width="3"/>';
      if (k === 'plate') s += '<line x1="94" y1="40" x2="118" y2="64" stroke="#64748b" stroke-width="4" stroke-linecap="round"/><rect x="26" y="88" width="46" height="5" rx="2" fill="#94a3b8" transform="rotate(-40 49 90)"/>';
      if (k === 'cable') s += '<rect x="146" y="30" width="6" height="78" fill="#94a3b8"/>';
    });
    return s;
  }
  function draw(svg, P, mv) {
    var hip = [P.x, P.y], neck = add(hip, P.t, TOR), head = add(neck, P.t + P.n, NECK);
    var seg = function (a, b) { return 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1); };
    var limb = function (root, A, l1, l2, foot) {
      var m = add(root, A[0], l1), e = add(m, A[1], l2), d = seg(root, m) + seg(m, e);
      if (foot) d += seg(e, add(e, A[1] + 90, FOOT));
      return { d: d, e: e };
    };
    var lb = limb(hip, P.ll, TH, SH, 1), ab = limb(neck, P.al, UA, FA), lf = limb(hip, P.lr, TH, SH, 1), af = limb(neck, P.ar, UA, FA);
    var back = P.fv ? '#4f46e5' : '#a5b4fc', ex = '', pp = mv.p || [];
    if (pp.indexOf('db') >= 0) [ab.e, af.e].forEach(function (h) { ex += '<rect x="' + (h[0] - 6).toFixed(1) + '" y="' + (h[1] - 2.5).toFixed(1) + '" width="12" height="5" rx="2" fill="#334155"/>'; });
    if (pp.indexOf('bar') >= 0) ex += '<line x1="' + (Math.min(ab.e[0], af.e[0]) - 14).toFixed(1) + '" y1="' + ab.e[1].toFixed(1) + '" x2="' + (Math.max(ab.e[0], af.e[0]) + 14).toFixed(1) + '" y2="' + af.e[1].toFixed(1) + '" stroke="#334155" stroke-width="3" stroke-linecap="round"/><line x1="80" y1="0" x2="80" y2="' + af.e[1].toFixed(1) + '" stroke="#94a3b8" stroke-width="1.5"/>';
    if (pp.indexOf('cable') >= 0) ex += '<line x1="' + af.e[0].toFixed(1) + '" y1="' + af.e[1].toFixed(1) + '" x2="146" y2="60" stroke="#94a3b8" stroke-width="1.5"/>';
    if (pp.indexOf('rope') >= 0) ex += '<line x1="' + af.e[0].toFixed(1) + '" y1="' + af.e[1].toFixed(1) + '" x2="' + (af.e[0] + 4).toFixed(1) + '" y2="0" stroke="#94a3b8" stroke-width="1.5"/>';
    svg.innerHTML = '<line x1="4" y1="108.5" x2="156" y2="108.5" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>' + props(pp, P) +
      '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="' + lb.d + ab.d + '" stroke="' + back + '" stroke-width="5.5"/>' +
      '<path d="' + seg(hip, neck) + '" stroke="#4338ca" stroke-width="8"/><path d="' + lf.d + af.d + '" stroke="#4f46e5" stroke-width="5.5"/></g>' + ex +
      '<circle cx="' + head[0].toFixed(1) + '" cy="' + head[1].toFixed(1) + '" r="' + HEAD + '" fill="#fdba74" stroke="#ea580c" stroke-width="1.5"/>';
  }
  var cache = {};
  function keys(id) { if (!cache[id]) cache[id] = M[id].f.map(function (k) { return solve(k); }); return cache[id]; }
  var ease = function (f) { return f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2; };
  function at(id, ms) {
    var mv = M[id], K = keys(id), n = K.length, step = mv.d + (mv.h || 0), cyc = n * step, tt = ms % cyc, i = Math.floor(tt / step), r = tt - i * step;
    var A = K[i], B = K[(i + 1) % n];
    return r < (mv.h || 0) ? A : mix(A, B, ease((r - (mv.h || 0)) / mv.d));
  }
  // live figures
  var live = [], running = false, t0 = performance.now(), paused = false;
  function loop(now) {
    if (!live.length) { running = false; return; }
    live = live.filter(function (x) { return x.svg.isConnected; });
    if (!paused) live.forEach(function (x) {
      if (x.tick++ % 3 === 0) { var r = x.svg.getBoundingClientRect(); x.vis = r.bottom > 0 && r.top < innerHeight && r.width > 0; }
      if (x.vis) draw(x.svg, at(x.id, now - t0), M[x.id]);
    });
    requestAnimationFrame(loop);
  }
  document.addEventListener('visibilitychange', function () { paused = document.hidden; });
  self.MOVES = {
    has: function (id) { return !!M[id]; },
    el: function (id, cls) {
      var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 160 120'); svg.setAttribute('class', cls || 'mv'); svg.setAttribute('aria-hidden', 'true');
      if (!M[id]) return svg;
      draw(svg, keys(id)[0], M[id]);
      live.push({ id: id, svg: svg, tick: 0, vis: true });
      if (!running) { running = true; requestAnimationFrame(loop); }
      return svg;
    },
    // fill every <i data-mv="id"> inside a box with its animation
    fill: function (box) { [].forEach.call(box.querySelectorAll('[data-mv]'), function (h) { if (h.firstChild) return; h.appendChild(self.MOVES.el(h.dataset.mv)); }); },
    // still frames, for testing
    frame: function (id, i) { var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 160 120'); draw(svg, keys(id)[i], M[id]); return svg; },
    count: function (id) { return M[id] ? M[id].f.length : 0; },
    ids: function () { return Object.keys(M); }
  };
})();
