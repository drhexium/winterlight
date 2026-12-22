import * as THREE from 'three';
import { box, sph, cyl, conebt, star3D } from './core.js';
import { MA } from './models.js';

/* Every evergreen is grown the same way: drooping boughs wound around a trunk,
 * each a fan of needled twigs with its own load of snow resting on top.
 * Local units, Z up. `shade` runs from the dark heart of the tree to its lit tips. */

const { sin, cos, PI, max, min, hypot } = Math;
const mix = (a, b, t) => a + (b - a) * t;
const seeded = (k) => () => { k = (k * 16807) % 2147483647; return k / 2147483647; };
const unit = (x, y, z) => { const n = hypot(x, y, z) || 1; return [x / n, y / n, z / n]; };

class Skin {
  constructor() { this.p = []; this.n = []; this.s = []; this.x = []; }
  v(p, n, s = 0) { this.p.push(...p); this.n.push(...n); this.s.push(s); return this.s.length - 1; }
  tri(a, b, c) { this.x.push(a, b, c); }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('shade', new THREE.Float32BufferAttribute(this.s, 1));
    g.setIndex(this.x);
    return g;
  }
}

/* One bough. q: angle, len, wide, z, rise, droop, lift, bend, teeth, tone, load */
function bough(leaf, snow, q, rs) {
  const { a, len, wide, teeth, tone } = q;
  const d = [cos(a), sin(a)], e = [-sin(a), cos(a)];
  const cx = q.cx ?? 0, cy = q.cy ?? 0;
  const zAt = (u) => q.z + len * (q.rise * u - q.droop * u * u + q.lift * u ** 4);
  const at = (u, w, dz) => {
    const o = u * len, b = q.bend * len * u * u + w;
    return [cx + d[0] * o + e[0] * b, cy + d[1] * o + e[1] * b, zAt(u) + dz];
  };
  const half = (u) => wide * min(1, 0.22 + u * 2.5) * max(0, 1 - u) ** 0.62 * 1.24;
  const hang = q.hang ?? 0.42;
  const nrm = (w, out, up) => unit(d[0] * out + e[0] * w, d[1] * out + e[1] * w, up);

  // needles: twigs swept forward along both sides of the stem
  const spine = [];
  for (let j = 0; j <= teeth; j++) {
    const u = j / teeth;
    spine.push(leaf.v(at(u, 0, 0), nrm(0, 0.35, 1), tone * mix(0.2, 0.95, u)));
  }
  for (const s of [-1, 1]) {
    let notch = leaf.v(at(0, half(0) * 0.5 * s, 0), nrm(s * 0.5, 0.2, 0.6), tone * 0.12);
    for (let j = 0; j < teeth; j++) {
      const u0 = j / teeth, u1 = (j + 1) / teeth;
      const w = half(u0 + 0.4 / teeth) * (0.82 + rs() * 0.4);
      const tipU = min(1.02, u0 + (1.25 + rs() * 0.3) / teeth);
      const t = leaf.v(at(tipU, w * s, -w * hang * (0.75 + rs() * 0.5)), nrm(s * 0.75, 0.45, 0.5), tone * min(1, mix(0.55, 1.05, u1)));
      let next = spine[j + 1];
      if (j < teeth - 1) next = leaf.v(at(u1, half(u1) * 0.46 * s, -half(u1) * hang * 0.35), nrm(s * 0.55, 0.3, 0.75), tone * mix(0.2, 0.7, u1));
      const f = s > 0 ? (x, y, z) => leaf.tri(x, y, z) : (x, y, z) => leaf.tri(x, z, y);
      f(spine[j], t, notch);
      f(spine[j], next, t);
      if (next !== spine[j + 1]) f(spine[j], spine[j + 1], next);
      notch = next;
    }
  }

  // snow: a soft uneven loaf that thickens towards the bend and thins out at the tip
  if (!q.load) return at;
  const runs = q.load > 0.62 && rs() < 0.72 ? [[0.1, 0.94]] : [[0.14, 0.46 + rs() * 0.08], [0.58 + rs() * 0.05, 0.93]];
  for (const [ua, ub] of runs) {
    const K = max(2, Math.round((ub - ua) * q.lumps));
    let last = null;
    for (let k = 0; k <= K; k++) {
      const end = k === 0 || k === K, u = mix(ua, ub, k / K);
      const w = half(u) * (end ? 0.16 : 0.36 + rs() * 0.3) * mix(0.75, 1.1, q.load);
      const h = len * 0.075 * q.load * (end ? 0.35 : 0.8 + rs() * 0.55) + len * 0.012;
      const off = (rs() - 0.5) * w * 0.55, tilt = k === K ? 0.9 : k === 0 ? -0.5 : 0.12;
      const row = [
        snow.v(at(u, off - w, -w * hang * 0.8 + len * 0.01), nrm(-0.95, tilt, 0.42)),
        snow.v(at(u, off - w * 0.5, h * 0.72 - w * hang * 0.25), nrm(-0.42, tilt * 0.6, 0.9)),
        snow.v(at(u, off + w * 0.5, h * 0.72 - w * hang * 0.25), nrm(0.42, tilt * 0.6, 0.9)),
        snow.v(at(u, off + w, -w * hang * 0.8 + len * 0.01), nrm(0.95, tilt, 0.42)),
      ];
      if (q.plain) { row.splice(1, 2, snow.v(at(u, off, h), nrm(0, tilt * 0.6, 1))); }
      if (last) for (let i = 0; i < row.length - 1; i++) {
        snow.tri(last[i], row[i], row[i + 1]);
        snow.tri(last[i], row[i + 1], last[i + 1]);
      }
      last = row;
    }
  }
  return at;
}

