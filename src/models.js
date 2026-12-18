import * as THREE from 'three';
import { M, G, box, sph, cyl, conebt, frond, prism, slab, snowBlanket, snowPad, snowDome, snowRidge, star3D, packId, rnd, rr } from './core.js';

/* ================= 24-bit smooth palettes & structured material kinds ================= */
export const MA = {};

const mixh = (a, b, t) => {
  const A = parseInt(a.slice(1), 16);
  const Bc = parseInt(b.slice(1), 16);
  const f = (s) => Math.round(((A >> s) & 255) * (1 - t) + ((Bc >> s) & 255) * t);
  return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1);
};

export const rampOf = (h) => [
  mixh(h, '#0d1138', 0.55),
  mixh(h, '#1d2258', 0.26),
  h,
  mixh(h, '#fff3de', 0.26),
  mixh(h, '#ffffff', 0.46),
];

export const cm = (h, o) => M('c' + h, rampOf(h), o);

const SNOW = ['#2d3d82', '#526ac2', '#88a1ea', '#c2d3fa', '#eaf1ff', '#ffffff'];

function initMats() {
  MA.snow = M('snow', SNOW, { noise: 0.04, kind: 13 });
  MA.roofSnow = M('roofSnow', ['#2a397a', '#4e66bc', '#849de6', '#bfd1f8', '#e8f0ff', '#fdfeff'], { noise: 0.06, kind: 9 });
  MA.snowrim = M('snowrim', ['#3c4e9a', '#6880d4', '#a4b9f4', '#dce7ff', '#fcfdff'], { noise: 0.04, kind: 13 });
  MA.ground = M('ground', ['#233070', '#4256ad', '#6e85d8', '#a2b7f2', '#d6e2fc', '#f4f8ff'], { noise: 0.07, kind: 13 });
  MA.drift = M('drift', ['#364892', '#6279cc', '#9cb2f0', '#d6e3ff', '#fafcff'], { noise: 0.05, kind: 13 });
  MA.snowcover = M('snowcover', ['#233070', '#4256ad', '#6e85d8', '#a2b7f2', '#d6e2fc', '#f4f8ff'], { noise: 0.05, kind: 12 });
  MA.roof = M('roof', ['#1c244e', '#303d76', '#4a5ca0', '#6c80c6'], { noise: 0.08, kind: 10 });
  MA.slate = M('slate', ['#121a44', '#222e68', '#384a8e', '#556cb6'], { noise: 0.07, kind: 10 });
  MA.shingleWood = M('shingleWood', ['#20130b', '#3b2415', '#5a3822', '#7c5033', '#9a6846'], { noise: 0.07, kind: 10 });
  MA.plaster = M('plaster', ['#625080', '#9282a8', '#c8b6c4', '#eedcd6', '#fbf2ea'], { noise: 0.05 });
  MA.timber = M('timber', ['#1e110a', '#3b2214', '#5c3822', '#7e5032'], { noise: 0.05, kind: 3 });
  MA.brick = M('brick', ['#542430', '#8a3c3e', '#bc5a42', '#dc7e54', '#f2a672'], { noise: 0.08, kind: 1 });
  MA.stone = M('stone', ['#3a3c62', '#5c608a', '#868ab0', '#b2b6d6'], { noise: 0.08, kind: 2 });
  MA.stonel = M('stonel', ['#5c4c62', '#8c746c', '#bc9e8a', '#e0c4a8', '#f4dec2'], { noise: 0.08, kind: 2 });
  MA.wood = M('wood', ['#2c1a0e', '#4e301c', '#724828', '#96643a', '#b6804e'], { noise: 0.06, kind: 3 });
  MA.woodd = M('woodd', ['#1a0f08', '#301d11', '#4c301c', '#684428'], { noise: 0.05, kind: 3 });
  MA.dark = M('dark', ['#06081e', '#101330', '#1c2046'], { noise: 0.02 });
  MA.iron = M('iron', ['#0f1124', '#222540', '#3a3f5e', '#606686'], { noise: 0.03 });
  MA.green = M('green', ['#072620', '#104836', '#1e724a', '#349c60'], { noise: 0.07 });
  MA.pine = M('pine', ['#051913', '#0b3123', '#154e36', '#246d4a', '#398960'], { noise: 0.09, kind: 6 });
  // Great tree needles: no kind, so the alpine frost pass does not whiten its flat boughs
  MA.xmasA = M('xmasA', ['#051913', '#0b3123', '#154e36', '#246d4a', '#398960'], { noise: 0.09 });
  MA.xmasB = M('xmasB', ['#041510', '#092b1f', '#134732', '#226545', '#37835c'], { noise: 0.09 });
  // Diverse boreal & alpine forest species palettes
  MA.spruceA = M('spruceA', ['#041510', '#092b1f', '#134732', '#226545', '#37835c'], { noise: 0.09, kind: 6 });
  MA.spruceB = M('spruceB', ['#05181b', '#0b2f31', '#164d4b', '#266d66', '#3d8b80'], { noise: 0.09, kind: 6 });
  MA.spruceC = M('spruceC', ['#06170f', '#0e2f1d', '#1b4b2f', '#2d6a42', '#438858'], { noise: 0.09, kind: 6 });
  MA.spruceDark = M('spruceDark', ['#030f0b', '#062017', '#0e3726', '#195038', '#2a6b4d'], { noise: 0.10, kind: 6 });
  MA.pineOlive = M('pineOlive', ['#08160b', '#132d17', '#234925', '#386836', '#50874b'], { noise: 0.10, kind: 6 });
  MA.firBlue = M('firBlue', ['#05161c', '#0b2c36', '#164854', '#266874', '#3d8996'], { noise: 0.09, kind: 6 });
  MA.larchWinter = M('larchWinter', ['#23160d', '#432b19', '#6b4528', '#94643c', '#ba8656'], { noise: 0.08, kind: 3 });
  MA.fir = MA.spruceA;
  MA.birch = M('birch', ['#4c4a5e', '#807e92', '#bab8c8', '#e2e0ea', '#f8f8fc'], { noise: 0.08, kind: 3 });
  MA.red = M('red', ['#420c1e', '#841628', '#c22230', '#ea423e', '#ff7c5e'], { noise: 0.03 });
  MA.redS = M('redS', ['#601222', '#aa1e2e', '#e23840', '#ff6a58'], { noise: 0.02 });
  MA.burgundy = M('burgundy', ['#320a1c', '#68142e', '#9c2242', '#cc3e5a'], { noise: 0.03 });
  MA.cream = M('cream', ['#70608e', '#b0a0b8', '#e0d4da', '#fff8f2'], { noise: 0.03 });
  MA.orange = M('orange', ['#4e1c10', '#923e16', '#d4701e', '#f6aa3e', '#ffd676'], { noise: 0.05 });
  MA.gold = M('goldm', ['#603e10', '#a4701e', '#e0a632', '#ffde66'], { noise: 0.02 });
  MA.copper = M('copper', ['#482014', '#823c22', '#be6236', '#e68e54'], { noise: 0.04 });
  MA.skin = M('skin', ['#a4604c', '#d28a68', '#f0b692', '#ffd8ba'], { noise: 0.01 });
  MA.blush = M('blush', ['#9c404a', '#dc6a74', '#ff9ea4'], { noise: 0.01 });
  MA.ice = M('icesurf', ['#122c88', '#1c44b2', '#2c64d8', '#4c88f0', '#7ebaff'], { noise: 0.04, kind: 4 });
  MA.iceline = G('iceline', '#d4ecff', 0, 0.78);
  MA.icicle = G('icicle', '#9cedff', 0, 0.90);
  MA.cobA = M('cobA', ['#604268', '#926c8c', '#c098ac', '#e6c0c0'], { noise: 0.12, kind: 2 });
  MA.cobB = M('cobB', ['#424482', '#6466a8', '#8c8ec8', '#b8bae6'], { noise: 0.12, kind: 2 });
  MA.cobbleStreet = M('cobStreet', ['#2e3358', '#48507d', '#6c75a6', '#959ec9', '#bcc4e6'], { noise: 0.10, kind: 7 });
  MA.cobbleAlley = M('cobAlley', ['#242748', '#3b4069', '#59608f', '#8088b5'], { noise: 0.11, kind: 7 });
  MA.larch = M('larch', ['#28150b', '#472815', '#6e4222', '#945d33', '#b87a49'], { noise: 0.07, kind: 8 });
  MA.ochre = M('ochre', ['#5e4538', '#947052', '#c8a074', '#ebd0a4', '#faebd0'], { noise: 0.05 });
  MA.sageWall = M('sageW', ['#3a4c56', '#5e767c', '#88a4a2', '#b8d0c8', '#dcece4'], { noise: 0.05 });
  MA.roseWall = M('roseW', ['#5e3a4c', '#925e6e', '#c48c96', '#e6b8bc', '#f8dce0'], { noise: 0.05 });
  MA.terracotta = M('terracotta', ['#321214', '#5c201e', '#8e362c', '#bd523e', '#dc7458'], { noise: 0.07, kind: 10 });

  // HDR Emissives
  MA.lamp = G('lamp', '#ffe46c', 12, 1.26);
  MA.festoon = G('festoon', '#ffd658', 14, 1.20);
  MA.gstar = G('gstar', '#ffe84c', 11, 1.34);
  MA.gold1 = G('gold1', '#ffd640', 9, 1.22);
  MA.gold2 = G('gold2', '#fff4b0', 10, 1.18);
  MA.fairyR = G('fairyR', '#ff664c', 9, 1.18);
  MA.gem1 = G('gem1', '#98dcff', 9, 1.08);
  MA.gem2 = G('gem2', '#f0a6ff', 10, 1.08);
  MA.flake = G('flake', '#f6faff', 10, 1.04);
  MA.chalk = G('chalk', '#e4eefa', 0, 0.88);
  MA.warm = G('warm', '#bc5e20', 7, 1.05);
  MA.warm2 = G('warm2', '#e88c36', 7, 1.14);
  MA.ember = G('ember', '#ff6822', 7, 1.25);
  MA.candle = G('candle', '#ffe26a', 7, 1.20);
  MA.face = G('face', '#faeca8', 13, 1.10);
  MA.bell = M('bellm', ['#745012', '#b88220', '#f0c43e', '#fff28c'], { noise: 0.02 });
  MA.stain1 = G('stain1', '#ffba34', 13, 1.16);
  MA.stain2 = G('stain2', '#ea4232', 13, 1.12);
  MA.stain3 = G('stain3', '#46aaf2', 13, 1.12);
  MA.dog = M('dog', ['#804612', '#b26216', '#e0902e', '#f6b856'], { noise: 0.02 });
  MA.dogw = M('dogw', ['#9090ae', '#cacae2', '#f0f0ff', '#ffffff'], { noise: 0.02 });
  MA.coal = M('coal', ['#08081e', '#14142e', '#242444'], { noise: 0.02 });
  MA.carrot = M('carrot', ['#842e0a', '#ca6012', '#f69222', '#ffba56'], { noise: 0.02 });
  MA.foam = M('foam', ['#90807e', '#d0c0ac', '#f8eee0', '#ffffff'], { noise: 0.02 });
  MA.mug = M('mug', ['#2e160a', '#522c12', '#92562a', '#d08a4e'], { noise: 0.02 });
  MA.gblue = M('gblue', ['#1e2e82', '#304cbc', '#5078e8', '#90b4ff'], { noise: 0.02 });
  MA.gpur = M('gpur', ['#401c62', '#7230a0', '#a858d2', '#de98f6'], { noise: 0.02 });
}
initMats();

const winMat = (i) => G('glowwin' + i, '#ffc234', i, 1.24);
const winCore = (i) => G('glowwinC' + i, '#ffea8c', i, 1.34);
const bulbMat = (i) => G('glowbulb' + i, '#ffd650', i, 1.22);
const bulbMatB = (i) => G('glowbulbB' + i, '#fff6ae', i, 1.20);

function addWreath(c, cx, cy, cz, r, face = 'front', key = 'wreath') {
  const n = 12;
  const isX = face === 'left' || face === 'right';
  const sign = (face === 'front' || face === 'left') ? -1 : 1;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const p = isX
      ? [cx, cy + Math.cos(a) * r, cz + Math.sin(a) * r]
      : [cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r];
    c.add(sph(p, r * 0.34, 8), MA.green, key);
  }
  const bowP = isX
    ? [cx + sign * 0.6, cy, cz - r * 0.92]
    : [cx, cy + sign * 0.6, cz - r * 0.92];
  const bowS = isX ? [0.8, r * 1.05, r * 0.62] : [r * 1.05, 0.8, r * 0.62];
  c.add(box(bowP, bowS), MA.redS, key);
}

function windowOnWall(c, face, wallCoord, u, z, w, h, gi, opts = {}) {
  const { planter = true, shutters = false } = opts;
  const isX = face === 'left' || face === 'right';
  const s = (face === 'front' || face === 'left') ? -1 : 1;

  const pt = (along, out, zz) => (isX ? [wallCoord + s * out, along, zz] : [along, wallCoord + s * out, zz]);
  const sz = (wu, th, hz) => (isX ? [th, wu, hz] : [wu, th, hz]);

  c.add(box(pt(u, 0.55, z), sz(w + 2.6, 1.4, h + 2.6)), MA.timber, 'win');
  c.add(box(pt(u, 1.05, z), sz(w, 0.7, h)), winMat(gi), 'win');
  c.add(box(pt(u, 1.25, z - h * 0.06), sz(w * 0.66, 0.5, h * 0.66)), winCore(gi), 'win');
  c.add(box(pt(u, 1.50, z), sz(0.85, 0.6, h + 0.2)), MA.timber, 'win');
  c.add(box(pt(u, 1.50, z), sz(w + 0.2, 0.6, 0.85)), MA.timber, 'win');
  c.add(box(pt(u, 1.4, z + h / 2 + 1.4), sz(w + 2.8, 1.6, 0.95)), MA.snowrim, 'rsnow');

  if (shutters) {
    for (const dir of [-1, 1]) {
      c.add(box(pt(u + dir * (w / 2 + 2.2), 0.9, z), sz(2.2, 0.9, h + 1.2)), MA.green, 'shut');
    }
  }

  if (planter) {
    c.add(box(pt(u, 2.1, z - h / 2 - 1.5), sz(w + 1.8, 2.2, 1.7)), MA.wood, 'plant');
    c.add(box(pt(u, 2.1, z - h / 2 - 0.5), sz(w + 1.6, 2.3, 0.85)), MA.snowrim, 'rsnow');
    for (let k = 0; k < 3; k++) {
      c.add(sph(pt(u - w / 3 + (k * w) / 3, 2.5, z - h / 2 - 0.3), 1.1, 8), MA.green, 'plant');
    }
    c.add(sph(pt(u + (rnd() - 0.5) * w * 0.5, 3.2, z - h / 2 - 0.1), 0.5, 6), MA.redS, 'plant');
  }
}

function lightsAlong(c, pts, gi) {
  pts.forEach((p, k) => {
    c.add(sph(p, 0.88, 8), k % 3 === 0 ? bulbMatB(gi) : bulbMat(gi), 'bulbs');
  });
}

