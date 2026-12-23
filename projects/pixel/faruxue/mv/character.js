// 角色精灵（从 styles/hero-c.html、styles/her-a.html 原样搬来）：用“设定页调色板” SHEET_PAL 的序号画，
// 页面画完按 SHEET_TO_WORLD 换成正片调色板的序号。依赖页面里的 Comp、poly、disc、cap、line、bt、clamp。
window.SHEET_PAL = ["#0e1120", "#121830", "#19223f", "#222d52", "#2e3b66", "#7f8db6", "#b4c0de", "#e8eef9", "#17161f", "#3a4062", "#f4dccb", "#d9a996", "#b77f6f", "#2a2238", "#ffffff", "#f2efe8", "#c23b30", "#8e2a24", "#e4e2dc", "#b9bccb", "#8c90a3", "#1b1c26", "#2c2e3e", "#444761", "#c9cfdb", "#8e95a8", "#3f5b5f", "#2a4044", "#5d7c7d", "#c2a878", "#8a7552", "#5e4f38", "#c49a52", "#7c5a26", "#3a2e3c", "#b06a63", "#e9dcc0", "#3a2a1e", "#eef1f7", "#c3cadb", "#8f98b2", "#dfe7f1", "#aebbd0", "#7f8ca6", "#c9b8d8", "#9c89b0", "#6d5e82", "#eda4aa", "#d8606a", "#f2d690", "#c49a52", "#55678f"];

function face(C, fx, fy) {
  const F = [[-11, -12], [11, -12], [12, -2], [11, 6], [7, 13], [2, 17], [0, 17.5], [-2, 17], [-7, 13], [-11, 6], [-12, -2]];
  C.add(poly(F.map(([x, y]) => [fx + x, fy + y]), (x, y) => {
    const dx = x - fx;
    if (dx > 8 || (dx > 4 && y > fy + 11)) return 11;
    return 10;
  }), 0);
  // 脖子
  C.add(poly([[fx - 5, fy + 15], [fx + 5, fy + 15], [fx + 6, fy + 24], [fx - 6, fy + 24]], (x) => (x > fx + 1 ? 11 : 10)), 0);
  
  // 眼：细长、外眼角上挑，上眼线外半段加粗；瞳 2×2 带一点高光
  for (const s of [-1, 1]) {
    const ex = fx + s * 6, ey = fy + 2;
    C.dot([[ex - 2 * s, ey], [ex + 2 * s, ey], [ex + 3 * s, ey - 1]], 15);
    C.dot([[ex - s, ey], [ex, ey], [ex + s, ey], [ex, ey - 1], [ex + s, ey - 1]], 13);
    C.dot([[ex, ey - 1]], 14);
    C.dot([[ex - 3 * s, ey], [ex - 2 * s, ey - 1], [ex - s, ey - 2], [ex, ey - 2], [ex + s, ey - 2], [ex + 2 * s, ey - 2], [ex + 3 * s, ey - 2], [ex + 4 * s, ey - 2], [ex + 5 * s, ey - 3],
           [ex + 2 * s, ey - 3], [ex + 3 * s, ey - 3], [ex + 4 * s, ey - 3]], 0);
    C.dot([[ex - s, ey + 1], [ex, ey + 1], [ex + s, ey + 1], [ex + 2 * s, ey + 1]], 11);
    C.dot(line(ex - 2 * s, ey - 6, ex + 4 * s, ey - 7), 8);                                                 // 剑眉：两格粗、压低
    C.dot(line(ex - 2 * s, ey - 5, ex + 3 * s, ey - 6), 8);
  }
  C.dot(line(fx - 8, fy - 3, fx + 8, fy - 3), 11);                                                            // 刘海投在额头的影
  C.dot([[fx + 1, fy + 5], [fx + 1, fy + 6], [fx + 1, fy + 7], [fx, fy + 8]], 12);                          // 鼻影
  C.dot([[fx - 1, fy + 11], [fx, fy + 11], [fx + 1, fy + 11]], 35);                                        // 唇线
}