/* o: H height, R lowest reach, base, boughs, teeth, seed, wide, env(f), snow 0..1, droop, rise, core, even */
export function conifer(o) {
  const rs = seeded((o.seed ?? 1) * 1777 + 53);
  const leaf = new Skin(), snow = new Skin(), tips = [];
  const H = o.H ?? 1, R = o.R, n = o.boughs, base = o.base * H, span = H * (o.top ?? 0.97) - base;
  const env = o.env ?? ((f) => (1 - f) ** 0.8 * 0.95 + 0.05);
  const sway = o.sway ?? (() => [0, 0]);
  const even = o.even ?? 0;

  // the dim heart of the crown, seen only through the gaps
  const ring = [0.02, 0.35, 0.7, 1].map((f) => {
    const z = base + f * span, r = R * env(f) * (o.core ?? 0.2) * (1 - 0.55 * f), [cx, cy] = sway(f);
    return Array.from({ length: 7 }, (_, i) => {
      const a = (i / 6) * 2 * PI;
      return leaf.v([cx + cos(a) * r, cy + sin(a) * r, z], unit(cos(a), sin(a), 0.35), 0.03);
    });
  });
  for (let k = 0; k < 3; k++) for (let i = 0; i < 6; i++) {
    leaf.tri(ring[k][i], ring[k][i + 1], ring[k + 1][i + 1]);
    leaf.tri(ring[k][i], ring[k + 1][i + 1], ring[k + 1][i]);
  }

  const whorl = o.whorl ?? 6, start = rs() * 6.28;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const w = (Math.floor(i / whorl) + 0.5) * whorl / n;
    const f = 1 - (1 - min(0.995, mix(t, w, 0.45) + (rs() - 0.5) * 0.014 * (1 - even))) ** (o.pack ?? 1.7);
    const a = start + i * 2.39996 + (rs() - 0.5) * 0.5;
    if (o.gap && f < 0.55 && rs() < o.gap) continue;
    const len = R * env(f) * mix(0.8 + rs() * 0.36, 0.95 + rs() * 0.09, even);
    const heavy = 0.8 + rs() * 0.4, [cx, cy] = sway(f);
    const q = {
      a, len, cx, cy, z: base + f * span,
      wide: len * o.wide * (1 + 0.7 * f * f), teeth: o.teeth,
      rise: mix(o.rise?.[0] ?? 0.02, o.rise?.[1] ?? 0.4, f), droop: mix(o.droop?.[0] ?? 0.62, o.droop?.[1] ?? 0.42, f) * heavy,
      lift: o.lift ?? 0.12, bend: (rs() - 0.5) * 0.28, hang: o.hang,
      tone: 0.82 + rs() * 0.24, lumps: o.lumps ?? 5, plain: o.plain,
      load: rs() < (o.bare ?? 0.1) ? 0 : (o.snow ?? 0.8) * (0.7 + rs() * 0.6) * (1 + 0.45 * f),
    };
    const at = bough(leaf, snow, q, rs);
    tips.push({ a, f, len, at, z: q.z });
  }
  // the leading shoot, with a few short sprigs and a cap of snow
  const [lx, ly] = sway(1), zt = base + span;
  for (let i = 0; i < (o.plain ? 3 : 5); i++) bough(leaf, snow, {
    a: i * 2.2 + start, cx: lx, cy: ly, z: zt - H * 0.008 * i, len: R * 0.17, wide: R * 0.06, teeth: 2, rise: 0.75, droop: 0.4, lift: 0.1,
    bend: 0, tone: 0.95, load: o.snow ? 0.5 : 0, lumps: 3, plain: true,
  }, rs);
  return { leaf: leaf.geo(), snow: snow.geo(), tips, lead: [lx, ly, zt], rs };
}