/* ================= 360-DEGREE ALPINE CHALET / BRICK COTTAGE ================= */
export function house(c, o = {}) {
  const hw = o.hw ?? 25;
  const d = o.d ?? 34;
  const hd = d / 2;
  const wh = o.wh ?? 33;
  const rise = o.rise ?? 23;
  const brick = !!o.brick;
  const gi = o.gi ?? 1;
  const ovX = 4.6;
  const ovY = 4.2;
  const wall = brick ? MA.brick : MA.plaster;
  const base = 3.2;
  const zE = base + wh;
  const zR = zE + rise;
  const slope = rise / hw;
  const roofAtX = (x) => zR - Math.abs(x) * slope;

  c.add(box([0, 0, base / 2], [2 * hw + 2.4, d + 2.4, base]), MA.stone, 'found');
  c.add(prism([[-hw, base], [hw, base], [hw, zE], [0, zR - 0.4], [-hw, zE]], -hd, hd), wall, 'wall');

  if (!brick) {
    for (const fy of [-hd, hd]) {
      const s = fy < 0 ? -1 : 1;
      const yB = fy + s * 0.45;
      for (const x of [-hw, -hw * 0.5, 0, hw * 0.5, hw]) {
        const hCol = x === 0 ? zR - base - 0.8 : (Math.abs(x) < hw ? roofAtX(x) - base - 0.6 : wh);
        c.add(box([x, yB, base + hCol / 2], [1.7, 0.9, hCol]), MA.timber, 'beam');
      }
      for (const z of [base + 0.5, base + wh * 0.5, zE - 0.5]) {
        c.add(box([0, yB, z], [2 * hw + 0.8, 0.9, 1.7]), MA.timber, 'beam');
      }
      for (const sx of [-1, 1]) {
        c.add(conebt([sx * hw * 0.5, yB, base + wh * 0.5], [sx * hw, yB, zE], 0.78, 0.78, 6), MA.timber, 'beam');
        c.add(conebt([sx * hw * 0.5, yB, base + wh * 0.5], [sx * hw * 0.14, yB, base + 0.8], 0.78, 0.78, 6), MA.timber, 'beam');
      }
    }
    for (const fx of [-hw, hw]) {
      const s = fx < 0 ? -1 : 1;
      const xB = fx + s * 0.45;
      for (const y of [-hd, -hd * 0.33, hd * 0.33, hd]) {
        c.add(box([xB, y, base + wh / 2], [0.9, 1.7, wh]), MA.timber, 'beam');
      }
      for (const z of [base + 0.5, base + wh * 0.5, zE - 0.5]) {
        c.add(box([xB, 0, z], [0.9, d + 0.8, 1.7]), MA.timber, 'beam');
      }
      for (const sy of [-1, 1]) {
        c.add(conebt([xB, sy * hd * 0.33, base + wh * 0.5], [xB, sy * hd, zE], 0.75, 0.75, 6), MA.timber, 'beam');
      }
    }
  } else {
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        c.add(box([sx * hw, sy * hd, base + wh / 2], [2.4, 2.4, wh]), MA.stone, 'quoin');
      }
    }
  }

  const lw = 7.4;
  const lh = 9.0;
  c.add(box([0, -hd - 1.5, 1.0], [10.6, 3.2, 2.0]), MA.stone, 'found');
  c.add(box([0, -hd - 0.5, base + 7.6], [8.8, 1.4, 15.2]), MA.woodd, 'door');
  c.add(box([0, -hd - 1.3, base + 7.4], [6.6, 0.7, 13.4]), MA.wood, 'door');
  c.add(sph([2.0, -hd - 1.9, base + 6.8], 0.65, 8), MA.gold, 'door');
  c.add(box([0, -hd - 2.3, base + 15.8], [10.8, 3.8, 1.3]), MA.woodd, 'door');
  c.add(box([0, -hd - 2.3, base + 16.9], [11.2, 4.2, 1.2]), MA.snowrim, 'rsnow');
  addWreath(c, 0, -hd - 2.0, base + 10.6, 2.4, 'front', 'wreath');
  c.add(box([-5.8, -hd - 1.8, base + 12.2], [1.5, 1.5, 2.4]), bulbMat(gi), 'bulbs');

  for (const x of [-hw * 0.62, hw * 0.62]) {
    windowOnWall(c, 'front', -hd, x, base + 9.4, lw, lh, gi, { planter: true, shutters: brick });
  }
  for (const x of [-hw * 0.46, hw * 0.46]) {
    windowOnWall(c, 'front', -hd, x, base + 24.4, lw * 0.88, lh * 0.86, gi, { planter: !brick, shutters: brick });
  }
  windowOnWall(c, 'front', -hd, 0, zE + rise * 0.38, 6.8, 8.2, gi, { planter: false });

  for (const x of [-hw * 0.54, hw * 0.54]) {
    windowOnWall(c, 'back', hd, x, base + 9.4, lw, lh, gi, { planter: true, shutters: brick });
    windowOnWall(c, 'back', hd, x, base + 24.4, lw * 0.86, lh * 0.84, gi, { planter: false, shutters: brick });
  }
  windowOnWall(c, 'back', hd, 0, zE + rise * 0.38, 6.4, 7.6, gi, { planter: false });

  for (const [face, wc] of [['left', -hw], ['right', hw]]) {
    for (const y of [-hd * 0.48, hd * 0.48]) {
      windowOnWall(c, face, wc, y, base + 9.4, 6.6, 8.6, gi, { planter: true, shutters: brick });
      windowOnWall(c, face, wc, y, base + 24.4, 6.2, 8.0, gi, { planter: false, shutters: brick });
    }
  }

  // Sculpted roofs with exposed terracotta/slate/shingle eaves, gable verges, alpine snow-guards & dormers!
  const roofMat = brick ? MA.terracotta : ((gi % 2 === 0) ? MA.slate : MA.shingleWood);
  const rx = hw + ovX;
  const rzE = roofAtX(rx);
  const y0 = -hd - ovY;
  const y1 = hd + ovY;
  const rxSnow = Math.max(hw * 0.65, rx - 1.5);
  const rzSnow = roofAtX(rxSnow);
  for (const sx of [-1, 1]) {
    c.add(slab([0, zR + 0.6], [sx * rx, rzE + 0.6], y0, y1, 2.5, 0), roofMat, 'roof');
    roofSnow(c, [0, zR + 0.6], [sx * rxSnow, rzSnow + 0.6], y0 + 0.7, y1 - 0.7, 1.9);
    // Traditional alpine timber snow-guard rail (Schneefangbalken)
    const xg = sx * rx * 0.75;
    const zg = roofAtX(Math.abs(xg)) + 2.35;
  }
  // Cozy pitched attic dormer on larger cottages
  if (d >= 31) {
    const dsx = o.chimLeft ? 1 : -1;
    const dx = dsx * hw * 0.46;
    const dz = roofAtX(Math.abs(dx)) + 1.4;
    c.add(box([dx + dsx * 1.4, -hd * 0.12, dz], [hw * 0.48, 6.4, 5.4]), wall, 'wall');
    c.add(box([dx + dsx * (hw * 0.24 + 1.55), -hd * 0.12, dz + 0.2], [0.7, 3.0, 3.4]), winMat(gi), 'win');
    for (const dsy of [-1, 1]) {
      c.add(box([dx + dsx * 1.6, -hd * 0.12 + dsy * 2.0, dz + 3.4], [hw * 0.56, 4.4, 0.9], [-dsy * 0.48, 0, 0]), roofMat, 'roof');
      c.add(snowPad([dx + dsx * 1.5, -hd * 0.12 + dsy * 1.85, dz + 4.0], [hw * 0.5, 4.0, 0.7], [-dsy * 0.48, 0, 0]), MA.roofSnow, 'rsnow');
    }
  }

  for (const [fy, dir] of [[y0 - 0.5, -1], [y1 + 0.5, 1]]) {
    const pts = [];
    for (const sx of [-1, 1]) {
      for (let k = 0; k <= 6; k++) {
        const x = (sx * rx * k) / 6;
        pts.push([x, fy, roofAtX(x) + 0.2]);
      }
    }
    if (dir < 0) lightsAlong(c, pts, o.bulbGi ?? 6);
    else lightsAlong(c, pts.filter((_, i) => i % 2 === 0), o.bulbGi ?? 6);
  }
  for (const sx of [-1, 1]) {
    for (let k = 0; k < 7; k++) {
      if (rnd() < 0.72) {
        const y = -hd + (k * d) / 6;
        c.add(conebt([sx * rx, y, rzE - 0.8], [sx * rx, y, rzE - rr(3.0, 7.2)], 0.52, 0.05, 6), MA.icicle, 'ice');
      }
    }
  }

  const cx = hw * (o.chimLeft ? -0.44 : 0.44);
  const cy = hd * 0.25;
  const ctop = zR + 12.5;
  const cBot = roofAtX(cx) - 4;
  c.add(box([cx, cy, (cBot + ctop) / 2], [7.2, 7.2, ctop - cBot]), MA.brick, 'chim');
  c.add(box([cx, cy, ctop - 0.5], [8.6, 8.6, 1.5]), MA.stone, 'chim');
  chimneyCrown(c, cx, cy, ctop + 0.25, 4.3);

  return { chimney: [cx, cy, ctop + 2.4], hw, hd, zR };
}

/* ================= 5 DISTINCT 360-DEGREE HAND-CRAFTED MARKET STALLS ================= */
export const STALL_THEMES = [
  { name: 'Glühwein & Spiced Cider', stripeA: 'red', stripeB: 'cream', msg: 'Steaming Glühwein & spiced hot cider!' },
  { name: 'Raclette & Fondue Hut', stripeA: 'burgundy', stripeB: 'gold', msg: 'Melted alpine Raclette over warm bread!' },
  { name: 'Bratwurst & Pretzel Grill', stripeA: 'red', stripeB: 'cream', msg: 'Sizzling Nürnberg sausages & warm pretzels!' },
  { name: 'Roasted Chestnuts', stripeA: 'burgundy', stripeB: 'gold', msg: 'Hot roasted chestnuts in paper cones!' },
  { name: 'Lebkuchen Gingerbread', stripeA: 'burgundy', stripeB: 'cream', msg: 'Warm honey Lebkuchen & frosted hearts!' },
  { name: 'Stollen & Marzipan', stripeA: 'red', stripeB: 'cream', msg: 'Dresdner Christstollen & almond marzipan!' },
  { name: 'Candied Almonds & Crêpes', stripeA: 'green', stripeB: 'cream', msg: 'Cinnamon roasted almonds & sweet crêpes!' },
  { name: 'Hot Spiced Apple Punch', stripeA: 'red', stripeB: 'gold', msg: 'Cinnamon apple Kinderpunsch & cloves!' },
  { name: 'Hand-Carved Wooden Toys', stripeA: 'green', stripeB: 'cream', msg: 'Erzgebirge wooden trains & rocking horses!' },
  { name: 'Nutcrackers & Music Boxes', stripeA: 'burgundy', stripeB: 'cream', msg: 'Hand-painted nutcrackers & Swiss music boxes!' },
  { name: 'Beeswax Candles & Lanterns', stripeA: 'green', stripeB: 'gold', msg: 'Golden beeswax candles & brass star lanterns!' },
  { name: 'Alpine Wool & Mittens', stripeA: 'red', stripeB: 'cream', msg: 'Hand-knitted wool scarves, hats & mittens!' },
  { name: 'Blown Glass Baubles', stripeA: 'green', stripeB: 'cream', msg: 'Hand-blown silvered glass tree ornaments!' },
  { name: 'Pine Wreaths & Mistletoe', stripeA: 'green', stripeB: 'gold', msg: 'Fresh fir Advent wreaths & red ribbons!' },
  { name: 'Church-Steps Choir Cocoa', stripeA: 'burgundy', stripeB: 'cream', msg: 'Whipped-cream hot cocoa by the church steps!' },
  { name: 'Rinkside Waffles & Cocoa', stripeA: 'red', stripeB: 'cream', msg: 'Crisp Belgian waffles & hot chocolate by the ice!' },
];

export function stall(c, o = {}) {
  const hw = 16;
  const hd = 8;
  const gi = o.gi ?? 7;
  const theme = o.theme ?? 0;
  const cfg = STALL_THEMES[theme % STALL_THEMES.length];
  const bw = bulbMat(gi);
  const postH = 23;

  c.add(box([0, 0, 0.8], [hw * 2 + 2.2, hd * 2 + 2.2, 1.6]), MA.woodd, 'base');
  c.add(box([0, 0, 0.45], [hw * 2 + 3.4, hd * 2 + 3.4, 0.9]), MA.snowrim, 'rsnow');

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      c.add(box([sx * (hw - 1), sy * (hd - 1), 1.4 + postH / 2], [2.1, 2.1, postH]), MA.wood, 'post');
    }
    c.add(box([sx * (hw - 0.9), 0.5, 6.2], [1.4, hd * 2 - 2.4, 9.6]), MA.woodd, 'wall');
    c.add(box([sx * (hw - 0.9), 0, postH + 0.6], [1.8, hd * 2, 1.8]), MA.wood, 'post');
    c.add(conebt([sx * (hw - 1.4), -hd + 1, postH - 5], [sx * (hw - 6), -hd + 1, postH + 0.4], 0.7, 0.7, 6), MA.wood, 'post');
  }
  c.add(box([0, -hd + 1, postH + 0.6], [hw * 2, 1.8, 1.8]), MA.wood, 'post');
  c.add(box([0, hd - 1, postH + 0.6], [hw * 2, 1.8, 1.8]), MA.wood, 'post');

  c.add(box([0, hd - 0.9, 1.4 + postH / 2], [hw * 2 - 2, 1.6, postH]), MA.wood, 'wall');
  c.add(box([0, hd - 2.0, postH * 0.58], [hw * 2 - 4.4, 0.9, postH * 0.50]), MA.warm, 'back');
  c.add(box([0, hd - 2.4, postH * 0.60], [hw * 2 - 8.8, 0.7, postH * 0.34]), MA.warm2, 'back');
  for (const x of [-10, 0, 10]) {
    c.add(box([x, hd + 0.1, 1.4 + postH / 2], [1.4, 0.8, postH]), MA.woodd, 'post');
  }
  c.add(box([0, hd + 0.1, 12], [hw * 2 - 1.5, 0.8, 1.4]), MA.woodd, 'post');
  windowOnWall(c, 'back', hd + 0.1, 0, 16.5, 7.0, 6.0, gi, { planter: false, shutters: true });
  for (let k = 0; k < 4; k++) {
    c.add(cyl([-8 + (k % 2) * 2.2, hd + 2.2, 2.4 + Math.floor(k / 2) * 1.8], 1.1, 1.1, 5.2, 10, [0, Math.PI / 2, 0]), MA.wood, 'goods');
  }
  c.add(box([8.5, hd + 2.4, 4.0], [5.4, 4.2, 5.4]), MA.wood, 'goods');
  c.add(box([8.5, hd + 2.4, 7.0], [5.6, 4.4, 0.8]), MA.snowrim, 'rsnow');

  c.add(box([0, -hd + 2.6, 6.0], [hw * 2 - 1.6, 5.0, 9.4]), MA.wood, 'counter');
  c.add(box([0, -hd + 2.6, 11.1], [hw * 2, 5.8, 1.2]), MA.cream, 'counter');

  let steam = null;
  if (theme === 0) {
    c.add(cyl([-6.5, -hd + 2.6, 14.2], 3.8, 3.4, 4.6, 14), MA.copper, 'goods');
    c.add(cyl([-6.5, -hd + 2.6, 16.5], 3.1, 3.1, 0.6, 14), MA.ember, 'goods');
    for (let k = 0; k < 5; k++) {
      const x = 0 + k * 3.0;
      c.add(cyl([x, -hd + 2.4, 13.3], 1.1, 1.2, 2.6, 10), k % 2 ? MA.redS : MA.mug, 'goods');
      c.add(cyl([x, -hd + 2.4, 14.7], 1.0, 1.0, 0.6, 10), MA.foam, 'goods');
    }
    for (const x of [-8, 0, 8]) {
      c.add(cyl([x, hd - 3.6, 14.2], 2.6, 2.6, 5.0, 12, [Math.PI / 2, 0, 0]), MA.wood, 'goods');
    }
    steam = [-6.5, -hd + 2.6, 17.5];
  } else if (theme === 1) {
    for (const x of [-9.5, 0, 9.5]) {
      c.add(sph([x - 1.0, -hd - 1.4, postH - 6.8], 1.45, 10), MA.orange, 'heart');
      c.add(sph([x + 1.0, -hd - 1.4, postH - 6.8], 1.45, 10), MA.orange, 'heart');
      c.add(conebt([x, -hd - 1.4, postH - 9.8], [x, -hd - 1.4, postH - 6.4], 0.12, 2.2, 6), MA.orange, 'heart');
      c.add(sph([x, -hd - 2.2, postH - 7.3], 0.6, 6), MA.cream, 'heart');
    }
    for (let k = 0; k < 5; k++) {
      const x = -10 + k * 5.0;
      c.add(box([x, -hd + 2.6, 13.4], [3.4, 3.0, 2.8]), MA.orange, 'goods');
      c.add(box([x, -hd + 2.6, 15.0], [3.6, 3.2, 0.9]), MA.cream, 'goods');
      c.add(sph([x, -hd + 2.6, 15.8], 0.65, 6), MA.redS, 'goods');
    }
  } else if (theme === 2) {
    const cols = [MA.redS, MA.gold1, MA.gblue, MA.gpur, MA.green, MA.gold];
    for (let k = 0; k < 5; k++) {
      const x = -10 + k * 5.0;
      c.add(box([x, -hd + 2.6, 13.6], [3.2, 3.0, 3.2]), cols[k % cols.length], 'goods');
      c.add(box([x, -hd + 2.6, 13.6], [3.4, 0.7, 3.4]), MA.gold, 'goods');
    }
    for (const sx of [-1, 1]) {
      const x = sx * 12;
      c.add(cyl([x, -hd + 2.2, 13.8], 1.2, 1.2, 3.8, 10), MA.redS, 'goods');
      c.add(sph([x, -hd + 2.2, 16.4], 1.2, 10), MA.skin, 'goods');
      c.add(cyl([x, -hd + 2.2, 18.0], 1.1, 1.3, 1.8, 10), MA.dark, 'goods');
    }
    for (let k = 0; k < 5; k++) {
      const x = -10 + k * 5.0;
      c.add(sph([x, -hd - 1.2, postH - 6.8], 1.35, 10), [MA.redS, MA.gold1, MA.gem1, MA.gem2, MA.redS][k], 'heart');
    }
  } else if (theme === 3) {
    for (const x of [-9, 0, 9]) addWreath(c, x, hd - 2.6, 15.6, 3.2, 'front', 'wreath');
    for (let k = 0; k < 6; k++) {
      const x = -10 + k * 4.0;
      const h = 2.4 + (k % 3) * 1.1;
      c.add(cyl([x, -hd + 2.6, 11.9 + h / 2], 0.9, 0.9, h, 10), k % 2 ? MA.cream : MA.redS, 'goods');
      c.add(sph([x, -hd + 2.6, 12.4 + h], 0.62, 6), MA.candle, 'bulbs');
    }
  } else {
    c.add(cyl([-6, -hd + 2.6, 13.9], 3.2, 4.0, 3.8, 12), MA.iron, 'goods');
    c.add(sph([-6, -hd + 2.6, 16.0], 3.0, 10, [1, 1, 0.5]), MA.ember, 'bulbs');
    for (let k = 0; k < 4; k++) {
      const x = 1.2 + k * 3.6;
      c.add(cyl([x, -hd + 2.6, 13.2], 1.5, 1.8, 2.6, 10), MA.wood, 'goods');
      c.add(sph([x, -hd + 2.6, 14.7], 1.5, 8, [1, 1, 0.6]), MA.orange, 'goods');
    }
    steam = [-6, -hd + 2.6, 17.2];
  }

  const mA = MA[cfg.stripeA] ?? MA.red;
  const mB = MA[cfg.stripeB] ?? MA.cream;
  const nStripes = 8;
  const sw = (hw * 2) / nStripes;
  for (let k = 0; k < nStripes; k++) {
    const x = -hw + sw * (k + 0.5);
    c.add(box([x, -hd - 1.6, postH - 1.2], [sw + 0.1, 5.4, 1.1], [0.42, 0, 0]), k % 2 ? mB : mA, 'awn');
  }

  const zE = postH + 1.4;
  const rRise = 8.4;
  const zR = zE + rRise;
  const ovX = 3.2;
  const ovY = 3.2;
  const slope = rRise / hw;
  const rx = hw + ovX;
  const rzE = zR - rx * slope;

  c.add(prism([[-hw, zE], [hw, zE], [0, zR - 0.4]], -hd, hd), MA.woodd, 'wall');
  for (const sx of [-1, 1]) {
    c.add(slab([0, zR + 0.4], [sx * rx, rzE + 0.4], -hd - ovY, hd + ovY, 2.0, 0), MA.roof, 'roof');
    roofSnow(c, [0, zR + 0.4], [sx * (rx - 0.2), rzE + 0.4 + 0.2 * slope], -hd - ovY, hd + ovY, 2.1);
  }

  for (let k = 0; k <= 12; k++) {
    const x = -hw + (k * hw * 2) / 12;
    const s = Math.sin((k / 12) * Math.PI * 3) * 0.8;
    c.add(sph([x, -hd - 4.0, postH - 2.8 + s], 1.55, 8, [1.2, 0.9, 0.9]), MA.green, 'garl');
    if (k % 2 === 0) c.add(sph([x, -hd - 4.7, postH - 3.8 + s], 0.8, 6), bw, 'bulbs');
  }
  c.add(box([-1.4, -hd - 4.6, postH - 2.6], [2.8, 0.9, 2.0], [0, 0, 0.45]), MA.redS, 'bow');
  c.add(box([1.4, -hd - 4.6, postH - 2.6], [2.8, 0.9, 2.0], [0, 0, -0.45]), MA.redS, 'bow');
  c.add(sph([0, -hd - 4.8, postH - 2.6], 1.0, 8), MA.redS, 'bow');

  c.add(box([-hw - 1.4, -hd + 0.5, postH - 4.2], [2.0, 2.0, 3.0]), MA.lamp, 'lantern');
  c.add(box([-hw - 1.4, -hd + 0.5, postH - 2.4], [2.4, 2.4, 0.7]), MA.iron, 'lantern');
  c.add(box([hw + 3.8, -hd - 0.5, 6.8], [5.8, 1.2, 10.6], [0, 0, 0.14]), MA.dark, 'board');
  c.add(box([hw + 3.8, -hd - 1.2, 8.4], [4.0, 0.4, 0.55], [0, 0, 0.14]), MA.chalk, 'board');
  c.add(box([hw + 3.8, -hd - 1.2, 6.5], [3.0, 0.4, 0.55], [0, 0, 0.14]), MA.chalk, 'board');

  return { steam, topL: [-hw, -hd, zE], topR: [hw, -hd, zE] };
}

