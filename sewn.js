// One-stroke cursive alphabet. Units: x-height = 1, baseline y = 0, y up.
// Every letter starts at (0,0) and ends on the baseline, so a whole name is one line a walker can follow.
const G = {
a:[[.42,-.02],[.78,.2],[.92,.6],[.74,.98],[.42,1],[.12,.72],[.1,.3],[.4,0],[.74,.16],[.93,.66],[1,1.02],[1.07,.6],[1.14,.18],[1.4,0]],
b:[[.24,.3],[.5,1.1],[.5,1.85],[.32,1.95],[.2,1.5],[.16,.55],[.42,0],[.8,.16],[.9,.56],[.68,.94],[.38,.86],[.18,.5],[.22,.12],[.5,0],[1.1,0]],
c:[[.1,.4],[.3,.92],[.66,1.03],[.86,.86],[.76,.72],[.64,.86],[.4,.92],[.2,.6],[.24,.2],[.52,.0],[.8,.04],[1.05,0]],
d:[[.42,-.02],[.78,.2],[.92,.6],[.74,.98],[.42,1],[.12,.72],[.1,.3],[.4,0],[.74,.16],[.93,.8],[.98,1.6],[1.03,1.98],[1.08,1.6],[1.1,.6],[1.17,.16],[1.42,0]],
e:[[.32,.16],[.72,.56],[.68,.94],[.4,1],[.14,.66],[.18,.2],[.48,0],[.78,.05],[1,0]],
f:[[.26,.3],[.52,1.1],[.54,1.85],[.38,1.97],[.28,1.5],[.26,.3],[.27,-.6],[.4,-.94],[.54,-.6],[.48,-.16],[.6,.02],[.95,0]],
g:[[.42,-.02],[.78,.2],[.92,.6],[.74,.98],[.42,1],[.12,.72],[.1,.3],[.4,0],[.74,.16],[.93,.66],[1,1.02],[1.04,.5],[1,-.5],[.76,-.94],[.5,-.7],[.76,-.26],[1.4,0]],
h:[[.24,.3],[.48,1.1],[.48,1.85],[.32,1.95],[.2,1.5],[.18,.4],[.22,.02],[.28,.4],[.46,.86],[.7,1],[.86,.7],[.9,.24],[1.15,0]],
i:[[.18,.35],[.3,.85],[.36,1.02],[.42,.85],[.46,.25],[.72,0]],
j:[[.18,.35],[.3,.85],[.37,1.02],[.43,.7],[.42,-.45],[.2,-.94],[-.04,-.7],[.2,-.26],[.8,0]],
k:[[.24,.3],[.48,1.1],[.48,1.85],[.32,1.95],[.2,1.5],[.18,.4],[.22,.02],[.28,.35],[.46,.86],[.7,1],[.78,.76],[.6,.56],[.42,.52],[.5,.4],[.72,.12],[1.05,0]],
l:[[.26,.3],[.52,1.1],[.52,1.85],[.34,1.95],[.22,1.5],[.22,.4],[.42,.02],[.75,0]],
m:[[.1,.5],[.26,.95],[.42,.95],[.48,.5],[.52,.04],[.58,.5],[.78,.97],[.94,.93],[1,.5],[1.04,.04],[1.1,.5],[1.3,.97],[1.46,.92],[1.52,.3],[1.8,0]],
n:[[.1,.5],[.26,.95],[.42,.95],[.48,.5],[.52,.04],[.58,.5],[.8,.98],[1,.92],[1.06,.3],[1.34,0]],
o:[[.45,-.02],[.82,.2],[.92,.58],[.74,.95],[.44,1],[.12,.72],[.12,.28],[.46,0],[1.1,0]],
p:[[.14,.5],[.26,1.04],[.33,.6],[.33,-.6],[.38,-.96],[.43,-.6],[.45,.5],[.66,1],[.94,.86],[.98,.36],[.72,.02],[.54,.12],[.66,.2],[1.3,0]],
q:[[.42,-.02],[.78,.2],[.92,.6],[.74,.98],[.42,1],[.12,.72],[.1,.3],[.4,0],[.74,.16],[.93,.66],[1,1.02],[1.03,.4],[1.03,-.55],[1.14,-.92],[1.27,-.6],[1.22,-.16],[1.6,0]],
r:[[.16,.5],[.26,1],[.36,1.12],[.42,.94],[.66,.9],[.76,.6],[.8,.22],[1.08,0]],
s:[[.26,.4],[.46,.95],[.53,1.1],[.6,.86],[.78,.42],[.7,.06],[.42,.02],[.34,.16],[.52,.14],[1.12,0]],
t:[[.2,.35],[.34,1.2],[.4,1.58],[.46,1.2],[.5,.24],[.78,0]],
u:[[.14,.6],[.24,1.02],[.32,.6],[.4,.12],[.62,0],[.86,.3],[.96,.8],[1.02,1.02],[1.08,.7],[1.14,.2],[1.4,0]],
v:[[.1,.6],[.2,1.02],[.3,.7],[.52,.04],[.6,.04],[.8,.7],[.94,1.05],[.9,.7],[.68,.08],[.8,-.02],[1.3,0]],
w:[[.1,.6],[.2,1.02],[.3,.7],[.48,.04],[.56,.04],[.7,.55],[.78,.9],[.86,.55],[1,.04],[1.08,.04],[1.26,.7],[1.4,1.05],[1.36,.7],[1.16,.08],[1.28,-.02],[1.78,0]],
x:[[.12,.7],[.3,1],[.46,.76],[.6,.26],[.82,0],[1.1,0]],
y:[[.14,.6],[.24,1.02],[.32,.6],[.4,.14],[.6,.02],[.82,.3],[.92,.8],[.98,1.02],[1.02,.5],[.98,-.5],[.74,-.94],[.48,-.7],[.74,-.26],[1.36,0]],
z:[[.06,.5],[.1,.94],[.3,1.02],[.74,1],[.8,.9],[.5,.45],[.22,.08],[.26,-.02],[.5,0],[1.1,0]],
"-":[[.35,0],[.75,0]]};
const LOW = {ł:"l\u0337",ß:"ss",ø:"o\u0338",đ:"d\u0335",ı:"i",æ:"ae",œ:"oe",þ:"th",ð:"d"};
// Detached marks, relative to the middle and the top of the letter.
const MARK = {
"\u0306":[[-.2,.32],[-.1,.17],[.1,.17],[.2,.32]], "\u0302":[[-.2,.15],[0,.36],[.2,.15]],
"\u0301":[[-.06,.15],[.12,.4]], "\u0300":[[.06,.15],[-.12,.4]], "\u030c":[[-.2,.36],[0,.15],[.2,.36]],
"\u0303":[[-.22,.18],[-.08,.32],[.08,.2],[.22,.34]], "\u030a":[[0,.15],[.1,.26],[0,.37],[-.1,.26],[0,.15]],
"\u0304":[[-.2,.24],[.2,.24]], "\u0307":[[0,.25],[.01,.26]],
"\u0338":[[-.46,-1.14],[.44,.12]], "\u0337":[[-.3,-1.12],[.36,-.72]], "\u0335":[[.2,-.2],[.6,-.2]]}; // the strokes of ø, ł, đ
const TWO = {"\u0308":[[[-.15,.24],[-.14,.25]],[[.15,.24],[.16,.25]]], "\u030b":[[[-.16,.15],[-.02,.4]],[[.08,.15],[.22,.4]]]};
const BELOW = {"\u0326":1,"\u0327":1,"\u0328":1};
const canWrite = name => [...name.normalize("NFD").toLowerCase()].some(c => G[LOW[c]?.[0] || c] && c !== "-");