/* ---------------- town spruces and the great Christmas tree ---------------- */
export function pine(c, o = {}) {
  const H = o.H ?? 130, R = o.R ?? 34, seed = o.seed ?? 3;
  if (o.xmas) return greatTree(c, H, R, seed);
  const t = conifer({ H, R: R * 1.08, base: 0.12, boughs: 96, teeth: 5, seed, wide: 0.31, snow: 0.85 });
  c.add(conebt([0, 0, -H * 0.02], [0, 0, H * 0.95], R * 0.13, R * 0.02, 9), MA.woodd, 'trunk');
  c.add(t.leaf, seed % 2 ? MA.spruceA : MA.spruceDark, 'foliage');
  c.add(t.snow, MA.snowrim, 'rsnow');
  c.add(conebt([0, 0, H * 0.96], [0, 0, H * 1.03], R * 0.035, 0.05, 5), MA.spruceA, 'foliage');
  for (let k = 0; k < 9; k++) { // cones hang under the bough ends
    const b = t.tips[Math.floor(t.rs() * t.tips.length * 0.7)], p = b.at(0.8, 0, -1.7);
    c.add(sph(p, 0.95, 7, [1, 1, 1.9]), MA.wood, 'cone');
  }
  return { top: H };
}

function greatTree(c, H, R, seed) {
  const base = H * 0.09, span = H * 0.86, topz = base + H;
  const env = (f) => (1 - f) ** 0.86 * 0.93 + 0.07;
  const t = conifer({
    H, R, base: 0.1, top: 1.06, boughs: 270, teeth: 5, seed, wide: 0.27, even: 0.75, env, core: 0.42, whorl: 11, pack: 1.35,
    snow: 0.42, bare: 0.34, droop: [0.46, 0.4], rise: [0.06, 0.4], lift: 0.16,
  });
  c.add(cyl([0, 0, base * 0.65], R * 0.11, R * 0.17, base * 1.6, 12), MA.wood, 'trunk');
  c.add(t.leaf, MA.xmasTree, 'foliage');
  c.add(t.snow, MA.snowrim, 'rsnow');
  c.add(conebt([0, 0, H * 1.02], [0, 0, topz], 2.2, 0.9, 7), MA.xmasTree, 'foliage');
  const { rs, tips } = t;
  const zs = H * 0.1, zSpan = H * 0.96;
  // the outline of the boughs' ends at height f, where everything is hung
  const hem = (f, k = 1) => [R * env(f) * k, zs + f * zSpan - R * env(f) * mix(0.24, 0.0, f)];

  // a string of gold beads, and a red ribbon winding the other way
  for (const [turns, red, phase, k] of [[5.2, false, 0, 0.93], [-3.4, true, 2.1, 0.95]]) {
    const n = red ? 150 : 210;
    let last = null;
    for (let i = 0; i <= n; i++) {
      const f = 0.03 + (i / n) * 0.88, a = f * PI * 2 * turns + phase;
      const [r, z] = hem(f, k);
      const p = [cos(a) * r, sin(a) * r, z + 1.4 - Math.abs(sin(a * 4)) * 1.9];
      if (red) { if (last) c.add(conebt(last, p, 0.62, 0.62, 5), MA.redS, 'garland'); last = p; }
      else c.add(sph(p, 0.68, 6), i % 4 === 0 ? MA.gold2 : MA.gold1, 'garland');
    }
  }

  // glass baubles hang from the bough ends, larger ones lower down
  const cols = [MA.redS, MA.gstar, MA.gblue, MA.redS, MA.cream, MA.gpur];
  for (let k = 0; k < 64; k++) {
    const b = tips[Math.floor(mix(0.07, 0.96, (k + rs()) / 64) * tips.length)];
    const r = mix(2.5, 1.5, b.f), p = b.at(0.9, 0, -r * 1.1);
    c.add(sph(p, r, 12), cols[k % cols.length], 'bauble');
    c.add(cyl([p[0], p[1], p[2] + r], r * 0.3, r * 0.3, 0.8, 7), MA.gold, 'bauble');
  }
  // candles stand on the boughs
  for (let k = 0; k < 84; k++) {
    const b = tips[Math.floor(rs() * tips.length * 0.97)], q = b.at(0.62 + rs() * 0.28, (rs() - 0.5) * b.len * 0.2, 1.1);
    c.add(box([q[0], q[1], q[2]], [0.6, 0.6, 1.9]), k % 2 ? MA.cream : MA.redS, 'bulbs');
    c.add(sph([q[0], q[1], q[2] + 1.7], 0.8, 7, [0.85, 0.85, 1.5]), k % 3 ? MA.gold1 : MA.gold2, 'bulbs');
  }
  for (let k = 0; k < 12; k++) {
    const f = 0.1 + (k / 12) * 0.7, a = k * 2.39996, [r, z] = hem(f, 1);
    const x = cos(a) * r, y = sin(a) * r;
    for (const s of [-1, 1]) c.add(sph([x - sin(a) * s * 1.9, y + cos(a) * s * 1.9, z + 0.4], 1.45, 7, [1, 1, 0.75]), MA.redS, 'bow');
    c.add(sph([x * 1.03, y * 1.03, z], 0.95, 7), MA.gold1, 'bow');
    for (const s of [-1, 1]) c.add(conebt([x, y, z], [x - sin(a) * s * 2.2, y + cos(a) * s * 2.2, z - 4.2], 0.3, 0.9, 5), MA.redS, 'bow');
  }

  c.add(cyl([0, 0, topz + 1.5], 0.9, 0.9, 4.0, 10), MA.gold1, 'star');
  c.add(star3D(0, 0, topz + 9.5, 11.6, 4.6, 3.6), MA.gstar, 'star');
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * PI * 2 + PI / 2 + PI / 10;
    c.add(conebt([cos(a) * 8, 0, topz + 9.5 + sin(a) * 8], [cos(a) * 14.5, 0, topz + 9.5 + sin(a) * 14.5], 0.45, 0.05, 5), MA.gold2, 'star');
  }
  return { top: topz, starZ: topz + 9 };
}