/* ================= 360-DEGREE ST. NICHOLAS CHURCH (TALL OPEN GOTHIC BELFRY!) ================= */
export function church(c) {
  const TW = 13;
  const baseH = 60;
  const belH = 21; // Taller open Gothic belfry so the full golden bell silhouette shines clearly!
  const bz = baseH + belH; // 81

  c.add(box([0, 0, 2], [TW * 2 + 3.6, TW * 2 + 3.6, 4]), MA.stone, 'foot');
  c.add(box([0, 0, 4 + (baseH - 4) / 2], [TW * 2, TW * 2, baseH - 4]), MA.stonel, 'tower');

  for (const z of [22, 37, 58.5]) {
    c.add(box([0, 0, z], [TW * 2 + 2.2, TW * 2 + 2.2, 1.8]), MA.stone, 'course');
  }
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      c.add(box([sx * TW, sy * TW, baseH / 2], [3.0, 3.0, baseH - 2]), MA.stone, 'quoin');
    }
  }

  const clockZ = 47.5;
  const addDial = (pos, rot, addTicks) => {
    c.add(cyl(pos, 7.6, 7.6, 1.6, 24, rot), MA.gold, 'clock');
    const faceOff = rot[0] !== 0
      ? [pos[0], pos[1] - 0.6, pos[2]]
      : [pos[0] + (pos[0] < 0 ? -0.6 : 0.6), pos[1], pos[2]];
    c.add(cyl(faceOff, 6.5, 6.5, 1.2, 24, rot), MA.face, 'clock');
    if (addTicks) {
      for (let h = 0; h < 12; h++) {
        const a = (h / 12) * Math.PI * 2;
        const r = h % 3 === 0 ? 5.1 : 5.3;
        const sz = h % 3 === 0 ? 0.85 : 0.48;
        c.add(box([Math.sin(a) * r, faceOff[1] - 0.7, clockZ + Math.cos(a) * r], [sz, 0.4, sz]), MA.dark, 'clock');
      }
    }
  };
  addDial([0, -TW - 0.7, clockZ], [Math.PI / 2, 0, 0], true);
  addDial([-TW - 0.7, 0, clockZ], [0, Math.PI / 2, 0], false);
  addDial([TW + 0.7, 0, clockZ], [0, Math.PI / 2, 0], false);
  for (const sx of [-1, 1]) {
    c.add(box([sx * (TW + 1.9), 0, clockZ + 1.6], [0.4, 0.8, 3.8]), MA.dark, 'clock');
    c.add(box([sx * (TW + 1.9), 1.3, clockZ], [0.4, 3.0, 0.8]), MA.dark, 'clock');
  }

  // South Gothic Entrance Portal
  c.add(box([0, -TW - 2.0, 1.2], [13.0, 4.4, 2.4]), MA.stone, 'foot');
  c.add(box([0, -TW - 0.5, 13.5], [10.4, 1.8, 19.4]), MA.stone, 'door');
  c.add(prism([[-5.2, 23.2], [5.2, 23.2], [0, 29.8]], -TW - 1.4, -TW + 0.4), MA.stone, 'door');
  c.add(box([0, -TW - 1.1, 11.8], [7.2, 0.9, 15.0]), MA.woodd, 'door');
  addWreath(c, 0, -TW - 1.8, 14.8, 2.5, 'front', 'wreath');
  for (const sx of [-1, 1]) {
    c.add(box([sx * 7.8, -TW - 1.6, 16.0], [2.0, 2.0, 3.2]), MA.lamp, 'lantern');
    c.add(box([sx * 7.8, -TW - 1.6, 17.9], [2.5, 2.5, 0.8]), MA.iron, 'lantern');
  }
  c.add(cyl([0, -TW - 0.7, 33.2], 4.2, 4.2, 1.2, 18, [Math.PI / 2, 0, 0]), MA.stone, 'stain');
  c.add(cyl([0, -TW - 1.1, 33.2], 3.3, 3.3, 0.9, 18, [Math.PI / 2, 0, 0]), MA.stain1, 'stain');
  c.add(cyl([0, -TW - 1.4, 33.2], 1.6, 1.6, 0.7, 14, [Math.PI / 2, 0, 0]), MA.stain2, 'stain');

  // TALL OPEN GOTHIC BELFRY (z = 60 .. 81) — slim corner piers & open pointed archways!
  c.add(box([0, 0, baseH + 0.8], [TW * 2 + 1.4, TW * 2 + 1.4, 1.6]), MA.stone, 'course');
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      c.add(box([sx * (TW - 2.0), sy * (TW - 2.0), baseH + belH / 2], [4.0, 4.0, belH]), MA.stonel, 'belfry');
      // Corner Gothic arch corbels at the top of each pier
      c.add(box([sx * (TW - 4.2), sy * (TW - 1.8), bz - 2.8], [2.4, 3.4, 2.6]), MA.stone, 'belfry');
      c.add(box([sx * (TW - 1.8), sy * (TW - 4.2), bz - 2.8], [3.4, 2.4, 2.6]), MA.stone, 'belfry');
    }
  }
  // Slimmer top lintel (z = bz - 1.0) so the entire hanging golden bell + clapper are completely unobstructed!
  c.add(box([0, -TW + 1.8, bz - 1.0], [TW * 2, 3.4, 2.0]), MA.stone, 'course');
  c.add(box([0, TW - 1.8, bz - 1.0], [TW * 2, 3.4, 2.0]), MA.stone, 'course');
  c.add(box([-TW + 1.8, 0, bz - 1.0], [3.4, TW * 2, 2.0]), MA.stone, 'course');
  c.add(box([TW - 1.8, 0, bz - 1.0], [3.4, TW * 2, 2.0]), MA.stone, 'course');
  // Timber yoke beam high under the belfry ceiling
  c.add(box([0, 0, bz - 2.6], [TW * 2 - 4, 2.0, 2.0]), MA.woodd, 'belfry');
  c.add(sph([0, 0, bz - 1.5], 1.5, 8), MA.face, 'lantern');

  // Cornice, Snow Ledge & 4-Sided Dark-Slate Gothic Spire
  c.add(box([0, 0, bz + 1.4], [TW * 2 + 3.4, TW * 2 + 3.4, 2.8]), MA.stone, 'cornice');
  c.add(box([0, 0, bz + 3.2], [TW * 2 + 3.6, TW * 2 + 3.6, 1.4]), MA.snowrim, 'rsnow');
  c.add(box([0, 0, bz + 5.6], [TW * 2 - 1.2, TW * 2 - 1.2, 5.2]), MA.stonel, 'bellcap');

  const spireBase = bz + 8.2;
  const spireH = 52;
  // Flat-faceted 4-sided Gothic slate spire squarely aligned (0° wall-parallel) with the square clock-tower belfry!
  c.add(cyl([0, 0, spireBase + spireH / 2], TW * 1.34, 0.45, spireH, 4, [0, 0, Math.PI / 4]), MA.slate, 'spire');
  c.add(cyl([0, 0, spireBase + 4.8], TW * 1.39, TW * 1.13, 9.6, 4, [0, 0, Math.PI / 4]), MA.snow, 'rsnow');
  c.add(cyl([0, 0, spireBase + spireH - 5.5], 4.2, 0.52, 11.0, 4, [0, 0, Math.PI / 4]), MA.snowrim, 'rsnow');

  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const px = sx * (TW - 1.6);
    const py = sy * (TW - 1.6);
    c.add(conebt([px, py, spireBase], [px, py, spireBase + 8.5], 1.8, 0.2, 6), MA.slate, 'pin');
    c.add(sph([px, py, spireBase + 9.0], 1.0, 8), MA.gold, 'pin');
  }

  const top = spireBase + spireH;
  c.add(box([0, 0, top + 4.4], [1.4, 1.4, 8.8]), MA.gstar, 'cross');
  c.add(box([0, 0, top + 6.6], [5.8, 1.4, 1.4]), MA.gstar, 'cross');

  // North-extending Nave & Polygonal Apse
  const NHW = 16.5;
  const NY0 = TW - 1;
  const NY1 = TW + 50;
  const NH = 32;
  const NRise = 20;
  c.add(box([0, (NY0 + NY1) / 2, 2], [NHW * 2 + 2.4, NY1 - NY0 + 2.4, 4]), MA.stone, 'foot');
  c.add(prism([[-NHW, 4], [NHW, 4], [NHW, 4 + NH], [0, 4 + NH + NRise - 0.5], [-NHW, 4 + NH]], NY0, NY1), MA.stonel, 'nave');

  for (const sx of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      const y = NY0 + 10 + k * 15;
      c.add(box([sx * (NHW + 0.5), y, 18.5], [1.2, 5.0, 14.5]), MA.stain1 + (k % 3), 'stain');
      c.add(box([sx * (NHW + 1.1), y, 18.5], [0.5, 0.85, 14.5]), MA.woodd, 'stain');
      c.add(box([sx * (NHW + 1.1), y, 22.0], [0.5, 5.2, 0.85]), MA.woodd, 'stain');
    }
    for (let k = 0; k < 4; k++) {
      const y = NY0 + 3 + k * 14.5;
      c.add(box([sx * (NHW + 1.4), y, 16.5], [2.8, 2.8, 26]), MA.stone, 'butt');
      c.add(box([sx * (NHW + 1.4), y, 30.2], [3.0, 3.0, 1.2]), MA.snowrim, 'rsnow');
    }
  }

  const nSlope = NRise / NHW;
  const nRx = NHW + 3.8;
  const nRzE = 4 + NH + NRise - nRx * nSlope;
  for (const sx of [-1, 1]) {
    c.add(slab([0, 4 + NH + NRise + 0.4], [sx * nRx, nRzE + 0.4], NY0 - 0.5, NY1 + 3.2, 2.4, 0), MA.slate, 'roof');
    roofSnow(c, [0, 4 + NH + NRise + 0.4], [sx * (nRx - 0.4), nRzE + 0.4 + 0.4 * nSlope], NY0 - 0.3, NY1 + 3.0, 2.2);
  }

  c.add(cyl([0, NY1 + 2, 4 + (NH - 4) / 2], 13.5, 13.5, NH - 4, 14), MA.stonel, 'apse');
  c.add(conebt([0, NY1 + 2, 4 + NH - 4], [0, NY1 + 2, 4 + NH + 12], 15.2, 0.4, 14), MA.slate, 'roof');
  c.add(conebt([0, NY1 + 2, 4 + NH - 1.2], [0, NY1 + 2, 4 + NH + 12.6], 12.6, 0.5, 14), MA.snow, 'rsnow');
  c.add(box([0, NY1 + 15.4, 18.5], [4.6, 1.2, 12.5]), MA.stain1, 'stain');

  return {
    bellLocal: [0, 0, bz - 3.6], // Hangs right into the middle of the tall open 21-unit Gothic arch!
    clockLocal: [0, -TW - 2.15, clockZ],
    spireTop: [0, 0, top + 6],
  };
}

/* Snow lying on the four faces of a square pyramid roof, up to the given fraction of its height */
function pyramidSnow(c, r0, z0, r1, z1, reach, depth) {
  const at = (k, f) => {
    const a = Math.PI / 4 + (k * Math.PI) / 2, r = r0 + (r1 - r0) * f;
    return [Math.cos(a) * r, Math.sin(a) * r, z0 + (z1 - z0) * f];
  };
  for (let k = 0; k < 4; k++)
    c.add(snowBlanket(at(k, reach), at(k + 1, reach), at(k, 0.02), at(k + 1, 0.02), depth, { ridge: false, sides: false }), MA.roofSnow, 'rsnow');
}

/* Snow on a roof slope given in the x-z plane (ridge, eave) and running from y0 to y1 */
function roofSnow(c, top, low, y0, y1, depth) {
  c.add(snowBlanket([top[0], y0, top[1]], [top[0], y1, top[1]], [low[0], y0, low[1]], [low[0], y1, low[1]], depth), MA.roofSnow, 'rsnow');
}

/* ================= SOFT FULL-FOLIAGE PINES & GRAND CHRISTMAS TREE =================
 * Rounded overlapping bough clusters + soft snow pillows (replaces spiky "sea-urchin" thorns!)
 */
