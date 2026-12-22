import * as THREE from 'three';
import { M, G, box, sph, cyl, conebt, frond, prism, prismX, slab, snowBlanket, snowPad, snowDome, snowRidge, packId, rnd, rr } from './core.js';

/* ================= 24-bit smooth palettes & structured material kinds ================= */
export const MA = {};

const mixh = (a, b, t) => {
  const A = parseInt(a.slice(1), 16);
  const Bc = parseInt(b.slice(1), 16);
  const f = (s) => Math.round(((A >> s) & 255) * (1 - t) + ((Bc >> s) & 255) * t);
  return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1);
};

export const rampOf = (h) => [
  mixh(h, '#1d1a33', 0.58),
  mixh(h, '#31284f', 0.27),
  h,
  mixh(h, '#ffe9bd', 0.24),
  mixh(h, '#fbf1dc', 0.48),
];

export const cm = (h, o) => M('c' + h, rampOf(h), o);

const SNOW = ['#27315c', '#42568a', '#748fb4', '#adc0d2', '#e2e3dc', '#fbf4e4'];

function initMats() {
  MA.snow = M('snow', SNOW, { noise: 0.04, kind: 13 });
  MA.roofSnow = M('roofSnow', ['#262f58', '#415488', '#728cb4', '#b0c3d6', '#e6e6dd', '#fdf6e6'], { noise: 0.06, kind: 9 });
  MA.snowrim = M('snowrim', ['#3a4a78', '#627ba6', '#9db3c8', '#dbe0dc', '#fdf6e6'], { noise: 0.04, kind: 13 });
  MA.ground = M('ground', ['#222a52', '#37497a', '#5f7aa4', '#93a9c2', '#d3d8d6', '#f7f0e0'], { noise: 0.07, kind: 13 });
  MA.drift = M('drift', ['#35436f', '#5a729f', '#92a9c2', '#d5dbd9', '#fbf4e4'], { noise: 0.05, kind: 13 });
  MA.snowcover = M('snowcover', ['#222a52', '#37497a', '#5f7aa4', '#93a9c2', '#d3d8d6', '#f7f0e0'], { noise: 0.05, kind: 12 });
  MA.roof = M('roof', ['#1d1f38', '#2e3856', '#475674', '#6b7b92'], { noise: 0.08, kind: 10 });
  MA.slate = M('slate', ['#171a34', '#242d50', '#38476b', '#536484'], { noise: 0.07, kind: 10 });
  MA.shingleWood = M('shingleWood', ['#20130b', '#3b2415', '#5a3822', '#7c5033', '#9a6846'], { noise: 0.07, kind: 10 });
  MA.plaster = M('plaster', ['#5c4258', '#8e6c72', '#c9a78e', '#ecd4ab', '#fbeed0'], { noise: 0.05 });
  MA.timber = M('timber', ['#1e110a', '#3b2214', '#5c3822', '#7e5032'], { noise: 0.05, kind: 3 });
  MA.brick = M('brick', ['#43202a', '#71302f', '#a2483a', '#c6684a', '#e39268'], { noise: 0.08, kind: 1 });
  MA.stone = M('stone', ['#3a3c62', '#5c608a', '#868ab0', '#b2b6d6'], { noise: 0.08, kind: 2 });
  MA.stonel = M('stonel', ['#5c4c62', '#8c746c', '#bc9e8a', '#e0c4a8', '#f4dec2'], { noise: 0.08, kind: 2 });
  MA.wood = M('wood', ['#2c1a0e', '#4e301c', '#724828', '#96643a', '#b6804e'], { noise: 0.06, kind: 3 });
  MA.woodd = M('woodd', ['#1a0f08', '#301d11', '#4c301c', '#684428'], { noise: 0.05, kind: 3 });
  MA.dark = M('dark', ['#06081e', '#101330', '#1c2046'], { noise: 0.02 });
  MA.iron = M('iron', ['#0f1124', '#222540', '#3a3f5e', '#606686'], { noise: 0.03 });
  MA.green = M('green', ['#102622', '#1a3d31', '#285a41', '#4a7d56'], { noise: 0.07 });
  MA.pine = M('pine', ['#051913', '#0b3123', '#154e36', '#246d4a', '#398960'], { noise: 0.09, kind: 6 });
  // Great tree needles have a kind of their own: they catch the light of its candles
  MA.xmasTree = M('xmasTree', ['#0d201e', '#163630', '#245441', '#3e7351', '#6d9668'], { noise: 0.09, kind: 14 });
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
  MA.red = M('red', ['#3c1021', '#72182b', '#a62a3c', '#cc4640', '#ea7a5a'], { noise: 0.03 });
  MA.redS = M('redS', ['#541426', '#8f2133', '#c23a40', '#e2695a'], { noise: 0.02 });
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
  MA.dog = M('dog', ['#6e3f1c', '#9c5c28', '#c8863c', '#e6b266'], { noise: 0.02 });
  MA.dogw = M('dogw', ['#9090ae', '#cacae2', '#f0f0ff', '#ffffff'], { noise: 0.02 });
  MA.coal = M('coal', ['#08081e', '#14142e', '#242444'], { noise: 0.02 });
  MA.carrot = M('carrot', ['#842e0a', '#ca6012', '#f69222', '#ffba56'], { noise: 0.02 });
  MA.foam = M('foam', ['#90807e', '#d0c0ac', '#f8eee0', '#ffffff'], { noise: 0.02 });
  MA.mug = M('mug', ['#2e160a', '#522c12', '#92562a', '#d08a4e'], { noise: 0.02 });
  MA.gblue = M('gblue', ['#1e2e82', '#304cbc', '#5078e8', '#90b4ff'], { noise: 0.02 });
  MA.gpur = M('gpur', ['#401c62', '#7230a0', '#a858d2', '#de98f6'], { noise: 0.02 });
}
initMats();

const curtain = (i) => G('curtain' + i, '#c04c2e', i, 0.62);
const winMat = (i) => G('glowwin' + i, '#ffc234', i, 1.24);
const winCore = (i) => G('glowwinC' + i, '#ffea8c', i, 1.34);
const bulbMat = (i) => G('glowbulb' + i, '#ffd650', i, 1.22);
const bulbMatB = (i) => G('glowbulbB' + i, '#fff6ae', i, 1.20);

