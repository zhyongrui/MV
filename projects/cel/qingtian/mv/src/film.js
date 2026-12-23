// 时间轴引擎：镜头表 → 画面；转场时前后两镜都真的在动
'use strict';
const FPS = 24, DUR = 269.75, SHOTS = []; let SHOT = null;
const shot = (id, a, b, o, draw) => SHOTS.push({ id, a, b, ...o, draw });
const BT = SONG.beats, beatAt = t => { let i = 0; while (i < BT.length - 1 && BT[i + 1] <= t) i++; return i + (t - BT[i]) / ((BT[i + 1] || BT[i] + .876) - BT[i]); };
// 场景 + 角色的组合入口：S.scene(cam, wx) → S.act(...) → S.done()
function stage(G, t, scene, cam, wx) {
  const sc = SC[scene], windAt = q => (wx.wind || 0) * (.72 + .28 * noise(q * 1.1 + 3) + .16 * Math.sin(q * 3.1)), P = PAL[wx.p], Q = wx.q ? PAL[wx.q] : P, u = wx.q ? clamp(wx.u) : 0;
  const amb = [mc(P.amb[0], Q.amb[0], u), lerp(P.amb[1], Q.amb[1], u)], rim = [mc(P.rim[0], Q.rim[0], u), lerp(P.rim[1], Q.rim[1], u)];
  sc.bg(G, cam, t, wx); const wetK = wx.wet ?? clamp((wx.rain || 0) * 1.4);
  const S = { t, cam, wx, windAt, G, gy: 0,
    act(o) { const vel = o.ks ? q => track(q, o.ks).v : null, h = o.h || 420, M = o.ks && !o.pose ? mover(t, o.ks, h, o.look.b, o.run || 0, o.go || {}) : null; const r = { y: 0, t, wx: windAt(t), windAt, velAt: vel, amb, rim: [o.rx ?? .8, -.8, rim[0], rim[1]], refl: ['street', 'yard', 'roof', 'gate'].includes(scene) ? wetK * .24 : scene === 'corr' ? .1 : 0, shadow: 1 - wetK * .5, blinkOff: 0, ...(M ? { x: M.x, yaw: M.yaw, pose: o.mod ? o.mod(M.pose, M) : M.pose, v: M.v } : {}), ...o, h }; const bl = ((t + hash(o.look.who) % 7) * .31) % 1; r.ex = { ...(r.ex || {}) }; if (!r.ex.smile && r.ex.open === undefined) r.ex.open = bl > .965 ? .05 : bl > .945 ? .5 : 1; return person(G, r); },
    done() { sc.fg(G, cam, t, wx); if (wx.rain) rain(G, cam, t, wx.rain, wx.wind || 0, wx.dry ? null : 0); if (wx.petal) petals(G, cam, t, wx.petal, wx.wind || .4); if (wx.leaf) petals(G, cam, t, wx.leaf, wx.wind || .4, 'leaf'); if (wx.seed) petals(G, cam, t, wx.seed, wx.wind || .4, 'seed'); if (wx.rain) { G.setTransform(1, 0, 0, 1, 0, 0); G.fillStyle = lg(G, 0, 0, 0, H, [rgba('#9FB4D2', .02 * wx.rain), rgba('#B4C6DC', .1 * wx.rain)]); G.fillRect(0, 0, W, H); } },
    top() { layerT(G, cam, 1); } };
  return S;
}
const _buf = [];
function drawShot(s, G, t) { SHOT = s; G.save(); G.globalAlpha = 1; s.draw(G, t, (t - s.a) / (s.b - s.a)); G.restore(); G.setTransform(1, 0, 0, 1, 0, 0); G.globalAlpha = 1; G.globalCompositeOperation = 'source-over'; }
// 转场：斜向推进的软边、伞形圆、竖向升起；方向与镜头里的运动一致
function maskPath(g, tr, u) {
  if (tr === 'R' || tr === 'L') { const x = lerp(-500, W + 500, E.io(u)), s = tr === 'R' ? 1 : -1, X = v => s > 0 ? v : W - v; poly(g, [[X(-900), -10], [X(x + 220), -10], [X(x + 60), H * .35], [X(x + 40), H * .65], [X(x - 220), H + 10], [X(-900), H + 10]]); }
  else if (tr === 'U') { const y = lerp(H + 200, -260, E.io(u)); g.moveTo(-10, H + 10); g.lineTo(-10, y + 60); for (let i = 0; i <= 12; i++) g.quadraticCurveTo(i * 160 - 80, y - 60, i * 160, y + 50); g.lineTo(W + 10, H + 10); g.closePath(); }
  else { ell(g, tr[1] ?? W / 2, tr[2] ?? H / 2, lerp(0, 1350, E.in(u) * .6 + u * .4)); }
}
function lyric(G, t) {
  G.setTransform(1, 0, 0, 1, 0, 0); for (const l of LYRICS) { if (t < l.a - .05 || t > l.b + .35) continue; const s = l.s, fs = s.length > 22 ? 42 : 48, al = clamp((l.b + .35 - t) / .35); G.font = `600 ${fs}px "Hannotate SC","HanziPen SC","Kaiti SC",sans-serif`; G.textBaseline = 'middle'; const ws = [...s].map(c => G.measureText(c).width + 3), tw = ws.reduce((a, b) => a + b, 0); let x = (W - tw) / 2; const y = 1004, span = Math.min((l.b - l.a) * .62, s.length * .24);
    [...s].forEach((c, i) => { const k = E.out((t - l.a + .05 - i / s.length * span) / .26); if (k > 0) { G.globalAlpha = al * k; G.lineJoin = 'round'; G.strokeStyle = 'rgba(28,38,78,.82)'; G.lineWidth = 9; const dy = (1 - k) * 12; G.strokeText(c, x, y + dy); G.fillStyle = '#FFFDF2'; G.fillText(c, x, y + dy); } x += ws[i]; }); G.globalAlpha = 1; }
}
function render(G, t, o = {}) {
  t = clamp(t, 0, DUR - .001); let i = SHOTS.findIndex(s => t < s.b); if (i < 0) i = SHOTS.length - 1; let s = SHOTS[i], nx = SHOTS[i + 1], pv = SHOTS[i - 1]; const T = x => x && x.tr ? (x.td || .42) : 0; let A = s, B = null, u = 0;
  if (nx && T(nx) && t > nx.a - T(nx) / 2) { A = s; B = nx; u = (t - nx.a + T(nx) / 2) / T(nx); } else if (pv && T(s) && t < s.a + T(s) / 2) { A = pv; B = s; u = (t - s.a + T(s) / 2) / T(s); }
  drawShot(A, G, t); if (B) { const b = _buf[0] || (_buf[0] = cv()); const g = b.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); drawShot(B, g, t); G.save(); G.beginPath(); maskPath(G, B.tr, u); G.save(); G.lineWidth = 34; G.strokeStyle = 'rgba(255,255,255,.8)'; G.lineJoin = 'round'; G.stroke(); G.restore(); G.clip(); G.drawImage(b, 0, 0); G.restore(); }
  if (o.lyric !== 0) lyric(G, t); const f = Math.max(clamp(1 - t / 1.2), clamp((t - 267.6) / 2)); if (f > 0) { G.fillStyle = `rgba(250,250,246,${E.io(f)})`; G.fillRect(0, 0, W, H); } return A.id + (B ? '>' + B.id : '');
}
