import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { imageCard } from 'papercraft/lib/paperkit-3d.js';
import { createHarness } from './harness.js';

const C = {
  ground: '#8cb4aa',
  groundDark: '#5d8b87',
  ink: '#3c291e',
  cream: '#f7eedc',
  vermilion: '#c84532',
  amber: '#f2af59',
  coral: '#e97858',
  indigo: '#2f426c',
  pine: '#355f5b',
  leaf: '#6f9b6d',
  paperBlue: '#6d9ca5',
};

const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;
const rng = P2.rng(20261217);
const D = P2.draw2;

// The camera is deliberately close at first, then backs away to reveal the festival stage.
const H = createHarness({
  ground: C.ground,
  autoOpen: false,
  roam: true,
  bounds: { x0: -27, x1: 27, z0: -26, z1: 18 },
  view: { pitch: 52, dist: 41, target: [0, 2.5, -3] },
  lens: { focusBand: 0.7, ramp: 0.4, maxBlur: 8, grain: 0.035 },
});

H.printGround(({ g, ppu, X, Z, rnd, washes, ribbon, torn, drifts }) => {
  washes([C.ground, '#9fc5b7', '#7ea99f', '#b8cdb9', '#759e98']);

  // A winding pale walkway gives the stage a leading line and keeps the foreground from reading as an empty plane.
  const path = (z) => -2 + z * 0.18 + Math.sin(z * 0.22) * 1.8;
  ribbon(path, 4.3, P2.rgba(C.cream, 0.86), undefined, undefined, 0.2);
  ribbon((z) => path(z) - 2.2, 0.35, P2.rgba(C.groundDark, 0.55), undefined, undefined, 0.1);
  ribbon((z) => path(z) + 2.2, 0.35, P2.rgba(C.groundDark, 0.55), undefined, undefined, 0.1);

  // Three printed rings suggest a summer-festival plaza without importing a flat screenshot as the background.
  for (const [cx, cz, r, color] of [[-8, -4, 4.5, C.vermilion], [9, -8, 3.7, C.indigo], [0, 6, 3.2, C.amber]]) {
    g.save();
    g.strokeStyle = P2.rgba(color, 0.42);
    g.lineWidth = 0.32 * ppu;
    g.beginPath();
    g.ellipse(X(cx), Z(cz), r * ppu, r * 0.55 * ppu, 0, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = P2.rgba(C.cream, 0.4);
    g.lineWidth = 0.12 * ppu;
    g.beginPath();
    g.ellipse(X(cx), Z(cz), r * 0.72 * ppu, r * 0.4 * ppu, 0, 0, Math.PI * 2);
    g.stroke();
    g.restore();
  }

  // A small blue paper pond for the later fishing-game section.
  g.save();
  g.fillStyle = P2.rgba('#5c9da2', 0.72);
  g.strokeStyle = P2.rgba(C.cream, 0.7);
  g.lineWidth = 0.22 * ppu;
  g.beginPath();
  g.ellipse(X(9.2), Z(3.1), 4.8 * ppu, 2.4 * ppu, -0.12, 0, Math.PI * 2);
  g.fill();
  g.stroke();
  g.strokeStyle = P2.rgba('#d9f0df', 0.55);
  g.lineWidth = 0.11 * ppu;
  for (let i = 0; i < 8; i++) {
    const px = 6.8 + rnd() * 4.8;
    const pz = 2.2 + rnd() * 1.8;
    g.beginPath();
    g.ellipse(X(px), Z(pz), (0.45 + rnd() * 0.45) * ppu, 0.12 * ppu, 0, 0, Math.PI * 2);
    g.stroke();
  }
  g.restore();

  // Small printed leaves and confetti keep the paper ground alive between the larger pieces.
  for (let i = 0; i < 110; i++) {
    const x = -24 + rnd() * 48;
    const z = -23 + rnd() * 39;
    if (Math.abs(x - path(z)) < 3.2) continue;
    g.fillStyle = rnd() < 0.55 ? P2.rgba(C.vermilion, 0.58) : P2.rgba(C.cream, 0.64);
    g.beginPath();
    g.ellipse(X(x), Z(z), (0.09 + rnd() * 0.08) * ppu, (0.05 + rnd() * 0.05) * ppu, rnd() * 3.14, 0, Math.PI * 2);
    g.fill();
  }
  drifts((x, y) => {
    g.strokeStyle = P2.rgba(C.leaf, 0.62);
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (rnd() - 0.5) * 5, y - 4 - rnd() * 6);
    g.stroke();
  });
  torn([[-26, -25], [26, -25], [26, -24.1], [-26, -24.1]], P2.rgba(C.groundDark, 0.4));
});