/* ---------------- forest trees, unit height, for instancing ----------------
 * 0 slender Norway spruce · 1 heavy snow-laden fir · 2 old stone pine · 3 young tree · 4 second old spruce
 * detail 2 = close, 1 = middle distance, 0 = far hillsides */
const KINDS = [
  { R: 0.225, base: 0.13, boughs: [34, 52, 88], wide: 0.33, snow: 0.72, droop: [0.85, 0.5], rise: [0.02, 0.42], bare: 0.16, mat: 'spruceDark', trunk: 0.03 },
  { R: 0.295, base: 0.1, boughs: [32, 48, 82], wide: 0.35, snow: 1.05, droop: [0.66, 0.42], rise: [0.06, 0.42], bare: 0.05, mat: 'firBlue', trunk: 0.036 },
  { R: 0.3, base: 0.4, boughs: [16, 24, 38], wide: 0.42, snow: 0.85, droop: [0.3, 0.3], rise: [0.2, 0.75], bare: 0.12, mat: 'pineOlive', trunk: 0.036, gap: 0.16, core: 0.26,
    env: (f) => 0.42 + 0.62 * sin(PI * min(1, 0.22 + f * 0.62)) - 0.42 * f * f, sway: (f) => [0.03 * sin(f * 3.4), 0.022 * sin(f * 2.4 + 1) - 0.018] },
  { R: 0.33, base: 0.05, boughs: [26, 34, 52], wide: 0.36, snow: 0.8, droop: [0.36, 0.3], rise: [0.12, 0.62], bare: 0.14, mat: 'spruceC', trunk: 0.03 },
  { R: 0.25, base: 0.16, boughs: [34, 52, 88], wide: 0.34, snow: 0.88, droop: [0.95, 0.5], rise: [0.1, 0.44], bare: 0.1, mat: 'spruceA', trunk: 0.036, gap: 0.1 },
];