function bustC(cx, top) {               // 斗笠游侠·现在
  const fx = cx, fy = top + 36, C = new Comp(), hatY = fy - 9;
  C.add(cap(fx + 12, fy - 2, fx + 19, fy + 34, 3, (u) => (u > 0.85 ? 9 : 8)), 0);       // 低束的长发，甩在右肩后
  C.add(poly([[fx - 8, fy + 21], [fx + 8, fy + 21], [fx + 26, fy + 30], [fx + 30, fy + 52], [fx - 30, fy + 52], [fx - 26, fy + 30]], (x) => (x > fx + 16 ? 27 : x < fx - 18 ? 28 : 26)), 0);
  C.add(poly([[fx - 7, fy + 21], [fx + 7, fy + 21], [fx, fy + 33]], 15));
  C.dot(line(fx - 8, fy + 22, fx + 1, fy + 36), 28);
  C.dot(line(fx + 8, fy + 22, fx + 1, fy + 36), 27);
  C.dot(line(fx - 26, fy + 32, fx + 24, fy + 52), 31);                                  // 酒葫芦的背带
  C.dot(line(fx - 25, fy + 32, fx + 25, fy + 52), 30);
  // 旧皮毛披肩
  const fur = (x, y) => ((x * 3 + y * 5) % 7 === 0 ? 20 : (x + y) % 5 === 0 ? 18 : 19);
  C.add(poly([[fx - 30, fy + 27], [fx - 10, fy + 20], [fx - 5, fy + 25], [fx - 20, fy + 35], [fx - 31, fy + 35]], fur), 0);
  C.add(poly([[fx + 30, fy + 27], [fx + 10, fy + 20], [fx + 5, fy + 25], [fx + 20, fy + 35], [fx + 31, fy + 35]], fur), 0);
  face(C, fx, fy);
  // 斗笠的影子压在额头和眼睛上半截：抖动着变暗
  for (const [k, c] of C.m) {
    const x = (k & 4095) - 1024, y = (k >> 12) - 1024;
    if (c === 10 && y >= hatY + 5 && y <= hatY + 10) C.m.set(k, (y - hatY - 5) / 6 < bt(x, y) ? 11 : 10);
  }
  C.dot([[fx - 6, fy + 14], [fx - 4, fy + 15], [fx + 4, fy + 15], [fx + 6, fy + 14], [fx - 2, fy + 16], [fx + 2, fy + 16], [fx, fy + 15]], 11);   // 胡茬
  // 散发：笠下几缕，一缕斜过左眼
  C.add(poly([[fx - 13, fy - 8], [fx + 13, fy - 8], [fx + 14, fy + 6], [fx + 10, fy - 2], [fx + 6, fy - 4], [fx + 2, fy + 1], [fx, fy - 4], [fx - 4, fy + 1], [fx - 7, fy - 4], [fx - 11, fy + 2], [fx - 14, fy + 12]], 8), 0);
  C.dot(line(fx + 12, fy - 4, fx + 14, fy + 14), 8);
  // 斗笠
  C.add(poly([[fx - 36, hatY + 3], [fx, hatY - 18], [fx + 36, hatY + 3], [fx + 30, hatY + 5], [fx - 30, hatY + 5]], (x, y) => {
    const k = (x - fx) * 0.9 + (y - hatY) * 3;
    if (y >= hatY + 4) return 31;
    return ((k | 0) % 5 === 0) ? 30 : x > fx + 10 ? 30 : 29;
  }), 0);
  C.add(poly([[fx - 22, hatY - 6], [fx, hatY - 18], [fx + 14, hatY - 10], [fx + 6, hatY - 8], [fx - 2, hatY - 9], [fx - 10, hatY - 4]], (x, y) => (y < hatY - 12 ? 7 : 6)));
  C.dot([[fx - 26, hatY], [fx - 25, hatY], [fx + 22, hatY - 2], [fx + 23, hatY - 2]], 6);
  // 红穗：她系上去的发带
  C.add(cap(fx + 30, hatY + 5, fx + 31, hatY + 22, 0.8, (u) => (u > 0.7 ? 17 : 16)), 0);
  C.add(disc(fx + 31, hatY + 23, 1.6, 16), 0);
  return C;
}

function bustYoung(cx, top) {           // 回忆里的少年：没戴斗笠，半束发系红发带，衣服更亮
  const fx = cx, fy = top + 34, C = new Comp();
  C.add(cap(fx + 4, fy - 18, fx + 18, fy - 10, 3.6, 8), 0);
  C.add(cap(fx + 18, fy - 10, fx + 20, fy + 30, 3, (u) => (u > 0.85 ? 9 : 8)), 0);
  C.add(poly([[fx - 8, fy + 21], [fx + 8, fy + 21], [fx + 26, fy + 30], [fx + 30, fy + 52], [fx - 30, fy + 52], [fx - 26, fy + 30]], (x) => (x > fx + 16 ? 26 : 28)), 0);
  C.add(poly([[fx - 7, fy + 21], [fx + 7, fy + 21], [fx, fy + 33]], 15));
  C.dot(line(fx - 8, fy + 22, fx + 1, fy + 36), 26);
  C.dot(line(fx + 8, fy + 22, fx + 1, fy + 36), 26);
  face(C, fx, fy);
  C.dot([[fx + 2, fy + 10]], 35);                                                          // 一边嘴角微微上扬
  C.add(poly([[fx - 14, fy - 4], [fx - 13, fy - 15], [fx - 6, fy - 21], [fx + 4, fy - 22], [fx + 12, fy - 18], [fx + 15, fy - 8], [fx + 14, fy + 4], [fx + 12, fy - 4], [fx + 9, fy - 5], [fx + 5, fy - 8], [fx + 2, fy - 3], [fx - 1, fy - 8], [fx - 5, fy - 4], [fx - 9, fy - 6], [fx - 12, fy], [fx - 13, fy + 8]], (x, y) => (y === fy - 17 && x > fx - 8 && x < fx + 2 ? 9 : 8)), 0);
  C.add(cap(fx + 7, fy - 20, fx + 11, fy - 21, 1.6, 16), 0);
  C.add(cap(fx + 11, fy - 21, fx + 26, fy - 15, 0.9, (u) => (u > 0.6 ? 17 : 16)), 0);
  C.add(cap(fx + 11, fy - 20, fx + 27, fy - 9, 0.9, (u) => (u > 0.6 ? 17 : 16)), 0);
  return C;
}