function word(name, first) { // -> {pts, marks, w} in letter units
  const pts = [[0, 0]], marks = [];
  let x = 0, scale = first, last = null;
  const text = [...name.toLowerCase().normalize("NFD")].flatMap(c => LOW[c] ? [...LOW[c]] : [c]);
  text.forEach((c, i) => {
    if (last && (MARK[c] || TWO[c] || BELOW[c])) {
      const at = l => l.map(([a, b]) => [last.mid + a * last.k, last.top + b * last.k]);
      if (BELOW[c]) marks.push([[.04, -.2], [.06, -.34], [-.06, -.48]].map(([a, b]) => [last.mid + a, b]));
      else (TWO[c] || [MARK[c]]).forEach(l => marks.push(at(l)));
      return;
    }
    const g = G[c === " " || c === "'" || c === "’" || c === "." ? "-" : c];
    if (!g) return;
    g.forEach(p => pts.push([x + p[0] * scale, p[1] * scale]));
    const body = g.slice(0, -1), xs = body.map(p => p[0]), top = Math.max(...body.map(p => p[1]));
    last = {mid: x + scale * (Math.min(...xs) + Math.max(...xs)) / 2, top: top * scale, k: scale};
    const next = text[i + 1];
    if ("ij".includes(c) && !MARK[next] && !TWO[next]) marks.push([[last.mid - .02, last.top + .32], [last.mid - .01, last.top + .33]]);
    if (c === "t") marks.push([[x + .1 * scale, 1.08 * scale], [x + .72 * scale, 1.12 * scale]]);
    if (c === "z") marks.push([[x + .28 * scale, .5 * scale], [x + .74 * scale, .5 * scale]]);
    if (c === "x") marks.push([[x + .84 * scale, .98 * scale], [x + .18 * scale, .04 * scale]]);
    if (c === "-") marks.push([[x + .12, .52], [x + .56, .52]]);
    if (c === "'" || c === "’") marks.push([[x + .5, 1.75], [x + .4, 1.4]]);
    if (c !== "-") scale = 1;
    x += g[g.length - 1][0] * (c === "-" ? 1 : last.k);
  });
  return {pts, marks, w: x};
}

