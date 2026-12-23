// 数学、缓动、固定种子随机、绘图小工具。全片画面只由时间 t 决定。
'use strict';
const W = 1920, H = 1080, SS = window.SS || 1, /* 封面用 2 倍像素重画，成片为 1 */ TAU = Math.PI * 2, RAD = Math.PI / 180;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, u) => a + (b - a) * u;
const E = {
  lin: u => clamp(u), in: u => clamp(u) ** 2, out: u => 1 - (1 - clamp(u)) ** 2, out3: u => 1 - (1 - clamp(u)) ** 3,
  io: u => { u = clamp(u); return u * u * (3 - 2 * u); },
  io3: u => { u = clamp(u); return u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; },
  back: u => { u = clamp(u); return 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2; }
};
const ss = (t, a, b) => E.io((t - a) / (b - a));
const mixv = (a, b, u) => {
  if (typeof a === 'number' && typeof b === 'number') return lerp(a, b, u);
  if (Array.isArray(a) && Array.isArray(b)) return a.map((v, i) => mixv(v, b[i], u));
  if (a && b && typeof a === 'object' && typeof b === 'object') { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = k in a && k in b ? mixv(a[k], b[k], u) : k in a ? a[k] : b[k]; return o; }
  return u < .5 ? a : b;
};
// 关键帧：[[时刻, 值, 缓动], …]
const K = (t, ks) => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) return mixv(ks[i - 1][1], ks[i][1], (E[ks[i][2]] || E.io)((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0])));
  return ks[ks.length - 1][1];
};
const hash = s => { s = String(s); let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const rng = key => { let a = hash(key); return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const h1 = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const noise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(h1(i), h1(i + 1), u) * 2 - 1; };
const cv = (w = W * SS, h = H * SS) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
// 颜色
const hex = c => { if (c[0] !== '#') { const m = c.match(/[\d.]+/g).map(Number); return m.slice(0, 3); } const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const mc = (a, b, u) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], clamp(u)))).join(',')})`; };
const rgba = (c, a) => `rgba(${hex(c).join(',')},${a})`;
const lg = (g, x0, y0, x1, y1, st) => { const l = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s, i) => Array.isArray(s) ? l.addColorStop(s[0], s[1]) : l.addColorStop(i / (st.length - 1), s)); return l; };
const rgr = (g, x, y, r, st) => { const l = g.createRadialGradient(x, y, 0, x, y, r); st.forEach((s, i) => Array.isArray(s) ? l.addColorStop(s[0], s[1]) : l.addColorStop(i / (st.length - 1), s)); return l; };
// 路径
const poly = (g, p, close = 1) => { p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); if (close) g.closePath(); };
const spline = (g, p, close = 1, k = 1 / 6) => {
  const n = p.length, at = i => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]; g.moveTo(...p[0]);
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2); g.bezierCurveTo(b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k, c[0] - (d[0] - b[0]) * k, c[1] - (d[1] - b[1]) * k, c[0], c[1]); }
  if (close) g.closePath();
};
const ell = (g, x, y, rx, ry = rx, a = 0) => { g.moveTo(x + rx * Math.cos(a), y + rx * Math.sin(a)); g.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); };
const fill = (g, c, f) => { g.beginPath(); f(g); g.fillStyle = c; g.fill(); };
const line = (g, c, w, f) => { g.beginPath(); f(g); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
// 赛璐璐块：先描边后填色，同色部件叠在一起不留缝
const cel = (g, c, ln, lw, f) => { g.beginPath(); f(g); if (lw) { g.strokeStyle = ln; g.lineWidth = lw * 2; g.lineJoin = g.lineCap = 'round'; g.stroke(); } g.fillStyle = c; g.fill(); };