const softPrint = (base, detail = null) => (P) => {
  P.gradient(P2.shade(base, 0.12), P2.shade(base, -0.16), 0.25);
  if (detail) P.marks(detail.kind, { color: detail.color, alpha: detail.alpha ?? 0.48, size: detail.size ?? 0.06, density: detail.density ?? 1.0 });
  P.felt(0.35);
  P.innerShade(P2.shade(base, -0.5), { alpha: 0.27, blurPx: 7 });
};

const tree = (scale = 1) => {
  const pts = P2.shape.fromDrawing((g) => {
    D.rect(g, -0.22, 0, 0.44, 3.1);
    g.beginPath(); g.arc(0, 4.1, 1.9, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(-1.15, 3.55, 1.45, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(1.15, 3.55, 1.45, 0, Math.PI * 2); g.fill();
  }, { w: 5.8, h: 6.8 });
  const paint = (P) => {
    P.parts((g, ink) => {
      g.fillStyle = ink('#63402f'); D.rect(g, -0.22, 0, 0.44, 3.1); g.fill();
      g.fillStyle = ink('#7a9f70'); g.beginPath(); g.arc(0, 4.1, 1.9, 0, Math.PI * 2); g.fill();
      g.fillStyle = ink('#9bb67a'); g.beginPath(); g.arc(-1.15, 3.55, 1.45, 0, Math.PI * 2); g.fill();
      g.fillStyle = ink('#c84532');
      for (const [x, y] of [[-0.95, 4.45], [0.8, 4.35], [0.15, 3.55], [1.35, 3.75]]) {
        g.beginPath(); g.arc(x, y, 0.18, 0, Math.PI * 2); g.fill();
      }
    });
    P.marks('leaf', { color: '#d2553f', alpha: 0.28, size: 0.06, density: 0.45 });
  };
  return [pts, paint, scale];
};

const stall = (roof = C.vermilion) => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#a86644');
  D.rect(g, -1.75, 0, 3.5, 2.2, 0.1);
  g.fillStyle = ink(roof);
  g.beginPath(); g.moveTo(-2.05, 2.15); g.lineTo(0, 3.35); g.lineTo(2.05, 2.15); g.closePath(); g.fill();
  g.fillStyle = ink('#f5d99a', 'print');
  D.rect(g, -1.4, 0.75, 2.8, 0.78, 0.04);
  g.fillStyle = ink('#f7eedc', 'print');
  D.rect(g, -1.15, 2.05, 2.3, 0.22, 0.03);
}, { w: 4.4, h: 3.4, name: 'festival stall' });

const lantern = P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.amber);
  g.beginPath(); g.ellipse(0, 1.7, 1.05, 1.25, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = ink(C.vermilion, 'print');
  D.rect(g, -0.62, 0.55, 1.24, 2.3, 0.08);
  g.fillStyle = ink(C.cream, 'print');
  for (let x = -0.42; x <= 0.42; x += 0.42) { D.rect(g, x - 0.025, 0.6, 0.05, 2.2); }
  g.fillStyle = ink(C.ink, 'print');
  D.rect(g, -0.52, 2.86, 1.04, 0.18, 0.04);
  D.rect(g, -0.52, 0.35, 1.04, 0.16, 0.04);
}, { w: 2.5, h: 3.35, name: 'lantern' });