function headSmall(C, cx, hy) {
  C.add(poly([[cx - 5, hy - 4], [cx + 5, hy - 4], [cx + 5, hy + 2], [cx + 3, hy + 5], [cx, hy + 7], [cx - 3, hy + 5], [cx - 5, hy + 2]], (x) => (x > cx + 2 ? 11 : 10)), 0);
  C.dot([[cx - 3, hy + 1], [cx - 2, hy + 1], [cx + 2, hy + 1], [cx + 3, hy + 1]], 13);
  C.dot([[cx - 4, hy], [cx - 3, hy], [cx + 3, hy], [cx + 4, hy]], 0);
}

function robe(C, cx, hy, foot, lit, mid, dark, belt) {
  C.add(cap(cx - 8, hy + 9, cx - 9, hy + 24, 2.3, (u) => (u > 0.92 ? 10 : dark)), 0);
  C.add(cap(cx + 8, hy + 9, cx + 9, hy + 24, 2.3, (u) => (u > 0.92 ? 10 : dark)), 0);
  C.add(poly([[cx - 8, hy + 7], [cx + 8, hy + 7], [cx + 5, hy + 21], [cx + 9, foot - 2], [cx - 9, foot - 2], [cx - 5, hy + 21]], (x, y) => {
    if (y === hy + 20 || y === hy + 21) return belt;
    return x > cx + 3 ? dark : x < cx - 4 ? lit : mid;
  }), 0);
  C.dot(line(cx - 4, hy + 8, cx + 2, hy + 15), dark);
  C.dot([[cx - 4, foot - 1], [cx - 3, foot - 1], [cx + 2, foot - 1], [cx + 3, foot - 1]], 0);
}

function figC(cx, foot) {
  const C = new Comp(), hy = foot - 46;
  robe(C, cx, hy, foot, 28, 26, 27, 34);
  C.add(poly([[cx - 11, hy + 10], [cx - 4, hy + 6], [cx - 3, hy + 9], [cx - 10, hy + 13]], 20), 0);
  C.add(poly([[cx + 11, hy + 10], [cx + 4, hy + 6], [cx + 3, hy + 9], [cx + 10, hy + 13]], 20), 0);
  C.add(disc(cx + 6, hy + 26, 2, 32), 0); C.add(disc(cx + 6, hy + 23, 1.4, 32), 0);   // 酒葫芦
  headSmall(C, cx, hy);
  C.add(poly([[cx - 6, hy - 1], [cx + 6, hy - 1], [cx + 6, hy + 4], [cx + 3, hy], [cx - 3, hy], [cx - 6, hy + 4]], 8), 0);
  C.add(poly([[cx - 13, hy - 1], [cx, hy - 9], [cx + 13, hy - 1], [cx + 11, hy], [cx - 11, hy]], (x) => (x > cx + 3 ? 30 : 29)), 0);
  C.dot([[cx - 5, hy - 4], [cx - 4, hy - 5], [cx - 3, hy - 5], [cx - 2, hy - 6], [cx - 1, hy - 7], [cx, hy - 8]], 7);
  C.add(cap(cx + 11, hy, cx + 11, hy + 7, 0.6, 16));
  return C;
}

function figYoung(cx, foot) {
  const C = new Comp(), hy = foot - 46;
  C.add(cap(cx + 3, hy - 8, cx + 9, hy + 14, 1.8, 8), 0);
  robe(C, cx, hy, foot, 28, 28, 26, 34);
  headSmall(C, cx, hy);
  C.dot([[cx - 1, hy + 4], [cx, hy + 4], [cx + 1, hy + 4]], 35);
  C.add(poly([[cx - 6, hy - 1], [cx - 6, hy - 6], [cx - 2, hy - 9], [cx + 4, hy - 9], [cx + 6, hy - 5], [cx + 6, hy + 2], [cx + 4, hy - 2], [cx + 1, hy - 3], [cx - 1, hy], [cx - 2, hy - 3], [cx - 5, hy + 3]], 8), 0);
  C.add(cap(cx + 4, hy - 8, cx + 11, hy - 5, 0.7, 16));
  C.add(cap(cx + 4, hy - 7, cx + 12, hy - 2, 0.7, 17));
  return C;
}