function addWreath(c, cx, cy, cz, r, face = 'front', key = 'wreath') {
  const isX = face === 'left' || face === 'right';
  const sign = (face === 'front' || face === 'left') ? -1 : 1;
  const at = (a, out, rr = r) => isX
    ? [cx + sign * out, cy + Math.cos(a) * rr, cz + Math.sin(a) * rr]
    : [cx + Math.cos(a) * rr, cy + sign * out, cz + Math.sin(a) * rr];
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * Math.PI * 2;
    c.add(sph(at(a, (k % 2) * 0.35, r * (k % 2 ? 1.1 : 0.92)), r * 0.3, 7), k % 3 ? MA.green : MA.pine, key);
    if (k % 4 === 1) c.add(sph(at(a, r * 0.3), r * 0.13, 6), MA.redS, key);
  }
  // a tied ribbon with two tails
  const knot = at(-Math.PI / 2, r * 0.35);
  c.add(sph(knot, r * 0.2, 6), MA.redS, key);
  for (const s of [-1, 1]) {
    const loop = at(-Math.PI / 2 + s * 0.45, r * 0.35);
    c.add(sph(loop, r * 0.26, 6, isX ? [0.5, 1.5, 0.8] : [1.5, 0.5, 0.8]), MA.redS, key);
    const tail = isX ? [knot[0], knot[1] + s * r * 0.55, knot[2] - r * 0.9] : [knot[0] + s * r * 0.55, knot[1], knot[2] - r * 0.9];
    c.add(conebt(knot, tail, r * 0.09, r * 0.2, 5), MA.redS, key);
  }
}

function windowOnWall(c, face, wallCoord, u, z, w, h, gi, opts = {}) {
  const { planter = true, shutters = false, shutterMat = MA.green, arched = true } = opts;
  const isX = face === 'left' || face === 'right';
  const s = (face === 'front' || face === 'left') ? -1 : 1;
  const pt = (along, out, zz) => (isX ? [wallCoord + s * out, along, zz] : [along, wallCoord + s * out, zz]);
  const sz = (wu, th, hz) => (isX ? [th, wu, hz] : [wu, th, hz]);
  const arch = (r, out, zz, mat, key, thick) => {
    // half disc standing on the lintel
    const pts = [];
    for (let k = 0; k <= 8; k++) pts.push([Math.cos((k / 8) * Math.PI) * r, zz + Math.sin((k / 8) * Math.PI) * r * 0.62]);
    const g = isX
      ? prismX(pts.map(([a, b]) => [u + a, b]), wallCoord + s * out - thick / 2, wallCoord + s * out + thick / 2)
      : prism(pts.map(([a, b]) => [u + a, b]), wallCoord + s * out - thick / 2, wallCoord + s * out + thick / 2);
    c.add(g, mat, key);
  };
  const kind = Math.abs(Math.round(u * 3.1 + z * 1.7 + wallCoord)) % 4;
  const top = z + h / 2;

  c.add(box(pt(u, 0.55, z), sz(w + 2.4, 1.4, h + 1.6)), MA.cream, 'win');
  if (arched) arch(w / 2 + 1.2, 0.55, top + 0.6, MA.cream, 'win', 1.4);
  c.add(box(pt(u, 1.05, z), sz(w, 0.7, h)), winMat(gi), 'win');
  if (arched) arch(w / 2, 1.05, top, winCore(gi), 'win', 0.7);
  // glow gathered round the lamp inside
  c.add(box(pt(u, 1.2, z + h * 0.08), sz(w * 0.6, 0.5, h * 0.62)), winCore(gi), 'win');
  // glazing bars
  c.add(box(pt(u, 1.55, z), sz(0.55, 0.5, arched ? h + w * 0.55 : h)), MA.woodd, 'win');
  c.add(box(pt(u, 1.55, top), sz(w, 0.5, 0.55)), MA.woodd, 'win');
  c.add(box(pt(u, 1.55, z - h * 0.06), sz(w, 0.5, 0.5)), MA.woodd, 'win');
  // tied-back curtains
  const drape = curtain(gi);
  for (const d of [-1, 1]) {
    c.add(conebt(pt(u + d * w * 0.40, 1.75, top), pt(u + d * w * 0.34, 1.75, z + h * 0.02), w * 0.17, 0.35, 6), drape, 'win');
    c.add(conebt(pt(u + d * w * 0.34, 1.75, z + h * 0.02), pt(u + d * w * 0.42, 1.75, z - h / 2), 0.35, w * 0.12, 6), drape, 'win');
  }
  c.add(box(pt(u, 1.8, top - 0.3), sz(w, 0.45, 1.1)), drape, 'win');
  // on the sill inside: a candle, a little tree or a cat
  if (kind === 1) {
    c.add(box(pt(u + w * 0.14, 1.75, z - h / 2 + 1.3), sz(0.55, 0.4, 2.4)), MA.cream, 'win');
    c.add(sph(pt(u + w * 0.14, 1.75, z - h / 2 + 3.0), 0.5, 6, [0.8, 0.8, 1.4]), MA.candle, 'win');
  } else if (kind === 2) {
    c.add(conebt(pt(u - w * 0.16, 1.8, z - h / 2 + 0.3), pt(u - w * 0.16, 1.8, z - h / 2 + 4.0), 1.5, 0.1, 6), MA.green, 'win');
  } else if (kind === 3) {
    c.add(sph(pt(u + w * 0.1, 1.8, z - h / 2 + 1.1), 1.25, 8, [1, 0.5, 0.95]), MA.woodd, 'win');
    c.add(sph(pt(u + w * 0.1 + 0.7, 1.8, z - h / 2 + 2.6), 0.75, 8), MA.woodd, 'win');
  }
  // snow along the hood of the arch
  const zz = arched ? top + 0.6 + (w / 2 + 1.2) * 0.62 : top + 1.3;
  if (!arched) c.add(box(pt(u, 0.9, top + 0.95), sz(w + 3.0, 1.8, 0.6)), MA.woodd, 'win');
  c.add(sph(pt(u, 1.0, zz + 0.15), 1.0, 8, isX ? [1.4, w * 0.36, 0.75] : [w * 0.36, 1.4, 0.75]), MA.snowrim, 'rsnow');

  if (shutters) {
    for (const dir of [-1, 1]) {
      const su = u + dir * (w / 2 + 2.45);
      c.add(box(pt(su, 0.9, z), sz(2.5, 0.9, h + 1.0)), shutterMat, 'shut');
      for (const k of [-0.28, 0.28]) c.add(box(pt(su, 1.45, z + h * k), sz(2.5, 0.35, 0.45)), MA.woodd, 'shut');
      c.add(sph(pt(su, 1.5, z), 0.55, 6), MA.cream, 'shut');
    }
  }

  c.add(box(pt(u, 1.6, z - h / 2 - 0.8), sz(w + 3.0, 2.0, 0.8)), MA.cream, 'win');
  if (planter) {
    c.add(box(pt(u, 2.1, z - h / 2 - 2.2), sz(w + 1.8, 2.2, 1.9)), MA.wood, 'plant');
    for (let k = 0; k < 5; k++) {
      const a = u - w * 0.46 + (k * w * 0.92) / 4;
      c.add(sph(pt(a, 2.6, z - h / 2 - 1.1 + (k % 2) * 0.4), 1.05, 7), k % 2 ? MA.pine : MA.green, 'plant');
      if (k % 2 === 0) c.add(sph(pt(a + 0.3, 3.5, z - h / 2 - 0.8), 0.48, 6), MA.redS, 'plant');
    }
    c.add(sph(pt(u, 2.2, z - h / 2 - 0.25), 0.9, 8, isX ? [1.1, w * 0.48, 0.55] : [w * 0.48, 1.1, 0.55]), MA.snowrim, 'rsnow');
  }
}