const torii = P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.vermilion);
  D.rect(g, -1.7, 0, 0.32, 4.85, 0.05);
  D.rect(g, 1.38, 0, 0.32, 4.85, 0.05);
  D.rect(g, -2.15, 4.12, 4.3, 0.35, 0.05);
  D.rect(g, -1.85, 4.42, 3.7, 0.25, 0.04);
  g.fillStyle = ink(C.amber, 'print');
  D.rect(g, -1.35, 3.65, 2.7, 0.1, 0.02);
}, { w: 4.7, h: 4.95, name: 'torii gate' });

const umbrella = P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.vermilion);
  g.beginPath();
  g.moveTo(-2.4, 1.6);
  g.quadraticCurveTo(0, 4.2, 2.4, 1.6);
  g.lineTo(1.55, 1.6);
  g.quadraticCurveTo(0, 3.2, -1.55, 1.6);
  g.closePath();
  g.fill();
  g.fillStyle = ink(C.cream, 'print');
  D.rect(g, -0.04, 0, 0.08, 1.9, 0.03);
  g.beginPath(); g.arc(0.12, 0.02, 0.3, 0, Math.PI); g.stroke();
  g.fillStyle = ink(C.amber, 'print');
  D.rect(g, -2.25, 1.55, 4.5, 0.12, 0.02);
}, { w: 5.1, h: 4.4, name: 'festival umbrella' });

const fish = P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#e8a55d');
  g.beginPath(); g.ellipse(0, 0.65, 0.85, 0.46, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(-0.65, 0.65); g.lineTo(-1.25, 1.1); g.lineTo(-1.2, 0.2); g.closePath(); g.fill();
  g.fillStyle = ink(C.vermilion, 'print');
  g.beginPath(); g.arc(0.36, 0.78, 0.08, 0, Math.PI * 2); g.fill();
  D.rect(g, -0.15, 0.3, 0.1, 0.7, 0.02);
}, { w: 2.8, h: 1.5, name: 'paper fish' });

const balloon = P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.coral);
  g.beginPath(); g.arc(0, 2.0, 1.05, 0, Math.PI * 2); g.fill();
  g.fillStyle = ink(C.cream, 'print');
  D.rect(g, -0.06, 0.98, 0.12, 1.9, 0.02);
  g.beginPath(); g.moveTo(-0.18, 0.94); g.lineTo(0.18, 0.94); g.lineTo(0, 0.62); g.closePath(); g.fill();
}, { w: 2.5, h: 3.2, name: 'festival balloon' });

const cake = P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#d88b4a');
  D.rect(g, -1.45, 0, 2.9, 1.05, 0.12);
  g.fillStyle = ink('#f2c77f');
  D.rect(g, -1.2, 1.0, 2.4, 0.72, 0.18);
  g.fillStyle = ink('#d8453d', 'print');
  for (const x of [-0.7, 0, 0.7]) { g.beginPath(); g.arc(x, 1.42, 0.12, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = ink(C.cream, 'print');
  D.rect(g, -1.1, 0.25, 2.2, 0.08, 0.02);
}, { w: 3.5, h: 1.95, name: 'castella cake' });

const filmStrip = P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.indigo);
  D.rect(g, -2.9, 0, 5.8, 2.2, 0.08);
  g.fillStyle = ink(C.cream, 'print');
  for (const x of [-2.25, -0.75, 0.75, 2.25]) D.rect(g, x - 0.5, 0.38, 1.0, 1.35, 0.03);
  g.fillStyle = ink(C.amber, 'print');
  D.rect(g, -2.9, 1.92, 5.8, 0.12, 0.02);
}, { w: 6.2, h: 2.45, name: 'film strip' });