function catmull(P, step) { // centripetal Catmull-Rom, evenly spaced points
  const raw = [], d = (a, b) => Math.max(1e-4, Math.hypot(a[0] - b[0], a[1] - b[1]) ** .5);
  for (let i = 0; i < P.length - 1; i++) {
    const b = P[i], c = P[i + 1], a = P[i - 1] || [2 * b[0] - c[0], 2 * b[1] - c[1]], e = P[i + 2] || [2 * c[0] - b[0], 2 * c[1] - b[1]];
    const t1 = d(a, b), t2 = t1 + d(b, c), t3 = t2 + d(c, e);
    const mix = (p, q, u, v, t) => [((v - t) * p[0] + (t - u) * q[0]) / (v - u), ((v - t) * p[1] + (t - u) * q[1]) / (v - u)];
    for (let k = 0; k < 24; k++) {
      const t = t1 + (t2 - t1) * k / 24, A = mix(a, b, 0, t1, t), B = mix(b, c, t1, t2, t), C = mix(c, e, t2, t3, t);
      raw.push(mix(mix(A, B, 0, t2, t), mix(B, C, t1, t3, t), t1, t2, t));
    }
  }
  raw.push(P[P.length - 1]);
  const out = [raw[0]]; let need = step;
  for (let i = 1; i < raw.length; i++) {
    let a = raw[i - 1], b = raw[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    while (len >= need) { const f = need / len; a = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; out.push(a); len -= need; need = step; }
    need -= len;
  }
  return out;
}

const STEP = 6;
// Both names as ONE line: first name, a long way back underneath, second name.
function buildPath(n1, n2, xh) {
  const big = n => /^[bdfhklt]/i.test(n) ? 1.12 : 1.3, A = word(n1, big(n1)), B = word(n2, big(n2)), W = Math.max(A.w, B.w, 2.4), ax = (W - A.w) / 2, bx = (W - B.w) / 2, drop = -5.1;
  const onA = ([x, y]) => [ax + x + y * .16, y], onB = ([x, y]) => [bx + x + y * .16, y + drop]; // slant
  const e = ax + A.w, R = Math.max(e, W * .75), L = Math.min(bx, W * .25);
  const tall = B.pts.map(onB).filter(p => p[1] > drop + 1.5).map(p => p[0]), room = x => Math.min(1.1, ...tall.map(t => Math.abs(t - x + .2)));
  const m = [0, .3, -.3, .6, -.6, .9, -.9, 1.2, -1.2].map(o => W / 2 + o).filter(x => x + .9 <= R + .5 && x - 1 >= L - .4 || x === W / 2).reduce((a, b) => room(b) > room(a) + .05 ? b : a); // the small loop keeps clear of tall letters below
  const P = [[ax - 1.3, .12], [ax - .7, -.02], ...A.pts.map(onA),
    [e + .6, 0], [R + 1.1, -.3], [R + 1.3, -.95], [R + .8, -1.5], [m + .9, -1.85],
    [m - .1, -1.95], [m - .48, -2.12], [m - .56, -2.5], [m - .2, -2.76], [m + .16, -2.5], [m + .08, -2.12], [m - .3, -1.95], [m - 1, -2],
    [L - .7, -2.5], [L - 1.35, -3.2], [L - 1.3, -4.2], [L - .8, drop + .02],
    ...B.pts.map(onB), [bx + B.w + .6, drop + .02], [bx + B.w + 1.2, drop + .3]];
  const put = ([x, y]) => [x * xh, -y * xh];
  const pts = catmull(P.map(put), STEP);
  const marks = [...A.marks.map(l => l.map(p => put(onA(p)))), ...B.marks.map(l => l.map(p => put(onB(p))))]
    .map(l => { // a mark appears when the walker has passed the nearest point of its own line
      let best = 1e9, s = 0; pts.forEach((p, i) => { const q = Math.hypot(p[0] - l[0][0], p[1] - l[0][1]); if (q < best) { best = q; s = i * STEP; } });
      return {l, s}; });
  const raw = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]); });
  for (let i = 1; i < raw.length; i++) { while (raw[i] - raw[i - 1] > Math.PI) raw[i] -= 2 * Math.PI; while (raw[i] - raw[i - 1] < -Math.PI) raw[i] += 2 * Math.PI; }
  const ang = raw.map((_, i) => { let t = 0, n = 0; for (let j = Math.max(0, i - 4); j <= Math.min(raw.length - 1, i + 4); j++) { t += raw[j]; n++; } return t / n; });
  const near = (x, y) => { let b = 1e9, k = 0; pts.forEach((p, i) => { const q = Math.hypot(p[0] - x, p[1] - y); if (q < b) { b = q; k = i; } }); return k * STEP; };
  const zip = [near(...put([R + .8, -1.5])) , near(...put([L - .7, -2.5]))];
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return {pts, ang, marks, zip, len: (pts.length - 1) * STEP, xh,
    box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]};
}