export function pine(c, o = {}) {
  const H = o.H ?? 130;
  const R = o.R ?? 34;
  const xm = !!o.xmas;
  const tiers = xm ? 16 : (o.tiers ?? 9);
  const seed = o.seed ?? 3;
  const rs = ((k) => () => { k = (k * 16807) % 2147483647; return k / 2147483647; })(seed * 977 + 13);
  const base = H * 0.09;
  const envR = (f) => R * (1 - f * 0.86) + 2.2;

  c.add(cyl([0, 0, base * 0.65], R * 0.11, R * 0.16, base * 1.6, 12), MA.wood, 'trunk');
  const surf = [];

  for (let t = 0; t < tiers; t++) {
    const f = t / (tiers - 1);
    if (xm) {
      // Dense layered fir: a dark inner skirt, then two staggered rings of pointed boughs
      const zt = base + f * H * 0.86;
      const r = envR(f);
      const drop = H * 0.085 * (1 - f * 0.35);
      c.add(conebt([0, 0, zt - drop * 0.7], [0, 0, zt + drop * 1.1], r * 0.68, r * 0.08, 14), MA.xmasB, 'foliage');
      const nb = Math.round(11 + (1 - f) * 12);
      for (let k = 0; k < nb; k++) {
        const a = (k / nb) * Math.PI * 2 + t * 0.71 + (rs() - 0.5) * 0.3;
        const inner = k % 2 === 1;
        const rl = r * (inner ? 0.82 : 1.02) * (0.90 + rs() * 0.2);
        const tip = [Math.cos(a) * rl, Math.sin(a) * rl, zt - drop * (inner ? 0.35 : 0.9) - rs() * 1.2];
        const root = [Math.cos(a) * r * 0.10, Math.sin(a) * r * 0.10, zt + drop * 0.75];
        const wid = Math.max(1.5, rl * 0.17);
        const folMat = (t + (inner ? 1 : 0)) % 2 === 0 ? MA.xmasA : MA.xmasB;
        c.add(frond(root, tip, wid, wid * 0.55), folMat, 'foliage');
        if (!inner && rs() < 0.34) {
          // Small rounded snow cushion near the bough end, like the other firs
          const sm = [root[0] + (tip[0] - root[0]) * 0.74, root[1] + (tip[1] - root[1]) * 0.74, root[2] + (tip[2] - root[2]) * 0.74 + wid * 0.55];
          c.add(sph(sm, wid * 0.42, 8, [1.7, 0.85, 0.34], [0, 0.36, a]), MA.snowrim, 'rsnow');
        }
        if (!inner) surf.push([tip[0] * 0.90, tip[1] * 0.90, tip[2] + 1.1, a, f]);
      }
      continue;
    }
    const zt = base + f * H * (xm ? 0.88 : 0.80);
    const r = envR(f);
    const drop = H * (xm ? 0.112 : 0.132) * (1 - f * 0.25);
    const nb = Math.round((xm ? 10 : 8) + (1 - f) * 6);
    const folMat = xm ? MA.pine : (t % 2 === 0 ? MA.spruceA : MA.pine);

    // Inner needle core skirt per tier
    c.add(conebt([0, 0, zt - drop * 0.82], [0, 0, zt + drop * 0.70], r * (xm ? 0.80 : 0.62), r * 0.18, 12), folMat, 'foliage');

    for (let k = 0; k < nb; k++) {
      const a = (k / nb) * Math.PI * 2 + t * 0.68 + (rs() - 0.5) * 0.24;
      const rl = r * (0.90 + rs() * 0.18);
      const tip = [Math.cos(a) * rl, Math.sin(a) * rl, zt - drop * (0.82 + rs() * 0.24)];
      const root = [Math.cos(a) * r * 0.12, Math.sin(a) * r * 0.12, zt + 2.0];
      const boughR = Math.max(1.9, r * (xm ? 0.22 : 0.18));

      // Flat, pointed bough with two side sprays; the shader lays the snow along its top
      c.add(frond(root, tip, boughR * 1.15, boughR * 0.75), folMat, 'foliage');
      for (const side of [-1, 1]) {
        const sa = a + side * 0.42;
        const mid = [root[0] * 0.5 + tip[0] * 0.5, root[1] * 0.5 + tip[1] * 0.5, root[2] * 0.5 + tip[2] * 0.5];
        const stip = [mid[0] + Math.cos(sa) * rl * 0.36, mid[1] + Math.sin(sa) * rl * 0.36, tip[2] - 0.6];
        c.add(frond(mid, stip, boughR * 0.6, boughR * 0.38), folMat, 'foliage');
      }
      if (xm && rs() < 0.66) c.add(sph(tip, boughR * 0.28, 7, [1.1, 1.1, 0.65]), folMat, 'foliage');
      surf.push([tip[0] * 0.89, tip[1] * 0.89, tip[2] + 0.7, a, f]);
    }
  }

  if (xm) {
    c.add(conebt([0, 0, base + H * 0.82], [0, 0, base + H * 0.99], 4.4, 0.6, 10), MA.xmasA, 'foliage');
    c.add(conebt([0, 0, base + H * 0.93], [0, 0, base + H * 1.0], 2.2, 0.4, 10), MA.snow, 'rsnow');
    for (let t = 0; t < 4; t++) {
      const z = base + H * (0.865 + t * 0.03), rl = 9.0 - t * 1.7;
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * Math.PI * 2 + t * 0.8;
        c.add(frond([0, 0, z + 2.4], [Math.cos(a) * rl, Math.sin(a) * rl, z - 1.8], rl * 0.3, rl * 0.22), t % 2 ? MA.xmasA : MA.xmasB, 'foliage');
      }
    }
  } else {
    c.add(conebt([0, 0, base + H * 0.74], [0, 0, base + H * 0.995], 1.3, 0.12, 6), MA.spruceA, 'foliage');
    for (let t = 0; t < 5; t++) {
      const z = base + H * (0.86 + t * 0.031), rl = envR(1) * (1.75 - t * 0.31);
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + t * 0.9 + (rs() - 0.5) * 0.3;
        c.add(frond([0, 0, z + 2.6], [Math.cos(a) * rl, Math.sin(a) * rl, z - 1.6], rl * 0.34, rl * 0.24), t % 2 ? MA.spruceA : MA.pine, 'foliage');
      }
    }
  }

  if (!xm) {
    for (let k = 0; k < 8; k++) {
      const p = surf[Math.floor(rs() * surf.length)];
      c.add(sph([p[0], p[1], p[2] - 1.8], 1.5, 8, [1, 1, 1.45]), MA.wood, 'cone');
    }
    return { top: base + H };
  }

  const nG = 190;
  for (let k = 0; k < nG; k++) {
    const f = 0.04 + (k / nG) * 0.88;
    const a = f * Math.PI * 2 * 5.2;
    const zt = base + f * H * 0.78 - 2.0;
    const r = envR(f) * 0.91;
    const drape = -Math.abs(Math.sin(f * Math.PI * 16)) * 1.1;
    c.add(sph([Math.cos(a) * r, Math.sin(a) * r, zt + drape], 0.92, 8), k % 4 === 0 ? MA.gold2 : MA.gold1, 'garland');
  }

  const baubleCols = [MA.redS, MA.gold1, MA.gem1, MA.gem2, MA.redS, MA.gstar, MA.flake];
  for (let k = 0; k < 84; k++) {
    const p = surf[Math.floor(rs() * surf.length)];
    const rad = Math.hypot(p[0], p[1]) + 0.6;
    c.add(sph([Math.cos(p[3]) * rad, Math.sin(p[3]) * rad, p[2] - 0.4], 2.15, 10), baubleCols[k % baubleCols.length], 'bauble');
  }
  for (let k = 0; k < 76; k++) {
    const p = surf[Math.floor(rs() * surf.length)];
    const a = p[3] + (rs() - 0.5) * 0.22;
    const rad = Math.hypot(p[0], p[1]) + 0.5;
    const m = k % 5 === 0 ? MA.fairyR : (k % 2 === 0 ? MA.gold1 : MA.gold2);
    c.add(sph([Math.cos(a) * rad, Math.sin(a) * rad, p[2] + 0.5], 1.0, 8), m, 'bulbs');
  }

  for (let k = 0; k < 12; k++) {
    const f = 0.14 + (k / 12) * 0.68;
    const a = k * 2.39996;
    const rad = envR(f) * 0.93;
    const z = base + f * H * 0.78 - 1.5;
    const bx = Math.cos(a) * rad;
    const by = Math.sin(a) * rad;
    c.add(box([bx, by, z], [4.0, 1.4, 2.2], [0, 0, a + Math.PI / 2]), MA.redS, 'bow');
    c.add(sph([bx, by, z], 1.1, 8), MA.gold1, 'bow');
  }

  const topz = base + H;
  c.add(cyl([0, 0, topz + 1.5], 0.9, 0.9, 4.0, 10), MA.gold, 'star');
  c.add(star3D(0, 0, topz + 8.5, 10.2, 4.2, 3.6), MA.gstar, 'star');

  return { top: topz, starZ: topz + 9, surf };
}

export function gifts(c) {
  const cols = [MA.redS, MA.green, MA.gblue, MA.gpur, MA.gold, MA.orange];
  const ringGifts = [
    [-26, -16, 9.2, 0.3], [-10, -24, 11.0, -0.2], [10, -25, 10.0, 0.5],
    [26, -15, 10.6, 0.1], [29, 8, 8.6, 0.6], [14, 24, 9.4, -0.3],
    [-12, 24, 9.0, 0.4], [-28, 10, 8.8, -0.5], [-20, -30, 7.6, 0.2], [20, -29, 7.8, -0.4],
  ];
  ringGifts.forEach(([x, y, s, rot], k) => {
    const m = cols[k % cols.length];
    const rib = k % 2 === 0 ? MA.gold : MA.cream;
    const zc = s / 2;
    c.add(box([x, y, zc], [s, s, s], [0, 0, rot]), m, 'gift' + k);
    c.add(box([x, y, s - 0.3], [s + 0.8, s + 0.8, 1.4], [0, 0, rot]), m, 'gift' + k);
    c.add(box([x, y, zc + 0.1], [s + 0.4, 1.4, s + 0.5], [0, 0, rot]), rib, 'gift' + k);
    c.add(box([x, y, zc + 0.1], [1.4, s + 0.4, s + 0.5], [0, 0, rot]), rib, 'gift' + k);
    c.add(sph([x - 1.1, y, s + 1.1], 1.45, 8, [1.2, 0.7, 0.8]), rib, 'gift' + k);
    c.add(sph([x + 1.1, y, s + 1.1], 1.45, 8, [1.2, 0.7, 0.8]), rib, 'gift' + k);
  });
}

/* ================= DELICATE FESTOON STRING LIGHTS =================
 * Thin 0.09-radius wire uses background objId = 6 so it never gets a thick black outline pipe!
 */
export function festoon(c, p0, p1, sag = 7, bulbs = 6) {
  const segs = bulbs + 1;
  const wireRawId = packId(6, 1);
  const pt = (t) => [
    p0[0] + (p1[0] - p0[0]) * t,
    p0[1] + (p1[1] - p0[1]) * t,
    p0[2] + (p1[2] - p0[2]) * t - 4 * sag * t * (1 - t),
  ];
  for (let k = 0; k < segs; k++) {
    const a = pt(k / segs);
    const b = pt((k + 1) / segs);
    c.add(conebt(a, b, 0.16, 0.16, 5), MA.iron, 'wire', wireRawId);
    if (k > 0) {
      c.add(sph([a[0], a[1], a[2] - 0.95], 1.15, 8), k % 3 ? MA.festoon : MA.gold2, 'bulbs');
    }
  }
}

/* ================= 360-DEGREE SMOOTH SNOWMAN ================= */
export function snowman(c) {
  const R1 = 9.0, R2 = 6.5, R3 = 4.8;
  const z1 = R1 * 0.88;
  const z2 = z1 + R1 * 0.76 + R2 * 0.68;
  const z3 = z2 + R2 * 0.74 + R3 * 0.70;

  // High-segment spheres for velvety smooth 24-bit snowman shading!
  c.add(sph([0, 0, z1], R1, 22, [1.02, 1.02, 0.90]), MA.snow, 'body');
  c.add(sph([0, 0, z2], R2, 20, [1.0, 1.0, 0.96]), MA.snow, 'body');
  c.add(sph([0, 0, z3], R3, 18), MA.snow, 'body');

  c.add(cyl([0, 0, z3 + R3 * 0.80], 5.8, 5.8, 0.7, 18, [0.06, 0.10, 0]), MA.coal, 'hat');
  c.add(cyl([0.3, -0.2, z3 + R3 * 0.80 + 4.3], 3.3, 3.6, 8.2, 16, [0.06, 0.10, 0]), MA.coal, 'hat');
  c.add(cyl([0.1, -0.1, z3 + R3 * 0.80 + 1.5], 3.6, 3.6, 1.5, 16, [0.06, 0.10, 0]), MA.redS, 'hat');
  c.add(sph([2.8, -2.5, z3 + R3 * 0.80 + 1.8], 0.9, 8), MA.green, 'hat');
  c.add(sph([3.3, -2.9, z3 + R3 * 0.80 + 2.1], 0.55, 6), MA.redS, 'hat');

  c.add(conebt([0, -R3 * 0.88, z3 - 0.3], [-0.8, -R3 * 0.88 - 4.4, z3 - 0.9], 1.15, 0.12, 10), MA.carrot, 'nose');
  for (const sx of [-1, 1]) {
    c.add(sph([sx * 1.9, -R3 * 0.88, z3 + 1.2], 0.58, 8), MA.coal, 'face');
    c.add(sph([sx * 2.5, -R3 * 0.82, z3 - 0.4], 0.75, 8, [1.1, 0.5, 0.8]), MA.blush, 'body');
  }
  for (let k = 0; k < 5; k++) {
    const t = k / 4 - 0.5;
    c.add(sph([t * 4.0, -R3 * 0.85, z3 - 1.5 + t * t * 2.2], 0.42, 6), MA.coal, 'face');
  }

  c.add(cyl([0, 0, z2 + R2 * 0.78], R2 * 0.86, R2 * 0.88, 2.5, 18), MA.redS, 'scarf');
  c.add(cyl([0, 0, z2 + R2 * 0.78], R2 * 0.90, R2 * 0.90, 0.7, 18), MA.cream, 'scarf');
  c.add(conebt([1.9, -R2 * 0.78, z2 + R2 * 0.65], [2.7, -R2 * 0.96, z2 - 1.4], 1.35, 1.15, 8), MA.redS, 'scarf');

  for (let k = 0; k < 3; k++) {
    c.add(sph([0, -R2 * 0.97, z2 + 1.2 - k * 2.4], 0.68, 8), MA.coal, 'btn');
  }
  for (const sx of [-1, 1]) {
    c.add(conebt([sx * R2 * 0.82, 0, z2 + 1.0], [sx * (R2 + 6.2), -0.6, z2 + 4.4], 0.55, 0.36, 6), MA.wood, 'arm');
    c.add(conebt([sx * (R2 + 3.8), -0.4, z2 + 3.5], [sx * (R2 + 6.4), -0.6, z2 + 7.4], 0.32, 0.2, 6), MA.wood, 'arm');
    c.add(conebt([sx * (R2 + 6.2), -0.6, z2 + 4.4], [sx * (R2 + 8.4), -0.6, z2 + 5.6], 0.32, 0.2, 6), MA.wood, 'arm');
  }
  c.add(box([R2 + 6.4, -1.0, z2 + 2.2], [2.4, 2.4, 3.2]), MA.lamp, 'lantern');
  c.add(box([R2 + 6.4, -1.0, z2 + 4.0], [2.8, 2.8, 0.7]), MA.iron, 'lantern');

  return { top: z3 + 9 };
}

/* ================= STREET PROPS ================= */
export function lamp(c) {
  c.add(cyl([0, 0, 1.2], 3.1, 2.3, 2.4, 12), MA.iron, 'lamp');
  c.add(cyl([0, 0, 17.5], 0.95, 0.78, 32.5, 10), MA.iron, 'lamp');
  c.add(box([0, 0, 32.2], [6.4, 0.85, 0.85]), MA.iron, 'lamp');
  c.add(cyl([0, 0, 34.0], 2.9, 2.9, 1.2, 10), MA.iron, 'lamp');
  c.add(box([0, 0, 37.5], [4.2, 4.2, 6.0]), MA.lamp, 'lantern');
  c.add(cyl([0, 0, 41.4], 3.3, 0.5, 3.0, 10), MA.iron, 'lamp');
  c.add(snowDome(0, 0, 42.9, 40.2, 3.35, 1.35), MA.roofSnow, 'rsnow');
  c.add(snowRidge([-3.2, 0, 32.62], [3.2, 0, 32.62], 0.62, 0.85), MA.roofSnow, 'rsnow');
  addWreath(c, 0, -1.6, 24.5, 3.0, 'front', 'wreath');
  return { top: [0, 0, 35.5] };
}

export function barrel(c) {
  c.add(cyl([0, 0, 6], 5.2, 5.2, 12, 16), MA.wood, 'barrel');
  c.add(cyl([0, 0, 2.6], 5.5, 5.5, 0.9, 16), MA.iron, 'barrel');
  c.add(cyl([0, 0, 9.4], 5.5, 5.5, 0.9, 16), MA.iron, 'barrel');
  c.add(snowDome(0, 0, 12.0, 11.9, 5.1, 2.0), MA.roofSnow, 'rsnow');
  c.add(sph([0, 0, 14.3], 2.4, 10, [1, 1, 0.7]), MA.orange, 'barrel');
}

export function bench(c) {
  c.add(box([0, 0, 6.2], [20, 5.2, 1.4]), MA.wood, 'bench');
  c.add(box([0, 2.3, 10.6], [20, 1.2, 5.8]), MA.wood, 'bench');
  for (const sx of [-1, 1]) {
    c.add(box([sx * 8.6, 0, 3.1], [1.6, 4.4, 6.2]), MA.iron, 'bench');
    c.add(box([sx * 8.6, 2.3, 8.2], [1.6, 1.4, 10.6]), MA.iron, 'bench');
  }
  c.add(snowRidge([-9.4, -0.4, 6.9], [9.4, -0.4, 6.9], 2.3, 1.5), MA.roofSnow, 'rsnow');
  c.add(snowRidge([-10.0, 2.3, 13.45], [10.0, 2.3, 13.45], 0.95, 1.4), MA.roofSnow, 'rsnow');
}

export function pondArch(c, span = 18) {
  const h = 24;
  for (const sx of [-1, 1]) {
    c.add(box([sx * (span / 2), 0, h / 2], [2.4, 2.4, h]), MA.wood, 'post');
    c.add(conebt([sx * (span / 2 - 0.8), 0, h - 5.5], [sx * (span / 2 - 4.8), 0, h - 0.6], 0.7, 0.7, 6), MA.wood, 'post');
    c.add(box([sx * (span / 2), 0, h + 2.6], [2.4, 2.4, 3.4]), MA.lamp, 'lantern');
    c.add(box([sx * (span / 2), 0, h + 4.7], [3.0, 3.0, 0.9]), MA.iron, 'lantern');
  }
  c.add(box([0, 0, h], [span + 4.4, 2.8, 2.2]), MA.wood, 'post');
  c.add(snowRidge([-(span + 4.8) / 2, 0, h + 1.1], [(span + 4.8) / 2, 0, h + 1.1], 1.7, 1.8), MA.roofSnow, 'rsnow');
  for (const sx of [-1, 1]) c.add(snowDome((sx * span) / 2, 0, h + 5.15, h + 5.1, 1.9, 1.3), MA.roofSnow, 'rsnow');
  for (const sy of [-1.5, 1.5]) {
    for (let k = 0; k <= 8; k++) {
      const x = -span / 2 + (k * span) / 8;
      const s = Math.sin((k / 8) * Math.PI) * 1.4;
      c.add(sph([x, sy, h - 1.4 - s], 1.6, 8, [1.2, 0.9, 0.9]), MA.green, 'garl');
      if (k % 2 === 0) c.add(sph([x, sy * 1.4, h - 2.3 - s], 0.82, 6), MA.festoon, 'bulbs');
    }
    c.add(box([0, sy * 1.35, h - 1.0], [3.6, 1.0, 2.2]), MA.redS, 'bow');
  }
}

/* ================= REALISTIC BOREAL WOODLAND & ALPINE SCENERY PROPS ================= */

/* 4 Distinct Boreal & Subalpine Conifer Archetypes (unit height = 1):
 *   0: Tall Slender Norway Spruce (Picea abies) — deep hunter green, narrow spire, drooping skirts
 *   1: Heavy Snow-Blanketed Subalpine Fir (Abies alba) — silvery blue-fir heavily draped in winter snow pillows
 *   2: Broad Old-Growth Swiss Stone / Scots Pine (Pinus cembra) — tall bare crooked trunk, open spreading olive crown
 *   3: Compact Bushy Understory Sapling — wide ground-hugging young emerald spruce
 */