const ticket = P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.cream);
  D.rect(g, -2.5, 0, 5, 4.4, 0.14);
  g.fillStyle = ink(C.vermilion, 'print');
  D.rect(g, -2.16, 0.34, 4.32, 3.72, 0.08);
}, { w: 5.4, h: 4.8, name: 'entry ticket' });

const ticketPaint = (P) => {
  P.fill(C.cream);
  P.layer(P2.shape.rect(4.35, 3.73), C.vermilion, { rim: 0.3, depth: 0.5 });
  P.text('園游會', 0, 2.55, { size: 0.88, font: 'Ma Shan Zheng', weight: 400, color: C.cream });
  P.text('SUMMER FESTIVAL', 0, 1.52, { size: 0.24, font: 'Georgia', weight: 700, color: '#ffd89e' });
  P.text('稻妻 · 夕暮', 0, 0.78, { size: 0.28, font: 'Ma Shan Zheng', weight: 400, color: C.cream });
  P.marks('dot', { color: '#ffd89e', alpha: 0.48, size: 0.05, density: 0.65 });
  P.rim({ width: 0.12, light: [-0.55, 0.83] });
};

const titleCard = H.popup(ticket[0], ticketPaint, { x: -4.9, z: 2.2, yaw: 0, scale: 0.84, edge: 0.11, order: 1 });

const treeHandles = [
  [-10.4, -5.5, 0.95], [-15.2, 0.2, 1.12], [12.4, -4.0, 1.0], [15.2, 2.5, 1.12], [0.3, 8.2, 0.88],
].map(([x, z, scale]) => {
  const [pts, paint] = tree(scale);
  return H.popup(pts, paint, { x, z, cross: 'full', scale, sway: 0.35, edge: 0.08, order: 10 + z });
});

const stallHandles = [
  H.popup(...stall(C.vermilion), { x: -8.4, z: -3.5, scale: 0.95, edge: 0.08, order: 6 }),
  H.popup(...stall(C.indigo), { x: 8.2, z: -5.1, scale: 0.88, edge: 0.08, order: 6 }),
  H.popup(...stall(C.coral), { x: -0.2, z: 7.4, scale: 0.72, edge: 0.08, order: 11 }),
];

const lanternHandles = [
  [-12.4, -4.0, 0.8], [-6.2, -5.6, 0.72], [6.7, -6.8, 0.78], [12.3, -5.4, 0.7], [2.6, 3.2, 0.58],
].map(([x, z, scale]) => H.popup(...lantern, { x, z, scale, sway: 0.8, edge: 0.07, order: 5 + z }));

const gate = H.popup(...torii, { x: 0, z: 10.2, scale: 0.86, edge: 0.09, order: 16 });

const umbrellaHandle = H.popup(...umbrella, { x: 3.4, z: -0.8, scale: 0.94, sway: 0.18, edge: 0.09, order: 4 });
const fishHandles = [
  H.popup(...fish, { x: 7.6, z: 2.8, scale: 0.62, sway: 0.15, edge: 0.07, order: 4 }),
  H.popup(...fish, { x: 9.4, z: 3.6, scale: 0.48, sway: 0.15, edge: 0.07, order: 4 }),
  H.popup(...fish, { x: 10.7, z: 2.4, scale: 0.55, sway: 0.15, edge: 0.07, order: 4 }),
];
const balloonHandles = [
  H.popup(...balloon, { x: -1.8, z: -8.0, scale: 0.72, sway: 0.36, edge: 0.07, order: 3 }),
  H.popup(...balloon, { x: 0.4, z: -8.4, scale: 0.62, sway: 0.36, edge: 0.07, order: 3 }),
  H.popup(...balloon, { x: 2.0, z: -7.9, scale: 0.54, sway: 0.36, edge: 0.07, order: 3 }),
];
const cakeHandle = H.popup(...cake, { x: -6.7, z: -1.3, scale: 0.9, edge: 0.08, order: 5 });
const filmHandle = H.popup(...filmStrip, { x: 0.5, z: 7.0, scale: 0.75, edge: 0.08, order: 12 });