function seatC(cx, seat, pose, sway) {
  // 坐姿正面：大腿朝前被透视压短，膝盖分开；袍摆从两膝之间垂下；小腿垂到地面（seat + 16）
  const C = new Comp(), hy = seat - 25, floor = seat + 16;
  C.add(cap(cx + 5, hy + 2, cx + 9, hy + 20, 1.5, 8), 0);                                // 低束的长发
  C.add(cap(cx - 6, seat + 2, cx - 7, floor - 2, 1.9, 21), 0);                            // 小腿（深色裤）
  C.add(cap(cx + 6, seat + 2, cx + 7, floor - 2, 1.9, 21), 0);
  C.dot([[cx - 9, floor - 1], [cx - 8, floor - 1], [cx - 7, floor - 1], [cx - 6, floor - 1], [cx + 6, floor - 1], [cx + 7, floor - 1], [cx + 8, floor - 1], [cx + 9, floor - 1]], 0);
  C.add(poly([[cx - 6, seat - 4], [cx + 6, seat - 4], [cx + 11, seat + 2], [cx + 4, seat + 4], [cx + 3, seat + 11], [cx - 3, seat + 11], [cx - 4, seat + 4], [cx - 11, seat + 2]], (x, y) => (y > seat + 3 ? 27 : x > cx + 5 ? 27 : 26)), 0);   // 两膝 + 中间垂下的袍摆
  C.add(poly([[cx - 8, hy + 8], [cx + 8, hy + 8], [cx + 6, seat - 3], [cx - 6, seat - 3]], (x, y) => (y >= seat - 5 ? 34 : x > cx + 4 ? 27 : x < cx - 5 ? 28 : 26)), 0);
  C.dot(line(cx - 4, hy + 9, cx + 2, hy + 15), 27);
  C.add(disc(cx + 8, seat - 1, 2, 32), 0); C.add(disc(cx + 8, seat - 4, 1.3, 32), 0);   // 葫芦挂在腰侧
  C.add(poly([[cx - 11, hy + 10], [cx - 4, hy + 7], [cx - 3, hy + 10], [cx - 10, hy + 13]], 19), 0);
  C.add(poly([[cx + 11, hy + 10], [cx + 4, hy + 7], [cx + 3, hy + 10], [cx + 10, hy + 13]], 19), 0);
  C.add(cap(cx - 8, hy + 11, cx - 10, seat - 3, 2.2, 27), 0);                             // 左手搭在左膝上
  C.add(cap(cx - 10, seat - 3, cx - 8, seat + 1, 2, (u) => (u > 0.75 ? 10 : 27)), 0);
  const A = [{ e: [cx + 12, seat - 6], h: [cx + 16, seat - 9] }, { e: [cx + 14, seat - 9], h: [cx + 17, hy + 8] }, { e: [cx + 15, hy + 13], h: [cx + 17, hy + 2] }, { e: [cx + 13, hy + 14], h: [cx + 5, hy + 6] }][pose];   // 第 4 张：杯子送到嘴边
  C.add(cap(cx + 8, hy + 11, A.e[0], A.e[1], 2.2, 27), 0);
  C.add(cap(A.e[0], A.e[1], A.h[0], A.h[1] + 1, 2, (u) => (u > 0.85 ? 10 : 26)), 0);
  C.add(poly([[A.h[0] - 2, A.h[1] - 4], [A.h[0] + 3, A.h[1] - 4], [A.h[0] + 2, A.h[1] - 1], [A.h[0] - 1, A.h[1] - 1]], 15), 0);
  // 头
  C.add(poly([[cx - 5, hy - 4], [cx + 5, hy - 4], [cx + 5, hy + 2], [cx + 3, hy + 5], [cx, hy + 7], [cx - 3, hy + 5], [cx - 5, hy + 2]], (x, y) => (y < hy - 1 ? 11 : x > cx + 2 ? 11 : 10)), 0);
  C.dot([[cx - 3, hy], [cx - 2, hy], [cx + 2, hy], [cx + 3, hy]], 0);
  C.dot([[cx - 2, hy + 1], [cx + 2, hy + 1]], 13);
  C.add(poly([[cx - 6, hy - 3], [cx - 4, hy - 3], [cx - 4, hy + 4], [cx - 6, hy + 7]], 8), 0);
  C.add(poly([[cx + 4, hy - 3], [cx + 6, hy - 3], [cx + 6, hy + 7], [cx + 4, hy + 4]], 8), 0);
  C.add(poly([[cx - 15, hy - 3], [cx, hy - 12], [cx + 15, hy - 3], [cx + 13, hy - 2], [cx - 13, hy - 2]], (x, y) => (y >= hy - 3 ? 31 : x > cx + 4 ? 30 : ((x - y) % 4 === 0 ? 30 : 29))), 0);
  C.dot([[cx - 9, hy - 7], [cx - 8, hy - 8], [cx - 7, hy - 8], [cx - 6, hy - 9], [cx - 5, hy - 9], [cx - 4, hy - 10], [cx - 3, hy - 10], [cx - 2, hy - 11], [cx - 1, hy - 11], [cx, hy - 12], [cx + 1, hy - 11]], 7);
  C.dot([[cx - 6, hy - 8], [cx - 4, hy - 9], [cx - 2, hy - 10]], 6);
  C.add(cap(cx + 13, hy - 2, cx + 13 + sway, hy + 5, 0.6, (u) => (u > 0.7 ? 17 : 16)));
  return C;
}