export function buildSpruceGeometry(BClass, variant = 0, compact=false) {
  const b = new BClass();
  const rs = ((k) => () => { k = (k * 16807) % 2147483647; return k / 2147483647; })(variant * 1777 + 53);

  if (variant === 2) {
    // Archetype 2: Old-Growth Alpine Scots Pine — exposed reddish trunk + irregular asymmetric tiered needle-cone boughs (zero round blobs!)
    b.add(conebt([0, 0, 0], [0.025, -0.015, 0.34], 0.052, 0.033, 7), MA.wood, 1);
    b.add(conebt([0.025, -0.015, 0.32], [-0.02, 0.02, 0.88], 0.032, 0.010, 6), MA.wood, 1);
    // Secondary forked upper leader for natural old-growth asymmetry
    b.add(conebt([0.01, -0.005, 0.54], [0.11, -0.06, 0.84], 0.020, 0.007, 5), MA.wood, 1);

    const tiers = 6;
    for (let t = 0; t < tiers; t++) {
      const f = t / (tiers - 1);
      const zt = 0.28 + f * 0.58;
      const r = (0.31 * (1 - f * 0.58) + 0.04) * (0.88 + rs() * 0.24);
      const cx = 0.02 * Math.sin(t * 1.9);
      const cy = -0.015 * Math.cos(t * 1.6);
      b.add(conebt([cx, cy, zt - 0.05], [cx, cy, zt + 0.08], r * 0.58, r * 0.16, 7), MA.pineOlive, 1);

      const nb = 5 + (t % 2);
      for (let k = 0; k < nb; k++) {
        if (t < 3 && k === 1 && rs() < 0.45) continue; // wind-pruned gap in lower pine crown
        const a = (k / nb) * Math.PI * 2 + t * 1.2 + (rs() - 0.5) * 0.45;
        const rl = r * (0.80 + rs() * 0.34);
        const drop = 0.06 * (1 - f * 0.5);
        const root = [cx + Math.cos(a) * 0.025, cy + Math.sin(a) * 0.025, zt + 0.02];
        const mid = [cx + Math.cos(a) * rl * 0.55, cy + Math.sin(a) * rl * 0.55, zt - drop * 0.5];
        const tip = [cx + Math.cos(a) * rl, cy + Math.sin(a) * rl, zt - drop + 0.025];
        const br = Math.max(0.028, r * 0.24);
        b.add(frond(root, tip, br * 1.35, br * 0.9), MA.pineOlive, 1);
        if (!compact) b.add(frond(mid, [tip[0] * 0.8 - tip[1] * 0.3, tip[1] * 0.8 + tip[0] * 0.3, tip[2] - 0.012], br * 0.7, br * 0.45), MA.pineOlive, 1);
      }
    }
    // Crown leader & forked sub-crown tufts
    b.add(conebt([-0.02, 0.02, 0.82], [-0.025, 0.025, 0.99], 0.085, 0.010, 7), MA.pineOlive, 1);
    b.add(conebt([0.09, -0.05, 0.76], [0.12, -0.07, 0.91], 0.068, 0.010, 6), MA.pineOlive, 1);
    return b.geometry();
  }

  const isTallSpruce = variant === 0;
  const isSnowFir = variant === 1;
  const foliageMat = isTallSpruce ? MA.spruceDark : (isSnowFir ? MA.firBlue : MA.spruceC);
  const tiers = isTallSpruce ? 8 : (isSnowFir ? 7 : 5);
  const maxR = isTallSpruce ? 0.23 : (isSnowFir ? 0.28 : 0.39);
  const zStart = isTallSpruce ? 0.17 : (isSnowFir ? 0.12 : 0.07);
  const zSpan = isTallSpruce ? 0.70 : (isSnowFir ? 0.72 : 0.76);

  b.add(conebt([0, 0, 0], [0, 0, 0.90], isTallSpruce ? 0.044 : 0.050, 0.011, 7), MA.woodd, 1);

  for (let t = 0; t < tiers; t++) {
    const f = t / (tiers - 1);
    const zt = zStart + f * zSpan;
    const taper = isTallSpruce ? Math.pow(1 - f * 0.82, 1.12) : (1 - f * 0.76);
    const r = maxR * taper + 0.022;
    const drop = (isTallSpruce ? 0.155 : 0.12) * (1 - f * 0.35);

    b.add(conebt([0, 0, zt - drop * 0.75], [0, 0, zt + 0.085], r * 0.74, r * 0.18, 7), foliageMat, 1);

    const nb = Math.round((isTallSpruce ? 6 : 5) + (1 - f) * 3);
    for (let k = 0; k < nb; k++) {
      const a = (k / nb) * Math.PI * 2 + t * 0.92 + (rs() - 0.5) * 0.38;
      const rl = r * (0.82 + rs() * 0.30);
      const tip = [Math.cos(a) * rl, Math.sin(a) * rl, zt - drop * (0.70 + rs() * 0.38)];
      const root = [Math.cos(a) * r * 0.12, Math.sin(a) * r * 0.12, zt + 0.025];
      const br = Math.max(0.030, r * 0.26);

      b.add(frond(root, tip, br * 1.2, br * 0.85), foliageMat, 1);
      if (!compact) {
        // a shorter spray between the boughs fills the crown
        const a2 = a + 0.45;
        b.add(frond(root, [Math.cos(a2) * rl * 0.66, Math.sin(a2) * rl * 0.66, tip[2] + drop * 0.22], br * 0.75, br * 0.5), foliageMat, 1);
      }
    }
  }

  b.add(conebt([0, 0, 0.78], [0, 0, 1.03], 0.030, 0.004, 5), foliageMat, 1);
  for (let t = 0; t < (compact ? 2 : 3); t++) {
    const z = 0.86 + t * (compact ? 0.07 : 0.05), rl = 0.085 - t * 0.022;
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 + t * 1.1;
      b.add(frond([0, 0, z + 0.03], [Math.cos(a) * rl, Math.sin(a) * rl, z - 0.025], rl * 0.36, rl * 0.26), foliageMat, 1);
    }
  }
  return b.geometry();
}

/* Multi-Stem Snow-Frosted Winter Silver Birch Clump (unit height = 1) */
export function buildBirchGeometry(BClass, compact=false) {
  const b = new BClass();
  // 3 graceful leaning chalk-white trunks + dark bark bands + frosted winter twig fans
  const stems = [
    [[0, 0, 0], [0.03, -0.02, 0.48], [0.09, -0.05, 0.98], 0.038],
    [[-0.03, 0.02, 0], [-0.08, 0.06, 0.42], [-0.19, 0.13, 0.86], 0.030],
    [[0.02, 0.03, 0], [0.07, 0.09, 0.38], [0.16, 0.18, 0.78], 0.026],
  ];
  for (const [p0, p1, p2, r0] of stems) {
    b.add(conebt(p0, p1, r0, r0 * 0.66, 7), MA.birch, 1);
    b.add(conebt(p1, p2, r0 * 0.64, r0 * 0.20, 6), MA.birch, 1);
    for (const f of compact?[]:[0.28, 0.58, 0.85]) {
      const bx = p0[0] + (p1[0] - p0[0]) * f;
      const by = p0[1] + (p1[1] - p0[1]) * f;
      const bz = p0[2] + (p1[2] - p0[2]) * f;
      b.add(cyl([bx, by, bz], r0 * (1 - f * 0.28) * 1.03, r0 * (1 - f * 0.28) * 1.02, 0.022, 7), MA.woodd, 1);
    }
  }
  const limbs = [
    [[0.03, -0.02, 0.48], [0.24, 0.09, 0.76]],
    [[0.06, -0.03, 0.65], [-0.07, -0.22, 0.90]],
    [[0.07, -0.04, 0.75], [0.22, -0.14, 0.96]],
    [[-0.08, 0.06, 0.44], [-0.26, 0.18, 0.74]],
    [[-0.13, 0.09, 0.64], [-0.04, 0.25, 0.85]],
    [[0.07, 0.09, 0.40], [0.24, 0.22, 0.68]],
  ];
  for (const [p0, p1] of limbs) {
    b.add(conebt(p0, p1, 0.016, 0.006, 5), MA.birch, 1);
    const mid = [(p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5, (p0[2] + p1[2]) * 0.5 + 0.016];
    if(!compact)b.add(sph(mid, 0.038, 6, [1.6, 0.9, 0.45]), MA.roofSnow, 1);
  }
  return b.geometry();
}

/* Dormant Golden-Ochre Winter Alpine Larch / Subalpine Snag (Larix decidua, unit height = 1) */
export function buildLarchGeometry(BClass, compact=false) {
  const b = new BClass();
  const rs = ((k) => () => { k = (k * 16807) % 2147483647; return k / 2147483647; })(9137);
  b.add(conebt([0, 0, 0], [0.01, -0.01, 0.96], 0.046, 0.009, 7), MA.woodd, 1);
  const tiers = 6;
  for (let t = 0; t < tiers; t++) {
    const f = t / (tiers - 1);
    const zt = 0.22 + f * 0.66;
    const r = 0.27 * (1 - f * 0.70) + 0.03;
    const nb = 5;
    for (let k = 0; k < nb; k++) {
      const a = (k / nb) * Math.PI * 2 + t * 1.05 + (rs() - 0.5) * 0.4;
      const rl = r * (0.80 + rs() * 0.35);
      const tip = [Math.cos(a) * rl, Math.sin(a) * rl, zt + 0.02 - 0.05 * (1 - f)];
      b.add(conebt([0, 0, zt], tip, 0.019, 0.006, 5), MA.larchWinter, 1);
      // Fine golden-ochre winter larch twig spray + light frost
      const twig = [tip[0] * 0.76, tip[1] * 0.76, tip[2] + 0.012];
      if(compact){b.add(conebt(twig,[...tip.slice(0,2),tip[2]+.025],r*.23,.014,4),rs()<.58?MA.roofSnow:MA.larchWinter,1);continue;}
      b.add(sph(twig, Math.max(0.036, r * 0.22), 6, [1.45, 0.95, 0.36], [0, 0.1, a]), MA.larchWinter, 1);
      if (rs() < 0.58) {
        b.add(sph([twig[0], twig[1], twig[2] + 0.018], Math.max(0.028, r * 0.17), 5, [1.3, 0.85, 0.28], [0, 0.1, a]), MA.roofSnow, 1);
      }
    }
  }
  return b.geometry();
}

/* Craggy Snow-Capped Alpine Granite Rock Outcrop for Mountain Glades & Timberline (unit scale = 1) */
export function buildOutcropGeometry(BClass) {
  const b = new BClass();
  const slabs = [
    [[0, 0, 0.24], 0.52, [1.30, 0.92, 0.74], [0.14, -0.18, 0.4]],
    [[0.42, 0.22, 0.16], 0.36, [1.15, 1.05, 0.64], [-0.16, 0.22, 1.3]],
    [[-0.38, 0.24, 0.14], 0.31, [1.22, 0.88, 0.58], [0.20, 0.12, 2.4]],
  ];
  for (const [pos, r, sc, rot] of slabs) {
    b.add(sph(pos, r, 6, sc, rot), MA.stone, 1);
    b.add(sph([pos[0] - 0.03, pos[1] - 0.02, pos[2] + r * sc[2] * 0.54], r * 0.86, 7, [sc[0] * 0.94, sc[1] * 0.94, 0.36], rot), MA.roofSnow, 1);
  }
  return b.geometry();
}

/* Snow-capped alpine granite boulder cluster */
export function boulderCluster(c, s = 1, seed = 1) {
  const rs = ((k) => () => { k = (k * 16807) % 2147483647; return k / 2147483647; })(seed * 733 + 19);
  const rocks = [
    [0, 0, 3.2 * s, 5.4 * s, [1.25, 0.95, 0.72]],
    [4.4 * s, 2.2 * s, 2.1 * s, 3.6 * s, [1.1, 1.2, 0.68]],
    [-3.6 * s, 2.6 * s, 1.8 * s, 3.0 * s, [1.2, 0.9, 0.62]],
  ];
  rocks.forEach(([x, y, z, r, sc]) => {
    const rot = [rs() * 0.3, rs() * 0.3, rs() * 3.14];
    c.add(sph([x, y, z * 0.55], r, 7, sc, rot), MA.stone, 'rock');
    c.add(sph([x - 0.3 * s, y - 0.2 * s, z * 0.55 + r * sc[2] * 0.52], r * 0.84, 8, [sc[0] * 0.96, sc[1] * 0.96, 0.38], rot), MA.snow, 'rsnow');
  });
}

/* Rustic wooden split-rail country fence with snow-dusted posts & rails */
export function splitRailFence(c, pts) {
  for (let k = 0; k < pts.length; k++) {
    const [x, y, z] = pts[k];
    c.add(cyl([x, y, z + 3.8], 1.0, 0.88, 8.0, 7), MA.wood, 'fence');
    c.add(snowDome(x, y, z + 7.8, z + 7.7, 1.4, 1.5), MA.roofSnow, 'rsnow');
    if (k < pts.length - 1) {
      const [x2, y2, z2] = pts[k + 1];
      for (const h of [2.7, 5.6]) {
        c.add(conebt([x, y, z + h], [x2, y2, z2 + h], 0.56, 0.52, 6), MA.wood, 'fence');
        c.add(snowRidge([x, y, z + h + 0.42], [x2, y2, z2 + h + 0.42], 0.7, h > 4 ? 1.0 : 0.65), MA.roofSnow, 'rsnow');
      }
    }
  }
}

/* Dwarf alpine mountain pine (mugo pine / snow-dusted evergreen shrub) */
export function dwarfPine(c, s = 1, seed = 1) {
  const rs = ((k) => () => { k = (k * 16807) % 2147483647; return k / 2147483647; })(seed * 613 + 7);
  const mat = seed % 2 === 0 ? MA.spruceA : MA.spruceC;
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2 + rs() * 0.4;
    const len = (5.5 + rs() * 3.0) * s;
    const tip = [Math.cos(a) * len, Math.sin(a) * len, (2.2 + rs() * 2.2) * s];
    c.add(frond([0, 0, 0.8 * s], tip, 2.4 * s, 1.5 * s), mat, 'shrub');
  }
}

/* Rustic alpine timber signpost with directional boards & warm hanging lantern */
export function villageSignpost(c) {
  c.add(cyl([0, 0, 11.5], 1.25, 1.05, 23.0, 8), MA.wood, 'post');
  c.add(snowDome(0, 0, 23.0, 22.9, 1.55, 1.3), MA.roofSnow, 'rsnow');
  // Directional wooden signboards
  c.add(box([3.8, 0, 19.2], [8.2, 1.0, 2.5], [0, 0, 0.18]), MA.woodd, 'board');
  c.add(snowRidge([-0.1, -0.7, 20.4], [7.7, 0.7, 20.4], 0.75, 1.0), MA.roofSnow, 'rsnow');
  c.add(box([-3.5, 0, 16.0], [7.6, 1.0, 2.4], [0, 0, -0.25]), MA.wood, 'board');
  c.add(snowRidge([-7.1, 0.9, 17.15], [0.1, -0.9, 17.15], 0.75, 1.0), MA.roofSnow, 'rsnow');
  // Iron bracket + warm lantern
  c.add(box([3.4, 0, 21.8], [6.8, 0.6, 0.6]), MA.iron, 'arm');
  c.add(cyl([6.2, 0, 20.5], 0.22, 0.22, 2.2, 6), MA.iron, 'arm');
  c.add(box([6.2, 0, 18.2], [2.6, 2.6, 3.2]), MA.lamp, 'bulb');
  c.add(cyl([6.2, 0, 20.1], 1.8, 0.5, 1.0, 8), MA.iron, 'cap');
}

/* ================= EXPANDED TOWN ARCHITECTURAL TYPOLOGIES ================= */

/* Helper: Gabled wing with exposed tile eaves/verges, wind-drifted roof snow, alpine snow-guards & optional dormers */
function addGableRoof(c, cx, cy, hw, hd, zE, rise, roofMat = MA.roof, ridgeAlongY = true, ov = 2.6, opts = {}) {
  const zR = zE + rise;
  const gi = opts.gi ?? 2;
  const wallMat = opts.wallMat ?? MA.plaster;
  if (ridgeAlongY) {
    const rx = hw + ov;
    const rzE = zR - (rx / hw) * rise;
    const y0 = cy - hd - ov * 0.85;
    const y1 = cy + hd + ov * 0.85;
    const spanY = y1 - y0;
    const insetEave = Math.min(1.5, rx * 0.11);
    const insetVerge = Math.min(1.05, spanY * 0.045);
    const rxSnow = Math.max(hw * 0.60, rx - insetEave);
    const rzSnow = zR - (rxSnow / hw) * rise;
    for (const sx of [-1, 1]) {
      c.add(slab([cx, zR + 0.5], [cx + sx * rx, rzE + 0.5], y0, y1, 2.1, 0), roofMat, 'roof');
      roofSnow(c, [cx, zR + 0.5], [cx + sx * rxSnow, rzSnow + 0.5], y0 + insetVerge * 0.7, y1 - insetVerge * 0.7, 1.7);
      if (opts.snowGuard !== false && spanY >= 18) {
        const xg = cx + sx * rx * 0.74;
        const zg = zR - ((rx * 0.74) / hw) * rise + 2.05;
      }
    }

    if (opts.dormer) {
      const dsides = Array.isArray(opts.dormer) ? opts.dormer : [opts.dormer];
      for (const sx of dsides) {
        const dx = cx + sx * hw * 0.48;
        const dz = zR - 0.48 * rise + 1.25;
        c.add(box([dx + sx * 1.2, cy, dz], [hw * 0.46, 5.8, 5.0]), wallMat, 'wall');
        c.add(box([dx + sx * (hw * 0.23 + 1.35), cy, dz + 0.15], [0.65, 2.8, 3.1]), winMat(gi), 'win');
        for (const dsy of [-1, 1]) {
          c.add(box([dx + sx * 1.35, cy + dsy * 1.8, dz + 3.1], [hw * 0.54, 4.1, 0.85], [-dsy * 0.48, 0, 0]), roofMat, 'roof');
          c.add(snowPad([dx + sx * 1.25, cy + dsy * 1.65, dz + 3.65], [hw * 0.5, 3.8, 0.7], [-dsy * 0.48, 0, 0]), MA.roofSnow, 'rsnow');
        }
      }
    }
  } else {
    // Ridge runs along X axis!
    const ry = hd + ov;
    const rzE = zR - (ry / hd) * rise;
    const x0 = cx - hw - ov * 0.85;
    const x1 = cx + hw + ov * 0.85;
    const spanX = x1 - x0;
    const ang = Math.atan2(zR - rzE, ry);
    const slopeLen = Math.hypot(ry, zR - rzE);
    const insetEave = Math.min(1.5, slopeLen * 0.11);
    const insetVerge = Math.min(1.05, spanX * 0.045);
    const snowLen = Math.max(4, slopeLen - insetEave);
    for (const sy of [-1, 1]) {
      const my = cy + sy * ry * 0.5;
      const mz = (zR + rzE) * 0.5 + 1.0;
      const shiftIn = insetEave * 0.5;
      const smy = my - sy * Math.cos(ang) * shiftIn;
      const smz = mz + Math.sin(ang) * shiftIn + 1.28;
      c.add(box([cx, my, mz], [spanX, slopeLen, 2.0], [-sy * ang, 0, 0]), roofMat, 'roof');
      c.add(snowPad([cx, smy, smz], [Math.max(2, spanX - insetVerge * 1.4), snowLen, 1.48], [-sy * ang, 0, 0]), MA.roofSnow, 'rsnow');
      if (opts.snowGuard !== false && spanX >= 18) {
        const yg = cy + sy * ry * 0.74;
        const zg = zR - ((ry * 0.74) / hd) * rise + 2.15;
      }
    }

    if (opts.dormerFront) {
      const dy = cy - hd * 0.48;
      const dz = zR - 0.48 * rise + 1.3;
      c.add(box([cx, dy - 1.1, dz], [5.8, hd * 0.46, 5.0]), wallMat, 'wall');
      c.add(box([cx, dy - (hd * 0.23 + 1.25), dz + 0.15], [2.8, 0.65, 3.1]), winMat(gi), 'win');
      for (const dsx of [-1, 1]) {
        c.add(box([cx + dsx * 1.8, dy - 1.25, dz + 3.1], [4.1, hd * 0.54, 0.85], [0, dsx * 0.48, 0]), roofMat, 'roof');
        c.add(snowPad([cx + dsx * 1.65, dy - 1.15, dz + 3.65], [3.8, hd * 0.5, 0.7], [0, dsx * 0.48, 0]), MA.roofSnow, 'rsnow');
      }
    }
  }
}