const loadImage = (src) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = reject;
  img.src = src;
});

const [yoiImg, aetherImg] = await Promise.all([
  loadImage('assets/yoi_wide.png'),
  loadImage('assets/aether.png'),
]);

// The second half uses a few of the project's approved scene and chibi cards as printed inserts.
// They are still cut, hinged and lit like every procedural piece in the diorama.
const extraSources = {
  plaza: 'assets/gen/G01.png',
  fishDay: 'assets/gen/G08.png',
  fishNight: 'assets/gen/G09.png',
  cake: 'assets/gen/G11.png',
  film: 'assets/gen/G12.png',
  nightStreet: 'assets/gen/G13.png',
  toriiNight: 'assets/gen/G14.png',
  fireworks: 'assets/gen/G15.png',
  nightSky: 'assets/gen/G16.png',
  umbrellaDay: 'assets/gen/G17.png',
  umbrellaNight: 'assets/gen/G18.png',
  balloonDay: 'assets/gen/G19.png',
  balloonNight: 'assets/gen/G20.png',
  sweets: 'assets/gen/P05.png',
  duoSparkler: 'assets/official/chibi_duo_sparkler.webp',
  trioFireworks: 'assets/official/chibi_trio_fireworks.webp',
  yoiKids: 'assets/official/chibi_yoi_kids.webp',
  yoiReading: 'assets/official/chibi_yoi_reading.webp',
  duoBack: 'assets/official/mementos_duo_backview.webp',
  fireworksWide: 'assets/official/mementos_fireworks_wide.webp',
  bday22: 'assets/official/yoi_bday22_fireworks.webp',
  bday23: 'assets/official/yoi_bday23_shush.webp',
  bday25: 'assets/official/yoi_bday25_sakura.webp',
  bday26: 'assets/official/yoi_bday26_candyapple.webp',
};
const extraImages = Object.fromEntries(await Promise.all(Object.entries(extraSources).map(async ([key, src]) => [key, await loadImage(src)])));

const yoiArt = imageCard(yoiImg, { height: 7.4, paper: H.paper, back: 'mirror', rim: 0.055, maxPx: 1400, tooth: 0.58 });
const aetherArt = imageCard(aetherImg, { height: 7.0, paper: H.paper, back: 'mirror', rim: 0.055, maxPx: 1400, tooth: 0.58 });
const yoi = H.popup(null, null, { node: yoiArt, height: 7.4, x: 2.9, z: -2.0, yaw: 0, order: 4 });
const aether = H.popup(null, null, { node: aetherArt, height: 7.0, x: -0.1, z: -1.0, yaw: 0, order: 3 });

const imagePopup = (key, height, opts = {}) => {
  const node = imageCard(extraImages[key], { height, paper: H.paper, back: 'kraft', rim: 0.05, maxPx: 1000, tooth: 0.55 });
  const h = H.popup(null, null, { node, height, edge: 0.07, ...opts });
  h.group.visible = false;
  return h;
};

