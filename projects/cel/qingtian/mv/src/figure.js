// 角色：三维骨架（X 前、Y 下、Z 角色左侧）绕竖轴转 yaw 后正交投影，再用赛璐璐色块画出来。
// 单位 = 身高，脚底 Y=0，向上为负。yaw：0 面向镜头，90 朝屏幕右(+x)，-90 朝左，180 背对镜头。
'use strict';
const BODY = {
  teen: { H: .196, neck: .028, torso: .262, thigh: .233, shin: .22, ank: .034, foot: .105, ua: .148, fa: .132, hand: .05, sw: .073, hw: .036, k: 1 },
  girl: { H: .2, neck: .028, torso: .25, thigh: .236, shin: .222, ank: .032, foot: .092, ua: .14, fa: .126, hand: .046, sw: .06, hw: .034, k: .84 },
  kid: { H: .262, neck: .014, torso: .245, thigh: .18, shin: .168, ank: .034, foot: .094, ua: .125, fa: .108, hand: .05, sw: .066, hw: .034, k: 1.08 }
};
const GOLD = { c: '#F4D083', d: '#D79C54', l: '#8B5530', hi: '#FFF0BC' }, SILV = { c: '#D3E0F3', d: '#9BB0DA', l: '#4F5F95', hi: '#FFFFFF' };
const SKIN = { skin: '#FCE3D0', skinD: '#EDB49F', skinL: '#A8604F' };
const LOOK = {
  kong: { b: 'teen', who: 'kong', hair: GOLD, ...SKIN, eye: ['#B8671E', '#F7C04A'], top: '#F7F8FC', topD: '#BFCBE4', topL: '#5A6690', bot: '#39466E', botD: '#28325A', botL: '#1B2140', shoe: '#6A4636', shoeD: '#4A2F2A', sleeve: .42, tie: '#3FA79A' },
  ayaka: { b: 'girl', who: 'ayaka', hair: SILV, ...SKIN, eye: ['#40609E', '#9CC4F0'], top: '#F9FAFE', topD: '#C3CDE8', topL: '#5A6690', bot: '#42578F', botD: '#2E3E74', botL: '#1F2850', shoe: '#5A3F45', shoeD: '#3D2A33', sleeve: .42, sailor: '#5C7BBB', tie: '#E0718A', skirt: 1, sock: '#2E3658' }
};
LOOK.now = { ...LOOK.kong, jacket: '#3F6470', jacketD: '#2C4957', jacketL: '#1B2F3D', sleeve: 1, bot: '#45454F', botD: '#32323E', botL: '#1E1E2A' };
LOOK.kidK = { ...LOOK.kong, b: 'kid', kid: 1, top: '#FBF3DE', topD: '#DCC9A6', topL: '#7C6246', bot: '#5E8A7E', botD: '#456B66', botL: '#28443F', shorts: 1, tie: null, shoe: '#C0633F', shoeD: '#8F4430' };
LOOK.kidA = { ...LOOK.ayaka, b: 'kid', kid: 1, top: '#A9C8EE', topD: '#7C9FD4', topL: '#44588E', bot: '#A9C8EE', botD: '#7C9FD4', botL: '#44588E', sailor: '#F6F8FE', dress: 1, sock: null, shoe: '#D9707F', shoeD: '#A94C62' };

// ———— 姿势 ————
// 手臂：a 前抬角 s 外展角 e 肘弯角 w 手腕；或 to:[X,Y,Z] 局部目标；或 W:[x,y,深度?] 世界目标（tw 为权重）
const ARM = (a = .04, s = .1, e = .16, o) => ({ a, s, e, w: 0, ...o });
const LEG = (x = 0, y = 0, p = 0, o) => ({ x, y, p, ...o });
const hipY = (b, k = .992) => { const B = BODY[b]; return -(B.thigh + B.shin) * k - B.ank; };
const STAND = (b = 'teen', o = {}) => ({ hip: [0, hipY(b)], lean: 0, twist: 0, hy: 0, hp: 0, hr: 0, L: ARM(), R: ARM(), l: LEG(.012), r: LEG(-.012), ...o });
const breathe = (p, t, k = 1) => ({ ...p, hip: [p.hip[0], p.hip[1] + (Math.sin(t * 1.9) * .5 + .5) * .004 * k], lean: (p.lean || 0) + Math.sin(t * 1.9 + .6) * .008 * k });
// 走/跑。d = 已走距离（身高单位，沿面朝方向）。支撑脚相对身体的后移量恰等于身体前移量 → 脚锁地
function gait(d, b, run = 0, o = {}) {
  const B = BODY[b], L = B.thigh + B.shin, stride = (o.stride || lerp(1.62, 2.9, run)) * L, duty = lerp(.6, .34, run), ph = d / stride;
  const foot = i => {
    const f = ((ph + i * .5) % 1 + 1) % 1, half = duty * stride / 2;
    if (f < duty) { const u = f / duty, p = u < .18 ? -.3 * (1 - u / .18) : u > .52 ? lerp(.6, .9, run) * ((u - .52) / .48) ** 1.7 : 0; return LEG(lerp(half, -half, u), 0, p, { st: 1 }); }
    const u = (f - duty) / (1 - duty), pe = lerp(.6, .9, run);
    return LEG(lerp(-half, half, E.io(u)), -lerp(.1, .42, run) * L * Math.sin(Math.PI * u ** .75) * (1 - .3 * u), K(u, [[0, pe], [.35, lerp(.7, 1.35, run)], [.8, -.1], [1, -.3]]));
  };
  const l = foot(0), r = foot(1), f0 = (ph % 1 + 1) % 1, mid = Math.cos(TAU * 2 * (f0 - duty / 2)), sw = Math.cos(TAU * f0);
  return {
    hip: [0, -(L * lerp(.955, .9, run) + B.ank) + mid * lerp(-.007, .026, run)], lean: lerp(.035, .2, run) + (o.lean || 0), twist: -sw * lerp(.1, .24, run), hy: 0, hp: lerp(0, -.12, run), hr: 0,
    l, r, L: ARM(lerp(0, -.1, run) - sw * lerp(.42, .95, run), lerp(.08, .16, run), lerp(.22, 1.5, run) - sw * lerp(.12, .25, run)), R: ARM(lerp(0, -.1, run) + sw * lerp(.42, .95, run), lerp(.08, .16, run), lerp(.22, 1.5, run) + sw * lerp(.12, .25, run)), gait: 1
  };
}
const armPlain = a => ({ a: a.a ?? 0, s: a.s ?? .1, e: a.e ?? .2, w: a.w || 0, sf: a.sf ?? .45 });
function mixPose(p, q, u) {
  if (u <= 0) return p; if (u >= 1) return q; const m = mixv(p, q, u);
  for (const k of ['L', 'R']) { const a = p[k], b = q[k]; if (a.to || b.to || a.W || b.W || a.bl || b.bl) m[k] = { ...mixv(armPlain(a), armPlain(b), u), g: u < .5 ? a.g : b.g, bl: [a, b, u] }; }
  for (const k of ['l', 'r']) m[k].st = p[k].st && q[k].st;
  return m;
}
const PK = (t, ks) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) return mixPose(ks[i - 1][1], ks[i][1], (E[ks[i][2]] || E.io)((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]))); return ks[ks.length - 1][1]; };
// 轨道：[[t,x,缓动]] → 位置、速度、朝向符号、累计路程
function track(t, ks) {
  ks = ks.map(k => [k[0], k[1], k[2] || 'lin']); const x = K(t, ks), d = 1 / 120, v = (K(t + d, ks) - K(t - d, ks)) / (2 * d); let f = 0, dist = 0;
  for (let i = 1; i < ks.length; i++) { const s = Math.sign(ks[i][1] - ks[i - 1][1]); if (s && (t >= ks[i - 1][0] || !f)) f = s; if (t > ks[i - 1][0]) dist += Math.abs(K(Math.min(t, ks[i][0]), ks) - ks[i - 1][1]); }
  return { x, v, f: f || 1, dist };
}
// 由轨道直接得到移动中的姿势；减速时按速度混回站姿
function mover(t, ks, h, b, run = 0, o = {}) {
  const T = track(t, ks), yaw = o.yaw ?? 74, c = Math.sin(yaw * RAD), full = (o.full || lerp(.5, 1.6, run)) * h, k = o.k ?? clamp(Math.abs(T.v) / full * 1.7);
  const G = gait(T.dist / h / c + (o.ph || 0), b, run, o), S = o.rest || breathe(STAND(b), t);
  return { x: T.x, v: T.v, f: T.f, yaw: yaw * T.f, pose: mixPose(S, G, E.io(k)), ks };
}