/* Clay flue pot in the middle of a chimney cap, with snow banked round the rim where the warmth
 * of the flue has not melted it */
function chimneyCrown(c, x, y, z, half) {
  c.add(cyl([x, y, z + 1.3], half * 0.36, half * 0.3, 2.8, 9), MA.terracotta, 'chim');
  c.add(cyl([x, y, z + 2.75], half * 0.22, half * 0.22, 0.2, 9), MA.dark, 'chim');
  const k = half * 0.68, w = half * 0.4, t = half * 0.46;
  for (const [ax, ay, bx, by, tall] of [[-half, -k, half, -k, 1], [-half, k, half, k, 1.3], [-k, -half, -k, half, 1.1], [k, -half, k, half, 0.9]]) {
    c.add(snowRidge([x + ax, y + ay, z], [x + bx, y + by, z], w, t * tall), MA.roofSnow, 'rsnow');
  }
}

function addChimney(c, x, y, zBase, zTop, mat = MA.brick) {
  c.add(box([x, y, (zBase + zTop) / 2], [5.4, 5.4, zTop - zBase]), mat, 'chim');
  c.add(box([x, y, zTop - 0.4], [6.6, 6.6, 1.2]), MA.stone, 'chim');
  chimneyCrown(c, x, y, zTop + 0.2, 3.4);
  return [x, y, zTop + 1.8];
}

function addShopAwning(c, cx, yFront, z, w, stripeA = MA.red, stripeB = MA.cream) {
  const n = Math.max(4, Math.round(w / 3.4));
  const sw = w / n;
  for (let k = 0; k < n; k++) {
    const x = cx - w / 2 + sw * (k + 0.5);
    c.add(box([x, yFront - 1.8, z], [sw + 0.08, 3.8, 0.85], [0.38, 0, 0]), k % 2 ? stripeB : stripeA, 'awn');
  }
}

/* 1. STEPPED-GABLE TOWN HALL (RATHAUS, C2) — 3 stories, stone arcade, corner oriel turret & clock cupola */
export function rathaus(c, o = {}) {
  const hw = (o.w ?? 50) / 2;
  const hd = (o.d ?? 44) / 2;
  const gi = o.gi ?? 1;
  const arcH = 13.0;
  const zE = 35.0;
  const rise = 21.0;
  const zR = zE + rise;

  // Stone ground-floor arcade piers along front (-Y) + recessed dark-wood civic gallery
  c.add(box([0, 2.2, arcH / 2], [hw * 2 - 1.2, hd * 2 - 4.8, arcH]), MA.stonel, 'base');
  c.add(box([0, -hd + 3.8, arcH / 2], [hw * 2 - 4, 1.6, arcH - 1]), MA.woodd, 'arcade');
  const nPiers = 5;
  for (let k = 0; k < nPiers; k++) {
    const px = -hw + 2.2 + (k * (hw * 2 - 4.4)) / (nPiers - 1);
    c.add(box([px, -hd + 1.4, arcH / 2], [3.6, 3.2, arcH]), MA.stone, 'pier');
    if (k < nPiers - 1) {
      const mx = px + (hw * 2 - 4.4) / ((nPiers - 1) * 2);
      c.add(box([mx, -hd + 1.4, arcH - 1.6], [(hw * 2 - 4.4) / (nPiers - 1), 3.2, 3.2]), MA.stone, 'arch');
      c.add(sph([mx, -hd + 2.4, arcH - 3.6], 0.85, 8), bulbMat(6), 'bulbs');
    }
  }
  // Ceremonial Town Hall Portal under center arch
  c.add(box([0, -hd + 3.0, 6.4], [7.2, 1.2, 11.8]), MA.wood, 'door');
  addWreath(c, 0, -hd + 0.1, 11.4, 2.5, 'front', 'wreath');

  // Upper 2 civic council floors (warm ochre plaster with stone corner quoins)
  c.add(box([0, 0, (arcH + zE) / 2], [hw * 2, hd * 2, zE - arcH]), MA.ochre, 'wall');
  c.add(box([0, 0, arcH + 0.6], [hw * 2 + 1.4, hd * 2 + 1.4, 1.5]), MA.stone, 'cornice');
  c.add(box([0, 0, zE - 0.6], [hw * 2 + 1.4, hd * 2 + 1.4, 1.5]), MA.stone, 'cornice');
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      c.add(box([sx * (hw - 1.0), sy * (hd - 1.0), (arcH + zE) / 2], [2.4, 2.4, zE - arcH]), MA.stone, 'quoin');
    }
  }

  // Tall mullioned council windows on all 4 facades
  for (const x of [-hw * 0.64, -hw * 0.22, hw * 0.22, hw * 0.64]) {
    windowOnWall(c, 'front', -hd, x, 19.5, 5.4, 7.6, gi, { planter: true, shutters: false });
    windowOnWall(c, 'front', -hd, x, 29.5, 5.0, 6.8, gi, { planter: false, shutters: true });
    windowOnWall(c, 'back', hd, x, 19.5, 5.2, 7.2, gi, { planter: false, shutters: false });
    windowOnWall(c, 'back', hd, x, 29.5, 4.8, 6.6, gi, { planter: false, shutters: false });
  }
  for (const [face, wc] of [['left', -hw], ['right', hw]]) {
    for (const y of [-hd * 0.52, 0, hd * 0.52]) {
      windowOnWall(c, face, wc, y, 19.5, 5.2, 7.2, gi, { planter: false, shutters: true });
      windowOnWall(c, face, wc, y, 29.5, 4.8, 6.6, gi, { planter: false, shutters: false });
    }
  }

  // Stepped Renaissance Gables on Front (-Y) and Back (+Y) + Attic Windows & Golden Crest!
  c.add(prism([[-hw, zE], [hw, zE], [0, zR]], -hd + 0.5, hd - 0.5), MA.ochre, 'gable');
  addGableRoof(c, 0, 0, hw, hd - 1.2, zE, rise, MA.terracotta, true, 2.2, { dormer: [-1, 1], wallMat: MA.ochre, gi });
  for (const sy of [-1, 1]) {
    const yg = sy * (hd + 0.4);
    const steps = 6;
    for (let s = 0; s < steps; s++) {
      const f = s / steps;
      const sw = hw * 2 * (1 - f * 0.82);
      const sz0 = zE + f * rise;
      const sh = rise / steps + 1.2;
      c.add(box([0, yg, sz0 + sh * 0.45], [sw, 2.2, sh]), MA.ochre, 'step');
      c.add(box([0, yg, sz0 + sh + 0.1], [sw + 1.4, 2.8, 1.0]), MA.stone, 'step');
      c.add(box([0, yg, sz0 + sh + 0.85], [sw + 1.5, 3.0, 0.85]), MA.snowrim, 'rsnow');
    }
    windowOnWall(c, sy < 0 ? 'front' : 'back', sy * (hd + 1.2), 0, zE + 7.5, 5.4, 6.6, gi, { planter: false });
  }
  // Golden Civic Clock / Heraldic Crest on Front Gable
  c.add(cyl([0, -hd - 1.8, zE + 15.2], 3.2, 3.2, 1.0, 14, [Math.PI / 2, 0, 0]), MA.gold, 'crest');
  c.add(cyl([0, -hd - 2.1, zE + 15.2], 2.5, 2.5, 0.8, 14, [Math.PI / 2, 0, 0]), MA.face, 'crest');

  // Corner Octagonal Oriel Turret at (-hw, -hd)
  const tx = -hw - 0.5, ty = -hd - 0.5;
  c.add(conebt([tx, ty, 11.5], [tx, ty, 16.5], 0.8, 4.6, 8), MA.stone, 'turret');
  c.add(cyl([tx, ty, 28.5], 4.5, 4.5, 24.0, 8), MA.ochre, 'turret');
  for (const a of [-0.8, -1.57, -2.35]) {
    c.add(box([tx + Math.cos(a) * 4.4, ty + Math.sin(a) * 4.4, 26.0], [1.8, 1.8, 5.4], [0, 0, a]), winMat(gi), 'win');
  }
  c.add(conebt([tx, ty, 40.5], [tx, ty, 54.0], 5.3, 0.4, 8), MA.slate, 'spire');
  c.add(conebt([tx, ty, 42.5], [tx, ty, 53.5], 4.1, 0.4, 8), MA.snow, 'rsnow');
  c.add(sph([tx, ty, 54.8], 1.0, 8), MA.gold, 'spire');

  // Rooftop Bell & Lantern Cupola
  c.add(cyl([0, 0, zR + 4.0], 3.8, 3.8, 7.5, 8), MA.woodd, 'cupola');
  c.add(cyl([0, 0, zR + 5.2], 2.6, 2.6, 4.2, 8), MA.lamp, 'lantern');
  c.add(conebt([0, 0, zR + 7.8], [0, 0, zR + 16.5], 4.6, 0.35, 8), MA.slate, 'spire');
  c.add(sph([0, 0, zR + 17.2], 0.95, 8), MA.gold, 'spire');

  // Fairy lights along arcade cornice
  const lPts = [];
  for (let k = 0; k <= 10; k++) lPts.push([-hw + (k * hw * 2) / 10, -hd - 0.9, arcH + 0.6]);
  lightsAlong(c, lPts, 6);

  const chim = addChimney(c, hw * 0.52, hd * 0.35, zE + 4, zR + 9);
  return { chimney: chim };
}

/* 2. MEDIEVAL STADTTOR ARCH GATEHOUSE (C3) + TOWN WALL SEGMENTS */
export function gatehouse(c, o = {}) {
  const hw = (o.w ?? 44) / 2;
  const hd = (o.d ?? 22) / 2;
  const gi = o.gi ?? 2;
  const archHalf = 9.5; // Clear 19u wide archway passage spanning Hauptstraße!
  const archH = 19.5;
  const stoneTop = 23.0;
  const chambTop = 36.0;
  const roofTop = 50.5;

  // Flanking Ashlar Stone Gate Piers (leaving x in [-9.5, +9.5] completely open for pedestrians & road!)
  const pierW = hw - archHalf;
  for (const sx of [-1, 1]) {
    const px = sx * (archHalf + pierW / 2);
    c.add(box([px, 0, stoneTop / 2], [pierW, hd * 2, stoneTop]), MA.stone, 'pier');
    c.add(box([px, 0, 1.5], [pierW + 1.4, hd * 2 + 1.4, 3.0]), MA.stonel, 'base');
    // Narrow illuminated arrow-slit windows on outer stone piers
    for (const sy of [-1, 1]) {
      c.add(box([px, sy * (hd + 0.3), 13.5], [1.6, 0.8, 5.6]), winMat(gi), 'win');
    }
  }
  // Vaulted Stone Lintel & Arch Voussoirs above Hauptstraße (z = 20..25)
  c.add(box([0, 0, (archH + stoneTop) / 2], [archHalf * 2 + 1.0, hd * 2, stoneTop - archH]), MA.stone, 'arch');
  for (const sy of [-1, 1]) {
    for (let k = -4; k <= 4; k++) {
      const a = (k / 4.5) * 1.15;
      const vx = Math.sin(a) * (archHalf + 0.5);
      const vz = archH - 4.5 + Math.cos(a) * 5.2;
      c.add(box([vx, sy * (hd + 0.35), vz], [2.4, 1.2, 2.8], [0, a, 0]), MA.stonel, 'arch');
    }
    // Iron portcullis tips & warm hanging archway lantern
    for (let x = -7; x <= 7; x += 2.8) {
      c.add(conebt([x, sy * (hd - 1.5), archH + 0.4], [x, sy * (hd - 1.5), archH - 2.2], 0.35, 0.08, 5), MA.iron, 'iron');
    }
    c.add(box([0, sy * (hd + 1.6), archH + 1.5], [2.4, 2.4, 3.4]), MA.lamp, 'lantern');
    addWreath(c, 0, sy * (hd + 1.0), stoneTop - 1.2, 2.8, sy < 0 ? 'front' : 'back', 'wreath');
  }

  // Overhanging Half-Timber Guard Chamber (z = 25..40.5) supported on dark timber corbels
  const cw = hw + 1.6, cd = hd + 1.6;
  c.add(box([0, 0, stoneTop + 0.6], [cw * 2 + 0.8, cd * 2 + 0.8, 1.4]), MA.timber, 'beam');
  c.add(box([0, 0, (stoneTop + chambTop) / 2], [cw * 2, cd * 2, chambTop - stoneTop]), MA.plaster, 'wall');
  for (const sy of [-1, 1]) {
    const yb = sy * (cd + 0.35);
    for (const x of [-cw, -cw * 0.5, 0, cw * 0.5, cw]) {
      c.add(box([x, yb, (stoneTop + chambTop) / 2], [1.5, 0.8, chambTop - stoneTop]), MA.timber, 'beam');
    }
    c.add(box([0, yb, (stoneTop + chambTop) / 2], [cw * 2 + 0.4, 0.8, 1.4]), MA.timber, 'beam');
    for (const x of [-cw * 0.55, 0, cw * 0.55]) {
      windowOnWall(c, sy < 0 ? 'front' : 'back', sy * cd, x, stoneTop + 8.0, 5.2, 6.4, gi, { planter: false, shutters: true });
    }
  }

  // Steep Hipped / Pyramid Tower Slate Roof (aligned squarely with walls via 45° Z rotation on 4-seg cyl!)
  const gPyr = (cw + 2.2) * Math.SQRT2;
  c.add(cyl([0, 0, (chambTop - 0.5 + roofTop) / 2], gPyr, 2.6, roofTop - chambTop + 0.5, 4, [0, 0, Math.PI / 4]), MA.slate, 'roof');
  pyramidSnow(c, gPyr, chambTop - 0.5, 2.6, roofTop, 0.86, 1.3);
  c.add(cyl([0, 0, roofTop + 3.2], 0.45, 0.45, 6.5, 6), MA.iron, 'spire');
  c.add(sph([0, 0, roofTop + 6.5], 1.2, 8), MA.gold, 'spire');
  return {};
}

export function townWallSeg(c, x0, x1, y, bastionAtEnd = 0) {
  const len = Math.abs(x1 - x0);
  const minX = Math.min(x0, x1);
  const cx = (x0 + x1) / 2;
  const h = 15.0;
  c.add(box([cx, y, 1.2], [len, 5.4, 2.4]), MA.stonel, 'wall');
  c.add(box([cx, y, h / 2], [len, 4.4, h]), MA.stone, 'wall');
  // Exterior stone buttress pilasters, crenellation merlons & warm wall lanterns every ~28u!
  const nBut = Math.max(2, Math.round(len / 28));
  for (let k = 1; k < nBut; k++) {
    const bx = minX + (len * k) / nBut;
    c.add(box([bx, y - 2.2, h * 0.46], [3.2, 1.8, h * 0.92]), MA.stonel, 'wall');
    c.add(box([bx, y - 2.2, h * 0.92 + 0.4], [3.5, 2.1, 0.7], [0.25, 0, 0]), MA.snowrim, 'rsnow');
    if (k % 2 === 1) {
      c.add(box([bx, y - 3.3, 11.2], [1.8, 1.8, 2.6]), MA.lamp, 'lantern');
      c.add(box([bx, y - 3.3, 12.8], [2.2, 2.2, 0.5]), MA.iron, 'cap');
    } else {
      c.add(box([bx + 14, y - 2.1, 10.5], [1.2, 0.8, 3.8]), winMat(2), 'win');
    }
  }
  // Covered wooden Wehrgang (rampart roof) + snow cap
  c.add(box([cx, y + 0.8, h + 1.6], [len, 5.2, 3.0]), MA.woodd, 'walk');
  c.add(box([cx, y, h + 3.8], [len + 0.8, 6.4, 1.7], [0.18, 0, 0]), MA.terracotta, 'roof');
  c.add(snowPad([cx, y, h + 4.9], [len + 1.0, 6.6, 1.15], [0.18, 0, 0], false), MA.roofSnow, 'rsnow');
  if (bastionAtEnd !== 0) {
    const bx = bastionAtEnd < 0 ? Math.min(x0, x1) : Math.max(x0, x1);
    c.add(cyl([bx, y, 12.0], 7.4, 6.8, 24.0, 12), MA.stone, 'bastion');
    c.add(cyl([bx, y, 23.0], 7.7, 7.7, 3.0, 12), MA.woodd, 'bastion');
    c.add(conebt([bx, y, 24.4], [bx, y, 35.8], 8.8, 0.4, 12), MA.slate, 'roof');
    c.add(conebt([bx, y, 26.0], [bx, y, 35.5], 7.2, 0.4, 12), MA.snow, 'rsnow');
    c.add(box([bx, y - 6.9, 16.5], [1.6, 1.0, 4.2]), winMat(2), 'win');
  }
}