const inserts = {
  plaza: imagePopup('plaza', 8.4, { x: -0.6, z: 8.8, yaw: 0, order: 15 }),
  fishDay: imagePopup('fishDay', 7.4, { x: 7.9, z: 2.8, yaw: 0, order: 5 }),
  cake: imagePopup('cake', 6.9, { x: -6.3, z: -1.2, yaw: 0, order: 5 }),
  film: imagePopup('film', 7.6, { x: 0.2, z: 7.6, yaw: 0, order: 13 }),
  umbrellaDay: imagePopup('umbrellaDay', 7.1, { x: 3.6, z: -0.5, yaw: 0, order: 5 }),
  balloonDay: imagePopup('balloonDay', 7.0, { x: 0.2, z: -7.7, yaw: 0, order: 4 }),
  duoSparkler: imagePopup('duoSparkler', 6.6, { x: 0.5, z: -1.9, yaw: 0, order: 5 }),
  trioFireworks: imagePopup('trioFireworks', 7.1, { x: -0.4, z: 7.3, yaw: 0, order: 14 }),
  yoiKids: imagePopup('yoiKids', 6.9, { x: 1.5, z: -1.2, yaw: 0, order: 5 }),
  yoiReading: imagePopup('yoiReading', 6.9, { x: 1.8, z: -1.3, yaw: 0, order: 5 }),
  bday23: imagePopup('bday23', 6.7, { x: 2.2, z: -1.4, yaw: 0, order: 5 }),
  bday25: imagePopup('bday25', 6.9, { x: 2.2, z: -1.4, yaw: 0, order: 5 }),
  bday26: imagePopup('bday26', 6.9, { x: -5.5, z: -1.4, yaw: 0, order: 5 }),
  nightStreet: imagePopup('nightStreet', 8.4, { x: -0.5, z: 8.8, yaw: 0, order: 15 }),
  fishNight: imagePopup('fishNight', 7.4, { x: 7.9, z: 2.8, yaw: 0, order: 5 }),
  toriiNight: imagePopup('toriiNight', 8.4, { x: 0, z: 9.8, yaw: 0, order: 16 }),
  nightSky: imagePopup('nightSky', 8.8, { x: 0.4, z: 10.5, yaw: 0, order: 17 }),
  umbrellaNight: imagePopup('umbrellaNight', 7.1, { x: 3.6, z: -0.5, yaw: 0, order: 5 }),
  balloonNight: imagePopup('balloonNight', 7.0, { x: 0.2, z: -7.7, yaw: 0, order: 4 }),
  sweets: imagePopup('sweets', 6.9, { x: -5.5, z: -1.4, yaw: 0, order: 5 }),
  duoBack: imagePopup('duoBack', 7.0, { x: 0.7, z: 1.2, yaw: 0, order: 7 }),
  fireworks: imagePopup('fireworks', 8.8, { x: 0, z: 9.0, yaw: 0, order: 17 }),
  fireworksWide: imagePopup('fireworksWide', 7.6, { x: 0.3, z: 3.2, yaw: 0, order: 10 }),
  bday22: imagePopup('bday22', 7.2, { x: 2.1, z: 0.3, yaw: 0, order: 8 }),
};

const insertList = Object.values(inserts);
const hideInsert = (h) => { h.group.visible = false; H.fold(h, false); };
const showInsert = (h, delay = 0) => { h.group.visible = true; H.fold(h, true, delay); };
const hideAllInserts = () => insertList.forEach(hideInsert);
const showOnly = (...keys) => { hideAllInserts(); keys.forEach((key, i) => showInsert(inserts[key], i * 0.1)); };
H.onRestart(() => { hideAllInserts(); yoi.group.visible = true; aether.group.visible = true; });