export function buildSpruceGeometry(BClass, variant = 0, detail = 2) {
  const k = KINDS[variant], b = new BClass();
  const t = conifer({ ...k, H: 1, seed: variant + 1, boughs: k.boughs[detail], teeth: [2, 3, 5][detail], lumps: [2, 3, 7][detail], plain: detail < 2, core: k.core ?? [0.3, 0.22, 0.15][detail],
    wide: k.wide * [1.35, 1.16, 1][detail], bare: detail ? k.bare : k.bare * 0.5 });
  const bend = k.sway ?? (() => [0, 0]);
  const zb = k.base + (0.97 - k.base) * 0.5, m = bend(0.5), low = bend(0);
  b.add(conebt([low[0], low[1], -0.03], [m[0], m[1], zb], k.trunk, k.trunk * 0.55, detail ? 7 : 4), variant === 2 ? MA.wood : MA.woodd, 1);
  b.add(conebt([m[0], m[1], zb], [t.lead[0], t.lead[1], 0.96], k.trunk * 0.55, 0.004, 4), MA.woodd, 1);
  if (variant === 2 && detail) for (const q of t.tips.slice(0, 14)) { // limbs show below the open crown
    const p = q.at(0, 0, 0), r = q.at(0.55, 0, -0.008);
    b.add(conebt([p[0], p[1], p[2] - 0.03], r, 0.011, 0.004, 4), MA.wood, 1);
  }
  b.add(t.leaf, MA[k.mat], 1);
  b.add(t.snow, MA.snowrim, 1);
  if (detail) b.add(conebt([t.lead[0], t.lead[1], 0.95], [t.lead[0], t.lead[1], 1.03], 0.009, 0.001, 4), MA[k.mat], 1);
  return b.geometry();
}

/* ---------------- bare broadleaves ---------------- */
function branchTo(b, p0, p1, r0, r1, mat, seg = 3) { b.add(conebt(p0, p1, r0, r1, seg), mat, 1); }