function faceF(C, fx, fy) {
  const F = [[-10, -12], [10, -12], [11, -2], [10, 6], [6, 12], [2, 15], [0, 15.5], [-2, 15], [-6, 12], [-10, 6], [-11, -2]];
  C.add(poly(F.map(([x, y]) => [fx + x, fy + y]), (x, y) => (x - fx > 8 || (x - fx > 5 && y > fy + 10) ? 11 : 10)), 0);
  C.add(poly([[fx - 4, fy + 13], [fx + 4, fy + 13], [fx + 5, fy + 22], [fx - 5, fy + 22]], (x) => (x > fx + 1 ? 11 : 10)), 0);
  for (const s of [-1, 1]) {
    const ex = fx + s * 5.5 | 0, ey = fy + 2;
    C.dot([[ex - 2 * s, ey], [ex - 2 * s, ey + 1], [ex + 2 * s, ey + 1]], 15);
    C.dot([[ex - s, ey - 1], [ex, ey - 1], [ex + s, ey - 1], [ex - s, ey], [ex, ey], [ex + s, ey], [ex - s, ey + 1], [ex, ey + 1], [ex + s, ey + 1], [ex, ey + 2]], 51);
    C.dot([[ex, ey], [ex - s, ey - 1]], 13);
    C.dot([[ex, ey - 1], [ex + s, ey + 1]], 14);
    C.dot([[ex - 2 * s, ey - 1], [ex - s, ey - 2], [ex, ey - 2], [ex + s, ey - 2], [ex + 2 * s, ey - 2], [ex + 3 * s, ey - 1], [ex + 4 * s, ey - 1], [ex + 2 * s, ey - 3], [ex + 3 * s, ey - 2]], 0);   // 上睫毛，外角长一点
    C.dot([[ex - s, ey + 3], [ex, ey + 3]], 11);
    C.dot([[ex - 2 * s, ey - 5], [ex - s, ey - 6], [ex, ey - 6], [ex + s, ey - 6], [ex + 2 * s, ey - 6], [ex + 3 * s, ey - 5]], 9);   // 细弯眉
    C.dot([[ex + s, ey + 5], [ex + 2 * s, ey + 5]], 47);                                             // 腮红
  }
  C.dot([[fx, fy + 7]], 11);
  C.dot([[fx - 1, fy + 10], [fx, fy + 10], [fx + 1, fy + 10]], 48);
}