// Lyrics stay inside the WebGL canvas as a paper strip, so the capture path records them with the scene.
const lyricCanvas = document.createElement('canvas');
lyricCanvas.width = 1500;
lyricCanvas.height = 220;
const lyricCtx = lyricCanvas.getContext('2d');
const lyricTexture = new H.THREE.CanvasTexture(lyricCanvas);
lyricTexture.colorSpace = H.THREE.SRGBColorSpace;
const lyricMaterial = new H.THREE.SpriteMaterial({
  map: lyricTexture,
  transparent: true,
  depthTest: false,
  depthWrite: false,
});
const lyricSprite = new H.THREE.Sprite(lyricMaterial);
lyricSprite.scale.set(8.9, 1.3, 1);
lyricSprite.renderOrder = 100;
lyricSprite.visible = false;
H.scene.add(lyricSprite);
let activeLyric = null;
const drawLyric = (line) => {
  lyricCtx.clearRect(0, 0, lyricCanvas.width, lyricCanvas.height);
  if (!line) return;
  lyricCtx.save();
  lyricCtx.fillStyle = 'rgba(247, 238, 220, 0.95)';
  lyricCtx.strokeStyle = 'rgba(93, 45, 31, 0.78)';
  lyricCtx.lineWidth = 8;
  lyricCtx.beginPath();
  lyricCtx.roundRect(24, 26, lyricCanvas.width - 48, lyricCanvas.height - 52, 24);
  lyricCtx.fill();
  lyricCtx.stroke();
  lyricCtx.font = '400 68px "Ma Shan Zheng", serif';
  lyricCtx.textAlign = 'center';
  lyricCtx.textBaseline = 'middle';
  lyricCtx.fillStyle = '#8b3e2d';
  lyricCtx.fillText(line[2], lyricCanvas.width / 2, lyricCanvas.height / 2 + 2);
  lyricCtx.restore();
  lyricTexture.needsUpdate = true;
};
const lyricAt = (t) => (window.LYRICS || []).find(([start, end]) => t >= start && t < end) || null;
H.onStep((t) => {
  const line = lyricAt(t);
  if (line !== activeLyric) {
    activeLyric = line;
    lyricSprite.visible = !!line;
    drawLyric(line);
  }
  if (line) {
    const fadeIn = smooth(line[0], line[0] + 0.22, t);
    const fadeOut = 1 - smooth(line[1] - 0.22, line[1], t);
    lyricMaterial.opacity = Math.min(fadeIn, fadeOut);
  }
});

// Add warm pools under the lantern line; the cards themselves remain matte paper.
for (const [x, z] of [[-12.4, -4.0], [-6.2, -5.6], [6.7, -6.8], [12.3, -5.4], [2.6, 3.2]]) H.lamp(x, 2.4, z, 0.55, 7);

H.cue(0.2, () => H.fold(titleCard));
H.cue(0.9, () => H.fold(gate));
H.cue(1.15, () => treeHandles.forEach((h, i) => H.fold(h, true, i * 0.08)));
H.cue(1.75, () => stallHandles.forEach((h, i) => H.fold(h, true, i * 0.12)));
H.cue(2.4, () => H.fold(aether));
H.cue(2.85, () => H.fold(yoi));
H.cue(3.4, () => lanternHandles.forEach((h, i) => H.fold(h, true, i * 0.1)));

// The chorus turns the same little plaza into a sequence of close paper postcards.
H.cue(48.0, () => {
  H.fold(aether, false); H.fold(yoi, false);
  aether.group.visible = false; yoi.group.visible = false;
  showOnly('bday23');
});
H.cue(52.8, () => showOnly('bday25'));
H.cue(56.5, () => showOnly('plaza', 'duoSparkler'));
H.cue(63.7, () => showOnly('umbrellaDay', 'bday25'));
H.cue(70.9, () => showOnly('yoiKids'));
H.cue(78.7, () => showOnly('duoSparkler', 'umbrellaDay'));
H.cue(86.7, () => showOnly('fishDay', 'duoSparkler'));
H.cue(92.4, () => showOnly('trioFireworks'));
H.cue(94.5, () => showOnly('balloonDay', 'duoSparkler'));
H.cue(102.3, () => showOnly('cake', 'bday26'));
H.cue(106.3, () => showOnly('film'));
H.cue(111.6, () => showOnly('nightStreet'));
H.cue(121.0, () => showOnly('nightSky', 'bday26'));
H.cue(127.1, () => showOnly('nightStreet', 'bday23'));
H.cue(139.2, () => showOnly('bday23'));
H.cue(142.8, () => showOnly('nightSky', 'duoBack'));
H.cue(150.9, () => showOnly('toriiNight'));
H.cue(155.0, () => showOnly('yoiReading'));
H.cue(161.7, () => showOnly('duoBack'));
H.cue(165.2, () => showOnly('fishNight', 'yoiReading'));
H.cue(173.2, () => showOnly('nightSky', 'umbrellaNight'));
H.cue(181.2, () => showOnly('fishNight', 'duoBack'));
H.cue(186.8, () => showOnly('trioFireworks'));
H.cue(188.9, () => showOnly('balloonNight', 'duoBack'));
H.cue(196.7, () => showOnly('sweets', 'bday26'));
H.cue(200.7, () => showOnly('film'));
H.cue(207.2, () => showOnly('fireworks'));
H.cue(215.5, () => showOnly('fireworksWide'));
H.cue(222.4, () => showOnly('bday22', 'fireworks'));
H.cue(230.0, () => showOnly('duoBack', 'fireworks'));