/* 3. OCTAGONAL CAROLERS' BANDSTAND PAVILION (C4) — open see-through columns preserving Church vista */
export function bandstand(c) {
  const R = 11.2;
  c.add(cyl([0, 0, 1.1], R + 1.8, R + 1.2, 2.2, 8), MA.stone, 'base');
  c.add(cyl([0, 0, 2.5], R, R, 0.9, 8), MA.stonel, 'base');
  const postH = 12.2;
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
    const px = Math.cos(a) * (R - 1.1);
    const py = Math.sin(a) * (R - 1.1);
    c.add(cyl([px, py, 2.9 + postH / 2], 0.62, 0.56, postH, 8), MA.iron, 'post');
    const a2 = ((k + 1) / 8) * Math.PI * 2 + Math.PI / 8;
    const nx = Math.cos(a2) * (R - 1.1);
    const ny = Math.sin(a2) * (R - 1.1);
    if (k !== 6) { // Leave South entrance step open!
      c.add(conebt([px, py, 5.8], [nx, ny, 5.8], 0.36, 0.36, 6), MA.iron, 'rail');
      c.add(conebt([px, py, 6.2], [nx, ny, 6.2], 0.30, 0.30, 6), MA.snowrim, 'rsnow');
    }
    // Pine garland & warm bulb ring under eaves
    c.add(sph([(px + nx) / 2, (py + ny) / 2, 2.9 + postH - 0.5], 1.35, 7, [1.3, 1.0, 0.8]), MA.green, 'garl');
    c.add(sph([px * 1.03, py * 1.03, 2.9 + postH - 1.2], 0.78, 7), bulbMat(14), 'bulbs');
  }
  const zE = 2.9 + postH;
  c.add(cyl([0, 0, zE + 3.4], R + 2.4, 3.2, 6.8, 8, [0, 0, Math.PI / 8]), MA.slate, 'roof');
  for (let k = 0; k < 8; k++) {
    const at = (i, r, z) => [Math.cos((i / 4) * Math.PI) * r, Math.sin((i / 4) * Math.PI) * r, z];
    c.add(snowBlanket(at(k, 3.3, zE + 6.8), at(k + 1, 3.3, zE + 6.8), at(k, R + 1.9, zE + 0.5), at(k + 1, R + 1.9, zE + 0.5), 1.1, { sides: false }), MA.roofSnow, 'rsnow');
  }
  c.add(cyl([0, 0, zE + 8.85], 3.5, 0.3, 4.7, 8, [0, 0, Math.PI / 8]), MA.slate, 'roof');
  c.add(sph([0, 0, zE + 11.8], 0.95, 8), MA.gold, 'finial');
  c.add(sph([0, 0, zE - 0.8], 1.5, 8), MA.lamp, 'lantern');
  return {};
}

/* 4. ALTE MÜHLE WATERMILL (M1) + ANIMATED TIMBER WATERWHEEL */
export function watermill(c, o = {}) {
  const hw = (o.w ?? 32) / 2;
  const hd = (o.d ?? 44) / 2;
  const gi = o.gi ?? 3;
  const zStone = 12.5;
  const zE = 26.5;
  const rise = 16.5;

  c.add(box([0, 0, zStone / 2], [hw * 2, hd * 2, zStone]), MA.stone, 'base');
  c.add(box([0, 0, (zStone + zE) / 2], [hw * 2 + 0.8, hd * 2 + 0.8, zE - zStone]), MA.plaster, 'wall');
  // Half-timber beams on upper mill loft
  for (const sy of [-1, 1]) {
    for (const x of [-hw, 0, hw]) c.add(box([x, sy * (hd + 0.5), (zStone + zE) / 2], [1.4, 0.8, zE - zStone]), MA.timber, 'beam');
    c.add(box([0, sy * (hd + 0.5), zStone + 0.4], [hw * 2 + 1.2, 0.9, 1.4]), MA.timber, 'beam');
  }
  c.add(prism([[-hw - 0.4, zE], [hw + 0.4, zE], [0, zE + rise]], -hd - 0.4, hd + 0.4), MA.larch, 'gable');
  addGableRoof(c, 0, 0, hw + 0.4, hd + 0.4, zE, rise, MA.shingleWood, true, 2.8, { dormer: -1, wallMat: MA.larch, gi });

  // Mill door, grain sacks & hoist beam on South (-Y) gable
  c.add(box([0, -hd - 0.5, 6.2], [6.6, 1.2, 12.0]), MA.woodd, 'door');
  c.add(box([0, -hd - 2.6, zE + rise * 0.52], [2.0, 5.2, 1.6]), MA.timber, 'beam');
  for (const sx of [-1, 1]) {
    windowOnWall(c, 'front', -hd, sx * hw * 0.54, 19.2, 5.0, 6.2, gi, { planter: false, shutters: true });
    windowOnWall(c, 'back', hd, sx * hw * 0.54, 19.2, 5.0, 6.2, gi, { planter: false, shutters: true });
  }
  for (const y of [-hd * 0.48, hd * 0.48]) {
    windowOnWall(c, 'left', -hw, y, 19.2, 5.0, 6.2, gi, { planter: true, shutters: true });
    windowOnWall(c, 'right', hw, y, 19.2, 5.0, 6.2, gi, { planter: false, shutters: false });
  }
  // Wooden millrace flume trough feeding the waterwheel on +X canal side
  c.add(box([hw + 4.5, 8.0, 11.5], [9.5, 16.0, 2.2], [-0.08, 0, 0]), MA.woodd, 'flume');
  c.add(box([hw + 4.5, 8.0, 12.3], [8.0, 15.6, 1.0], [-0.08, 0, 0]), MA.ice, 'ice');

  const chim = addChimney(c, -hw * 0.48, hd * 0.3, zE + 3, zE + rise + 7);
  return { chimney: chim, wheelLocal: [hw + 4.2, -2.0, 7.6] };
}

export function buildWaterwheelGeometry(BClass, objId) {
  const b = new BClass();
  const id = packId(objId, 230);
  const R = 9.2;
  // Axle + twin timber rims + 12 wooden paddles + icicles!
  b.add(cyl([0, 0, 0], 1.3, 1.3, 6.4, 8, [0, 0, Math.PI / 2]), MA.timber, id);
  for (const x of [-2.0, 2.0]) {
    const N = 12;
    for (let k = 0; k < N; k++) {
      const a0 = (k / N) * Math.PI * 2;
      const a1 = ((k + 1) / N) * Math.PI * 2;
      b.add(conebt([x, Math.cos(a0) * R, Math.sin(a0) * R], [x, Math.cos(a1) * R, Math.sin(a1) * R], 0.72, 0.72, 6), MA.wood, id);
      if (k % 2 === 0) b.add(conebt([x, 0, 0], [x, Math.cos(a0) * R, Math.sin(a0) * R], 0.52, 0.52, 5), MA.woodd, id);
    }
  }
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const py = Math.cos(a) * (R - 0.3), pz = Math.sin(a) * (R - 0.3);
    b.add(box([0, py, pz], [4.6, 2.2, 0.65], [a, 0, 0]), MA.wood, id);
    if (k % 2 === 0) {
      b.add(cyl([0, py * 1.03, pz * 1.03], 0.38, 0.08, 2.6, 5, [a, 0, 0]), MA.icicle, id);
    }
  }
  return b.geometry();
}

/* 5. ARCHED STONE BRIDGE (BR1, BR2) */
export function stoneBridge(c, w = 30, d = 24) {
  // Deck rises slightly in center arch over canal
  c.add(box([0, 0, 0.6], [w, d, 2.4]), MA.stone, 'deck');
  c.add(box([0, 0, 1.9], [w - 3.6, d + 1.0, 0.45]), MA.cobbleStreet, 'cob');
  for (const sx of [-1, 1]) {
    const px = sx * (w / 2 - 1.3);
    c.add(box([px, 0, 3.8], [2.6, d, 4.6]), MA.stone, 'parapet');
    c.add(snowRidge([px, -d / 2 + 2.8, 6.05], [px, d / 2 - 2.8, 6.05], 1.55, 1.7), MA.roofSnow, 'rsnow');
    for (const sy of [-1, 1]) c.add(snowDome(px, sy * (d / 2 - 1.2), 12.2, 11.9, 1.7, 1.0), MA.roofSnow, 'rsnow');
    for (const sy of [-1, 1]) {
      const py = sy * (d / 2 - 1.2);
      c.add(box([px, py, 4.8], [3.4, 3.4, 6.6]), MA.stonel, 'pier');
      c.add(box([px, py, 9.8], [2.1, 2.1, 3.0]), MA.lamp, 'lantern');
      c.add(cyl([px, py, 11.7], 1.6, 0.4, 1.0, 6), MA.iron, 'cap');
    }
  }
  return {};
}

/* 6. MULTI-UNIT ATTACHED ROW SHOPHOUSES & BURGHER TOWNHOUSES (S3-S6, R1a/b, R2, R4, R5) */
export function rowBuildings(c, o = {}) {
  const totalW = o.w ?? 72;
  const d = o.d ?? 26;
  const hd = d / 2;
  const units = o.units ?? 3;
  const uw = totalW / units;
  const shops = !!o.shops;
  const baseGi = o.gi ?? 1;
  const seed = o.seed ?? 1;
  const wallMats = [MA.ochre, MA.plaster, MA.roseWall, MA.sageWall, MA.brick];
  const roofMats = [MA.terracotta, MA.slate, MA.shingleWood, MA.roof];
  const chimneys = [], entrances = [];

  for (let u = 0; u < units; u++) {
    const cx = -totalW / 2 + uw * (u + 0.5);
    const hw = uw / 2 - 0.15;
    const gi = ((baseGi - 1 + u) % 5) + 1;
    const wMat = wallMats[(seed + u * 2) % wallMats.length];
    const rMat = roofMats[(seed + u) % roofMats.length];
    // Varied historic floor & roof heights per adjoining townhouse!
    const wh = (shops ? 25.5 : 22.5) + ((u + seed) % 3) * 2.8;
    const rise = 14.5 + ((u * 2 + seed) % 3) * 2.4;
    const base = 2.2;
    const zE = base + wh;
    // Alternate gable-front vs eave-front townhouses just like real European market rows!
    const gableFront = (u + seed) % 2 === 0;

    c.add(box([cx, 0, base / 2], [uw + 0.4, d + 1.4, base]), MA.stone, 'found');
    const recess=shops?12:0;
    if (gableFront) {
      c.add(prism([[cx - hw, base], [cx + hw, base], [cx + hw, zE], [cx, zE + rise - 0.3], [cx - hw, zE]], -hd+recess, hd), wMat, 'wall');
      addGableRoof(c, cx, 0, hw, hd, zE, rise, rMat, true, 1.4);
      windowOnWall(c, 'front', -hd, cx, zE + rise * 0.38, 4.4, 5.4, gi, { planter: false });
      windowOnWall(c, 'back', hd, cx, zE + rise * 0.38, 4.2, 5.2, gi, { planter: false, shutters: true });
    } else {
      c.add(box([cx, recess/2, base + wh / 2], [hw * 2, d-recess, wh]), wMat, 'wall');
      addGableRoof(c, cx, 0, hw, hd, zE, rise * 0.85, rMat, false, 1.8, { dormerFront: true, wallMat: wMat, gi });
    }

    // Half-timber or stone-quoin detailing on both Front & Back facades so 360° views are richly detailed!
    if (wMat === MA.plaster || wMat === MA.ochre) {
      for (const sy of [-1, 1]) {
        if(shops && sy<0)continue;
        const yb = sy * (hd + 0.35);
        for (const x of [cx - hw + 0.6, cx, cx + hw - 0.6]) {
          c.add(box([x, yb, base + wh / 2], [1.1, 0.7, wh]), MA.timber, 'beam');
        }
        c.add(box([cx, yb, base + wh * 0.52], [hw * 2, 0.7, 1.2]), MA.timber, 'beam');
      }
    } else {
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          c.add(box([cx + sx * (hw - 0.7), sy * (hd - 0.4), base + wh / 2], [1.6, 1.4, wh]), MA.stonel, 'quoin');
        }
      }
    }

    // Ground floor: Shopfront display window + striped awning + door on Front, plus Courtyard door & windows on Back!
    if (shops) {
      const dx=cx-hw*.38, f=-hd;
      entrances.push(dx);
      for(const [a,b] of [[cx-hw,dx-4.2],[dx+4.2,cx+hw]])
        c.add(box([(a+b)/2,f+6,base+8.6],[b-a,12,17.2]),wMat,'wall');
      c.add(box([cx,f+6,(zE+base+17.2)/2],[hw*2,12,wh-17.2]),wMat,'wall');
      for(const sign of [-1,1]) c.add(box([dx+sign*4.55,f-.35,base+8.6],[.7,1,17.2]),MA.timber,'trim');
      c.add(box([dx,f-.35,base+17.55],[10.4,1.2,.85]),MA.timber,'trim');
      c.add(box([dx,f+11.85,base+8.6],[8.4,.4,17.2]),MA.lamp,'interior');
      c.add(box([dx,f-1.6,0],[10,3.8,2.4]),MA.stonel,'step');
      windowOnWall(c,'front',f,cx+hw*.52,base+6.8,uw*.33,7.6,gi,{planter:false,shutters:false});
      addShopAwning(c,cx+hw*.52,f,base+11.6,uw*.46,u%2?MA.green:MA.red,MA.cream);
    } else {
      c.add(box([cx, -hd - 0.4, base + 5.6], [5.4, 1.1, 11.0]), MA.woodd, 'door');
      addWreath(c, cx, -hd - 1.1, base + 8.4, 1.8, 'front', 'wreath');
      for (const sx of [-1, 1]) {
        windowOnWall(c, 'front', -hd, cx + sx * hw * 0.54, base + 6.8, 4.2, 5.6, gi, { planter: true, shutters: true });
      }
    }
    // Back courtyard/street ground-floor windows + back door
    c.add(box([cx - hw * 0.35, hd + 0.4, base + 5.2], [4.6, 1.0, 10.2]), MA.woodd, 'door');
    windowOnWall(c, 'back', hd, cx + hw * 0.32, base + 6.8, 4.6, 5.6, gi, { planter: true, shutters: true });

    // Upper floor windows Front & Back
    for (const sx of [-1, 1]) {
      windowOnWall(c, 'front', -hd, cx + sx * hw * 0.48, base + (shops?21.5:17.5), 4.4, 5.8, gi, { planter: !shops, shutters: u % 2 === 0 });
      windowOnWall(c, 'back', hd, cx + sx * hw * 0.46, base + 17.2, 4.4, 5.6, gi, { planter: u % 2 === 1, shutters: true });
    }
    // Outer Left & Right end-walls of the attached row block get side windows too!
    if (u === 0) {
      for (const y of [-hd * 0.42, hd * 0.42]) {
        windowOnWall(c, 'left', cx - hw, y, base + 7.2, 4.2, 5.4, gi, { planter: false, shutters: true });
        windowOnWall(c, 'left', cx - hw, y, base + 17.2, 4.2, 5.4, gi, { planter: true, shutters: true });
      }
    }
    if (u === units - 1) {
      for (const y of [-hd * 0.42, hd * 0.42]) {
        windowOnWall(c, 'right', cx + hw, y, base + 7.2, 4.2, 5.4, gi, { planter: false, shutters: true });
        windowOnWall(c, 'right', cx + hw, y, base + 17.2, 4.2, 5.4, gi, { planter: true, shutters: true });
      }
    }
    if ((u + seed) % 2 === 0) {
      chimneys.push(addChimney(c, cx + hw * 0.35, hd * 0.25, zE + 2, zE + rise + 6));
    }
  }
  return { chimneys, entrances };
}