// Thread, cloth and buttons. Everything is drawn here, there are no image files.
const C = {chalk: "#fbf3e2", red: "#d8472f", gold: "#eaa91f", leaf: "#4d9a62", sky: "#83bccd", rose: "#e8928c", ink: "#1b2140", wood: "#a4602f", grey: "#b9b6b0"};
const mixHex = (h, k) => "#" + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k))).toString(16).padStart(2, "0")).join("");
function button(c, x, y, col, r = 11) {
  c.save(); c.translate(x, y);
  c.fillStyle = "rgba(0,0,0,.35)"; c.beginPath(); c.arc(0, 2.5, r, 0, 7); c.fill();
  c.fillStyle = col; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.strokeStyle = mixHex(col, .74); c.lineWidth = 1.6; c.beginPath(); c.arc(0, 0, r * .72, 0, 7); c.stroke();
  c.strokeStyle = C.chalk; c.lineWidth = 1.8; c.lineCap = "round"; c.beginPath(); c.moveTo(-3, -3); c.lineTo(3, 3); c.moveTo(3, -3); c.lineTo(-3, 3); c.stroke();
  c.restore();
}

// Cloth: six dyed colours, five woven or printed patterns
const DYE = ["#27386b", "#1f5a4a", "#8c382b", "#1b566b", "#5a2746", "#84561a"], cloth = {};
function clothTile(col, kind) {
  const key = col + kind; if (cloth[key]) return cloth[key];
  const cv = document.createElement("canvas"); cv.width = cv.height = 160;
  const c = cv.getContext("2d"); c.fillStyle = col; c.fillRect(0, 0, 160, 160);
  const lt = "rgba(255,255,255,.13)", dk = "rgba(0,0,0,.16)";
  c.fillStyle = c.strokeStyle = lt; c.lineCap = "round";
  if (kind === 1) for (const [x, y] of [[40, 40], [120, 120]]) { c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); }
  if (kind === 2) { c.fillRect(0, 0, 80, 160); c.fillRect(0, 0, 160, 80); }
  if (kind === 3) { c.lineWidth = 5; for (const [x, y] of [[40, 40], [120, 120]]) { c.beginPath(); c.moveTo(x - 9, y - 9); c.lineTo(x + 9, y + 9); c.moveTo(x + 9, y - 9); c.lineTo(x - 9, y + 9); c.stroke(); } }
  if (kind === 4) { c.fillRect(20, 0, 14, 160); c.fillStyle = dk; c.fillRect(100, 0, 14, 160); }
  c.lineWidth = 1; for (let i = 0; i < 160; i += 4) { c.strokeStyle = i % 8 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.09)"; c.beginPath(); c.moveTo(0, i + .5); c.lineTo(160, i + .5); c.moveTo(i + .5, 0); c.lineTo(i + .5, 160); c.stroke(); }
  return cloth[key] = cv;
}