H.setCameraController((t, dt, ctx) => {
  const reveal = smooth(0.0, 4.4, t);
  const settle = smooth(4.4, 8.0, t);
  const wide = smooth(8.0, 15.0, t);
  const lyricPush = smooth(24.0, 39.0, t);
  const close = smooth(39.0, 48.0, t);
  let targetX = lerp(-4.8, lerp(0.0, lerp(2.6, 2.8, close), lyricPush), reveal);
  let targetZ = lerp(2.2, lerp(-3.1, lerp(-2.8, -1.9, close), lyricPush), reveal);
  let targetY = lerp(2.0, lerp(2.35, lerp(2.0, 2.55, close), lyricPush), reveal);
  let distance = lerp(26, lerp(41, lerp(33, 25, close), lyricPush), settle);
  let azimuth = lerp(0.17, lerp(-0.16, lerp(-0.08, 0.04, close), lyricPush), wide);
  let pitch = (lerp(56, lerp(51, lerp(53, 50, close), lyricPush), reveal) * Math.PI) / 180;

  // After the opening, the camera travels between the paper postcards in the storyboard.
  // Keyframes are deliberately broad so the change reads as a single tabletop move.
  if (t >= 48) {
    const shots = [
      [48, 2.8, 2.55, -1.9, 25, 0.04, 50],
      [76, 0.8, 2.15, 2.7, 30, -0.18, 53],
      [112, -1.2, 2.65, 7.6, 34, 0.18, 49],
      [127, 0.2, 2.7, 8.8, 30, 0.04, 50],
      [171, 4.6, 2.2, 3.0, 27, -0.16, 52],
      [207, 0.0, 3.0, 8.4, 34, 0.05, 48],
      [222, 1.4, 2.5, 3.4, 29, -0.06, 50],
      [230, 0.1, 2.8, 2.0, 27, 0.02, 51],
      [253, 0.0, 2.2, 8.0, 34, 0.0, 49],
    ];
    let i = 0;
    while (i + 1 < shots.length && t > shots[i + 1][0]) i++;
    const a = shots[i], b = shots[Math.min(i + 1, shots.length - 1)];
    const k = a === b ? 0 : smooth(a[0], b[0], t);
    targetX = lerp(a[1], b[1], k);
    targetY = lerp(a[2], b[2], k);
    targetZ = lerp(a[3], b[3], k);
    distance = lerp(a[4], b[4], k);
    azimuth = lerp(a[5], b[5], k);
    pitch = (lerp(a[6], b[6], k) * Math.PI) / 180;
  }

  ctx.target.set(targetX, targetY, targetZ);
  ctx.camera.position.set(
    targetX + Math.sin(azimuth) * Math.cos(pitch) * distance,
    targetY + Math.sin(pitch) * distance,
    targetZ + Math.cos(azimuth) * Math.cos(pitch) * distance,
  );
  ctx.camera.lookAt(ctx.target);
  if (t < 32) H.mixMood('golden', 'dusk', smooth(8.0, 32.0, t));
  else if (t < 112) H.mixMood('dusk');
  else H.mixMood('dusk', 'night', smooth(112.0, 127.0, t));
  lyricSprite.position.set(targetX, targetY - 2.35, targetZ - 2.1);
  ctx.fitShadow(ctx.lights, ctx.target);
});

H.start();