// ———— 骨架求解 ————
const v3 = { add: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len: a => Math.hypot(...a) };
function ik3(S, T, l1, l2, pole) {
  let d = v3.sub(T, S), D = v3.len(d) || 1e-6; const u = d.map(v => v / D), c = clamp(D, Math.abs(l1 - l2) + .004, (l1 + l2) * .9985), a = (l1 * l1 - l2 * l2 + c * c) / (2 * c), hh = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  let p = v3.sub(pole, u.map(v => v * v3.dot(pole, u))); const pl = v3.len(p) || 1; p = p.map(v => v / pl);
  return { m: v3.add(v3.add(S, u, a), p, hh), e: v3.add(S, u, c), over: Math.max(0, D - (l1 + l2)) };
}
const TILT = .1; // 镜头略俯，深度换成少量竖向位移，正面和背面走路时脚才有前后
function solve(o) {
  const L = o.look, B = BODY[L.b], p = o.pose, yaw = (o.yaw || 0) * RAD, tw = yaw + (p.twist || 0), J = { over: 0, legOver: 0 };
  const proj = (q, a = yaw) => { const s = Math.sin(a), c = Math.cos(a), d = q[0] * c - q[2] * s; return [q[0] * s + q[2] * c, q[1] + d * TILT, d]; };
  const rotT = q => { const a = p.twist || 0, c = Math.cos(a), s = Math.sin(a); return [q[0] * c - q[2] * s, q[1], q[0] * s + q[2] * c]; }; // 胸相对胯的扭转
  const hip = [p.hip[0], p.hip[1], p.hip[2] || 0], th = p.lean || 0, sd = p.side || 0, up = [Math.sin(th), -Math.cos(th) * Math.cos(sd), Math.sin(sd)], neck = v3.add(hip, up, B.torso);
  J.hip = hip; J.neck = neck; J.up = up; J.B = B; J.proj = proj; J.yaw = yaw; J.tw = tw;
  const H0 = B.H, nk = v3.add(neck, [up[0] * .7 + .1, up[1], up[2]], B.neck); J.nk = nk; J.head = v3.add(nk, [Math.sin(th * .5 + (p.hp || 0) * .5) + .06, -1, up[2] * .5], H0 * .43); J.headYaw = tw + (p.hy || 0);
  const toLocal = w => { const lx = (w[0] - o.x) / o.h, ly = (w[1] - o.y) / o.h, d = w[2] ?? .06, s = Math.sin(yaw), c = Math.cos(yaw); let x = lx, y = ly; if (o.rot) { const cr = Math.cos(-o.rot), sr = Math.sin(-o.rot), py = p.hip[1]; y -= py; [x, y] = [x * cr - y * sr, x * sr + y * cr]; y += py; } return [x * s + d * c, y - d * TILT, x * c - d * s]; };
  for (const [k, z] of [['L', 1], ['R', -1]]) {
    const A = p[k], S = v3.add(v3.add(neck, up, -.034 * B.k), rotT([0, 0, z * B.sw]));
    const fk = q => { const c = Math.cos(q.s ?? .1), sn = Math.sin(q.s ?? .1), a2 = q.a + q.e, s2 = (q.s ?? .1) * (q.sf ?? .45) + (q.in || 0) * -1, c2 = Math.cos(s2); const el = v3.add(S, rotT([Math.sin(q.a) * c, Math.cos(q.a) * c, z * sn]), B.ua); return [el, v3.add(el, rotT([Math.sin(a2) * c2, Math.cos(a2) * c2, z * Math.sin(s2)]), B.fa)]; };
    const tgt = q => { if (q.bl) { const m = tgt(q.bl[0]), n = tgt(q.bl[1]); return { p: mixv(m.p, n.p, q.bl[2]), w: lerp(m.w, n.w, q.bl[2]) }; } const f = fk({ a: 0, e: .2, s: .1, ...armPlain(q) })[1], T = q.W ? toLocal(q.W) : q.to; if (!T) return { p: f, w: 0 }; const w = q.tw ?? 1; return { p: mixv(f, T, w), w }; };
    let el, wr; if (A.to || A.W || A.bl) { const T = tgt(A), r = ik3(S, T.p, B.ua, B.fa, rotT(A.pole || [-.45, .8, z * .45])); el = r.m; wr = r.e; if (T.w > .98) J.over = Math.max(J.over, r.over); } else [el, wr] = fk(A);
    const s = proj(S), e = proj(el), w = proj(wr); J[k] = { s, e, w, g: A.g, ha: Math.atan2(w[1] - e[1], w[0] - e[0]) + (A.w || 0) * (Math.sin(yaw) >= 0 ? -1 : 1), hs: Math.hypot(w[0] - e[0], w[1] - e[1]) / B.fa, d: (s[2] + e[2] + w[2] * 2) / 4, s3: S, e3: el, w3: wr };
  }
  for (const [k, z] of [['l', 1], ['r', -1]]) {
    const q = p[k], hp = v3.add(hip, [0, 0, z * B.hw]), fz = z * (B.hw + (q.sp ?? .004)) + (q.z || 0), c = Math.cos(q.p), s = Math.sin(q.p), bl = B.foot * .55, an = q.free ? [q.x, q.y, fz] : [q.x + bl * .5 - bl * .5 * c + B.ank * s, q.y - bl * (q.p > 0 ? 1 : .25) * Math.abs(s) - B.ank * c, fz];
    const r = ik3(hp, an, B.thigh, B.shin, [1, 0, z * (q.out || .05)]); J.legOver = Math.max(J.legOver, r.over); const A3 = r.e;
    const heel = v3.add(A3, [-.022 * c - B.ank * .62 * s, B.ank * .62 * c - .022 * s, 0]), toe = v3.add(A3, [B.foot * .72 * c - B.ank * .68 * s, B.ank * .68 * c + B.foot * .72 * s, z * .012]);
    J[k] = { h: proj(hp), k: proj(r.m), a: proj(A3), heel: proj(heel), toe: proj(toe), k3: r.m, h3: hp, a3: A3, st: q.st, x: q.x, d: proj(A3)[2] + proj(hp)[2] * 2 };
  }
  J.W = q => { let x = q[0], y = q[1]; if (o.rot) { const c = Math.cos(o.rot), s = Math.sin(o.rot), py = p.hip[1]; y -= py; [x, y] = [x * c - y * s, x * s + y * c]; y += py; } return [o.x + x * o.h, o.y + y * o.h]; };
  J.handW = k => { const A = J[k]; return J.W([A.w[0] + Math.cos(A.ha) * B.hand * .5 * A.hs, A.w[1] + Math.sin(A.ha) * B.hand * .5 * A.hs]); };
  return J;
}
// 一整条变宽肢体（肩→肘→腕 / 胯→膝→踝）：一次成形，关节不会断开
function tube(g, P, w0, w1, w2, from = 0, to = 1, grow = 0, cap = 3) {
  const [a, b, c] = P, l1 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-4, l2 = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1e-4, T = l1 + l2, r = Math.min(l1, l2) * .32, N = 20, m = .52;
  const at = s => { const d = s < m ? s / m * l1 : l1 + (s - m) / (1 - m) * l2; if (Math.abs(d - l1) < r) { const u = (d - l1 + r) / (2 * r), q0 = [b[0] + (a[0] - b[0]) / l1 * r, b[1] + (a[1] - b[1]) / l1 * r], q2 = [b[0] + (c[0] - b[0]) / l2 * r, b[1] + (c[1] - b[1]) / l2 * r], n = 1 - u; return [n * n * q0[0] + 2 * n * u * b[0] + u * u * q2[0], n * n * q0[1] + 2 * n * u * b[1] + u * u * q2[1]]; } return d < l1 ? [lerp(a[0], b[0], d / l1), lerp(a[1], b[1], d / l1)] : [lerp(b[0], c[0], (d - l1) / l2), lerp(b[1], c[1], (d - l1) / l2)]; };
  const wd = s => (s < m ? lerp(w0, w1, s / m) : lerp(w1, w2, (s - m) / (1 - m))) + grow, A = [], Z = [];
  for (let i = 0; i <= N; i++) { const s = lerp(from, to, i / N), q = at(s), q1 = at(Math.max(0, s - .03)), q2 = at(Math.min(1, s + .03)), an = Math.atan2(q2[1] - q1[1], q2[0] - q1[0]), w = wd(s) / 2; A.push([q[0] - Math.sin(an) * w, q[1] + Math.cos(an) * w, an]); Z.push([q[0] + Math.sin(an) * w, q[1] - Math.cos(an) * w]); }
  g.moveTo(A[0][0], A[0][1]); for (const q of A.slice(1)) g.lineTo(q[0], q[1]); const e = at(to), s0 = at(from), ae = A[N][2], a0 = A[0][2];
  if (cap & 2) g.arc(e[0], e[1], wd(to) / 2, ae + Math.PI / 2, ae - Math.PI / 2, true); else g.lineTo(Z[N][0], Z[N][1]);
  for (const q of Z.reverse()) g.lineTo(q[0], q[1]); if (cap & 1) g.arc(s0[0], s0[1], wd(from) / 2, a0 - Math.PI / 2, a0 + Math.PI / 2, true); g.closePath();
}
// 两色赛璐璐：底色 + 背光侧暗面
function celTube(g, c, d, ln, lw, P, w, from, to, grow, cap, sh = [.35, .2]) {
  cel(g, c, ln, lw, g => tube(g, P, ...w, from, to, grow, cap)); g.save(); g.beginPath(); tube(g, P, ...w, from, to, grow, cap); g.clip(); const k = w[0] * .42, Q = P.map(p => [p[0] + sh[0] * k * 2.2, p[1] + sh[1] * k]); g.beginPath(); g.rect(-3, -3, 6, 6); tube(g, Q, ...w, from, to, grow * .8, cap); g.fillStyle = d; g.fill('evenodd'); g.restore();
}
const LWT = .0026;
function drawHand(g, A, L, B, far) {
  const c = Math.cos(A.ha), s = Math.sin(A.ha), z = B.hand, fs = lerp(.62, 1, clamp(A.hs)), mir = A.mir || 1, hp = (x, y) => [A.w[0] + c * x * z * fs - s * y * z * mir, A.w[1] + s * x * z * fs + c * y * z * mir], sk = L.skin, ln = L.skinL, lw = LWT * .8;
  if (A.g === 'grip') { cel(g, sk, ln, lw, g => spline(g, [hp(-.2, -.24), hp(.3, -.4), hp(.85, -.38), hp(1, .02), hp(.82, .4), hp(.25, .38), hp(-.2, .24)])); for (const y of [-.15, .07, .28]) line(g, ln, lw * .8, g => { g.moveTo(...hp(.55, y)); g.lineTo(...hp(.95, y)); }); }
  else if (A.g === 'open') { for (const [y, l, r] of [[-.27, 1.42, 1.25], [-.09, 1.6, 1.1], [.1, 1.54, 1.15], [.27, 1.32, 1.35]]) line(g, ln, z * .2 + lw * 2, g => { g.moveTo(...hp(.6, y)); g.lineTo(...hp(l, y * r)); }); line(g, ln, z * .22 + lw * 2, g => { g.moveTo(...hp(.2, -.25)); g.lineTo(...hp(.85, -.72)); }); cel(g, sk, ln, lw, g => spline(g, [hp(-.2, -.24), hp(.35, -.38), hp(.85, -.36), hp(.88, .34), hp(.35, .37), hp(-.2, .24)])); for (const [y, l, r] of [[-.27, 1.42, 1.25], [-.09, 1.6, 1.1], [.1, 1.54, 1.15], [.27, 1.32, 1.35]]) line(g, sk, z * .2, g => { g.moveTo(...hp(.6, y)); g.lineTo(...hp(l, y * r)); }); line(g, sk, z * .22, g => { g.moveTo(...hp(.2, -.25)); g.lineTo(...hp(.85, -.72)); }); }
  else { cel(g, sk, ln, lw, g => spline(g, [hp(-.2, -.24), hp(.4, -.37), hp(1, -.3), hp(1.45, -.02), hp(1.2, .28), hp(.5, .36), hp(-.2, .24)])); line(g, ln, lw, g => { g.moveTo(...hp(.3, -.1)); g.quadraticCurveTo(...hp(.65, -.02), ...hp(.95, -.14)); }); }
}
function drawArm(g, A, L, B, far) {
  const k = B.k, P = [A.s, A.e, A.w], w = [.05 * k, .041 * k, .031 * k];
  celTube(g, L.skin, L.skinD, L.skinL, LWT * .8, P, w, 0, 1, 0, 3); drawHand(g, A, L, B, far);
  const c = L.jacket || L.top, d = L.jacketD || L.topD, l = L.jacketL || L.topL;
  if (L.sleeve >= 1) celTube(g, c, d, l, LWT, P, [.057 * k, .055 * k, .046 * k], 0, .97, .002, 1); else { celTube(g, c, d, l, LWT, P, [.054 * k, .074 * k, .072 * k], 0, L.sleeve, .002, 1); }
}
function drawLeg(g, Q, L, B, far) {
  const k = B.k, P = [Q.h, Q.k, Q.a], sh = (c, d, l) => { line(g, l, .042 * k + LWT * 2, g => { g.moveTo(Q.heel[0], Q.heel[1]); g.lineTo(Q.toe[0], Q.toe[1]); }); line(g, c, .042 * k, g => { g.moveTo(Q.heel[0], Q.heel[1]); g.lineTo(Q.toe[0], Q.toe[1]); }); line(g, d, .011, g => { g.moveTo(Q.heel[0], Q.heel[1] + .015 * k); g.lineTo(Q.toe[0], Q.toe[1] + .015 * k); }); };
  const bare = L.skirt || L.shorts;
  if (bare) { celTube(g, L.skin, L.skinD, L.skinL, LWT * .8, P, [.084 * k, .064 * k, .042 * k], 0, 1, 0, 3); if (L.sock) celTube(g, L.sock, mc(L.sock, '#101430', .4), '#161B38', LWT, P, [.084 * k, .064 * k, .042 * k], .64, 1, .005, 2); else celTube(g, '#FFFFFF', '#C6CFE6', L.topL, LWT * .8, P, [.084 * k, .064 * k, .042 * k], .86, 1, .005, 2); sh(L.shoe, L.shoeD, '#2A1C26'); if (L.shorts) celTube(g, L.bot, L.botD, L.botL, LWT, P, [.1 * k, .1 * k, .1 * k], 0, .44, .004, 1); }
  else { sh(L.shoe, L.shoeD, '#2A1C26'); celTube(g, L.bot, L.botD, L.botL, LWT, P, [.088 * k, .076 * k, .064 * k], .03, 1, .003, 1); }
}
function torsoShape(J, L, grow = 0) {
  const B = J.B, k = B.k, girl = L.b === 'girl', c = Math.cos(J.tw), s = Math.sin(J.tw), lev = (f, lat, dep, X = 0) => { const a = lerp(J.tw, J.yaw, f), P = J.proj(v3.add(v3.add(J.neck, J.up, -f * B.torso), [X, 0, 0])), w = Math.hypot(lat * Math.cos(a), dep * Math.sin(a)) + grow; return [[P[0] - w, P[1]], [P[0] + w, P[1]]]; };
  const lv = [lev(-.01, .026, .028), lev(.045, B.sw * .8, .036), lev(.12, B.sw + .012 * k, .046 * k), lev(.36, B.sw * (girl ? 1.02 : 1.04), .056 * k, .004), lev(.68, girl ? .046 : B.sw * .86, .044 * k), lev(L.jacket ? 1.14 : 1.06, girl ? .05 : B.sw * 1.02, .058 * k)];
  return [...lv.map(l => l[0]), ...lv.map(l => l[1]).reverse()];
}
function drawTorso(g, J, L, o) {
  const B = J.B, k = B.k, pts = torsoShape(J, L), T = (X, f, Z) => { const a = J.pose.twist || 0, c = Math.cos(a), s = Math.sin(a), q = [X * c - Z * s, 0, X * s + Z * c]; return J.proj(v3.add(v3.add(J.neck, J.up, -f * B.torso), q)); }, vis = Math.cos(J.tw), front = vis > -.25;
  const c = L.jacket || L.top, d = L.jacketD || L.topD, l = L.jacketL || L.topL;
  cel(g, c, l, LWT, g => spline(g, pts, 1, .14)); g.save(); g.beginPath(); spline(g, pts, 1, .14); g.clip();
  g.beginPath(); g.rect(-3, -3, 6, 6); spline(g, pts.map(p => [p[0] + .02 * k, p[1] - .012]), 1, .14); g.fillStyle = d; g.fill('evenodd');
  if (front) {
    if (L.jacket) { fill(g, L.top, g => poly(g, [T(.05, -.06, .03), T(.062, .3, .026), T(.062, 1.2, .034), T(.062, 1.2, -.034), T(.062, .3, -.026), T(.05, -.06, -.03)])); line(g, l, LWT * 1.4, g => { g.moveTo(...T(.05, -.06, .03)); g.lineTo(...T(.062, .3, .026)); g.lineTo(...T(.062, 1.2, .034)); g.moveTo(...T(.05, -.06, -.03)); g.lineTo(...T(.062, .3, -.026)); g.lineTo(...T(.062, 1.2, -.034)); }); }
    else if (!L.sailor) { line(g, L.topD, LWT * 1.5, g => { g.moveTo(...T(.056, .1, 0)); g.lineTo(...T(.056, 1.05, 0)); }); if (!L.kid) line(g, L.topD, LWT, g => poly(g, [T(.056, .3, .025), T(.054, .3, .052), T(.054, .46, .05), T(.056, .46, .027)])); }
  }
  g.restore();
  if (L.sailor) {
    const s = L.sailor, sl = mc(s, '#1F2850', .6);
    if (vis < .45) cel(g, s, sl, LWT * .8, g => poly(g, [T(-.03, -.02, .035), T(-.055 * k, .02, .066 * k), T(-.062 * k, .34, .062 * k), T(-.062 * k, .34, -.062 * k), T(-.055 * k, .02, -.066 * k), T(-.03, -.02, -.035)]));
    if (vis < .45 && !L.kid) line(g, '#FFFFFF', LWT * 1.3, g => poly(g, [T(-.056 * k, .05, .054 * k), T(-.062 * k, .3, .05 * k), T(-.062 * k, .3, -.05 * k), T(-.056 * k, .05, -.054 * k)], 0));
    if (front) { for (const z of [1, -1]) cel(g, s, sl, LWT * .8, g => poly(g, [T(-.01, -.03, z * .032), T(.012, .03, z * .072 * k), T(.05 * k, .2, z * .05 * k), T(.064 * k, .4, 0), T(.056 * k, .2, z * .012), T(.03, -.02, z * .026)])); if (L.tie) { const p = T(.068 * k, .4, 0), w = .034 * lerp(.55, 1, Math.abs(vis)), sw = (o.wx || 0) * .02; for (const z of [1, -1]) cel(g, L.tie, '#8E3450', LWT * .8, g => { g.moveTo(...p); g.quadraticCurveTo(p[0] + z * w * .8, p[1] - .02, p[0] + z * w, p[1] + .004); g.quadraticCurveTo(p[0] + z * w * .7, p[1] + .016, ...p); g.moveTo(...p); g.lineTo(p[0] + z * w * .35 + sw, p[1] + .055); g.lineTo(p[0] + z * w * .75 + sw, p[1] + .047); g.closePath(); }); } }
  } else if (front) {
    for (const z of [1, -1]) cel(g, L.top, L.topL, LWT * .8, g => poly(g, [T(-.005, -.045, z * .03), T(.03, .05, z * .042 * k), T(.056, .13, z * .02), T(.046, -.0, z * .003)]));
    if (L.tie && !L.jacket) { cel(g, L.tie, '#1C5F5C', LWT * .8, g => poly(g, [T(.056, .05, .008), T(.064, .42, .014), T(.064, .5, 0), T(.064, .42, -.014), T(.056, .05, -.008)])); }
  } else cel(g, L.jacket || L.top, l, LWT * .8, g => poly(g, [T(-.03, -.05, .032), T(-.045, .05, .04 * k), T(-.045, .05, -.04 * k), T(-.03, -.05, -.032)]));
}
function drawSkirt(g, J, L, o) {
  const B = J.B, k = B.k, top = v3.add(J.neck, J.up, -B.torso * (L.dress ? .62 : .72)), len = L.dress ? .2 : .185, kx = [J.l.k3[0], J.r.k3[0]], hx = J.hip[0], sw = (o.wx || 0) * .05, xf = Math.max(.088, Math.max(...kx) - hx + .03), xb = Math.min(-.088, Math.min(...kx) - hx - .005), cx = (xf + xb) / 2 + hx, dx = (xf - xb) / 2, dz = L.kid ? .112 : .098, hemY = J.hip[1] + len - clamp((dx - .1) * .5, 0, .06) - Math.abs(sw) * .25, a = J.yaw, N = 36, rim = [], wst = [];
  const flut = i => Math.sin(i * 1.7 + (o.t || 0) * 7) * .006 * Math.abs(o.wx || 0); let mn = 0, mx = 0;
  for (let i = 0; i < N; i++) { const q = i / N * TAU, r = i % 3 === 1 ? 1.03 : 1, P = J.proj([cx + dx * Math.cos(q) * r, hemY + (i % 3 === 1 ? .004 : 0) + flut(i), dz * Math.sin(q) * r]); P[0] += sw; P[1] += P[2] * .12; rim.push(P); const V = J.proj([top[0] + .053 * k * Math.cos(q), top[1], .061 * k * Math.sin(q)]); wst.push(V); if (P[0] < rim[mn][0]) mn = i; if (P[0] > rim[mx][0]) mx = i; }
  const wl = wst.reduce((m, p) => p[0] < m[0] ? p : m), wr = wst.reduce((m, p) => p[0] > m[0] ? p : m);
  // 前沿 = 从最左到最右、深度更大的一侧
  const walk = dir => { const r = []; for (let i = mn; ; i = (i + dir + N) % N) { r.push(rim[i]); if (i === mx) break; } return r; }, A = walk(1), Z = walk(-1), md = r => r.reduce((s, p) => s + p[2], 0) / r.length, F = md(A) > md(Z) ? A : Z, Bk = F === A ? Z : A;
  fill(g, L.botL, g => poly(g, [...F, ...Bk.slice().reverse()]));
  const body = g => { g.moveTo(wl[0] - .002, wl[1] - .004); g.quadraticCurveTo(lerp(wl[0], F[0][0], .3) - .012, lerp(wl[1], F[0][1], .4), F[0][0], F[0][1]); for (const p of F) g.lineTo(p[0], p[1]); const e = F[F.length - 1]; g.quadraticCurveTo(lerp(wr[0], e[0], .3) + .012, lerp(wr[1], e[1], .4), wr[0] + .002, wr[1] - .004); g.closePath(); };
  cel(g, L.bot, L.botL, LWT, body); g.save(); g.beginPath(); body(g); g.clip();
  for (let i = 0; i < N; i += 3) { const p = rim[i], q = rim[(i + 1) % N], w = wst[i]; if (p[2] - J.proj([cx, 0, 0])[2] < -.01) continue; fill(g, L.botD, g => poly(g, [w, p, q])); line(g, L.botL, LWT * .7, g => { g.moveTo(lerp(w[0], p[0], .15), lerp(w[1], p[1], .15)); g.lineTo(p[0], p[1]); }); }
  if (!L.dress) line(g, L.sailor || '#fff', LWT * 1.6, g => poly(g, F.map(p => [p[0], p[1] - .013]), 0)); g.restore();
}
// ———— 头 ————  单位 = 头高 H，原点头心
const FACE = {
  f: [[0, -.42], [.3, -.32], [.392, -.04], [.36, .2], [.2, .41], [0, .5], [-.2, .41], [-.36, .2], [-.392, -.04], [-.3, -.32]],
  q: [[.03, -.42], [.31, -.3], [.365, -.05], [.36, .17], [.235, .41], [.1, .5], [-.1, .41], [-.29, .2], [-.36, -.04], [-.27, -.32]],
  s: [[.04, -.42], [.32, -.3], [.365, -.06], [.385, .15], [.325, .4], [.21, .485], [.03, .4], [-.12, .22], [-.2, -.02], [-.15, -.3]],
  b: [[.0, -.42], [.3, -.3], [.33, -.04], [.3, .16], [.18, .32], [0, .36], [-.18, .32], [-.3, .16], [-.33, -.04], [-.3, -.3]]
};
const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
const HAIRLINE = a => { a = Math.abs(wrapA(a)) / RAD; return K(a, [[0, -.25, 'lin'], [42, -.23, 'lin'], [66, -.02, 'lin'], [82, .1, 'lin'], [104, .16, 'lin'], [130, .3, 'lin'], [180, .33, 'lin']]); };
const LOCKS = {
  // [根方位, 根高, 尖方位, 尖高, 宽, 外鼓, 齐头]
  kong: [[158, -.3, 172, .34, .3, .06], [-158, -.3, -172, .34, .3, .06], [122, -.3, 132, .36, .26, .07], [-122, -.3, -132, .36, .26, .07], [84, -.34, 88, .34, .2, .07], [-84, -.34, -88, .34, .2, .07], [64, -.42, 76, .5, .14, .08], [-64, -.42, -76, .5, .14, .08], [34, -.5, 50, .1, .2, .07], [-40, -.5, -50, .08, .2, .07], [12, -.52, 32, -.02, .19, .06], [-22, -.53, -27, -.04, .2, .06], [-2, -.54, 5, .04, .15, .06]],
  ayaka: [[165, -.2, 168, .36, .34, .05, 1], [-165, -.2, -168, .36, .34, .05, 1], [128, -.25, 130, .34, .34, .05, 1], [-128, -.25, -130, .34, .34, .05, 1], [92, -.3, 95, .34, .26, .05, 1], [-92, -.3, -95, .34, .26, .05, 1], [66, -.4, 73, .56, .15, .05, 1], [-66, -.4, -73, .56, .15, .05, 1], [40, -.48, 43, -.03, .17, .04, 1], [-40, -.48, -43, -.03, .17, .04, 1], [22, -.5, 24, -.07, .17, .04, 1], [-22, -.5, -24, -.07, .17, .04, 1], [2, -.5, 1, -.06, .18, .04, 1]]
};
function drawLock(g, PJ, q, hr, lw, wx, shadow) {
  const [a0, y0, a1, y1, w, bul, blunt] = q, r0 = Math.max(.12, .45 * Math.sqrt(Math.max(0, 1 - ((y0 + .07) / .505) ** 2)) * .93), at = (az, y, r) => PJ([r * Math.cos(az * RAD), y, r * Math.sin(az * RAD)]), A = at(a0, y0, r0), T = at(a1, y1, .43), M = at((a0 + a1) / 2, lerp(y0, y1, .5), .43 + bul), k = clamp((y1 - y0) * 1.3), T2 = [T[0] + wx * .1 * k, T[1] - Math.abs(wx) * .02 * k], fs = lerp(.55, 1, Math.abs(Math.cos(Math.atan2(M[0], Math.max(.001, M[2])) * .9))), ww = w * fs / 2;
  const an = Math.atan2(T2[1] - A[1], T2[0] - A[0]), nx = -Math.sin(an), ny = Math.cos(an), M2 = [M[0] + wx * .03 * k, M[1]];
  const path = g => { g.moveTo(A[0] - nx * ww * .6, A[1] - ny * ww * .6); if (blunt) { g.quadraticCurveTo(M2[0] - nx * ww * 1.25, M2[1] - ny * ww * 1.25, T2[0] - nx * ww * .72, T2[1] - ny * ww * .72 - .01); g.lineTo(T2[0] + nx * ww * .72, T2[1] + ny * ww * .72 + .012); } else g.quadraticCurveTo(M2[0] - nx * ww * 1.7, M2[1] - ny * ww * 1.7, T2[0], T2[1]); g.quadraticCurveTo(M2[0] + nx * ww * (blunt ? 1.25 : 1.7), M2[1] + ny * ww * (blunt ? 1.25 : 1.7), A[0] + nx * ww * .6, A[1] + ny * ww * .6); g.closePath(); };
  if (shadow) { g.save(); g.translate(.012, .055); fill(g, shadow, path); g.restore(); return; }
  fill(g, hr.c, path); const sg2 = lg(g, A[0], A[1], T2[0], T2[1], [[0, rgba(hr.l, 0)], [.22, rgba(hr.l, 0)], [.5, hr.l], [1, hr.l]]); line(g, sg2, lw * 1.25, g => { const b = blunt ? 1.25 : 1.7, e = blunt ? ww * .72 : 0; g.moveTo(A[0] - nx * ww * .6, A[1] - ny * ww * .6); g.quadraticCurveTo(M2[0] - nx * ww * b, M2[1] - ny * ww * b, T2[0] - nx * e, T2[1] - ny * e - (blunt ? .01 : 0)); if (blunt) g.lineTo(T2[0] + nx * e, T2[1] + ny * e + .012); g.quadraticCurveTo(M2[0] + nx * ww * b, M2[1] + ny * ww * b, A[0] + nx * ww * .6, A[1] + ny * ww * .6); });
  g.save(); g.beginPath(); path(g); g.clip(); fill(g, hr.d, g => { const s = nx < 0 ? 1 : -1, e = .25; g.moveTo(lerp(A[0], T2[0], .3), lerp(A[1], T2[1], .3)); g.quadraticCurveTo(M2[0] + nx * ww * e * -s, M2[1] + ny * ww * e, T2[0] - .02, T2[1] + .03); g.lineTo(T2[0] + .2, T2[1] + .05); g.lineTo(M2[0] + .16, M2[1]); g.closePath(); }); g.restore();
}
function drawEye(g, x, y, ws, os, L, e, px) {
  const op = clamp(e.open ?? 1), ew = .098 * ws, eh = .115, ink = mc(L.hair.l, '#1D1430', .72), kid = L.kid ? 1.08 : 1; g.save(); g.translate(x, y); g.scale(kid, kid);
  if (e.smile || op < .14) { const d = e.smile ? -1 : 1; line(g, ink, .026, g => { g.moveTo(-ew * .95, d < 0 ? .025 : .015); g.quadraticCurveTo(0, d < 0 ? -.075 : .06, ew * .95, d < 0 ? .025 : .015); g.moveTo(os * ew * .9, .02); g.lineTo(os * ew * 1.25, d < 0 ? .03 : -.0); }); g.restore(); return; }
  const top = -eh * (op * 1.12 - .12), sh = g => { g.moveTo(-ew, .02); g.quadraticCurveTo(-ew * .75, top * 1.05, os * ew * .1, top * 1.08); g.quadraticCurveTo(ew * .85, top * .98, ew, .02); g.quadraticCurveTo(ew * .55, eh * .82, 0, eh * .82); g.quadraticCurveTo(-ew * .55, eh * .82, -ew, .02); g.closePath(); };
  fill(g, '#FFFFFF', sh); g.save(); g.beginPath(); sh(g); g.clip(); fill(g, '#C9CFE6', g => g.rect(-ew, -eh * 1.3, ew * 2, eh * .75 + (1 - op) * eh));
  const ix = (e.gx || 0) * .032 * ws, iy = (e.gy || 0) * .025 + .004, rx = .064 * Math.max(.6, ws), ry = .094; fill(g, lg(g, 0, iy - ry, 0, iy + ry, [mc(L.eye[0], '#1A1030', .55), L.eye[0], L.eye[1]]), g => ell(g, ix, iy, rx, ry)); line(g, ink, .009, g => ell(g, ix, iy, rx, ry)); fill(g, mc(L.eye[0], '#140C28', .75), g => ell(g, ix, iy - .008, rx * .42, ry * .45)); fill(g, '#FFFFFF', g => { ell(g, ix - rx * .35, iy - ry * .45, rx * .34, ry * .27); ell(g, ix + rx * .4, iy + ry * .42, rx * .17, ry * .13); }); if (e.wet) fill(g, 'rgba(255,255,255,.75)', g => ell(g, ix, iy + ry * .72, rx * .8, ry * .2)); g.restore();
  line(g, ink, .03, g => { g.moveTo(-ew, os < 0 ? .015 : .02); g.quadraticCurveTo(-ew * .75, top * 1.05, os * ew * .1, top * 1.08); g.quadraticCurveTo(ew * .85, top * .98, ew, os > 0 ? .015 : .02); }); line(g, ink, .02, g => { g.moveTo(os * ew, .005); g.lineTo(os * ew * 1.24, -.03); }); line(g, L.skinL, .009, g => { g.moveTo(-ew * .5, eh * .84); g.quadraticCurveTo(0, eh * .92, ew * .5, eh * .84); }); g.restore();
}
function drawHead(g, J, o) {
  const L = o.look, B = J.B, z = B.H, C = J.proj(J.head), a = wrapA(J.headYaw), pit = J.pose.hp || 0, hr = L.hair, e = o.ex || {}, lw = LWT / z, wx = o.wx || 0, sg = a < 0 ? -1 : 1, m = Math.abs(a) / RAD, cs = Math.cos(a), sn = Math.sin(a);
  const PJ = q => { const c = Math.cos(pit), s = Math.sin(pit), X = q[0] * c - q[1] * s * .6, Y = q[1] * c + q[0] * s, d = X * cs - q[2] * sn; return [X * sn + q[2] * cs, Y + d * TILT * .6, d]; };
  g.save(); g.translate(C[0], C[1]); g.rotate((J.pose.hr || 0) + (J.up[0] * .35) * Math.sin(J.yaw)); g.scale(z, z);
  const cap = (r = 1) => { const n = 26, P = [], cx = -.035 * sn, cy = -.075 + pit * .03, rx = .465 * r, ry = .505 * r, yl = HAIRLINE(-Math.PI / 2 - a), yr = HAIRLINE(Math.PI / 2 - a), al = Math.asin(clamp((yl - cy) / ry, -1, 1)), ar = Math.asin(clamp((yr - cy) / ry, -1, 1)); for (let i = 0; i <= n; i++) { const q = lerp(Math.PI - al, TAU + ar, i / n); P.push([cx + Math.cos(q) * rx, cy + Math.sin(q) * ry]); } for (let i = 1; i < 24; i++) { const az = lerp(Math.PI / 2 - a, -Math.PI / 2 - a, i / 24), y = HAIRLINE(az), p = PJ([.43 * Math.cos(az), y, .43 * Math.sin(az)]); P.push([p[0], p[1]]); } return P; };
  const back = g => ell(g, -.035 * sn, -.06, .47, .5), locks = LOCKS[L.who].map(q => ({ q, d: PJ([Math.cos(q[0] * RAD) * .42, 0, Math.sin(q[0] * RAD) * .42])[2] })).sort((p, q) => p.d - q.d);
  cel(g, hr.d, hr.l, lw, back); for (const l of locks) if (l.d < -.04) drawLock(g, PJ, l.q, { ...hr, c: hr.d }, lw, wx);
  // 脸
  const pick = m < 45 ? mixv(FACE.f, FACE.q, m / 45) : m < 90 ? mixv(FACE.q, FACE.s, (m - 45) / 45) : mixv(FACE.s, FACE.b, clamp((m - 90) / 60)), F = pick.map(p => [p[0] * sg, p[1] + pit * .1]);
  const faceP = g => spline(g, F, 1, .165);
  if (m < 150) {
    cel(g, L.skin, L.skinL, lw * .9, faceP);
    if (m > 58 && m < 125) { const k = clamp((m - 58) / 25), ny = .105 + pit * .3; cel(g, L.skin, L.skinL, lw * .7, g => { g.moveTo(sg * .35, ny - .08); g.quadraticCurveTo(sg * (.372 + .008 * k), ny - .01, sg * (.385 + .034 * k), ny + .035); g.quadraticCurveTo(sg * (.392 + .012 * k), ny + .06, sg * .355, ny + .085); }); fill(g, L.skin, g => ell(g, sg * .335, ny + .01, .04, .1)); }
    g.save(); g.beginPath(); faceP(g); g.clip();
    fill(g, L.skinD, g => { g.moveTo(-.6, .6); g.lineTo(.6, .6); g.lineTo(.6, .47); g.quadraticCurveTo(0 + .1 * sn, .5, -.6, .3); g.closePath(); });
    for (const l of locks) if (l.d >= -.04) drawLock(g, PJ, l.q, hr, lw, wx, mc(L.skin, L.skinD, .75));
    const bl = e.blush ?? .3; for (const s of [1, -1]) { const p = PJ([.33, .17, s * .22]); if (p[2] > .02) { fill(g, rgr(g, p[0], p[1], .13, [rgba('#F0705F', bl), rgba('#F0705F', 0)]), g => ell(g, p[0], p[1], .13)); if (bl > .5) line(g, rgba('#D9534F', bl * .7), .012, g => { for (const i of [-1, 0, 1]) { g.moveTo(p[0] + i * .04 + .012, p[1] - .02); g.lineTo(p[0] + i * .04 - .012, p[1] + .02); } }); } }
    // 眼、眉、嘴：三维点投影，转头时自己绕过去
    for (const s of [1, -1]) {
      const p = PJ([.27, .045, s * .19]), ny = Math.cos(a + s * .5); if (ny < .06) continue; const ws = clamp(ny * 1.1, .58, 1); drawEye(g, p[0], p[1], ws, s * (cs >= 0 || true ? 1 : -1), L, e, z);
      const b = e.brow || 0, q = PJ([.32, -.125 - (e.up || 0) * .05 - (e.smile ? .015 : 0), s * .2]), w = .085 * ws, inn = -s; line(g, hr.l, .02, g => { g.moveTo(q[0] + inn * w, q[1] - b * .045); g.quadraticCurveTo(q[0], q[1] - .025, q[0] - inn * w, q[1] + b * .03 + .008); });
      if (e.tear) { const y = p[1] + .1 + (e.tear % 1) * .25; fill(g, '#DDF1FF', g => ell(g, p[0] + s * .02, y, .018, .03)); line(g, '#7FA9D8', .006, g => ell(g, p[0] + s * .02, y, .018, .03)); }
    }
    if (cs > -.2) { const p = PJ([.385, .305, 0]), w = .062 * Math.max(.42, cs), x = p[0] - (m > 50 ? sg * .03 : 0), y = p[1], M = e.mouth || 'soft', ln = '#94453F';
      if (M === 'open' || M === 'laugh' || M === 'o') { const W2 = w * (M === 'laugh' ? 1.5 : M === 'o' ? .62 : .95), hh = (M === 'laugh' ? .11 : .075) * (e.mo ?? 1); cel(g, '#B5494B', ln, .006, g => { g.moveTo(x - W2, y - .012); g.quadraticCurveTo(x, y - (M === 'o' ? .04 : -.004), x + W2, y - .012); g.quadraticCurveTo(x + W2 * .7, y + hh, x, y + hh); g.quadraticCurveTo(x - W2 * .7, y + hh, x - W2, y - .012); }); if (M === 'laugh') fill(g, '#F08E86', g => ell(g, x, y + hh * .75, W2 * .5, hh * .24)); }
      else { const c = { flat: 0, soft: .012, smile: .034, sad: -.026, press: -.004 }[M]; line(g, ln, .015, g => { g.moveTo(x - w * 1.1, y - c * .6); g.quadraticCurveTo(x, y + c * 1.6, x + w * 1.1, y - c * .6); }); }
      if (m < 60) { const n = PJ([.42, .17, 0]); line(g, L.skinL, .011, g => { g.moveTo(n[0] + sg * .004, n[1] - .012); g.lineTo(n[0] + sg * .014, n[1] + .006); }); } }
    g.restore();
    for (const s of [1, -1]) { const p = PJ([-.0, .07, s * .4]); if (p[2] > -.1 && L.who === 'kong') { cel(g, L.skin, L.skinL, lw * .8, g => ell(g, p[0], p[1], .055 * lerp(.6, 1, Math.abs(sn)), .09, s * .1)); if (s < 0 || L.kid) continue; line(g, '#E3B04B', .012, g => { g.moveTo(p[0], p[1] + .08); g.lineTo(p[0] + wx * .04, p[1] + .17); }); fill(g, '#EFF6FF', g => ell(g, p[0] + wx * .06, p[1] + .21, .022, .05, -wx * .3)); } }
  }
  if (L.who === 'kong') { const p = PJ([.08, -.56, 0]), w = wx * .12; cel(g, hr.c, hr.l, lw, g => { g.moveTo(p[0] - .05, p[1] + .12); g.quadraticCurveTo(p[0] - .12 + w * .5, p[1] - .15, p[0] + .1 * sg + w, p[1] - .2); g.quadraticCurveTo(p[0] + w * .4, p[1] - .09, p[0] + .05, p[1] + .12); g.closePath(); }); }
  // 头顶发块 + 前发
  const C0 = cap(); cel(g, hr.c, hr.l, lw, g => poly(g, C0)); g.save(); g.beginPath(); poly(g, C0); g.clip(); g.beginPath(); g.rect(-2, -2, 4, 4); ell(g, -.1, -.12, .5, .5); g.fillStyle = hr.d; g.fill('evenodd'); g.restore();
  for (const l of locks) if (l.d >= -.04) drawLock(g, PJ, l.q, hr, lw, wx);
  // 天使环
  g.save(); g.beginPath(); poly(g, C0); for (const l of locks) ; g.clip(); line(g, rgba(hr.hi, .8), .035, g => { g.moveTo(-.33, -.3 + pit * .1); g.quadraticCurveTo(-.05, -.42 + pit * .1, .24, -.36 + pit * .1); }); g.restore();
  if (L.who === 'kong') ;
  else { // 发箍与蓝色花饰
    line(g, '#2C335C', .042, g => { let st = 0; for (let i = -12; i <= 12; i++) { const b = i / 12 * 1.5, p = PJ([.02, -.09 - .44 * Math.cos(b), .47 * Math.sin(b)]); if (p[2] < -.03) { st = 0; continue; } st ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); st = 1; } });
    const p = PJ([.04, -.3, .42]), q = PJ([.04, -.3, -.42]), f = p[2] > -.1 ? p : q[2] > .2 ? null : null; if (f) { for (let i = 0; i < 5; i++) { const b = i / 5 * TAU - .4; cel(g, L.kid ? '#FFD85C' : '#F2B8C9', '#8E4A6C', lw * .7, g => ell(g, f[0] + Math.cos(b) * .055, f[1] + Math.sin(b) * .055, .046, .034, b)); } fill(g, '#FFF3C4', g => ell(g, f[0], f[1], .026)); } }
  if (o.onHead) o.onHead(g, PJ); g.restore(); J.PJ = PJ; J.headO = C;
}
// 长发（空的辫子 / 绫华的高马尾）：链条，每一节的风和惯性都比上一节晚
function hairChain(J, o, n, seg, stiff0) {
  const L = o.look, z = J.B.H, a = J.headYaw, sn = Math.sin(a), cs = Math.cos(a), kong = L.who === 'kong', C = J.proj(J.head), X = kong ? -.36 : -.33, Y = kong ? .24 : -.4, p = [C[0] + X * sn * z + (J.up[0] * .35) * Math.sin(J.yaw) * .1 * z, C[1] + Y * z + X * cs * TILT * .5 * z], t = o.t || 0, P = [p.slice()]; let q = p.slice();
  for (let i = 0; i < n; i++) { const u = i / n, lag = i * .055, v = o.velAt ? o.velAt(t - lag) / o.h : 0, w = o.windAt ? o.windAt(t - lag) : (o.wx || 0), out = kong ? 0 : clamp(1 - u * 3.2) * 1.25 * -Math.sign(sn || .001) * Math.min(1, Math.abs(sn) * 1.6), sway = (Math.sin(t * 2.1 - i * .55) * .05 + Math.sin(t * 5.3 - i * .8) * .05 * Math.abs(w)) * (.4 + u); let an = clamp(w * (.35 + u * .75) - v * (.2 + u * .3), -1.35, 1.35) + out + sway + (o.rot ? -o.rot * u * .8 : 0) + (kong ? -sn * .1 * (1 - u) : 0); q = [q[0] + Math.sin(an) * seg * z, q[1] + Math.cos(an) * seg * z]; P.push(q); }
  return P;
}
function drawTail(g, J, o) {
  const L = o.look, hr = L.hair, z = J.B.H;
  if (L.who === 'kong') { const n = L.kid ? 7 : 15, P = hairChain(J, o, n, L.kid ? .105 : .135), W0 = L.kid ? .2 : .24; const e = P[n], d = P[n - 1], an = Math.atan2(e[1] - d[1], e[0] - d[0]);
    cel(g, hr.c, hr.l, LWT, g => { const nx = -Math.sin(an), ny = Math.cos(an), s = z * .1; g.moveTo(e[0] + nx * s * .5, e[1] + ny * s * .5); g.quadraticCurveTo(e[0] + Math.cos(an) * s * 1.6 + nx * s, e[1] + Math.sin(an) * s * 1.6 + ny * s, e[0] + Math.cos(an) * s * 3, e[1] + Math.sin(an) * s * 3); g.quadraticCurveTo(e[0] + Math.cos(an) * s * 1.6 - nx * s, e[1] + Math.sin(an) * s * 1.6 - ny * s, e[0] - nx * s * .5, e[1] - ny * s * .5); g.closePath(); });
    for (let i = n - 1; i >= 0; i--) { const p = P[i], q = P[i + 1], b = Math.atan2(q[1] - p[1], q[0] - p[0]), w = z * W0 * lerp(1, .55, i / n), s = i % 2 ? 1 : -1, cx = (p[0] + q[0]) / 2 - Math.sin(b) * s * w * .17, cy = (p[1] + q[1]) / 2 + Math.cos(b) * s * w * .17; cel(g, i % 2 ? hr.c : mc(hr.c, hr.d, .45), hr.l, LWT * .8, g => ell(g, cx, cy, z * .115, w * .4, b + s * .55)); }
    const q = P[n]; cel(g, '#3FA79A', '#1C5F5C', LWT * .8, g => ell(g, q[0], q[1], z * .055, z * .07, an)); }
  else { const n = L.kid ? 8 : 13, P = hairChain(J, o, n, L.kid ? .13 : .185), wd = u => z * (L.kid ? .2 : .25) * (Math.sin(Math.PI * Math.min(1, u * .8 + .16)) * .95 + .1) * (1 - u * .3), S = (k0, k1, c, d) => { const A = [], Z = []; P.forEach((p, i) => { const q = P[Math.min(n, i + 1)], r = P[Math.max(0, i - 1)], an = Math.atan2(q[1] - r[1], q[0] - r[0]), w = wd(i / n), f = i === n ? 0 : 1; A.push([p[0] - Math.sin(an) * w * lerp(k0, 0, 1 - f), p[1] + Math.cos(an) * w * lerp(k0, 0, 1 - f)]); Z.push([p[0] - Math.sin(an) * w * k1 * f, p[1] + Math.cos(an) * w * k1 * f]); }); return [...A, ...Z.reverse()]; };
    const strand = (k, sh, m) => { const A = [], Z = []; for (let i = 0; i <= m; i++) { const p = P[i], q = P[Math.min(n, i + 1)], r = P[Math.max(0, i - 1)], an = Math.atan2(q[1] - r[1], q[0] - r[0]), u = i / m, w = wd(u) * .55, off = k * z * .15 * Math.sin(Math.PI * Math.min(1, u * .8)) + k * z * .07 * u, x = p[0] - Math.sin(an) * off, y = p[1] + Math.cos(an) * off, f = i === m ? 0 : 1; A.push([x + Math.sin(an) * w * f, y - Math.cos(an) * w * f]); Z.push([x - Math.sin(an) * w * f, y + Math.cos(an) * w * f]); } cel(g, sh, hr.l, LWT, g => spline(g, [...A, ...Z.reverse()], 1, .15)); }; strand(-1, hr.d, n - 1); strand(1, hr.d, n - 2); const M = S(-1, 1); cel(g, hr.c, hr.l, LWT, g => spline(g, M, 1, .15)); g.save(); g.beginPath(); spline(g, M, 1, .15); g.clip(); fill(g, hr.d, g => spline(g, S(-1.2, -.35), 1, .15)); for (const k of [.0, .45]) line(g, hr.l, LWT * .7, g => spline(g, P.map((p, i) => { const q = P[Math.min(n, i + 1)], r = P[Math.max(0, i - 1)], an = Math.atan2(q[1] - r[1], q[0] - r[0]), w = wd(i / n) * k; return [p[0] - Math.sin(an) * w, p[1] + Math.cos(an) * w]; }).slice(1, n), 0)); line(g, rgba('#FFFFFF', .75), z * .03, g => spline(g, P.map((p, i) => { const q = P[Math.min(n, i + 1)], r = P[Math.max(0, i - 1)], an = Math.atan2(q[1] - r[1], q[0] - r[0]), w = wd(i / n) * .22; return [p[0] - Math.sin(an) * w, p[1] + Math.cos(an) * w]; }).slice(2, 5), 0)); g.restore();
    const q = P[0], b = (o.wx || 0) * .5; for (const s of [1, -1]) cel(g, '#E0718A', '#8E3450', LWT, g => { g.moveTo(q[0], q[1]); g.quadraticCurveTo(q[0] + s * z * .16, q[1] - z * .2, q[0] + s * z * .24, q[1] - z * .05); g.quadraticCurveTo(q[0] + s * z * .17, q[1] + z * .05, q[0], q[1]); g.moveTo(q[0], q[1]); g.quadraticCurveTo(q[0] + s * z * .1 + b * z * .3, q[1] + z * .15, q[0] + s * z * .13 + b * z * .6, q[1] + z * .36); g.lineTo(q[0] + s * z * .04 + b * z * .6, q[1] + z * .32); g.closePath(); }); cel(g, '#C9566F', '#8E3450', LWT, g => ell(g, q[0], q[1], z * .05, z * .06)); }
}
let _A, _B; const DBG = { sil: 0, log: null };
// 画一个角色。o = {x,y,h,yaw,look,pose,ex,wx,windAt,velAt,t,rot,alpha,amb:[色,量],rim:[dx,dy,色,量],prop(g,J,阶段),shadow,refl}
function person(G, o) {
  o.pose = { hy: 0, hp: 0, hr: 0, twist: 0, ...o.pose }; const J = solve(o); J.pose = o.pose; const L = o.look, B = J.B; if (!_A) { _A = cv(); _B = cv(); } const g = _A.getContext('2d'), M = G.getTransform(), zoom = Math.hypot(M.a, M.b);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, W * SS, H * SS); g.setTransform(M);
  if (DBG.log) DBG.log.push({ who: L.b + '/' + L.who, x: o.x, y: o.y, h: o.h, zoom, yaw: o.yaw || 0, vx: o.v ?? null, gait: !!o.pose.gait, over: J.over, legOver: J.legOver, foot: ['l', 'r'].map(k => ({ st: J[k].st, x: J.W(J[k].toe)[0], y: J[k].toe[1] })), bones: ['L', 'R'].flatMap(k => [v3.len(v3.sub(J[k].e3, J[k].s3)) / B.ua, v3.len(v3.sub(J[k].w3, J[k].e3)) / B.fa]).concat(['l', 'r'].flatMap(k => [v3.len(v3.sub(J[k].k3, J[k].h3)) / B.thigh, v3.len(v3.sub(J[k].a3, J[k].k3)) / B.shin])), hands: ['L', 'R'].map(k => { const p = J.handW(k); return [M.a * p[0] + M.e, M.d * p[1] + M.f]; }) });
  g.save(); g.translate(o.x, o.y); g.scale(o.h, o.h); if (o.rot) { g.translate(0, o.pose.hip[1]); g.rotate(o.rot); g.translate(0, -o.pose.hip[1]); }
  const cs = Math.cos(J.headYaw), prop = s => { if (o.prop) { g.save(); if (o.rot) { g.translate(0, o.pose.hip[1]); g.rotate(-o.rot); g.translate(0, -o.pose.hip[1]); } g.scale(1 / o.h, 1 / o.h); g.translate(-o.x, -o.y); o.prop(g, J, s); g.restore(); } };
  const arms = ['L', 'R'].map(k => [k, J[k]]), isFar = k => (o.front?.includes(k) ? false : o.behind?.includes(k) ? true : J[k].d < -.012), legs = [J.l, J.r].sort((a, b) => a.d - b.d);
  prop('back'); if (cs > -.3) drawTail(g, J, o); for (const [k, A] of arms) if (isFar(k)) drawArm(g, A, L, B, 1); prop('mid');
  for (const q of legs) drawLeg(g, q, L, B);
  const nb = J.proj(v3.add(J.neck, [0, .015, 0])), hc = J.proj(J.head); celTube(g, L.skinD, L.skinD, L.skinL, LWT * .8, [nb, J.proj(J.nk), [lerp(nb[0], hc[0], .8), lerp(nb[1], hc[1], .8)]], [.046 * B.k, .042 * B.k, .042 * B.k], 0, 1, 0, 0);
  if (!L.skirt) { const a = J.proj(J.hip); cel(g, L.bot, L.botL, 0, g => ell(g, a[0], a[1] - .012, .05 * B.k + .012 * Math.abs(Math.cos(J.yaw)), .04)); } drawTorso(g, J, L, o); if (L.skirt) drawSkirt(g, J, L, o);
  const headFirst = o.armOver !== 0; if (cs <= -.3) { drawHead(g, J, o); drawTail(g, J, o); } else drawHead(g, J, o); prop('hand');
  for (const [k, A] of arms) if (!isFar(k)) drawArm(g, A, L, B, 0); prop('top'); g.restore();
  // 光：环境色 + 朝光一侧的硬边亮线
  g.setTransform(1, 0, 0, 1, 0, 0); if (DBG.sil) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#111'; g.fillRect(0, 0, W * SS, H * SS); } else {
    if (o.amb) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = rgba(o.amb[0], o.amb[1]); g.fillRect(0, 0, W * SS, H * SS); }
    if (o.rim) { const b = _B.getContext('2d'), s = o.h * zoom * .008; b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.clearRect(0, 0, W * SS, H * SS); b.drawImage(_A, 0, 0); b.globalCompositeOperation = 'destination-out'; b.drawImage(_A, -o.rim[0] * s, -o.rim[1] * s); b.globalCompositeOperation = 'source-in'; b.fillStyle = o.rim[2]; b.fillRect(0, 0, W * SS, H * SS); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = o.rim[3]; g.drawImage(_B, 0, 0); g.globalAlpha = 1; } }
  g.globalCompositeOperation = 'source-over';
  if (o.shadow !== 0) { const gy = o.gy ?? o.y; G.save(); G.globalAlpha = .3 * (o.shadow ?? 1) * (o.alpha ?? 1) * clamp(1 - (gy - o.y) / o.h * 2, .25, 1); fill(G, o.shCol || '#1E2348', g => ell(g, o.x + o.pose.hip[0] * o.h * Math.sin(J.yaw), gy + o.h * .006, o.h * .13, o.h * .018)); G.restore(); }
  G.save(); if (o.refl) { const gy = (o.gy ?? o.y) * M.d + M.f; G.setTransform(1, 0, 0, -1, 0, gy * 2 + o.h * zoom * .02); G.globalAlpha = o.refl * (o.alpha ?? 1); G.drawImage(_A, 0, 0); } G.setTransform(1, 0, 0, 1, 0, 0); G.globalAlpha = o.alpha ?? 1; G.drawImage(_A, 0, 0); G.restore(); return J;
}