function bustA(cx, top) {         // 发如雪
  const fx = cx, fy = top + 34, C = new Comp();
  C.add(poly([[fx - 14, fy - 14], [fx + 14, fy - 14], [fx + 18, fy + 10], [fx + 21, fy + 40], [fx + 18, fy + 50], [fx + 13, fy + 46], [fx + 8, fy + 50], [fx - 8, fy + 50], [fx - 13, fy + 46], [fx - 18, fy + 50], [fx - 21, fy + 40], [fx - 18, fy + 10]], (x) => (x > fx + 15 ? 40 : 39)), 0);   // 披到背后的长发，发尾分几绺
  C.add(cap(fx + 13, fy - 14, fx + 19, fy - 12, 2, 16), 0);                                        // 发后的朱红结
  C.add(cap(fx + 18, fy - 12, fx + 24, fy + 2, 0.9, (u) => (u > 0.6 ? 17 : 16)), 0);
  C.add(cap(fx + 18, fy - 11, fx + 21, fy + 6, 0.9, (u) => (u > 0.6 ? 17 : 16)), 0);
  C.add(poly([[fx - 7, fy + 19], [fx + 7, fy + 19], [fx + 24, fy + 30], [fx + 28, fy + 54], [fx - 28, fy + 54], [fx - 24, fy + 30]], (x) => (x > fx + 14 ? 42 : 41)), 0);
  C.dot(line(fx - 7, fy + 20, fx + 3, fy + 34), 42); C.dot(line(fx + 7, fy + 20, fx - 1, fy + 30), 43);
  C.add(poly([[fx - 26, fy + 26], [fx - 7, fy + 18], [fx - 3, fy + 23], [fx - 18, fy + 33], [fx - 28, fy + 33]], (x, y) => ((x + y) % 4 === 0 ? 39 : 38)), 0);    // 白毛领
  C.add(poly([[fx + 26, fy + 26], [fx + 7, fy + 18], [fx + 3, fy + 23], [fx + 18, fy + 33], [fx + 28, fy + 33]], (x, y) => ((x + y) % 4 === 0 ? 39 : 38)), 0);
  faceF(C, fx, fy);
  // 银白刘海：齐眉、中间分开一点，两侧长鬓垂过肩
  C.add(poly([[fx - 13, fy - 2], [fx - 12, fy - 15], [fx - 5, fy - 21], [fx + 5, fy - 21], [fx + 12, fy - 15], [fx + 13, fy - 2], [fx + 10, fy - 4], [fx + 8, fy - 2], [fx + 5, fy - 4], [fx + 2, fy - 3], [fx, fy - 6], [fx - 2, fy - 3], [fx - 5, fy - 4], [fx - 8, fy - 2], [fx - 10, fy - 4]], (x, y) => (y === fy - 16 && Math.abs(x - fx + 3) < 5 ? 38 : x > fx + 6 ? 40 : 39)), 0);
  // 两侧长鬓：上宽下尖、往外飘一点，不描内轮廓
  C.add(poly([[fx - 13, fy - 8], [fx - 9, fy - 6], [fx - 9, fy + 12], [fx - 11, fy + 30], [fx - 14, fy + 34], [fx - 16, fy + 20], [fx - 15, fy + 4]], (x) => (x < fx - 13 ? 40 : 39)));
  C.add(poly([[fx + 13, fy - 8], [fx + 9, fy - 6], [fx + 9, fy + 12], [fx + 11, fy + 30], [fx + 14, fy + 34], [fx + 16, fy + 20], [fx + 15, fy + 4]], (x) => (x > fx + 12 ? 40 : 39)));
  C.dot(line(fx - 10, fy + 6, fx - 12, fy + 28), 40); C.dot(line(fx + 10, fy + 6, fx + 12, fy + 28), 40);
  C.dot(line(fx - 6, fy - 19, fx + 2, fy - 21), 38);
  C.dot(line(fx - 4, fy - 14, fx - 6, fy - 4), 40); C.dot(line(fx + 5, fy - 14, fx + 7, fy - 4), 40);
  C.dot(line(fx - 16, fy + 14, fx - 18, fy + 44), 40); C.dot(line(fx + 17, fy + 14, fx + 19, fy + 44), 40);                                                                 // 头顶一道光
  C.dot(line(fx + 8, fy - 19, fx + 14, fy - 14), 24);                                                                // 银簪斜插在脑后
  return C;
}

function headF(C, cx, hy) {
  C.add(poly([[cx - 5, hy - 4], [cx + 5, hy - 4], [cx + 5, hy + 2], [cx + 3, hy + 5], [cx, hy + 6], [cx - 3, hy + 5], [cx - 5, hy + 2]], (x) => (x > cx + 2 ? 11 : 10)), 0);
  C.dot([[cx - 3, hy + 1], [cx - 2, hy + 1], [cx + 2, hy + 1], [cx + 3, hy + 1], [cx - 3, hy + 2], [cx + 3, hy + 2]], 13);
  C.dot([[cx - 4, hy + 3], [cx + 4, hy + 3]], 47);
}

function dress(C, cx, hy, foot, lit, dark, sash) {
  C.add(cap(cx - 7, hy + 8, cx - 9, hy + 22, 2.4, (u) => (u > 0.92 ? 10 : dark)), 0);
  C.add(cap(cx + 7, hy + 8, cx + 9, hy + 22, 2.4, (u) => (u > 0.92 ? 10 : dark)), 0);
  C.add(poly([[cx - 6, hy + 7], [cx + 6, hy + 7], [cx + 5, hy + 15], [cx + 11, foot - 1], [cx - 11, foot - 1], [cx - 5, hy + 15]], (x, y) => (y === hy + 14 || y === hy + 15 ? sash : x > cx + 4 ? dark : lit)), 0);
  C.dot(line(cx - 3, hy + 8, cx + 2, hy + 13), dark);
  C.dot(line(cx - 3, hy + 18, cx - 6, foot - 2), dark);
  C.dot(line(cx + 2, hy + 18, cx + 4, foot - 2), dark);
}