/* 7. L-SHAPED 90° CORNER BUILDINGS & GRAND ALPINE GASTHOF INN (H1, S1, S2, R14, R18) */
export function lCornerBuilding(c, o = {}) {
  const vw = o.vw ?? 48;
  const vd = o.vd ?? 54;
  const hvw = vw / 2;
  const hvd = vd / 2;
  const shape = o.shape ?? 'L_NW'; // L_NW, L_SW, L_SE, L_NE
  const isInn = !!o.isInn;
  const isShop = !!o.isShop;
  const gi = o.gi ?? 2;
  const wallMat = isInn ? MA.plaster : (o.wallMat ?? MA.ochre);
  const roofMat = isInn ? MA.roof : MA.terracotta;
  const wh = isInn ? 27.5 : 24.5;
  const rise = isInn ? 16.5 : 14.5;
  const base = 2.4;
  const zE = base + wh;

  // Wing A (N-S wing, width wx along X, full depth vd along Y) & Wing B (E-W wing, full width vw along X, depth wy along Y)
  const wx = vw * 0.54;
  const wy = vd * 0.52;
  const eastSide = (shape === 'L_NW' || shape === 'L_SW' || shape === 'L_NE');
  const northSide = (shape === 'L_NW' || shape === 'L_NE');
  const cxA = eastSide ? (hvw - wx / 2) : (-hvw + wx / 2);
  const cyB = northSide ? (hvd - wy / 2) : (-hvd + wy / 2);

  // Wing A (N-S ridge)
  c.add(box([cxA, 0, base / 2], [wx + 1.2, vd + 1.2, base]), MA.stone, 'found');
  c.add(prism([[cxA - wx / 2, base], [cxA + wx / 2, base], [cxA + wx / 2, zE], [cxA, zE + rise], [cxA - wx / 2, zE]], -hvd, hvd), wallMat, 'wall');
  addGableRoof(c, cxA, 0, wx / 2, hvd, zE, rise, roofMat, true, 2.2, { dormer: eastSide ? 1 : -1, wallMat, gi });

  // Wing B (E-W ridge intersecting Wing A!)
  c.add(box([0, cyB, base / 2], [vw + 1.2, wy + 1.2, base]), MA.stone, 'found');
  c.add(box([0, cyB, base + wh / 2], [vw, wy, wh]), wallMat, 'wall');
  addGableRoof(c, 0, cyB, hvw, wy / 2, zE, rise * 0.92, roofMat, false, 2.2, { dormerFront: !northSide, wallMat, gi });

  // Half-timber framing & carved wrap-around balcony for the Grand Alpine Gasthof Inn!
  const outerFaceX = eastSide ? 'right' : 'left';
  const xOuter = eastSide ? hvw : -hvw;
  const outerFaceY = northSide ? 'back' : 'front';
  const yOuter = northSide ? hvd : -hvd;

  if (isInn) {
    // Wrap-around second-floor carved wooden Gasthof balcony + inner courtyard & street tavern portal!
    const bxOut = xOuter + (eastSide ? 2.4 : -2.4);
    c.add(box([bxOut, 0, base + 14.2], [4.6, vd - 4.0, 1.2]), MA.wood, 'balc');
    c.add(box([xOuter + (eastSide ? 4.4 : -4.4), 0, base + 17.0], [0.8, vd - 4.0, 4.4]), MA.woodd, 'balc');
    c.add(box([xOuter + (eastSide ? 4.4 : -4.4), 0, base + 19.5], [1.1, vd - 3.6, 0.8]), MA.snowrim, 'rsnow');
    // Street-side & rink-courtyard tavern doors, wreaths, and golden Gasthof sign
    const yOutSign = northSide ? 1 : -1;
    c.add(box([0, yOuter + yOutSign * 0.45, base + 5.8], [6.4, 1.1, 11.6]), MA.woodd, 'door');
    addWreath(c, 0, yOuter + yOutSign * 1.1, base + 9.2, 2.1, northSide ? 'back' : 'front', 'wreath');
    const inX = cxA + (eastSide ? -wx / 2 : wx / 2);
    const inDir = eastSide ? -1 : 1;
    c.add(box([inX + inDir * 0.45, -cyB * 0.45, base + 5.6], [1.1, 6.0, 11.2]), MA.woodd, 'door');
    c.add(box([inX + inDir * 3.2, -cyB * 0.45, base + 22.5], [5.8, 0.6, 0.6]), MA.iron, 'sign');
    c.add(cyl([inX + inDir * 5.2, -cyB * 0.45, base + 20.0], 2.2, 2.2, 0.8, 10, [Math.PI / 2, 0, 0]), MA.gold, 'sign');
  }

  // Windows, half-timber accents & attic windows along ALL outer faces (including opposite Wing A & Wing B gable ends!)
  for (const y of [-hvd * 0.62, -hvd * 0.20, hvd * 0.22, hvd * 0.62]) {
    windowOnWall(c, outerFaceX, xOuter, y, base + 8.0, 5.4, 6.8, gi, { planter: !isShop, shutters: !isShop });
    windowOnWall(c, outerFaceX, xOuter, y, base + 19.2, 5.0, 6.2, gi, { planter: !isInn, shutters: true });
  }
  for (const x of (isInn ? [-hvw * 0.58, hvw * 0.58] : [-hvw * 0.55, 0, hvw * 0.55])) {
    windowOnWall(c, outerFaceY, yOuter, x, base + 8.0, 5.4, 6.8, gi, { planter: false, shutters: true });
  }
  for (const x of [-hvw * 0.55, 0, hvw * 0.55]) {
    windowOnWall(c, outerFaceY, yOuter, x, base + 19.2, 5.0, 6.2, gi, { planter: true, shutters: true });
  }
  // Opposite gable end of Wing A (at -yOuter, x around cxA) & opposite gable end of Wing B (at -xOuter, y around cyB)
  const oppFaceY = northSide ? 'front' : 'back';
  const oppFaceX = eastSide ? 'left' : 'right';
  for (const sx of [-1, 1]) {
    windowOnWall(c, oppFaceY, -yOuter, cxA + sx * wx * 0.26, base + 8.0, 4.8, 6.2, gi, { planter: true, shutters: true });
    windowOnWall(c, oppFaceY, -yOuter, cxA + sx * wx * 0.26, base + 19.2, 4.6, 5.8, gi, { planter: false, shutters: true });
  }
  windowOnWall(c, oppFaceY, -yOuter, cxA, zE + rise * 0.36, 4.6, 5.6, gi, { planter: false });
  c.add(box([cxA, -yOuter + (northSide ? -0.4 : 0.4), zE - 0.4], [wx + 0.6, 0.8, 1.3]), MA.timber, 'beam');
  for (const sy of [-1, 1]) {
    windowOnWall(c, oppFaceX, -xOuter, cyB + sy * wy * 0.26, base + 8.0, 4.8, 6.2, gi, { planter: false, shutters: true });
    windowOnWall(c, oppFaceX, -xOuter, cyB + sy * wy * 0.26, base + 19.2, 4.6, 5.8, gi, { planter: true, shutters: true });
  }
  if (isShop) {
    const sySign = northSide ? 1 : -1;
    addShopAwning(c, cxA, yOuter * (northSide ? -1 : 1), base + 12.2, wx * 0.72, MA.burgundy, MA.cream);
    // Corner octagonal turret at street intersection!
    const tx = xOuter, ty = yOuter;
    c.add(cyl([tx, ty, base + wh * 0.62], 3.8, 3.8, wh * 0.88, 8), wallMat, 'turret');
    c.add(conebt([tx, ty, zE + 1.5], [tx, ty, zE + 12.0], 4.5, 0.35, 8), MA.slate, 'spire');
    c.add(conebt([tx, ty, zE + 3.0], [tx, ty, zE + 11.8], 3.5, 0.35, 8), MA.snow, 'rsnow');
    if (sySign) c.add(sph([tx, ty, zE + 12.6], 0.8, 6), MA.gold, 'spire');
  }

  const c1 = addChimney(c, cxA, 0, zE + 3, zE + rise + 7);
  const c2 = addChimney(c, -cxA * 0.4, cyB, zE + 3, zE + rise + 5.5);
  return { chimneys: [c1, c2] };
}

/* 8. SWISS / BAVARIAN WOODEN BALCONY CHALET (R7, R8, R13, R15, R16, R20-R24, R26, R28, R29) */
export function balconyChalet(c, o = {}) {
  const hw = (o.w ?? 38) / 2;
  const hd = (o.d ?? 34) / 2;
  const gi = o.gi ?? 4;
  const zStone = 10.5;
  const zE = 22.5;
  const rise = 10.5; // Classic wide, low-pitched alpine snow-holding chalet roof!

  // Whitewashed stone ground story + horizontal honey-larch plank upper chalet story
  c.add(box([0, 0, zStone / 2], [hw * 2, hd * 2, zStone]), MA.plaster, 'base');
  c.add(box([0, 0, (zStone + zE) / 2], [hw * 2 + 1.0, hd * 2 + 1.0, zE - zStone]), MA.larch, 'wall');
  c.add(prism([[-hw - 0.5, zE], [hw + 0.5, zE], [0, zE + rise]], -hd - 0.5, hd + 0.5), MA.larch, 'gable');
  // Wide overhanging alpine larch-shake roof + exposed purlin beams + timber snow-guard logs!
  addGableRoof(c, 0, 0, hw + 0.5, hd + 0.5, zE, rise, MA.shingleWood, true, 4.2, { snowGuard: true });
  for (const sx of [-0.55, 0, 0.55]) {
    c.add(box([sx * hw, 0, zE + (1 - Math.abs(sx)) * rise - 0.8], [1.5, hd * 2 + 7.6, 1.5]), MA.timber, 'beam');
  }

  // Carved Front Gable Wooden Balcony + Pine Garland + Warm Fairy Lights
  c.add(box([0, -hd - 2.4, zStone + 0.5], [hw * 1.78, 4.4, 1.1]), MA.wood, 'balc');
  c.add(box([0, -hd - 4.3, zStone + 2.8], [hw * 1.78, 0.75, 3.8]), MA.woodd, 'balc');
  c.add(box([0, -hd - 4.3, zStone + 5.0], [hw * 1.82, 1.0, 0.75]), MA.snowrim, 'rsnow');
  const bPts = [];
  for (let k = 0; k <= 6; k++) bPts.push([-hw * 0.84 + (k * hw * 1.68) / 6, -hd - 4.8, zStone + 3.6]);
  lightsAlong(c, bPts, 6);

  // Door + windows + lean-to stacked firewood rack on side wall
  c.add(box([0, -hd - 0.4, 5.2], [5.4, 1.0, 10.0]), MA.woodd, 'door');
  for (const sx of [-1, 1]) {
    windowOnWall(c, 'front', -hd, sx * hw * 0.54, 5.6, 4.4, 5.0, gi, { planter: false, shutters: true });
    windowOnWall(c, 'front', -hd - 0.5, sx * hw * 0.46, 16.5, 4.8, 5.6, gi, { planter: false, shutters: true });
    windowOnWall(c, 'back', hd, sx * hw * 0.50, 16.5, 4.4, 5.2, gi, { planter: false, shutters: true });
  }
  for (const [face, wc] of [['left', -hw], ['right', hw]]) {
    for (const y of [-hd * 0.45, hd * 0.45]) {
      windowOnWall(c, face, wc, y, 16.0, 4.4, 5.2, gi, { planter: true, shutters: true });
    }
  }
  // Stacked firewood log lean-to on +X wall
  c.add(box([hw + 1.8, 0, 3.6], [3.2, hd * 1.1, 7.0]), MA.wood, 'logs');
  c.add(box([hw + 2.0, 0, 7.6], [3.8, hd * 1.18, 0.9], [0, 0.25, 0]), MA.snowrim, 'rsnow');

  const chim = addChimney(c, hw * 0.38, hd * 0.25, zE + 2, zE + rise + 6.5, MA.stone);
  return { chimney: chim };
}

/* 9. WORKSHOPS, FORGE, RINK LODGE, COACH BARN, WOODSHEDS & ALLEY LANTERNS */
export function blacksmithForge(c, o = {}) {
  const hw = (o.w ?? 40) / 2;
  const hd = (o.d ?? 50) / 2;
  const gi = o.gi ?? 5;
  // Main stone-and-brick forge hall + open covered timber smithy porch with glowing coal hearth & anvil!
  c.add(box([-hw * 0.22, 0, 11.5], [hw * 1.56, hd * 2, 23.0]), MA.stone, 'wall');
  c.add(prism([[-hw, 23.0], [hw * 0.56, 23.0], [-hw * 0.22, 36.0]], -hd, hd), MA.brick, 'gable');
  addGableRoof(c, -hw * 0.22, 0, hw * 0.78, hd, 23.0, 13.0, MA.terracotta, true, 2.2);

  // Open Smithy Porch on +X front with timber posts, glowing orange coal hearth & iron anvil
  c.add(box([hw * 0.78, -hd * 0.2, 13.5], [hw * 0.52, hd * 1.4, 1.4], [0, 0.24, 0]), MA.woodd, 'roof');
  c.add(snowPad([hw * 0.78, -hd * 0.2, 14.5], [hw * 0.54, hd * 1.42, 1.0], [0, 0.24, 0], false), MA.roofSnow, 'rsnow');
  for (const sy of [-0.8, 0.4]) {
    c.add(box([hw - 1.2, sy * hd, 6.4], [1.6, 1.6, 12.8]), MA.timber, 'post');
  }
  // Glowing Forge Hearth + Anvil
  c.add(box([hw * 0.58, -hd * 0.25, 3.6], [4.8, 6.4, 7.2]), MA.brick, 'hearth');
  c.add(sph([hw * 0.64, -hd * 0.25, 6.2], 2.2, 8, [0.8, 1.1, 0.6]), MA.ember, 'fire');
  c.add(box([hw * 0.82, -hd * 0.25, 2.2], [2.4, 3.8, 4.2]), MA.iron, 'anvil');

  for (const y of [-hd * 0.5, hd * 0.5]) {
    windowOnWall(c, 'left', -hw, y, 13.0, 5.0, 6.2, gi, { planter: false, shutters: true });
  }
  const chim = addChimney(c, hw * 0.42, -hd * 0.25, 14.0, 41.5, MA.brick);
  return { chimney: chim };
}

export function warmingLodge(c, o = {}) {
  const hw = (o.w ?? 48) / 2;
  const hd = (o.d ?? 24) / 2;
  const gi = o.gi ?? 3;
  c.add(box([0, 0, 1.2], [hw * 2 + 2.0, hd * 2 + 4.0, 2.4]), MA.woodd, 'deck');
  c.add(box([0, 1.2, 10.5], [hw * 2 - 2.0, hd * 2 - 2.4, 18.5]), MA.larch, 'wall');
  addGableRoof(c, 0, 1.2, hw - 1.0, hd - 1.2, 19.5, 10.5, MA.roof, false, 3.2);
  c.add(box([0, -hd + 2.0, 7.4], [5.8, 1.2, 10.6]), MA.wood, 'door');
  addWreath(c, 0, -hd + 1.1, 10.5, 2.2, 'front', 'wreath');
  for (const sx of [-1, 1]) {
    windowOnWall(c, 'front', -hd + 2.4, sx * hw * 0.52, 9.2, 7.2, 6.2, gi, { planter: true, shutters: false });
  }
  const lPts = [];
  for (let k = 0; k <= 8; k++) lPts.push([-hw + (k * hw * 2) / 8, -hd - 1.2, 18.2]);
  lightsAlong(c, lPts, 6);
  const chim = addChimney(c, -hw * 0.5, 2.5, 19.5, 34.0, MA.stone);
  return { chimney: chim };
}

export function coachBarn(c, o = {}) {
  const hw = (o.w ?? 72) / 2;
  const hd = (o.d ?? 28) / 2;
  const gi = o.gi ?? 5;
  c.add(box([0, 0, 1.2], [hw * 2 + 1.2, hd * 2 + 1.2, 2.4]), MA.stone, 'found');
  c.add(box([0, 0, 11.2], [hw * 2, hd * 2, 18.0]), MA.larch, 'wall');
  addGableRoof(c, 0, 0, hw, hd, 20.2, 12.5, MA.terracotta, false, 2.6);
  // Wide timber barn doors + glowing hayloft & stable windows
  for (const sx of [-1, 1]) {
    c.add(box([sx * hw * 0.42, -hd - 0.5, 7.8], [11.5, 1.2, 13.0]), MA.woodd, 'door');
    c.add(conebt([sx * hw * 0.42 - 5.2, -hd - 1.0, 2.0], [sx * hw * 0.42 + 5.2, -hd - 1.0, 13.8], 0.45, 0.45, 5), MA.timber, 'beam');
  }
  windowOnWall(c, 'front', -hd, 0, 12.0, 6.2, 6.4, gi, { planter: false, shutters: true });
  for (const sx of [-1, 1]) {
    windowOnWall(c, 'back', hd, sx * hw * 0.48, 11.5, 5.6, 5.8, gi, { planter: false, shutters: true });
  }
  return {};
}

export function woodshed(c, w = 10, d = 10) {
  c.add(box([0, 0, 4.2], [w, d, 8.4]), MA.woodd, 'shed');
  c.add(box([0, 0, 9.2], [w + 1.8, d + 1.8, 1.2], [0.22, 0, 0]), MA.wood, 'roof');
  c.add(snowPad([0, 0, 10.1], [w + 2.0, d + 2.0, 0.95], [0.22, 0, 0], false), MA.roofSnow, 'rsnow');
}

export function alleyLantern(c) {
  c.add(cyl([0, 0, 10.5], 0.58, 0.48, 21.0, 7), MA.iron, 'lamp');
  c.add(box([0, 0, 22.4], [2.8, 2.8, 3.8]), MA.lamp, 'lantern');
  c.add(cyl([0, 0, 24.8], 2.1, 0.4, 1.4, 7), MA.iron, 'cap');
  c.add(snowDome(0, 0, 25.5, 24.2, 2.15, 0.95), MA.roofSnow, 'rsnow');
  return { top: [0, 0, 22.0] };
}

/* Asymmetric Historic Medieval Stadtturm Watchtower (C3) guarding the South Entrance */
export function watchtower(c, o = {}) {
  const hw = (o.w ?? 24) / 2;
  const gi = o.gi ?? 2;
  const stoneTop = 30.0;
  const chambTop = 43.0;
  const spireTop = 63.0;

  c.add(box([0, 0, 1.8], [hw * 2 + 2.2, hw * 2 + 2.2, 3.6]), MA.stonel, 'base');
  c.add(box([0, 0, stoneTop / 2], [hw * 2, hw * 2, stoneTop]), MA.stone, 'tower');
  for (const z of [14.0, 28.8]) {
    c.add(box([0, 0, z], [hw * 2 + 1.2, hw * 2 + 1.2, 1.3]), MA.stonel, 'course');
  }
  // Arched guard door + glowing slit windows + painted tower clock face
  c.add(box([0, -hw - 0.4, 5.4], [5.2, 1.0, 10.2]), MA.woodd, 'door');
  for (const sy of [-1, 1]) {
    c.add(box([0, sy * (hw + 0.3), 19.5], [1.8, 0.8, 5.6]), winMat(gi), 'win');
    c.add(cyl([0, sy * (hw + 0.7), 24.8], 2.8, 2.8, 0.8, 12, [Math.PI / 2, 0, 0]), MA.gold, 'clock');
    c.add(cyl([0, sy * (hw + 0.9), 24.8], 2.2, 2.2, 0.6, 12, [Math.PI / 2, 0, 0]), MA.face, 'clock');
  }
  // Overhanging half-timber watchman's gallery
  const cw = hw + 1.6;
  c.add(box([0, 0, stoneTop + 0.6], [cw * 2 + 0.8, cw * 2 + 0.8, 1.3]), MA.timber, 'beam');
  c.add(box([0, 0, (stoneTop + chambTop) / 2], [cw * 2, cw * 2, chambTop - stoneTop]), MA.plaster, 'wall');
  for (const sy of [-1, 1]) {
    for (const x of [-cw, 0, cw]) c.add(box([x, sy * (cw + 0.3), (stoneTop + chambTop) / 2], [1.2, 0.7, chambTop - stoneTop]), MA.timber, 'beam');
    for (const sx of [-1, 1]) {
      windowOnWall(c, sy < 0 ? 'front' : 'back', sy * cw, sx * cw * 0.48, stoneTop + 6.8, 4.0, 5.0, gi, { planter: false, shutters: true });
      windowOnWall(c, sx < 0 ? 'left' : 'right', sx * cw, sy * cw * 0.48, stoneTop + 6.8, 4.0, 5.0, gi, { planter: false, shutters: true });
    }
  }
  // Steep flat-faceted pyramidal slate spire aligned squarely with tower walls + crisp snowy eave skirt & cap
  const rPyr = (cw + 2.2) * Math.SQRT2;
  c.add(cyl([0, 0, (chambTop - 0.4 + spireTop) / 2], rPyr, 0.5, spireTop - chambTop + 0.4, 4, [0, 0, Math.PI / 4]), MA.slate, 'roof');
  pyramidSnow(c, rPyr, chambTop - 0.4, 0.5, spireTop, 0.5, 1.2);
  c.add(cyl([0, 0, spireTop - 2.8], rPyr * 0.31, 0.56, 5.6, 4, [0, 0, Math.PI / 4]), MA.snowrim, 'rsnow');
  c.add(cyl([0, 0, spireTop + 2.4], 0.35, 0.35, 4.8, 6), MA.iron, 'spire');
  c.add(sph([0, 0, spireTop + 5.0], 1.1, 8), MA.gold, 'spire');
  return {};
}