function lightsAlong(c, pts, gi) {
  pts.forEach((p, k) => {
    c.add(sph(p, 0.88, 8), k % 3 === 0 ? bulbMatB(gi) : bulbMat(gi), 'bulbs');
  });
}

/* ================= 360-DEGREE ALPINE CHALET / BRICK COTTAGE ================= */
let cottageCount = 0;
export function house(c, o = {}) {
  // 0 half-timbered or brick, 1 painted with a clipped gable, 2 boarded farmhouse, 3 hipped with a bay
  const design = o.design ?? cottageCount++ % 4;
  const n = cottageCount;
  // under a hipped roof the upper windows sit lower, clear of the eave
  const lowUp = design === 3;
  const upH = lowUp ? 0.72 : 1;
  const hw = o.hw ?? 25;
  const d = o.d ?? 34;
  const hd = d / 2;
  const wh = o.wh ?? 33;
  const rise = o.rise ?? 23;
  const brick = !!o.brick && design === 0;
  const gi = o.gi ?? 1;
  const ovX = 4.6;
  const ovY = 4.2;
  const painted = cm(STUCCO[(n * 3 + design) % STUCCO.length]);
  const shutter = cm(SHUTTER[(n + design * 2) % SHUTTER.length]);
  const wall = brick ? MA.brick : design === 1 || design === 3 ? painted : MA.plaster;
  const clip = design === 1 ? 0.42 : design === 3 ? 1 : 0; // share of the rise cut back into a hip
  const base = 3.2;
  const zE = base + wh;
  const upZ = base + (lowUp ? 17.4 : 24.4);
  const zR = zE + rise;
  const slope = rise / hw;
  const roofAtX = (x) => zR - Math.abs(x) * slope;

  c.add(box([0, 0, base / 2], [2 * hw + 2.4, d + 2.4, base]), MA.stone, 'found');
  c.add(prism(gableWall(hw, base, zE, zR, rise, clip), -hd, hd), wall, 'wall');

  if (design === 2) {
    // boarded upper floor on a stone ground floor
    c.add(box([0, 0, base + 8.4], [2 * hw + 0.7, d + 0.7, 16.8]), MA.stone, 'base2');
    c.add(box([0, 0, (base + 16.8 + zE) / 2], [2 * hw + 0.9, d + 0.9, zE - base - 16.8]), MA.larch, 'wall');
    c.add(prism([[-hw - 0.45, zE], [hw + 0.45, zE], [0, zR - 0.2]], -hd - 0.45, hd + 0.45), MA.larch, 'gable');
    for (let x = -hw; x <= hw + 0.1; x += hw / 7) c.add(box([x, -hd - 0.6, (base + 16.8 + zE) / 2], [0.5, 0.4, zE - base - 16.8]), MA.woodd, 'batten');
    chaletBalcony(c, hw * 1.9, -hd, base + 16.6, 'boards');
  } else if (design === 1 || design === 3) {
    // painted stucco: stone quoins and a string course
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (let k = 0; k < 7; k++) c.add(box([sx * hw, sy * hd, base + 2 + k * (wh - 3) / 6.4], [k % 2 ? 2.6 : 3.8, k % 2 ? 2.6 : 3.8, 2.4]), MA.stone, 'quoin');
    c.add(box([0, 0, base + 16.2], [2 * hw + 1.0, d + 1.0, 0.9]), MA.cream, 'band');
    c.add(box([0, 0, zE - 0.3], [2 * hw + 1.2, d + 1.2, 1.2]), MA.cream, 'band');
  } else if (!brick) {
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
    windowOnWall(c, 'front', -hd, x, base + 9.4, lw, lh, gi, { planter: true, shutters: brick || design > 0, shutterMat: shutter, arched: design !== 2 });
  }
  for (const x of [-hw * 0.46, hw * 0.46]) {
    if (!lowUp) windowOnWall(c, 'front', -hd - (design === 2 ? 0.5 : 0), x, upZ, lw * 0.88, (lh * 0.86) * upH, gi, { planter: !brick && design !== 2, shutters: brick || design > 0, shutterMat: shutter, arched: design < 2 });
  }
  if (design === 3) bayWindow(c, 0, -hd, base + 17, zE + 1.5, wall, gi);
  else windowOnWall(c, 'front', -hd - (design === 2 ? 0.5 : 0), 0, zE + rise * (clip ? 0.2 : 0.38), 6.8, clip ? 6.2 : 8.2, gi, { planter: false, arched: design !== 2 });

  for (const x of [-hw * 0.54, hw * 0.54]) {
    windowOnWall(c, 'back', hd, x, base + 9.4, lw, lh, gi, { planter: true, shutters: brick || design > 0, shutterMat: shutter, arched: design !== 2 });
    if (!lowUp) windowOnWall(c, 'back', hd, x, upZ, lw * 0.86, (lh * 0.84) * upH, gi, { planter: false, shutters: brick || design > 0, shutterMat: shutter, arched: design < 2 });
  }
  if (design !== 3) windowOnWall(c, 'back', hd, 0, zE + rise * (clip ? 0.2 : 0.38), 6.4, clip ? 6.0 : 7.6, gi, { planter: false });

  for (const [face, wc] of [['left', -hw], ['right', hw]]) {
    for (const y of [-hd * 0.48, hd * 0.48]) {
      windowOnWall(c, face, wc, y, base + 9.4, 6.6, 8.6, gi, { planter: true, shutters: brick || design > 0, shutterMat: shutter, arched: design !== 2 });
      if (!lowUp) windowOnWall(c, face, wc, y, upZ, 6.2, (8.0) * upH, gi, { planter: false, shutters: brick || design > 0, shutterMat: shutter, arched: design < 2 });
    }
  }

  // Sculpted roofs with exposed terracotta/slate/shingle eaves, gable verges, alpine snow-guards & dormers!
  const roofMat = brick ? MA.terracotta : design === 1 ? MA.terracotta : design === 3 ? MA.slate : design === 2 ? MA.shingleWood : ((gi % 2 === 0) ? MA.slate : MA.shingleWood);
  const rx = hw + ovX;
  const rzE = roofAtX(rx);
  const y0 = -hd - ovY;
  const y1 = hd + ovY;
  const rxSnow = Math.max(hw * 0.65, rx - 1.5);
  const rzSnow = roofAtX(rxSnow);
  if (clip) hipRoof(c, hw, hd, zE, rise, ovX, ovY, clip, roofMat);
  else for (const sx of [-1, 1]) {
    c.add(slab([0, zR + 0.6], [sx * rx, rzE + 0.6], y0, y1, 2.5, 0), roofMat, 'roof');
    roofSnow(c, [0, zR + 0.6], [sx * rxSnow, rzSnow + 0.6], y0 + 0.7, y1 - 0.7, 1.9);
    // Traditional alpine timber snow-guard rail (Schneefangbalken)
    const xg = sx * rx * 0.75;
    const zg = roofAtX(Math.abs(xg)) + 2.35;
  }
  // Cozy pitched attic dormer on larger cottages
  if (d >= 31 && design !== 2) {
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
    if (clip) {
      // lamps follow the eave of a hipped roof
      const ex = rx * (clip === 1 ? 1 : clip);
      const ez = roofAtX(ex) + 0.2;
      lightsAlong(c, Array.from({ length: 11 }, (_, k) => [-ex + (ex * k) / 5, fy, ez]), o.bulbGi ?? 6);
      continue;
    }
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
    c.add(cyl([x, -hd - 4.1, postH - 2.5], sw * 0.5, sw * 0.5, 0.45, 12, [Math.PI / 2, 0, 0]), k % 2 ? mB : mA, 'awn');
    c.add(sph([x, -hd - 4.4, postH - 2.5 - sw * 0.42], 0.38, 6), MA.gold, 'awn');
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
  const n = Math.max(2, Math.round((y1 - y0) / 4.2)), step = (y1 - y0) / n;
  const out = Math.sign(low[0] - top[0]) || 1;
  for (let k = 0; k < n; k++) {
    const v = Math.sin((k + 1) * 37.9 + low[0] * 3.1 + y0) * 43758.5453, rnd01 = v - Math.floor(v);
    const r = step * (0.42 + rnd01 * 0.2);
    c.add(sph([low[0] + out * 0.25, y0 + step * (k + 0.5), low[1] + depth * 0.3 - rnd01 * 0.7], r, 7, [0.62, 1, 0.55 + rnd01 * 0.35]), MA.roofSnow, 'rsnow');
  }
}

export function gifts(c) {
  const cols = [MA.redS, MA.green, MA.gblue, MA.burgundy, MA.gold, MA.cream];
  const ringGifts = [
    [-26, -16, 9.2, 0.3], [-10, -24, 11.0, -0.2], [10, -25, 10.0, 0.5],
    [26, -15, 10.6, 0.1], [29, 8, 8.6, 0.6], [14, 24, 9.4, -0.3],
    [-12, 24, 9.0, 0.4], [-28, 10, 8.8, -0.5], [-20, -30, 7.6, 0.2], [20, -29, 7.8, -0.4],
  ];
  ringGifts.forEach(([x, y, s, rot], k) => {
    const m = cols[k % cols.length];
    const rib = m === MA.cream || m === MA.gold ? MA.redS : (k % 2 === 0 ? MA.gold : MA.cream);
    const zc = s / 2, key = 'gift' + k;
    c.add(box([x, y, zc], [s, s, s], [0, 0, rot]), m, key);
    c.add(box([x, y, s - 0.2], [s + 1.0, s + 1.0, 1.7], [0, 0, rot]), m, key);
    c.add(box([x, y, zc + 0.2], [s + 1.15, 1.3, s + 0.6], [0, 0, rot]), rib, key);
    c.add(box([x, y, zc + 0.2], [1.3, s + 1.15, s + 0.6], [0, 0, rot]), rib, key);
    for (const d of [-1, 1]) {
      c.add(sph([x + Math.cos(rot) * d * 1.9, y + Math.sin(rot) * d * 1.9, s + 1.9], 1.9, 9, [1, 0.55, 0.72], [0, -d * 0.45, rot]), rib, key);
      c.add(conebt([x, y, s + 1.2], [x + Math.cos(rot) * d * 3.6, y - 2.4, s + 0.9], 0.35, 0.8, 5), rib, key);
    }
    c.add(sph([x, y, s + 1.5], 0.95, 8), rib, key);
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
  const R1 = 10.0, R2 = 7.0, R3 = 5.4;
  const z1 = R1 * 0.86;
  const z2 = z1 + R1 * 0.74 + R2 * 0.62;
  const z3 = z2 + R2 * 0.72 + R3 * 0.68;

  c.add(sph([0, 0, z1], R1, 22, [1.04, 1.0, 0.90]), MA.snow, 'body');
  c.add(sph([0.3, 0, z2], R2, 20, [1.03, 0.98, 0.94]), MA.snow, 'body');
  c.add(sph([0, -0.3, z3], R3, 18, [1.02, 1, 0.97]), MA.snow, 'body');
  c.add(sph([0, 0, 0.8], R1 * 1.25, 16, [1.1, 1.1, 0.16]), MA.snow, 'body');

  // battered top hat, tipped back, with a sprig of holly
  const hz = z3 + R3 * 0.80;
  c.add(cyl([0, 0, hz], 5.8, 6.0, 0.8, 20, [-0.10, 0.14, 0]), MA.coal, 'hat');
  c.add(cyl([0.55, 0.35, hz + 4.2], 3.4, 4.1, 7.8, 18, [-0.10, 0.14, 0]), MA.coal, 'hat');
  c.add(cyl([0.2, 0.12, hz + 1.6], 3.65, 3.7, 1.7, 18, [-0.10, 0.14, 0]), MA.redS, 'hat');
  for (const [dx, dz, ry] of [[1.6, 2.2, 0.5], [3.4, 2.0, -0.5]]) c.add(sph([dx, -3.55, hz + dz], 1.2, 8, [1.25, 0.35, 0.55], [0, ry, 0]), MA.green, 'hat');
  for (const [dx, dz] of [[2.4, 1.7], [2.9, 2.5]]) c.add(sph([dx, -4.0, hz + dz], 0.55, 6), MA.redS, 'hat');

  c.add(conebt([0, -R3 * 0.9, z3 - 0.2], [-1.4, -R3 * 0.9 - 5.2, z3 - 0.8], 1.25, 0.12, 10), MA.carrot, 'nose');
  for (const sx of [-1, 1]) {
    c.add(sph([sx * 1.95, -R3 * 0.93, z3 + 1.4], 0.72, 8, [0.9, 0.7, 1.15]), MA.coal, 'face');
    c.add(sph([sx * 1.95 - 0.2, -R3 * 1.03, z3 + 1.75], 0.22, 6), MA.cream, 'face');
    c.add(sph([sx * 3.1, -R3 * 0.82, z3 - 0.5], 1.0, 8, [1.2, 0.5, 0.75]), MA.blush, 'body');
  }
  for (let k = 0; k < 7; k++) {
    const t = k / 6 - 0.5;
    c.add(sph([t * 5.0, -R3 * 0.9, z3 - 2.5 + t * t * 4.6], 0.4, 6), MA.coal, 'face');
  }

  // fat knitted scarf with a striped tail lifting in the wind
  const nz = z2 + R2 * 0.80;
  for (let k = 0; k < 18; k++) {
    const a = (k / 18) * Math.PI * 2;
    c.add(sph([Math.cos(a) * R2 * 0.74, Math.sin(a) * R2 * 0.74, nz + Math.sin(a * 2) * 0.35], 1.75, 8, [1, 1, 0.82]), k % 3 === 0 ? MA.cream : MA.redS, 'scarf');
  }
  const tail = [[-2.4, -R2 * 0.82, nz - 0.4], [-5.2, -R2 * 0.98, nz - 2.6], [-8.6, -R2 * 0.82, nz - 3.0], [-11.4, -R2 * 0.6, nz - 2.0]];
  for (let k = 0; k < tail.length - 1; k++) c.add(conebt(tail[k], tail[k + 1], 1.45, 1.5, 8), k === 1 ? MA.cream : MA.redS, 'scarf');
  for (const dz of [-1, 0, 1]) c.add(conebt(tail[3], [tail[3][0] - 1.8, tail[3][1], tail[3][2] + dz * 1.0], 0.4, 0.15, 5), MA.cream, 'scarf');

  for (let k = 0; k < 3; k++) c.add(sph([0.2, -R2 * 0.96, z2 + 1.4 - k * 2.6], 0.75, 8), MA.coal, 'btn');
  for (const sx of [-1, 1]) {
    c.add(conebt([sx * R2 * 0.82, 0, z2 + 1.0], [sx * (R2 + 6.2), -0.6, z2 + 4.4], 0.6, 0.4, 6), MA.wood, 'arm');
    // red mittens on the twig hands
    c.add(sph([sx * (R2 + 7.2), -0.6, z2 + 5.0], 1.7, 9, [1.1, 0.7, 1]), MA.redS, 'arm');
    c.add(sph([sx * (R2 + 6.6), -0.9, z2 + 6.3], 0.75, 7), MA.redS, 'arm');
    c.add(cyl([sx * (R2 + 6.0), -0.6, z2 + 4.2], 1.0, 1.0, 0.9, 8, [0, sx * 1.05, 0]), MA.cream, 'arm');
  }
  c.add(box([R2 + 7.2, -1.0, z2 + 1.4], [2.6, 2.6, 3.2]), MA.lamp, 'lantern');
  c.add(cyl([R2 + 7.2, -1.0, z2 + 3.5], 2.2, 0.3, 1.2, 8), MA.iron, 'lantern');
  c.add(box([R2 + 7.2, -1.0, z2 - 0.4], [3.0, 3.0, 0.6]), MA.iron, 'lantern');

  return { top: z3 + 9 };
}

/* ================= STREET PROPS ================= */
export function lamp(c) {
  c.add(cyl([0, 0, 0.9], 3.6, 3.0, 1.8, 10), MA.iron, 'lamp');
  c.add(sph([0, 0, 3.4], 2.3, 10, [1, 1, 1.25]), MA.iron, 'lamp');
  c.add(cyl([0, 0, 18.0], 1.15, 0.72, 29.0, 10), MA.iron, 'lamp');
  for (const z of [8.0, 30.4]) c.add(sph([0, 0, z], 1.55, 8, [1, 1, 0.55]), MA.gold, 'lamp');
  // curled iron brackets
  for (const s of [-1, 1]) {
    let prev = [s * 0.6, 0, 27.0];
    for (let k = 1; k <= 14; k++) {
      const t = k / 14, a = -1.6 + t * 5.6, rr = 3.3 * (1 - t * 0.68);
      const p = [s * (0.7 + 3.2 + Math.cos(a + 1.55) * -rr), 0, 29.6 + Math.sin(a) * rr];
      c.add(conebt(prev, p, 0.34, 0.3, 5), MA.iron, 'lamp');
      prev = p;
    }
  }
  c.add(cyl([0, 0, 33.6], 1.4, 2.6, 1.6, 8), MA.iron, 'lamp');
  c.add(cyl([0, 0, 37.8], 2.45, 3.55, 6.8, 6), MA.lamp, 'lantern');
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    c.add(conebt([Math.sin(a) * 2.5, Math.cos(a) * 2.5, 34.4], [Math.sin(a) * 3.62, Math.cos(a) * 3.62, 41.2], 0.3, 0.3, 4), MA.iron, 'lamp');
  }
  c.add(cyl([0, 0, 41.5], 4.5, 4.3, 0.7, 6), MA.iron, 'lamp');
  c.add(cyl([0, 0, 43.0], 4.1, 1.0, 2.6, 6), MA.iron, 'lamp');
  c.add(sph([0, 0, 46.0], 0.8, 8, [1, 1, 1.5]), MA.gold, 'lamp');
  c.add(snowDome(0, 0, 45.0, 42.3, 3.8, 1.3), MA.roofSnow, 'rsnow');
  addWreath(c, 0, -1.6, 22.5, 3.0, 'front', 'wreath');
  return { top: [0, 0, 36.5] };
}

export function barrel(c) {
  c.add(cyl([0, 0, 3.0], 4.5, 5.6, 6.0, 16), MA.wood, 'barrel');
  c.add(cyl([0, 0, 9.0], 5.6, 4.6, 6.0, 16), MA.wood, 'barrel');
  for (const [z, r] of [[1.4, 5.05], [4.8, 5.65], [7.6, 5.62], [10.8, 5.05]]) c.add(cyl([0, 0, z], r, r, 0.8, 16), MA.iron, 'barrel');
  c.add(snowDome(0, 0, 12.0, 11.9, 4.6, 2.0), MA.roofSnow, 'rsnow');
  for (const [x, y] of [[-1.6, 0.4], [1.5, 0.8], [0.1, -1.4]]) c.add(sph([x, y, 14.4], 1.5, 8), MA.orange, 'barrel');
  c.add(sph([0.3, 0, 15.9], 0.7, 6, [1.6, 0.7, 0.5]), MA.green, 'barrel');
}

export function bench(c) {
  for (const dy of [-1.7, 0, 1.7]) c.add(box([0, dy, 6.2], [20, 1.4, 1.0]), MA.wood, 'bench');
  for (const dz of [9.4, 11.8]) c.add(box([0, 2.6, dz], [20, 0.9, 1.7]), MA.wood, 'bench');
  for (const sx of [-1, 1]) {
    const x = sx * 9.4;
    c.add(conebt([x, -2.2, 0], [x, -1.4, 6.0], 0.55, 0.7, 6), MA.iron, 'bench');
    c.add(conebt([x, 3.6, 0], [x, 2.4, 6.0], 0.55, 0.7, 6), MA.iron, 'bench');
    c.add(conebt([x, 2.6, 5.6], [x, 3.2, 13.6], 0.65, 0.5, 6), MA.iron, 'bench');
    let prev = [x, 2.6, 9.6];
    for (let k = 1; k <= 8; k++) {
      const a = (k / 8) * Math.PI * 1.45;
      const p = [x, 2.6 - 4.4 * Math.sin(Math.min(a, 2.2)), 8.0 + 1.7 * Math.cos(a)];
      c.add(conebt(prev, p, 0.42, 0.42, 5), MA.iron, 'bench');
      prev = p;
    }
  }
  c.add(snowRidge([-9.0, -0.4, 6.8], [4.0, -0.4, 6.8], 2.2, 1.4), MA.roofSnow, 'rsnow');
  c.add(snowRidge([-10.0, 2.6, 12.75], [10.0, 2.6, 12.75], 0.8, 1.3), MA.roofSnow, 'rsnow');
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
let chaletCount = 0;
export function balconyChalet(c, o = {}) {
  const hw = (o.w ?? 38) / 2;
  const hd = (o.d ?? 34) / 2;
  const gi = o.gi ?? 4;
  const n = chaletCount++;
  const design = o.design ?? [0, 1, 2, 3, 4, 5, 1, 3, 0, 4, 2, 5][n % 12];
  const painted = cm(STUCCO[(n * 3 + 1) % STUCCO.length]);
  const shutter = cm(SHUTTER[n % SHUTTER.length]);
  const win = (face, at, u, z, w, h, opts = {}) =>
    windowOnWall(c, face, at, u, z, w, h, gi, { planter: false, shutters: true, shutterMat: shutter, arched: false, ...opts });
  // per design: ground storey height, eave height, roof rise, hip share, materials
  const spec = [
    { zS: 10.5, zE: 22.5, rise: 10.5, clip: 0, low: MA.plaster, up: MA.larch, roof: MA.shingleWood },
    { zS: 12, zE: 25, rise: 9.5, clip: 0, low: MA.plaster, up: MA.plaster, roof: MA.slate },
    { zS: 7.5, zE: 23, rise: 9, clip: 0, low: MA.stone, up: MA.timber, roof: MA.slate },
    { zS: 11, zE: 21.5, rise: 15, clip: 0.45, low: MA.stone, up: MA.larch, roof: MA.shingleWood },
    { zS: 11.5, zE: 24, rise: 14.5, clip: 0, low: painted, up: painted, roof: MA.terracotta },
    { zS: 10.5, zE: 22, rise: 12, clip: 1, low: MA.plaster, up: MA.woodd, roof: MA.shingleWood },
  ][design];
  const { zS, zE, rise, clip, low, up, roof } = spec;
  const zR = zE + rise;
  const hwu = hw + 0.5, hdu = hd + 0.5;

  c.add(box([0, 0, zS / 2], [hw * 2, hd * 2, zS]), low, 'base');
  c.add(box([0, 0, (zS + zE) / 2], [hwu * 2, hdu * 2, zE - zS]), up, 'wall');
  // the gable above the eaves; the painted Tyrolean house keeps a timber gable
  c.add(prism(gableWall(hwu, zE, zE, zR, rise, clip), -hdu, hdu), design === 1 ? MA.larch : up, 'gable');

  if (clip) hipRoof(c, hwu, hdu, zE, rise, 4.2, 3.6, clip, roof);
  else addGableRoof(c, 0, 0, hwu, hdu, zE, rise, roof, true, design === 4 ? 3.0 : 4.4, { snowGuard: true });
  if (!clip && design !== 4) {
    for (const sx of [-0.55, 0, 0.55]) c.add(box([sx * hw, 0, zE + (1 - Math.abs(sx)) * rise - 0.8], [1.5, hd * 2 + 7.6, 1.5]), MA.timber, 'beam');
    // bargeboards along the front verge
    for (const sx of [-1, 1]) c.add(conebt([0, -hdu - 3.9, zR - 0.4], [sx * (hwu + 4.2), -hdu - 3.9, zR - ((hwu + 4.2) / hwu) * rise - 0.4], 0.75, 0.75, 6), MA.woodd, 'beam');
  }

  // door
  c.add(box([0, -hd - 0.4, 5.2], [5.6, 1.0, 10.0]), design === 4 ? shutter : MA.woodd, 'door');
  c.add(sph([1.7, -hd - 1.1, 5.0], 0.55, 8), MA.gold, 'door');
  addWreath(c, 0, -hd - 1.2, 7.4, 1.9, 'front', 'wreath');

  const ground = zS > 9 ? 5.8 : 4.4;
  for (const sx of [-1, 1]) win('front', -hd, sx * hw * 0.56, ground, 4.4, zS > 9 ? 5.0 : 3.6, { arched: design === 4, shutters: design !== 2 });

  if (design === 0) {
    chaletBalcony(c, hw * 1.8, -hd, zS + 0.5, 'balusters');
    for (const sx of [-1, 1]) win('front', -hdu, sx * hw * 0.46, 16.5, 4.8, 5.6);
    win('front', -hdu, 0, zE + 3.4, 4.6, 4.6, { shutters: false });
  } else if (design === 1) {
    // Tyrolean: long flowered balcony, a second small one in the gable, ridge bell
    chaletBalcony(c, hw * 2.05, -hd, zS + 0.6, 'boards');
    for (const x of [-hw * 0.6, 0, hw * 0.6]) win('front', -hdu, x, 18.6, 4.0, 5.8, { shutters: x !== 0 });
    chaletBalcony(c, hw * 0.95, -hd - 0.3, zE - 0.2, 'balusters');
    for (const x of [-3.2, 3.2]) win('front', -hdu, x, zE + 3.6, 3.6, 4.2, { shutters: false });
    c.add(box([0, -hd * 0.45, zR + 3.2], [4.2, 4.2, 4.6]), MA.larch, 'bell');
    c.add(sph([0, -hd * 0.45 - 2.2, zR + 3.2], 1.0, 8), MA.gold, 'bell');
    c.add(conebt([0, -hd * 0.45, zR + 5.4], [0, -hd * 0.45, zR + 10.4], 3.9, 0.2, 8), MA.slate, 'bell');
    c.add(sph([0, -hd * 0.45, zR + 10.8], 0.6, 8), MA.gold, 'bell');
  } else if (design === 2) {
    // Valais log house: log ends at the corners and a ribbon of small windows
    for (let z = zS + 1; z < zE; z += 2.2) {
      for (const sy of [-1, 1]) c.add(conebt([-hwu - 1.6, sy * (hdu + 0.2), z], [hwu + 1.6, sy * (hdu + 0.2), z], 0.95, 0.95, 8), MA.timber, 'log');
      for (const sx of [-1, 1]) c.add(conebt([sx * (hwu + 0.2), -hdu - 1.6, z + 1.1], [sx * (hwu + 0.2), hdu + 1.6, z + 1.1], 0.95, 0.95, 8), MA.timber, 'log');
    }
    for (const x of [-hw * 0.64, -hw * 0.32, 0, hw * 0.32, hw * 0.64]) win('front', -hdu - 0.9, x, 14.6, 3.4, 4.4, { shutters: false });
    for (const x of [-3, 3]) win('front', -hdu - 0.9, x, 20.4, 3.6, 3.4, { shutters: false });
    for (const x of [-hw * 0.7, hw * 0.7]) c.add(box([x, -hd - 0.4, zS + 0.4], [2.6, 2.2, 1.0]), MA.stone, 'stilt');
  } else if (design === 3) {
    // half-hipped farmhouse with upright boarding
    for (let x = -hwu; x <= hwu + 0.1; x += hwu / 8) c.add(box([x, -hdu - 0.2, (zS + zE) / 2], [0.55, 0.45, zE - zS]), MA.woodd, 'batten');
    chaletBalcony(c, hw * 1.9, -hd, zS + 0.4, 'boards');
    for (const x of [-hw * 0.56, 0, hw * 0.56]) win('front', -hdu, x, 16.8, 4.2, 5.0);
    for (const x of [-3.4, 3.4]) win('front', -hdu, x, zE + 3.4, 3.8, 4.0, { shutters: false });
  } else if (design === 4) {
    // painted village house: arched windows, a bay over the door, flower boxes
    for (const sx of [-1, 1]) win('front', -hdu, sx * hw * 0.62, 17.6, 4.4, 6.0, { arched: true, planter: true });
    bayWindow(c, 0, -hd, 12.6, zE, painted, gi);
    c.add(box([0, 0, zS], [hw * 2 + 1.6, hd * 2 + 1.6, 0.8]), MA.cream, 'band');
    win('front', -hdu, 0, zE + 4.6, 3.8, 4.4, { arched: true, shutters: false });
  } else {
    // hipped mountain inn: balcony on posts and a shuttered upper floor
    chaletBalcony(c, hw * 2.05, -hd - 0.3, zS + 0.4, 'balusters');
    for (const x of [-hw * 0.9, -hw * 0.32, hw * 0.32, hw * 0.9]) c.add(box([x, -hd - 4.2, zS / 2], [1.2, 1.2, zS]), MA.timber, 'post');
    for (const x of [-hw * 0.6, 0, hw * 0.6]) win('front', -hdu, x, 17.0, 3.8, 5.4);
  }

  for (const sx of [-0.5, 0.5]) win('back', hd + 0.5, sx * hw, 16.4, 4.4, 5.2);
  for (const [face, wc] of [['left', -hwu], ['right', hwu]]) {
    for (const y of [-hd * 0.45, hd * 0.45]) win(face, design === 2 ? wc * 1.07 : wc, y, 16.0, 4.0, 4.8, { planter: design !== 2, shutters: design !== 2 });
  }
  // lamps along the front eave or balcony
  const lampZ = design === 4 ? zE - 0.6 : zS + 3.6;
  lightsAlong(c, Array.from({ length: 7 }, (_, k) => [-hw * 0.84 + (k * hw * 1.68) / 6, -hd - (design === 4 ? 1.6 : 5.0), lampZ]), 6);
  // stacked firewood under its own little roof
  if (design !== 4) {
    const sx = n % 2 ? 1 : -1;
    for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) c.add(conebt([sx * (hw + 0.2), -hd * 0.55 + k * hd * 0.18 + (r % 2) * 0.8, 1.0 + r * 1.55], [sx * (hw + 3.2), -hd * 0.55 + k * hd * 0.18 + (r % 2) * 0.8, 1.0 + r * 1.55], 0.85, 0.85, 7), MA.wood, 'logs');
    c.add(box([sx * (hw + 2.0), -hd * 0.0, 7.8], [3.8, hd * 1.35, 0.8], [0, sx * 0.25, 0]), MA.snowrim, 'rsnow');
  }

  const chim = addChimney(c, hw * (n % 2 ? -0.38 : 0.38), hd * 0.25, zE + 2, zR + 6.0, design === 4 ? MA.brick : MA.stone);
  return { chimney: chim };
}

const STUCCO = ['#d9a85c', '#8fa98e', '#c9786a', '#8ea6c4', '#e3d6b8', '#b98a9a'];
const SHUTTER = ['#2f6a48', '#8e2f2c', '#2c4f7c', '#6a4426', '#35706a'];

// front wall outline up to the roof, cut flat where the gable is hipped back
function gableWall(hw, base, zE, zR, rise, clip) {
  const foot = base === zE ? [[-hw, zE], [hw, zE]] : [[-hw, base], [hw, base], [hw, zE]];
  if (clip >= 1) return base === zE ? [[-hw, zE], [hw, zE], [hw * 0.02, zE + 0.2], [-hw * 0.02, zE + 0.2]] : [...foot, [-hw, zE]];
  const top = clip
    ? [[hw * clip, zR - clip * rise - 0.4], [-hw * clip, zR - clip * rise - 0.4]]
    : [[0, zR - 0.4]];
  return base === zE ? [...foot, ...top] : [...foot, ...top, [-hw, zE]];
}

/* Half-hipped (clip < 1) or fully hipped (clip = 1) roof, ridge along Y, with its blanket of snow */
function hipRoof(c, hw, hd, zE, rise, ovX, ovY, clip, mat) {
  const rx = hw + ovX, y1 = hd + ovY;
  const zR = zE + rise, drop = (rx / hw) * rise, zL = zR - drop;
  const xc = rx * clip, zc = zR - drop * clip;
  const ry = Math.max(2, y1 - (clip >= 1 ? rx * 0.8 : rx * clip * 0.85));
  const faces = (lift, k) => {
    const R = [0, -ry, zR + lift], Q = [0, ry, zR + lift];
    const tris = [];
    const quad = (a, b, cc, d) => tris.push(a, b, cc, a, cc, d);
    for (const sx of [-1, 1]) {
      const A = [sx * xc * k, -y1 * k, zc + lift], B = [sx * rx * k, -y1 * k, zL + lift + (1 - k) * drop];
      const C = [sx * rx * k, y1 * k, zL + lift + (1 - k) * drop], D = [sx * xc * k, y1 * k, zc + lift];
      const poly = clip >= 1 ? [R, B, C, Q] : [R, A, B, C, D, Q];
      for (let i = 1; i < poly.length - 1; i++) sx > 0 ? tris.push(poly[0], poly[i], poly[i + 1]) : tris.push(poly[0], poly[i + 1], poly[i]);
    }
    const z = clip >= 1 ? zL + lift + (1 - k) * drop : zc + lift;
    tris.push(R, [-xc * k, -y1 * k, z], [xc * k, -y1 * k, z]);
    tris.push(Q, [xc * k, y1 * k, z], [-xc * k, y1 * k, z]);
    return tris;
  };
  const solid = (tris) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(tris.flat(), 3));
    g.computeVertexNormals();
    return g;
  };
  const top = faces(0.7, 1), under = faces(-1.4, 1);
  c.add(solid(top), mat, 'roof');
  c.add(solid(under.flatMap((_, i) => (i % 3 ? [] : [under[i], under[i + 2], under[i + 1]]))), MA.woodd, 'roof');
  c.add(solid(faces(1.9, 0.9)), MA.roofSnow, 'rsnow');
  // fascia boards close the eaves
  for (const sx of [-1, 1]) c.add(box([sx * (rx - 0.2), 0, zL - 0.3], [0.7, y1 * 2, 2.2]), MA.woodd, 'roof');
  const ex = clip >= 1 ? rx : xc;
  for (const sy of [-1, 1]) c.add(box([0, sy * (y1 - 0.2), (clip >= 1 ? zL : zc) - 0.3], [ex * 2, 0.7, 2.0]), MA.woodd, 'roof');
  c.add(conebt([0, -ry, zR + 1.7], [0, ry, zR + 1.7], 1.3, 1.3, 8), MA.roofSnow, 'rsnow');
}