function figA(cx, foot) {
  const C = new Comp(), hy = foot - 44;
  C.add(poly([[cx - 7, hy - 2], [cx + 7, hy - 2], [cx + 8, hy + 22], [cx - 8, hy + 22]], 39), 0);
  dress(C, cx, hy, foot, 41, 42, 16);
  C.add(poly([[cx - 10, hy + 9], [cx - 3, hy + 6], [cx - 2, hy + 9], [cx - 9, hy + 11]], 38), 0);
  C.add(poly([[cx + 10, hy + 9], [cx + 3, hy + 6], [cx + 2, hy + 9], [cx + 9, hy + 11]], 38), 0);
  headF(C, cx, hy);
  C.add(poly([[cx - 6, hy + 4], [cx - 6, hy - 6], [cx - 2, hy - 9], [cx + 2, hy - 9], [cx + 6, hy - 6], [cx + 6, hy + 4], [cx + 4, hy - 2], [cx, hy - 3], [cx - 4, hy - 2]], 39), 0);
  C.add(cap(cx + 5, hy - 6, cx + 10, hy + 2, 0.7, 16));
  return C;
}

function seatA(cx, seat, pose, sway) {
  const C = new Comp(), hy = seat - 23, floor = seat + 16;
  C.add(poly([[cx - 7, hy - 2], [cx + 7, hy - 2], [cx + 9, hy + 12], [cx + 10, hy + 22], [cx - 10, hy + 22], [cx - 9, hy + 12]], (x) => (x > cx + 6 ? 40 : 39)), 0);   // 背后的白发
  C.add(poly([[cx - 6, seat - 2], [cx + 6, seat - 2], [cx + 11, seat + 3], [cx + 12, floor - 1], [cx - 12, floor - 1], [cx - 11, seat + 3]], (x, y) => (x > cx + 5 ? 42 : (y - seat) % 6 === 0 && x < cx ? 42 : 41)), 0);   // 裙摆垂到地
  C.add(poly([[cx - 6, hy + 7], [cx + 6, hy + 7], [cx + 5, seat - 1], [cx - 5, seat - 1]], (x, y) => (y >= seat - 4 && y <= seat - 3 ? 16 : x > cx + 3 ? 42 : 41)), 0);
  C.dot(line(cx - 3, hy + 8, cx + 2, hy + 13), 42);
  C.add(poly([[cx - 10, hy + 9], [cx - 3, hy + 6], [cx - 2, hy + 9], [cx - 9, hy + 11]], 38), 0);
  C.add(poly([[cx + 10, hy + 9], [cx + 3, hy + 6], [cx + 2, hy + 9], [cx + 9, hy + 11]], 38), 0);
  C.add(cap(cx + 7, hy + 10, cx + 9, seat - 3, 2.1, 42), 0);                                 // 左手（画面右）搭在膝上
  C.add(cap(cx + 9, seat - 3, cx + 6, seat + 1, 1.9, (u) => (u > 0.75 ? 10 : 41)), 0);
  const A = [{ e: [cx - 12, seat - 6], h: [cx - 16, seat - 9] }, { e: [cx - 14, seat - 9], h: [cx - 17, hy + 8] }, { e: [cx - 14, hy + 13], h: [cx - 16, hy + 3] }][pose];
  C.add(cap(cx - 7, hy + 10, A.e[0], A.e[1], 2.1, 41), 0);
  C.add(cap(A.e[0], A.e[1], A.h[0], A.h[1] + 1, 1.9, (u) => (u > 0.85 ? 10 : 41)), 0);
  C.add(poly([[A.h[0] - 3, A.h[1] - 4], [A.h[0] + 2, A.h[1] - 4], [A.h[0] + 1, A.h[1] - 1], [A.h[0] - 2, A.h[1] - 1]], 15), 0);
  C.add(poly([[cx - 5, hy - 4], [cx + 5, hy - 4], [cx + 5, hy + 2], [cx + 3, hy + 5], [cx, hy + 6], [cx - 3, hy + 5], [cx - 5, hy + 2]], (x) => (x > cx + 2 ? 11 : 10)), 0);
  C.dot([[cx - 3, hy + 1], [cx - 2, hy + 1], [cx + 2, hy + 1], [cx + 3, hy + 1], [cx - 3, hy + 2], [cx + 3, hy + 2]], 51);
  C.dot([[cx - 4, hy + 3], [cx + 4, hy + 3]], 47);
  C.add(poly([[cx - 6, hy + 5], [cx - 6, hy - 6], [cx - 2, hy - 9], [cx + 2, hy - 9], [cx + 6, hy - 6], [cx + 6, hy + 5], [cx + 4, hy - 1], [cx + 2, hy - 3], [cx, hy - 2], [cx - 2, hy - 3], [cx - 4, hy - 1]], (x, y) => (y === hy - 7 && x < cx ? 38 : 39)), 0);
  C.add(cap(cx + 5, hy - 6, cx + 10 + sway, hy + 2, 0.7, (u) => (u > 0.6 ? 17 : 16)));    // 朱红发带
  C.add(cap(cx + 5, hy - 5, cx + 9 + sway, hy + 5, 0.7, (u) => (u > 0.6 ? 17 : 16)));
  return C;
}