/* A clump of silver birches: white stems, dark bands, fine hanging twigs with snow in the forks */
export function buildBirchGeometry(BClass, compact = false) {
  const b = new BClass(), rs = seeded(4211);
  const stems = [
    [[0, 0, -0.02], [0.03, -0.02, 0.48], [0.07, -0.04, 1.0], 0.026],
    [[-0.03, 0.02, -0.02], [-0.08, 0.06, 0.42], [-0.17, 0.12, 0.86], 0.021],
    [[0.02, 0.03, -0.02], [0.07, 0.09, 0.38], [0.15, 0.17, 0.78], 0.018],
  ];
  stems.forEach(([p0, p1, p2, r], s) => {
    const on = (t) => { const [a, c, u] = t < 0.5 ? [p0, p1, t * 2] : [p1, p2, t * 2 - 1]; return a.map((v, i) => mix(v, c[i], u)); };
    branchTo(b, p0, p1, r, r * 0.66, MA.birch, compact ? 5 : 7);
    branchTo(b, p1, p2, r * 0.66, r * 0.12, MA.birch, compact ? 4 : 6);
    if (!compact) for (const f of [0.1, 0.19, 0.31, 0.44]) b.add(cyl(on(f), r * (1.02 - f * 0.62), r * (1.02 - f * 0.6), 0.008 + rs() * 0.012, 7), MA.woodd, 1);
    const limbs = compact ? 7 : 11;
    for (let i = 0; i < limbs; i++) {
      const t = 0.34 + 0.6 * (i + rs() * 0.6) / limbs, a = i * 2.4 + s * 1.3 + rs() * 0.5, L = (0.24 - t * 0.13) * (0.8 + rs() * 0.5);
      const q = on(t), m = [q[0] + cos(a) * L * 0.55, q[1] + sin(a) * L * 0.55, q[2] + L * 0.72];
      const e = [q[0] + cos(a) * L * 1.15, q[1] + sin(a) * L * 1.15, q[2] + L * 0.92];
      branchTo(b, q, m, r * 0.3, r * 0.17, MA.birch, 4);
      branchTo(b, m, e, r * 0.17, 0.0012, MA.larchWinter);
      if (!compact || i % 2) b.add(sph([mix(q[0], m[0], 0.7), mix(q[1], m[1], 0.7), mix(q[2], m[2], 0.7) + r * 0.3], 0.014, 5, [1.7, 1.7, 0.7]), MA.snowrim, 1);
      for (let k = 0; k < (compact ? 2 : 4); k++) { // twigs arch out and hang
        const o = mix(0.1, 1, (k + 0.5) / 4), g = a + (k % 2 ? 0.9 : -0.9) + (rs() - 0.5) * 0.5, l = L * (0.35 + rs() * 0.3);
        const from = m.map((v, j) => mix(v, e[j], o)), over = [from[0] + cos(g) * l * 0.6, from[1] + sin(g) * l * 0.6, from[2] + l * 0.12];
        branchTo(b, from, over, 0.0028, 0.002, MA.larchWinter);
        branchTo(b, over, [over[0] + cos(g) * l * 0.25, over[1] + sin(g) * l * 0.25, over[2] - l * 0.6], 0.002, 0.0006, MA.larchWinter);
      }
    }
  });
  return b.geometry();
}

/* A winter larch: needles shed, golden twigs feathering its level boughs, light snow */
export function buildLarchGeometry(BClass, compact = false) {
  const b = new BClass();
  const t = conifer({ H: 1, R: 0.25, base: 0.2, boughs: compact ? 44 : 64, teeth: compact ? 3 : 6, seed: 9, wide: 0.24, core: 0.05,
    snow: 0.5, bare: 0.42, droop: [0.5, 0.3], rise: [0.14, 0.5], lift: 0.22, plain: true, lumps: 3, hang: 0.7, gap: 0.06 });
  b.add(conebt([0, 0, -0.02], [0, 0, 0.98], 0.024, 0.003, 7), MA.woodd, 1);
  if (!compact) for (const q of t.tips) b.add(conebt(q.at(0, 0, 0), q.at(0.75, 0, -0.004), 0.007, 0.002, 3), MA.woodd, 1);
  b.add(t.leaf, MA.larchWinter, 1);
  b.add(t.snow, MA.snowrim, 1);
  return b.geometry();
}