// a carved balcony across a front wall at y, floor at height z
function chaletBalcony(c, w, y, z, kind) {
  c.add(box([0, y - 2.4, z], [w, 4.4, 1.0]), MA.wood, 'balc');
  for (let x = -w / 2 + 1; x <= w / 2; x += w / 5) c.add(conebt([x, y - 3.8, z - 0.4], [x, y - 0.4, z - 2.6], 0.55, 0.55, 5), MA.timber, 'balc');
  if (kind === 'boards') {
    const count = Math.round(w / 1.9);
    for (let k = 0; k < count; k++) {
      const x = -w / 2 + (k + 0.5) * (w / count);
      c.add(box([x, y - 4.4, z + 2.4], [w / count - 0.35, 0.6, 3.8]), MA.wood, 'balc');
      c.add(box([x, y - 4.75, z + 2.6], [0.6, 0.2, 1.3], [0, 0.78, 0]), MA.woodd, 'balc');
    }
  } else {
    const count = Math.round(w / 1.7);
    for (let k = 0; k <= count; k++) c.add(box([-w / 2 + k * (w / count), y - 4.4, z + 2.2], [0.55, 0.55, 3.8]), MA.woodd, 'balc');
  }
  c.add(box([0, y - 4.4, z + 4.5], [w + 0.8, 1.1, 0.75]), MA.woodd, 'balc');
  c.add(box([0, y - 4.4, z + 5.15], [w + 0.6, 1.2, 0.6]), MA.snowrim, 'rsnow');
  for (const x of [-w * 0.36, 0, w * 0.36]) {
    for (let k = -2; k <= 2; k++) c.add(box([x + k * 1.1, y - 5.3, z + 3.9 + (k % 2) * 0.4], [1.25, 1.25, 1.25], [0.6, 0.6, k]), k % 2 ? MA.pine : MA.redS, 'plant');
  }
}