function seatYoung(cx, seat, pose) {
  const sway = 0;
  // 坐姿正面：大腿朝前被透视压短，膝盖分开；袍摆从两膝之间垂下；小腿垂到地面（seat + 16）
  const C = new Comp(), hy = seat - 25, floor = seat + 16;
  C.add(cap(cx + 5, hy + 2, cx + 9, hy + 20, 1.5, 8), 0);                                // 低束的长发
  C.add(cap(cx - 6, seat + 2, cx - 7, floor - 2, 1.9, 21), 0);                            // 小腿（深色裤）
  C.add(cap(cx + 6, seat + 2, cx + 7, floor - 2, 1.9, 21), 0);
  C.dot([[cx - 9, floor - 1], [cx - 8, floor - 1], [cx - 7, floor - 1], [cx - 6, floor - 1], [cx + 6, floor - 1], [cx + 7, floor - 1], [cx + 8, floor - 1], [cx + 9, floor - 1]], 0);
  C.add(poly([[cx - 6, seat - 4], [cx + 6, seat - 4], [cx + 11, seat + 2], [cx + 4, seat + 4], [cx + 3, seat + 11], [cx - 3, seat + 11], [cx - 4, seat + 4], [cx - 11, seat + 2]], (x, y) => (y > seat + 3 ? 27 : x > cx + 5 ? 27 : 26)), 0);   // 两膝 + 中间垂下的袍摆
  C.add(poly([[cx - 8, hy + 8], [cx + 8, hy + 8], [cx + 6, seat - 3], [cx - 6, seat - 3]], (x, y) => (y >= seat - 5 ? 34 : x > cx + 4 ? 27 : x < cx - 5 ? 28 : 28)), 0);
  C.dot(line(cx - 4, hy + 9, cx + 2, hy + 15), 27);
      C.add(cap(cx - 8, hy + 11, cx - 10, seat - 3, 2.2, 27), 0);                             // 左手搭在左膝上
  C.add(cap(cx - 10, seat - 3, cx - 8, seat + 1, 2, (u) => (u > 0.75 ? 10 : 27)), 0);
  const A = [{ e: [cx + 12, seat - 6], h: [cx + 16, seat - 9] }, { e: [cx + 14, seat - 9], h: [cx + 17, hy + 8] }, { e: [cx + 15, hy + 13], h: [cx + 17, hy + 2] }, { e: [cx + 13, hy + 14], h: [cx + 5, hy + 6] }][pose];   // 第 4 张：杯子送到嘴边
  C.add(cap(cx + 8, hy + 11, A.e[0], A.e[1], 2.2, 27), 0);
  C.add(cap(A.e[0], A.e[1], A.h[0], A.h[1] + 1, 2, (u) => (u > 0.85 ? 10 : 26)), 0);
  C.add(poly([[A.h[0] - 2, A.h[1] - 4], [A.h[0] + 3, A.h[1] - 4], [A.h[0] + 2, A.h[1] - 1], [A.h[0] - 1, A.h[1] - 1]], 15), 0);
  // 头
  C.add(poly([[cx - 5, hy - 4], [cx + 5, hy - 4], [cx + 5, hy + 2], [cx + 3, hy + 5], [cx, hy + 7], [cx - 3, hy + 5], [cx - 5, hy + 2]], (x, y) => (y < hy - 1 ? 11 : x > cx + 2 ? 11 : 10)), 0);
  C.dot([[cx - 3, hy], [cx - 2, hy], [cx + 2, hy], [cx + 3, hy]], 0);
  C.dot([[cx - 2, hy + 1], [cx + 2, hy + 1]], 13);
  C.add(poly([[cx - 6, hy - 3], [cx - 4, hy - 3], [cx - 4, hy + 4], [cx - 6, hy + 7]], 8), 0);
  C.add(poly([[cx + 4, hy - 3], [cx + 6, hy - 3], [cx + 6, hy + 7], [cx + 4, hy + 4]], 8), 0);
  C.add(poly([[cx - 6, hy - 1], [cx - 6, hy - 6], [cx - 2, hy - 9], [cx + 4, hy - 9], [cx + 6, hy - 5], [cx + 6, hy + 3], [cx + 4, hy - 2], [cx + 1, hy - 3], [cx - 1, hy], [cx - 2, hy - 3], [cx - 5, hy + 3]], 8), 0);
  C.add(disc(cx + 1, hy - 10, 2.2, 8), 0);
  C.dot([[cx - 1, hy + 4], [cx, hy + 4], [cx + 1, hy + 4]], 35);
  return C;
}