// The sewn line. minPx keeps it visible when the whole quilt is on screen.
function threadLine(c, path, from, to, z, minPx) {
  const i0 = Math.max(0, from / STEP | 0), i1 = Math.min(path.pts.length - 1, Math.ceil(to / STEP)); if (i1 <= i0) return;
  const w = Math.max(10, minPx / z), l = new Path2D(); l.moveTo(...path.pts[i0]); for (let i = i0 + 1; i <= i1; i++) l.lineTo(...path.pts[i]);
  path.marks.filter(m => m.s >= from && m.s < to).forEach(m => m.l.forEach((p, i) => i ? l.lineTo(...p) : l.moveTo(...p)));
  c.lineCap = c.lineJoin = "round";
  c.save(); c.translate(0, w * .32); c.strokeStyle = "rgba(8,10,28,.42)"; c.lineWidth = w * 1.12; c.stroke(l); c.restore();
  c.strokeStyle = "#cdb58c"; c.lineWidth = w; c.stroke(l);
  c.strokeStyle = C.chalk; c.lineWidth = w * .82; c.setLineDash([w * .62, w * .34]); c.lineCap = "butt"; c.stroke(l); c.setLineDash([]);
  c.lineCap = "round"; c.lineWidth = w * .5; c.stroke(l);
}

function quiltNames(cv, a, b, W = 1120, H = 840, share = 1) { // two names on patches of cloth; share = how much of the thread is sewn
  const c = cv.getContext("2d"), path = buildPath(a, b, 200), [x0, y0, x1, y1] = path.box, P = 280;
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } c.setTransform(1, 0, 0, 1, 0, 0);
  for (let r = 0; r * P < H; r++) for (let q = 0; q * P < W; q++) { c.fillStyle = c.createPattern(clothTile(DYE[(q + r * 2) % 6], (q * 7 + r * 11 + q * r) % 5), "repeat"); c.fillRect(q * P, r * P, P, P); }
  c.strokeStyle = "rgba(251,243,226,.5)"; c.lineWidth = 3; c.setLineDash([12, 9]); c.beginPath(); for (let q = P; q < W; q += P) { c.moveTo(q + 5, 0); c.lineTo(q + 5, H); } for (let r = P; r < H; r += P) { c.moveTo(0, r + 5); c.lineTo(W, r + 5); } c.stroke(); c.setLineDash([]);
  const z = Math.min((W - 110) / (x1 - x0), (H - 110) / (y1 - y0)); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-(x0 + x1) / 2, -(y0 + y1) / 2); threadLine(c, path, 0, path.len * share + 1, z, 17);
}