// an Erker: a shallow bay with its own little pointed roof
function bayWindow(c, x, y, z0, z1, wall, gi) {
  const zm = (z0 + z1) / 2, h = z1 - z0;
  c.add(box([x, y - 1.8, zm], [8.4, 3.6, h]), wall, 'bay');
  c.add(conebt([x, y - 0.2, z0 - 3.4], [x, y - 1.8, z0], 0.4, 4.6, 6), MA.timber, 'bay');
  c.add(box([x, y - 1.9, z0 + 0.4], [9.2, 4.2, 0.9]), MA.cream, 'bay');
  c.add(box([x, y - 1.9, z1 - 0.4], [9.2, 4.2, 0.9]), MA.cream, 'bay');
  windowOnWall(c, 'front', y - 3.6, x, zm, 5.0, Math.min(6.4, h - 4), gi, { planter: false, arched: false });
  c.add(conebt([x, y - 1.8, z1], [x, y - 1.0, z1 + 6.2], 6.0, 0.25, 8), MA.slate, 'bay');
  c.add(conebt([x, y - 1.55, z1 + 2.2], [x, y - 1.0, z1 + 6.6], 4.0, 0.2, 8), MA.roofSnow, 'rsnow');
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

/* Low garden lantern swinging from a shepherd's crook, with two candle jars in the snow at its foot */
export function crookLantern(c) {
  const bend = [[0, 0, 0], [0, 0, 17], [0.7, 0, 19.4], [2.4, 0, 20.5], [4.2, 0, 19.7], [4.8, 0, 18.2]];
  for (let i = 0; i < bend.length - 1; i++) c.add(conebt(bend[i], bend[i + 1], 0.5 - i * 0.05, 0.45 - i * 0.05, 8), MA.iron, 'lamp');
  c.add(cyl([4.8, 0, 17.2], 2.3, 0.35, 1.5, 8), MA.iron, 'cap');
  c.add(snowDome(4.8, 0, 18.4, 17.0, 2.1, 0.6), MA.roofSnow, 'rsnow');
  c.add(box([4.8, 0, 14.6], [2.5, 2.5, 3.8]), MA.lamp, 'lantern');
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) c.add(box([4.8 + sx * 1.35, sy * 1.35, 14.6], [0.35, 0.35, 4]), MA.iron, 'lamp');
  c.add(box([4.8, 0, 12.4], [3.3, 3.3, 0.6]), MA.iron, 'lamp');
  c.add(sph([0, 0, 0.2], 3, 12, [1.2, 1, 0.35]), MA.snow, 'rsnow');
  for (const [x, y, h] of [[5.4, -3.2, 2.6], [8.2, -1.6, 2.0]]) {
    c.add(cyl([x, y, h / 2], 0.95, 0.95, h, 10), MA.candle, 'lantern');
    c.add(cyl([x, y, h + 0.15], 1.1, 1.1, 0.35, 10), MA.iron, 'lamp');
  }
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
