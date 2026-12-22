/* What fills the rest of the room once the camera steps back: furniture, winter things and more lights.
 * Pieces are drawn facing +z in their own space and then set against a wall. */
import {
  PLAN, place, mix, seeded, noise, rbox, sheet, lathe, tube, ball, curve, smooth, clamp, vadd, norm,
  log, sprig, lightBulb, bow, pinecone, candle, lantern, giftUV, cushion,
} from './fireside-geo.js';

const { sin, cos, PI, max, min, abs, sqrt, floor } = Math, TAU = PI * 2;
const RED = [0.6, 0.045, 0.055], CREAM = [0.86, 0.79, 0.68], GREEN = [0.075, 0.21, 0.13], GOLD = [0.72, 0.5, 0.2], IRON = [0.12, 0.11, 0.1], OAK = [0.62, 0.42, 0.27], WALNUT = [0.44, 0.28, 0.17];

/* Everything of one piece shares a frame */
const frame = (R, pos, ry) => {
  const M = place(pos, [0, ry, 0]), e = M.elements, at = (c, r, s) => M.clone().multiply(place(c, r, s));
  return {
    M, at,
    world: (q) => [0, 1, 2].map((i) => e[i] * q[0] + e[4 + i] * q[1] + e[8 + i] * q[2] + e[12 + i]),
    turn: (d) => [0, 1, 2].map((i) => e[i] * d[0] + e[4 + i] * d[1] + e[8 + i] * d[2]),
    box: (bucket, c, s, tint, { r = 0.006, rot, step = 0.12, faces, seed = 1, ...o } = {}) => R.add(bucket, rbox(s, min(r, ...s.map((k) => k * 0.45)), step, faces, { lean: true, uvScale: 0.9, uvOff: [seed * 1.37, seed * 0.71], turn: s[1] > max(s[0], s[2]) * 1.2, ...o }), { m: at(c, rot), tint }),
    add: (bucket, g, tint, c = [0, 0, 0], rot, s, extra = {}) => R.add(bucket, g, { m: at(c, rot, s), tint, ...extra }),
  };
};

/* Boughs with lights along any line. path(t) -> point */
function garland(R, path, { n = 200, len = 0.12, lights = 20, berries = 8, cones = 0, seed = 5, power = 1, front = [0, 0, 1], thick = 0.02 }) {
  const rs = seeded(seed);
  for (let i = 0; i < n; i++) {
    const t = rs(), c = path(t), d = norm(vadd(path(min(1, t + 0.01)), path(max(0, t - 0.01)), -1)), s = rs() < 0.5 ? -1 : 1, a = rs() * TAU;
    sprig(R, 'needle', [c[0], c[1] + sin(a) * thick, c[2] + cos(a) * thick], [d[0] * s + (rs() - 0.5) * 1.1, d[1] * s + sin(a) * 0.8, d[2] * s + cos(a) * 0.8], len * (0.75 + rs() * 0.55), rs() * 6.3, 0.8 + rs() * 0.4);
  }
  for (let i = 0; i < lights; i++) { const c = path((i + 0.5) / lights), a = rs() * TAU; lightBulb(R, [c[0] + front[0] * 0.05 + cos(a) * 0.02, c[1] + sin(a) * 0.035, c[2] + front[2] * 0.05 + cos(a) * 0.02], 0, power, i % 7); }
  for (let i = 0; i < berries; i++) { const c = path(rs()); for (let k = 0; k < 3; k++) R.put('berry', { pos: [c[0] + front[0] * 0.055 + (rs() - 0.5) * 0.035, c[1] + (rs() - 0.5) * 0.05, c[2] + front[2] * 0.055 + (rs() - 0.5) * 0.035], r: 0.008, tint: [0.62, 0.03, 0.035] }); }
  for (let i = 0; i < cones; i++) { const c = path((i + 0.5) / cones); pinecone(R, place([c[0] + front[0] * 0.06, c[1], c[2] + front[2] * 0.06], [1.2, i, i * 0.7]), 0.062, i + seed); }
}
const wreath = (R, f, c, r, seed, lights = 18) => {
  const p = (t) => f.world([c[0] + cos(t * TAU) * r, c[1] + sin(t * TAU) * r, c[2]]);
  garland(R, p, { n: 300, len: 0.1, lights, berries: 9, seed, front: f.turn([0, 0, 1]), thick: 0.028 });
  bow(R, f.at([c[0], c[1] - r + 0.01, c[2] + 0.075]), 0.14, [0.58, 0.035, 0.05], 1.1);
};
const ring = (c, r, n = 32) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * TAU; return [c[0] + cos(a) * r, c[1], c[2] + sin(a) * r]; });

function door(R) {
  const { x0, x1, h } = PLAN.door, w = x1 - x0, f = frame(R, [(x0 + x1) / 2, 0, 0], 0), rs = seeded(61), trim = [0.5, 0.38, 0.28];
  for (const s of [-1, 1]) f.box('pine', [s * (w / 2 + 0.055), h / 2, 0.03], [0.13, h, 0.13], trim, { r: 0.02, seed: s + 3, step: 0.1 });
  f.box('pine', [0, h + 0.075, 0.035], [w + 0.34, 0.17, 0.15], trim, { r: 0.025, seed: 8, step: 0.1 });
  for (let i = 0; i < 6; i++) f.box('wood', [((i - 2.5) * w) / 6, h / 2 + 0.01, 0], [w / 6 - 0.004, h - 0.02, 0.05], [0.3, 0.46, 0.33].map((c) => c * (0.88 + rs() * 0.24)), { r: 0.007, seed: i * 3 + 2, step: 0.1 });
  for (const y of [0.32, 1.78]) { // forged strap hinges
    f.box('iron', [-0.1, y, 0.031], [w * 0.74, 0.045, 0.008], IRON, { r: 0.003 }); f.add('iron', ball(0.035, 10, [1, 1, 0.2]), IRON, [-0.1 + w * 0.37, y, 0.031]);
    for (let i = 0; i < 4; i++) f.add('iron', ball(0.01, 7, [1, 1, 0.6]), IRON, [-0.36 + i * 0.19, y, 0.037]);
  }
  f.box('iron', [w / 2 - 0.09, 1, 0.03], [0.05, 0.2, 0.01], IRON, { r: 0.004 });
  f.add('iron', tube(curve([[0, 0.07, 0], [0, 0.06, 0.045], [0, 0, 0.055], [0, -0.06, 0.045], [0, -0.07, 0]], 12), 0.009, 8), GOLD, [w / 2 - 0.09, 1, 0.033]);
  f.box('wood', [0, 0.012, 0.05], [w + 0.1, 0.03, 0.2], WALNUT);
  wreath(R, f, [0, 1.42, 0.085], 0.19, 301, 20);
  garland(R, (t) => { const u = t * 2 - 1; return f.world([u * (w / 2 + 0.16), h + 0.17 - 0.05 * (1 - (((abs(u) * 2) % 1) * 2 - 1) ** 2), 0.09]); }, { n: 170, lights: 16, berries: 6, cones: 3, seed: 302 });
  f.box('linen', [0, 0.008, 0.42], [0.78, 0.016, 0.46], [0.46, 0.33, 0.2], { r: 0.006, step: 0.1 });
}

function bookcase(R) {
  const w = 0.98, h = 2.18, d = 0.3, f = frame(R, [-3.68, 0, 0.23], 0), rs = seeded(91), t = [0.5, 0.33, 0.21];
  for (const s of [-1, 1]) f.box('wood', [s * (w / 2 - 0.018), h / 2, 0], [0.036, h, d], t, { seed: s + 5 });
  f.box('wood', [0, h / 2, -d / 2 + 0.012], [w - 0.06, h - 0.04, 0.016], [0.34, 0.22, 0.14], { faces: 'Z', seed: 4 });
  f.box('wood', [0, h + 0.02, 0.008], [w + 0.07, 0.045, d + 0.05], t, { r: 0.012, seed: 7 }); f.box('wood', [0, 0.05, 0.005], [w, 0.1, d + 0.01], t, { seed: 8 });
  const ys = [0.1, 0.5, 0.9, 1.29, 1.66]; for (const y of ys) f.box('wood', [0, y, 0.004], [w - 0.07, 0.028, d - 0.01], t, { r: 0.005, seed: y * 9 });
  const tones = [[0.55, 0.1, 0.08], [0.16, 0.26, 0.17], [0.12, 0.17, 0.3], [0.62, 0.42, 0.2], [0.5, 0.3, 0.18], [0.72, 0.64, 0.5], [0.36, 0.09, 0.13], [0.24, 0.17, 0.12]];
  const fill = (y, a, b) => { // books, some leaning
    let x = a;
    while (x < b - 0.02) {
      const bw = 0.02 + rs() * 0.028, bh = 0.2 + rs() * 0.085, bd = 0.15 + rs() * 0.05; if (x + bw > b) break;
      const c = tones[floor(rs() * 8)].map((k) => k * (0.85 + rs() * 0.5)), lean = rs() < 0.1 ? -0.13 : 0, p = [x + bw / 2 + (lean ? 0.016 : 0), y + 0.015 + bh / 2, 0.03 - (0.2 - bd) / 2];
      f.box('leather', p, [bw - 0.002, bh, bd], c, { r: 0.004, rot: [0, 0, lean], step: 0.3, faces: 'xXYZ' });
      if (rs() < 0.65) for (const e of [-0.32, 0.3]) f.box('satin', [p[0] + (lean ? e * bh * 0.13 : 0), p[1] + e * bh, p[2] + bd / 2 + 0.0004], [bw - 0.003, 0.006, 0.002], GOLD, { r: 0.0008, step: 0.3, faces: 'Z', rot: [0, 0, lean] });
      x += bw + (lean ? 0.035 : 0.001);
    }
  };
  const L = -w / 2 + 0.045, Q = w / 2 - 0.045;
  fill(ys[0], L, Q); fill(ys[1], L, L + 0.5); fill(ys[2], L + 0.3, Q); fill(ys[3], L, L + 0.36); fill(ys[4], L + 0.36, Q);
  // small things between them
  const P = (x, y, z) => f.world([x, y + 0.015, z]);
  lantern(R, ...P(0.28, ys[1], 0.03), 0.14, 0.23, 41);
  candle(R, ...P(-0.36, ys[2], 0.04), 0.036, 0.13, 42); candle(R, ...P(-0.27, ys[2], 0.07), 0.03, 0.08, 43);
  for (const [x, z, k] of [[-0.18, 0.05, 1], [-0.21, 0.09, 2]]) pinecone(R, f.at([x, ys[2] + 0.045, z], [0.3, k, 0.2]), 0.075, k + 200);
  gingerbread(R, f.at([0.17, ys[3] + 0.015, 0.02], [0, -0.15, 0], 0.86));
  nutcracker(R, f.at([-0.34, ys[4] + 0.015, 0.03], [0, 0.15, 0], 0.3)); nutcracker(R, f.at([-0.2, ys[4] + 0.015, 0.04], [0, -0.12, 0], 0.27), GREEN);
  garland(R, (u) => f.world([mix(-0.53, 0.53, u), h + 0.07 - 0.035 * sin(u * PI * 3) ** 2, 0.15]), { n: 230, lights: 20, berries: 9, cones: 4, seed: 303 });
}

/* One metre tall; scaled where it stands */
function nutcracker(R, m, coat = RED) {
  const A = (b, g, tint, c, r) => R.add(b, g, { m: m.clone().multiply(place(c, r)), tint }), black = [0.03, 0.027, 0.025];
  const cyl = (r0, r1, h, seg = 16) => lathe([[0.001, 0], [r0 * 0.94, 0], [r0, 0.008], [mix(r0, r1, 0.5), h / 2], [r1, h - 0.008], [r1 * 0.94, h], [0.001, h]], seg);
  A('ceramic', cyl(0.15, 0.14, 0.06, 20), [0.1, 0.2, 0.13], [0, 0, 0]);
  for (const s of [-1, 1]) {
    A('ceramic', cyl(0.047, 0.043, 0.15, 12), black, [s * 0.056, 0.06, 0]); A('ceramic', ball(0.05, 10, [0.9, 0.55, 1.5]), black, [s * 0.056, 0.085, 0.035]);
    A('ceramic', cyl(0.041, 0.05, 0.17, 12), CREAM, [s * 0.054, 0.21, 0]);
    A('ceramic', tube([[s * 0.125, 0.6, 0], [s * 0.155, 0.5, 0.005], [s * 0.15, 0.38, 0.03]], 0.03, 10), coat, [0, 0, 0]); A('ceramic', ball(0.032, 10), [0.8, 0.56, 0.42], [s * 0.15, 0.365, 0.035]);
    A('satin', lathe([[0.052, -0.02], [0.05, 0], [0.03, 0.018], [0.001, 0.02]], 14), GOLD, [s * 0.125, 0.615, 0]);
    A('ceramic', ball(0.011, 8), [0.02, 0.02, 0.025], [s * 0.031, 0.715, 0.078]); A('fleece', ball(0.03, 8, [0.6, 1.7, 0.9], 0.2, 3), [0.92, 0.9, 0.86], [s * 0.081, 0.7, -0.01]);
  }
  A('ceramic', lathe([[0.001, 0], [0.108, 0], [0.116, 0.02], [0.098, 0.1], [0.12, 0.23], [0.105, 0.26], [0.001, 0.265]], 20), coat, [0, 0.375, 0]);
  A('satin', lathe([[0.103, -0.018], [0.108, 0], [0.103, 0.018]], 20), [0.1, 0.08, 0.06], [0, 0.475, 0]); A('iron', rbox([0.04, 0.036, 0.01], 0.004, 0.1), GOLD, [0, 0.475, 0.107]);
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) A('iron', ball(0.0085, 7), GOLD, [s * 0.036, 0.52 + i * 0.036, 0.1 + i * 0.004]);
  A('ceramic', cyl(0.075, 0.08, 0.15), [0.82, 0.58, 0.44], [0, 0.63, 0]);
  A('fleece', ball(0.062, 12, [0.92, 1.15, 0.5], 0.12, 5), [0.92, 0.9, 0.86], [0, 0.625, 0.062]); A('ceramic', ball(0.014, 8, [0.9, 1.1, 1.3]), [0.8, 0.5, 0.38], [0, 0.697, 0.085]);
  for (const s of [-1, 1]) A('ceramic', tube(curve([[0, 0.678, 0.088], [s * 0.028, 0.676, 0.087], [s * 0.055, 0.692, 0.074]], 6), (t) => 0.009 * (1 - 0.75 * t), 6), [0.07, 0.045, 0.03], [0, 0, 0]);
  A('ceramic', lathe([[0.084, 0], [0.09, 0.01], [0.088, 0.11], [0.098, 0.2], [0.09, 0.215], [0.001, 0.22]], 20), [0.035, 0.03, 0.03], [0, 0.77, 0]); A('satin', lathe([[0.091, 0], [0.0935, 0.012], [0.091, 0.026]], 20), GOLD, [0, 0.782, 0]);
  A('fleece', ball(0.02, 8, [1, 1.9, 0.8], 0.2, 8), RED, [0, 0.955, 0.09]); A('iron', ball(0.017, 9, [1, 1, 0.5]), GOLD, [0, 0.9, 0.094]);
}

function gingerbread(R, m) {
  const w = 0.24, h = 0.15, d = 0.17, G = [0.5, 0.27, 0.12], W = [0.93, 0.9, 0.85], A = (b, g, tint, c = [0, 0, 0], r) => R.add(b, g, { m: m.clone().multiply(place(c, r)), tint });
  A('fleece', lathe([[0.2, 0], [0.19, 0.008], [0.001, 0.012]], 26), W); A('plain', rbox([w, h, d], 0.005, 0.05, undefined, { lean: true }), G, [0, h / 2 + 0.008, 0]);
  A('plain', sheet(4, 4, (u, v) => [mix(-w / 2, w / 2, u) * (1 - v), h + 0.008 + v * 0.115, d / 2]), G);
  for (const s of [-1, 1]) {
    A('plain', rbox([0.185, 0.013, d + 0.05], 0.004, 0.05, undefined, { lean: true }), [0.42, 0.21, 0.09], [s * 0.073, h + 0.064, 0], [0, 0, -s * 0.77]);
    A('ceramic', tube(Array.from({ length: 37 }, (_, i) => { const t = i / 36; return [s * mix(0.001, 0.142, t), h + 0.136 - t * 0.14 - 0.007 * abs(sin(t * 18)), d / 2 + 0.027]; }), 0.0062, 6), W);
    A('ceramic', tube(Array.from({ length: 31 }, (_, i) => { const t = i / 30; return [s * 0.142, h + 0.002 - 0.012 * abs(sin(t * 16)), mix(-1, 1, t) * (d / 2 + 0.025)]; }), 0.006, 6), W);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const t = 0.2 + j * 0.27; A('ceramic', ball(0.0085, 8, [1, 0.7, 1]), [RED, GREEN, [0.9, 0.6, 0.15], W][(i + j) % 4], [s * t * 0.142, h + 0.15 - t * 0.14, (i - 1.5) * 0.05]); }
    A('glow', sheet(1, 1, (u, v) => [s * 0.07 + (u - 0.5) * 0.038, 0.09 + (v - 0.5) * 0.044, d / 2 + 0.0025]), [1, 0.55, 0.2]);
    A('ceramic', tube([[-0.019, -0.022, 0], [0.019, -0.022, 0], [0.019, 0.022, 0], [-0.019, 0.022, 0], [-0.019, -0.022, 0]], 0.003, 5), W, [s * 0.07, 0.09, d / 2 + 0.003]);
    A('ceramic', lathe([[0.012, 0], [0.012, 0.04], [0.001, 0.042]], 8), RED, [s * 0.045, 0.008, d / 2 + 0.02]);
  }
  A('plain', rbox([0.052, 0.088, 0.008], 0.003, 0.05), [0.6, 0.1, 0.08], [0, 0.052, d / 2 + 0.002]); A('ceramic', ball(0.004, 6), GOLD, [0.016, 0.05, d / 2 + 0.008]);
  A('plain', rbox([0.035, 0.08, 0.035], 0.004, 0.05), G, [0.06, h + 0.12, -0.03]); A('ceramic', ball(0.024, 10, [1, 0.5, 1]), W, [0.06, h + 0.162, -0.03]);
}

function sideboard(R) {
  const f = frame(R, [PLAN.left + 0.29, 0, 2.2], PI / 2), w = 1.5, h = 0.86, d = 0.42, t = OAK;
  f.box('wood', [0, h / 2 + 0.03, 0], [w, h - 0.08, d], [0.5, 0.335, 0.215], { r: 0.012, step: 0.1, faces: 'xXYZ' }); f.box('table', [0, h, 0.01], [w + 0.08, 0.04, d + 0.05], t, { r: 0.012, step: 0.08 });
  for (const s of [-1, 1]) for (const z of [-1, 1]) f.add('wood', lathe([[0.02, 0], [0.034, 0.04], [0.026, 0.08]], 12), WALNUT, [s * (w / 2 - 0.05), 0, z * (d / 2 - 0.05)]);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 0.48;
    f.box('wood', [x, 0.72, d / 2 + 0.006], [0.44, 0.15, 0.022], t, { seed: i + 2 }); f.add('iron', ball(0.015, 10), GOLD, [x, 0.72, d / 2 + 0.032]);
    f.box('wood', [x, 0.37, d / 2 + 0.004], [0.44, 0.5, 0.016], t, { seed: i + 6 }); f.box('wood', [x, 0.37, d / 2 + 0.012], [0.3, 0.36, 0.018], [0.68, 0.47, 0.3], { r: 0.008, seed: i + 9 }); f.add('iron', ball(0.013, 10), GOLD, [x + (i === 2 ? -0.18 : 0.18), 0.42, d / 2 + 0.028]);
  }
  const T = h + 0.021, P = (x, z) => f.world([x, T, z]);
  f.box('linen', [0, T + 0.002, 0.012], [1.1, 0.004, 0.3], [0.62, 0.06, 0.06], { r: 0.0015, step: 0.08 });
  gingerbread(R, f.at([0.02, T + 0.004, 0.02], [0, 0.1, 0], 1.45));
  nutcracker(R, f.at([-0.62, T, 0.02], [0, 0.25, 0], 0.4)); nutcracker(R, f.at([0.64, T, 0.02], [0, -0.25, 0], 0.4), GREEN);
  candle(R, ...P(-0.42, 0.04), 0.037, 0.19, 51); candle(R, ...P(-0.33, 0.09), 0.033, 0.11, 52); candle(R, ...P(0.42, 0.05), 0.036, 0.15, 53);
  // snowshoes crossed on the wall
  const ash = [0.8, 0.56, 0.35], half = (y) => 0.135 * sqrt(max(0, 1 - ((y - 0.06) / 0.36) ** 2));
  for (const s of [-1, 1]) {
    const m = f.at([s * 0.02, 1.72, -0.12 + s * 0.012], [0, 0, s * 0.42]), add = (g, tint) => R.add('wood', g, { m, tint });
    add(tube(Array.from({ length: 41 }, (_, i) => { const a = -PI / 2 + 0.12 + (i / 40) * (TAU - 0.24); return [cos(a) * 0.135, 0.06 + sin(a) * 0.36, 0]; }), 0.0105, 8, { uvs: 2 }), ash);
    for (const e of [-1, 1]) add(tube([[e * 0.016, -0.295, 0], [e * 0.006, -0.42, 0], [e * 0.006, -0.52, 0]], 0.009, 7), ash);
    for (const y of [-0.08, 0.2]) add(tube([[-half(y), y, 0], [half(y), y, 0]], 0.009, 7), [0.7, 0.47, 0.29]);
    for (let i = 0; i < 13; i++) for (const e of [-1, 1]) { const y0 = -0.25 + i * 0.045, y1 = y0 + 0.1; R.add('linen', tube([[-e * half(y0), y0, 0.002 * e], [e * half(y1), y1, 0.002 * e]], 0.0026, 4, { caps: false }), { m, tint: [0.72, 0.58, 0.38] }); }
  }
  bow(R, f.at([0, 1.7, -0.07]), 0.17, [0.58, 0.035, 0.05], 1.2);
  const rs = seeded(217);
  for (let i = 0; i < 60; i++) sprig(R, 'needle', f.world([0, 1.72, -0.09]), f.turn([(i % 2 ? 1 : -1) * (0.6 + rs()), rs() - 0.75, 0.25 + rs() * 0.3]), 0.15 + rs() * 0.12, rs() * 6, 0.95);
}

function woodpile(R) {
  const f = frame(R, [PLAN.left + 0.31, 0, 4.75], PI / 2), rs = seeded(47), w = 1.36;
  for (const s of [-1, 1]) {
    for (const z of [-0.13, 0.13]) f.add('iron', tube(curve([[(s * w) / 2, 0.02, z], [(s * w) / 2, 0.6, z], [(s * w) / 2, 1.16, z], [s * (w / 2 + 0.05), 1.22, z]], 8), 0.013, 8), IRON);
    for (const y of [0.06, 1.1]) f.add('iron', tube([[(s * w) / 2, y, -0.13], [(s * w) / 2, y, 0.13]], 0.011, 7), IRON);
  }
  for (const z of [-0.13, 0.13]) f.add('iron', tube([[-w / 2, 0.07, z], [0, 0.07, z], [w / 2, 0.07, z]], 0.013, 8), IRON);
  f.box('plain', [0, 0.57, -0.1], [w - 0.06, 0.94, 0.02], [0.05, 0.035, 0.025], { faces: 'Z' });
  for (let j = 0; j < 9; j++) {
    const n = j % 2 ? 11 : 12;
    for (let i = 0; i < n; i++) { const r = 0.05 + rs() * 0.013, x = (i - (n - 1) / 2) * 0.109 + (rs() - 0.5) * 0.012, split = rs() < 0.5; log(R, { len: 0.36 + rs() * 0.05, r: split ? r * 1.12 : r, wedge: split ? 2.2 + rs() * 0.9 : 0, seed: 300 + j * 20 + i, seg: 11, step: 0.12, m: f.at([x, 0.135 + j * 0.104 + (rs() - 0.5) * 0.012, 0.02 + (rs() - 0.5) * 0.04], [rs() * 6, PI / 2, 0]) }); }
  }
  lantern(R, ...f.world([0.38, 1.075, 0.02]), 0.17, 0.29, 61);
  const c = [-0.25, 1.07, 0.02];
  f.add('basket', lathe([[0.001, 0], [0.12, 0], [0.13, 0.02], [0.155, 0.1], [0.162, 0.108], [0.15, 0.104], [0.12, 0.03], [0.001, 0.03]], 26, 3), [0.6, 0.4, 0.24], c);
  for (let i = 0; i < 13; i++) { const a = i * 2.4, q = 0.035 * sqrt(i); pinecone(R, f.at([c[0] + cos(a) * q, c[1] + 0.12 - q * 0.25, c[2] + sin(a) * q], [rs() * 2, rs() * 6, rs() * 2]), 0.075, i + 400); }
  wreath(R, f, [0, 1.98, -0.12], 0.23, 305, 22);
}

function skis(R) {
  const f = frame(R, [PLAN.left + 0.1, 0, 3.52], PI / 2);
  for (const [x, lean] of [[-0.07, 0.02], [0.07, -0.03]]) {
    const at = (u, v) => { const y = v * 1.95, tip = smooth(1.62, 1.95, y), w = 0.041 * (1 - 0.9 * smooth(1.8, 1.96, y) ** 2) * (1 - 0.12 * sin(v * PI)); return [(u * 2 - 1) * w, y - tip * 0.03, 0.02 + 0.16 * tip * tip + 0.05 * (1 - v)]; };
    for (const [o, flip] of [[0.009, false], [-0.009, true]]) R.add('table', sheet(4, 26, (u, v) => { const q = at(u, v); return [q[0], q[1], q[2] + o]; }, (u, v) => [v * 1.7, u * 0.09], flip), { m: f.at([x, 0, 0.06], [-0.05, 0, lean]), color: (P, q) => ((q[1] > 1.2 && q[1] < 1.3) || (q[1] > 1.34 && q[1] < 1.37) ? [0.62, 0.07, 0.06, 0] : [0.85, 0.58, 0.35, 0]) });
    f.box('leather', [x, 0.86, 0.125], [0.07, 0.09, 0.035], [0.3, 0.17, 0.1], { r: 0.012 });
  }
  for (const x of [-0.21, 0.22]) {
    f.add('table', tube([[x, 0.02, 0.15], [x * 0.95, 0.7, 0.11], [x * 0.9, 1.3, 0.06]], 0.0095, 8), [0.75, 0.52, 0.32]); f.add('leather', tube([[x * 0.9, 1.18, 0.068], [x * 0.9, 1.31, 0.06]], 0.015, 9), [0.35, 0.18, 0.1]);
    f.add('basket', tube(ring([x, 0.11, 0.145], 0.055, 20), 0.005, 6, { caps: false }), [0.6, 0.4, 0.24]);
  }
}

function lamp(R, x, z, power, ry) {
  const f = frame(R, [x, 0, z], ry), y = 1.5, brass = [0.5, 0.34, 0.15];
  f.add('iron', lathe([[0.001, 0], [0.15, 0], [0.15, 0.014], [0.05, 0.03], [0.02, 0.05], [0.013, 0.09]], 26), brass); f.add('iron', tube([[0, 0.06, 0], [0, 0.8, 0], [0, y + 0.06, 0]], 0.0115, 9), brass); f.add('iron', ball(0.024, 10), brass, [0, 0.82, 0]);
  f.add('shade', lathe([[0.215, 0], [0.212, 0.008], [0.19, 0.09], [0.168, 0.18], [0.146, 0.262], [0.144, 0.27]], 32, 1), [0.3, 0.215, 0.13], [0, y, 0], undefined, undefined, { heat: (P, q) => 0.62 + 0.38 * sin(clamp(q[1] / 0.27, 0, 1) * PI) });
  for (const [r, h] of [[0.216, 0.004], [0.146, 0.267]]) f.add('satin', tube(ring([0, y + h, 0], r), 0.005, 6, { caps: false }), [0.55, 0.38, 0.2]);
  R.lamps.push([...f.world([0, y + 0.14, 0]), power]);
}

export const clockAt = () => place([PLAN.right - 0.24, 0, 1.75], [0, -PI / 2, 0]);
function clock(R) {
  const f = frame(R, [PLAN.right - 0.24, 0, 1.75], -PI / 2), t = [0.46, 0.27, 0.16];
  f.box('wood', [0, 0.25, 0], [0.5, 0.5, 0.29], t, { r: 0.012 }); f.box('wood', [0, 0.27, 0.147], [0.34, 0.3, 0.016], [0.55, 0.33, 0.2], { r: 0.007 }); f.box('wood', [0, 0.04, 0.005], [0.55, 0.08, 0.32], t, { r: 0.012 }); f.box('wood', [0, 0.515, 0], [0.53, 0.035, 0.31], t, { r: 0.014 });
  for (const s of [-1, 1]) f.box('wood', [s * 0.17, 1, 0], [0.065, 0.95, 0.24], t, { seed: s + 4 });
  f.box('wood', [0, 1, -0.1], [0.34, 0.95, 0.02], [0.2, 0.12, 0.08], { faces: 'Z' }); for (const y of [0.56, 1.45]) f.box('wood', [0, y, 0], [0.3, 0.06, 0.238], t);
  for (const s of [-1, 1]) {
    f.add('iron', lathe([[0.001, 0], [0.026, 0], [0.028, 0.01], [0.028, 0.15], [0.026, 0.16], [0.001, 0.162]], 14), [0.85, 0.6, 0.26], [s * 0.075, s > 0 ? 0.98 : 1.1, -0.045]);
    f.add('iron', tube([[s * 0.075, 1.12, -0.045], [s * 0.075, 1.42, -0.045]], 0.002, 5), GOLD);
  }
  f.box('wood', [0, 1.5, 0], [0.5, 0.04, 0.3], t, { r: 0.014 }); f.box('wood', [0, 1.73, -0.01], [0.44, 0.43, 0.25], t, { r: 0.012 }); f.box('wood', [0, 1.965, 0], [0.5, 0.04, 0.3], t, { r: 0.014 });
  const arch = (u) => [-cos(u * PI) * 0.24, 1.98 + sin(u * PI) * 0.14];
  f.add('wood', sheet(24, 2, (u, v) => { const [x, y] = arch(u); return [x, mix(1.98, y, v), 0.12]; }, (u, v) => [u * 0.5, v * 0.15]), t); f.add('wood', sheet(24, 2, (u, v) => [...arch(u), mix(0.12, -0.12, v)], (u, v) => [u * 0.5, v * 0.25]), t);
  f.add('iron', ball(0.03, 12), GOLD, [0, 2.15, 0.09]);
  // the dial; its hands and the pendulum are moved by the page
  f.add('ceramic', lathe([[0.166, 0], [0.15, 0.004], [0.001, 0.004]], 40), [0.92, 0.86, 0.72], [0, 1.73, 0.118], [PI / 2, 0, 0]);
  f.add('iron', tube(ring([0, 0, 0], 0.17, 40), 0.009, 8, { caps: false }), GOLD, [0, 1.73, 0.122], [PI / 2, 0, 0]);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; f.box('plain', [sin(a) * 0.128, 1.73 + cos(a) * 0.128, 0.1235], [i % 3 ? 0.006 : 0.011, i % 3 ? 0.022 : 0.036, 0.002], [0.05, 0.035, 0.03], { rot: [0, 0, -a], r: 0.0008, faces: 'Z', turn: false }); }
  garland(R, (u) => f.world([mix(-0.27, 0.27, u), 2.03 + sin(u * PI) * 0.13, 0.11]), { n: 90, len: 0.09, lights: 10, berries: 5, seed: 307, front: f.turn([0, 0, 1]), thick: 0.012 });
}

function pegs(R) {
  const f = frame(R, [PLAN.right - 0.055, 0, 3.05], -PI / 2), rs = seeded(29);
  f.box('wood', [0, 1.78, 0.012], [1.36, 0.13, 0.035], OAK, { r: 0.01 }); f.box('wood', [0, 1.86, 0.075], [1.42, 0.026, 0.17], OAK, { r: 0.008 });
  for (let i = 0; i < 5; i++) f.add('wood', lathe([[0.012, 0], [0.011, 0.05], [0.02, 0.062], [0.016, 0.078], [0.001, 0.08]], 12), WALNUT, [(i - 2) * 0.27, 1.765, 0.028], [1.35, 0, 0]);
  const scarf = (x, tint, trim, long, k) => {
    for (const [l, z] of [[long * 0.82, 0.045], [long, 0.075]]) {
      f.add('cable', sheet(14, 28, (u, v) => { const w = mix(0.035, 0.088, smooth(0, 0.35, v)), a = u * 2 - 1; return [x + a * w + 0.012 * sin(v * 4 + k) * v, 1.79 - v * l, z + 0.018 * sin(a * 6 + k + v * 2) * mix(1, 0.55, v) - 0.012 * v]; }, (u, v) => [u * 0.2, v * l], true), tint, undefined, undefined, undefined, { color: (P, q) => { const v = (1.79 - q[1]) / l; return [...(v > 0.78 && floor(v * 46) % 2 ? trim : tint), 0]; } });
      for (let i = 0; i < 13; i++) { const px = x + (i / 6 - 1) * 0.085 + 0.012 * sin(4 + k); f.add('linen', tube([[px, 1.79 - l, z - 0.012], [px + (rs() - 0.5) * 0.012, 1.79 - l - 0.06, z - 0.014]], 0.004, 4), i % 2 ? tint : trim); }
    }
  };
  scarf(-0.54, [0.62, 0.07, 0.07], CREAM, 0.86, 1); scarf(0.27, [0.14, 0.3, 0.19], CREAM, 0.78, 2.4);
  // a Santa hat on the middle peg
  const fur = [0.95, 0.92, 0.86];
  f.add('linen', sheet(22, 14, (u, v) => { const a = -u * TAU, r = 0.105 * (1 - v) ** 0.8 + 0.012; return [-0.27 + cos(a) * r + 0.085 * v * v, 1.72 - v * 0.36, 0.085 + sin(a) * r * 0.62]; }, (u, v) => [u * 0.6, v * 0.36], true), [0.68, 0.05, 0.055]);
  f.add('fleece', sheet(26, 8, (u, v) => { const a = u * TAU, b = v * TAU, r = 0.108 + 0.026 * cos(b); return [cos(a) * r, sin(b) * 0.034, sin(a) * r * 0.68]; }, (u, v) => [u * 0.7, v * 0.2], true), fur, [-0.27, 1.72, 0.085]); f.add('fleece', ball(0.042, 14, [1, 1, 1], 0.1, 3), fur, [-0.182, 1.345, 0.085]);
  lantern(R, ...f.world([0, 1.874, 0.08]), 0.13, 0.22, 71); pinecone(R, f.at([0.36, 1.91, 0.08], [1.4, 0.5, 0]), 0.07, 72); pinecone(R, f.at([0.45, 1.908, 0.09], [1.5, 2, 0]), 0.065, 73);
  for (let i = 0; i < 40; i++) sprig(R, 'needle', f.world([mix(-0.62, 0.62, rs()), 1.885, 0.12]), f.turn([rs() < 0.5 ? -1 : 1, 0.15 + rs() * 0.25, 0.4]), 0.11, rs() * 6, 0.95);
  // a bench with boots below
  f.box('pine', [0, 0.44, 0.17], [1.3, 0.055, 0.32], [0.74, 0.58, 0.44], { r: 0.014 }); for (const s of [-1, 1]) f.box('pine', [s * 0.54, 0.21, 0.17], [0.06, 0.42, 0.28], [0.66, 0.5, 0.38], { r: 0.01 });
  cushion(R, 'plaid', f.at([-0.38, 0.62, 0.12], [-0.25, 0.1, 0.05]), 0.38, 0.38, 0.14, [1, 1, 1], 1.6);
  const boot = (x, z, ry) => {
    const m = f.at([x, 0, z], [0, ry, 0]), A = (b, g, tint, c = [0, 0, 0]) => R.add(b, g, { m: m.clone().multiply(place(c)), tint }), line = curve([[0, 0.31, -0.03], [0, 0.2, -0.03], [0, 0.1, -0.025], [0, 0.056, 0.015], [0, 0.05, 0.08], [0, 0.046, 0.14], [0, 0.044, 0.175]], 26);
    A('leather', tube(line, (t) => mix(0.056, 0.047, smooth(0, 0.6, t)) * (t > 0.9 ? sqrt(max(0.02, 1 - ((t - 0.9) / 0.1) ** 2)) : 1), 16, { up: [1, 0, 0] }), [0.32, 0.18, 0.1]); A('plain', rbox([0.094, 0.022, 0.27], 0.01, 0.05), [0.05, 0.04, 0.035], [0, 0.011, 0.055]);
    A('fleece', lathe([[0.05, 0], [0.068, 0.012], [0.072, 0.035], [0.064, 0.058], [0.05, 0.062]], 18), [0.9, 0.84, 0.74], [0, 0.275, -0.03]);
  };
  boot(-0.3, 0.2, 0.12); boot(-0.16, 0.2, -0.08); boot(0.18, 0.21, 0.06); boot(0.31, 0.19, -0.14);
}

function sled(R) {
  const f = frame(R, [PLAN.right - 0.13, 0.01, 4.55], -PI / 2), m = f.at([0, 0, 0.06], [-0.1, 0, 0.05]), A = (b, g, tint, c = [0, 0, 0], r) => R.add(b, g, { m: m.clone().multiply(place(c, r)), tint }), rs = seeded(97), e = m.elements;
  for (const s of [-1, 1]) {
    A('wood', tube(curve([[s * 0.19, 0, 0.02], [s * 0.19, 0.5, 0], [s * 0.19, 0.95, 0.02], [s * 0.19, 1.13, 0.1], [s * 0.19, 1.14, 0.2], [s * 0.19, 1.07, 0.24]], 26), 0.014, 9, { uvs: 2 }), [0.62, 0.1, 0.08]);
    for (const y of [0.2, 0.55, 0.88]) A('wood', tube([[s * 0.19, y, 0.01], [s * 0.17, y, 0.13]], 0.011, 7), OAK);
  }
  for (let i = 0; i < 5; i++) A('table', rbox([0.075, 0.96, 0.017], 0.006, 0.12, undefined, { lean: true, turn: true, uvOff: [i, i] }), [0.8, 0.55, 0.34], [(i - 2) * 0.088, 0.54, 0.145]);
  for (const y of [0.2, 0.88]) A('wood', rbox([0.42, 0.045, 0.02], 0.005, 0.1, undefined, { lean: true }), OAK, [0, y, 0.128]);
  A('linen', tube(curve([[-0.19, 1.09, 0.23], [-0.1, 0.86, 0.26], [0, 0.78, 0.25], [0.1, 0.86, 0.26], [0.19, 1.09, 0.23]], 24), 0.006, 6), [0.8, 0.68, 0.48]);
  bow(R, m.clone().multiply(place([0, 0.8, 0.17])), 0.16, [0.58, 0.035, 0.05], 1.1);
  for (let i = 0; i < 40; i++) { const v = [(rs() - 0.5) * 2.4, rs() * 1.6 - 1, 0.3]; sprig(R, 'needle', [0, 1, 2].map((k) => e[4 + k] * 0.8 + e[8 + k] * 0.165 + e[12 + k]), [0, 1, 2].map((k) => e[k] * v[0] + e[4 + k] * v[1] + e[8 + k] * v[2]), 0.13 + rs() * 0.08, rs() * 6, 0.95); }
}

function rocker(R) {
  const f = frame(R, [2.95, 0, 3.2], -2.32), t = [0.56, 0.35, 0.21], T = (p, r, seg = 9) => f.add('wood', tube(p, r, seg, { uvs: 2 }), t);
  for (const s of [-1, 1]) {
    T(curve([[s * 0.25, 0.12, -0.52], [s * 0.25, 0.035, -0.25], [s * 0.25, 0.018, 0], [s * 0.25, 0.04, 0.25], [s * 0.25, 0.11, 0.45]], 22), 0.019);
    T([[s * 0.25, 0.035, 0.2], [s * 0.255, 0.4, 0.23], [s * 0.26, 0.66, 0.23]], 0.018); T(curve([[s * 0.25, 0.04, -0.2], [s * 0.245, 0.42, -0.22], [s * 0.24, 0.8, -0.3], [s * 0.235, 1.12, -0.4]], 14), (q) => 0.02 - 0.004 * q);
    T(curve([[s * 0.243, 0.68, -0.27], [s * 0.27, 0.69, -0.05], [s * 0.275, 0.68, 0.18], [s * 0.27, 0.655, 0.28]], 14), 0.021); f.add('wood', ball(0.024, 10), t, [s * 0.235, 1.135, -0.405]);
    for (const z of [0, 0.12]) T([[s * 0.25, 0.42, z], [s * 0.27, 0.68, z]], 0.009, 7);
  }
  for (const [y, z] of [[0.2, 0.215], [0.24, -0.21]]) T([[-0.25, y, z], [0, y, z], [0.25, y, z]], 0.013);
  f.box('wood', [0, 0.41, 0], [0.53, 0.035, 0.5], t, { r: 0.014, step: 0.08 });
  for (const [y, z, h] of [[1.04, -0.375, 0.12], [0.55, -0.245, 0.05]]) f.box('wood', [0, y, z], [0.46, h, 0.022], t, { r: 0.008, rot: [-0.24, 0, 0] });
  for (let i = 0; i < 6; i++) { const x = (i - 2.5) * 0.068; T([[x, 0.55, -0.245], [x, 0.8, -0.3], [x, 1, -0.365]], 0.0085, 7); }
  f.add('plaid', rbox([0.47, 0.065, 0.44], 0.03, 0.05, undefined, { uvScale: 1.6, warp: (c, n) => c.map((v, i) => v + n[i] * 0.012 * (1 - (c[0] / 0.24) ** 2) * (1 - (c[2] / 0.22) ** 2)) }), [1, 1, 1], [0, 0.462, 0.01]);
  cushion(R, 'cable', f.at([0.02, 0.69, -0.17], [-0.26, 0, 0.06]), 0.36, 0.34, 0.13, [0.8, 0.72, 0.6]);
}

function sofa(R) {
  const f = frame(R, [0.25, 0, 4.36], PI), cloth = [0.2, 0.29, 0.21];
  const part = (c, s, r, puff = 0, rot) => f.add('linen', rbox(s, r, 0.07, undefined, { uvScale: 1, warp: (q, n) => { const h = s.map((k) => k / 2), a = (1 - (q[0] / h[0]) ** 2) * (1 - (q[1] / h[1]) ** 2), b = (1 - (q[0] / h[0]) ** 2) * (1 - (q[2] / h[2]) ** 2), k = puff * (abs(n[2]) * a + abs(n[1]) * b) + 0.005 * noise(q[0] * 7 + c[0] * 9, q[1] * 7, q[2] * 7); return q.map((v, i) => v + n[i] * k); } }), cloth, c, rot);
  part([0, 0.25, 0], [1.96, 0.22, 0.84], 0.05);
  for (const s of [-1, 1]) { part([s * 0.41, 0.42, 0.07], [0.8, 0.17, 0.7], 0.07, 0.025); part([s * 0.94, 0.4, 0.02], [0.22, 0.46, 0.88], 0.1, 0.01); part([s * 0.41, 0.63, -0.24], [0.8, 0.42, 0.18], 0.08, 0.03, [-0.16, 0, 0]); }
  part([0, 0.55, -0.36], [1.86, 0.6, 0.16], 0.075, 0.012, [-0.06, 0, 0]);
  for (const x of [-0.88, 0.88]) for (const z of [-0.34, 0.34]) f.add('wood', lathe([[0.02, 0], [0.03, 0.14], [0.001, 0.145]], 10), WALNUT, [x, 0, z]);
  // a plaid blanket hung over the back
  const line = curve([[0, 0.42, -0.16], [0, 0.7, -0.2], [0, 0.84, -0.255], [0, 0.886, -0.33], [0, 0.878, -0.41], [0, 0.8, -0.47], [0, 0.6, -0.472], [0, 0.4, -0.463]], 40), last = line.length - 1;
  const drape = (u, v, o = 0) => { const p = line[min(last, max(0, Math.round(v * last)))], hang = smooth(0.55, 1, v), a = u * 2 - 1; return [-0.42 + a * (0.36 + 0.012 * hang) + 0.02 * (v - 0.5), p[1] + 0.012 * noise(u * 5, v * 6, 2) + (v > 0.4 && v < 0.62 ? o : 0), p[2] - hang * (0.014 * sin(a * 9 + 1) + 0.016) - (v > 0.6 ? o : -o * 0.3)]; };
  for (const [o, flip] of [[0.004, false], [-0.004, true]]) f.add('plaid', sheet(30, last, (u, v) => drape(u, v, o), (u, v) => [u * 1.2, v * 1.84], flip), [1, 1, 1]);
  for (let i = 0; i <= 36; i++) { const q = drape(i / 36, 1); f.add('linen', tube([q, [q[0], q[1] - 0.06, q[2] - 0.003]], 0.0045, 4), i % 3 ? [0.6, 0.08, 0.08] : [0.12, 0.25, 0.16]); }
  cushion(R, 'cable', f.at([0.62, 0.77, -0.1], [-0.3, -0.12, 0.1]), 0.46, 0.46, 0.17, [0.84, 0.76, 0.64]); cushion(R, 'linen', f.at([0.3, 0.75, -0.08], [-0.32, 0.1, -0.12]), 0.42, 0.42, 0.16, [0.66, 0.07, 0.07]);
}

function chandelier(R) {
  const x = 0.2, z = 3.2, y = 2.5, r = 0.44, top = PLAN.top - 0.24, iron = (g, m) => R.add('iron', g, { m, tint: IRON });
  iron(tube(ring([x, y, z], r, 48), 0.016, 8, { caps: false })); iron(tube(ring([x, y - 0.02, z], r * 0.36, 30), 0.011, 8, { caps: false }));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + 0.4, c = cos(a), s = sin(a); iron(tube([[x, y - 0.02, z], [x + c * r, y, z + s * r]], 0.01, 7));
    for (let k = 0; k < 22; k++) { const t = (k + 0.5) / 22; iron(ball(0.011, 6, k % 2 ? [1.2, 2.2, 0.6] : [0.6, 2.2, 1.2]), place([x + c * r * (1 - t), mix(y + 0.02, top, t), z + s * r * (1 - t)], [0, -a, 0])); }
  }
  iron(ball(0.035, 12), place([x, y - 0.045, z])); iron(tube([[x, top - 0.02, z], [x, PLAN.top, z]], 0.01, 7));
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.2, p = [x + cos(a) * r, y + 0.03, z + sin(a) * r]; iron(lathe([[0.012, -0.03], [0.045, 0], [0.048, 0.008], [0.03, 0.004], [0.001, 0.004]], 14), place(p)); candle(R, p[0], p[1] + 0.004, p[2], 0.021, 0.095, 80 + i); }
  garland(R, (t) => [x + cos(t * TAU) * r, y - 0.012, z + sin(t * TAU) * r], { n: 330, len: 0.095, lights: 0, berries: 16, seed: 309, thick: 0.014 });
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.6, l = 0.06 + (i % 2) * 0.05, p = [x + cos(a) * r, y - l - 0.04, z + sin(a) * r]; R.put('bauble', { pos: p, r: 0.03, tint: i % 2 ? [0.95, 0.62, 0.2] : [0.8, 0.04, 0.05] }); R.add('satin', tube([[p[0], p[1] + 0.028, p[2]], [p[0], y, p[2]]], 0.002, 4), { tint: RED }); }
}

function floorThings(R) {
  const f = frame(R, [0, 0, 0], 0), rs = seeded(19);
  // knitted pouf
  f.add('cable', sheet(36, 18, (u, v) => { const a = -u * TAU, b = v * PI, q = 1 + 0.03 * sin(a * 12) * sin(b); return [cos(a) * sin(b) ** 0.72 * 0.29 * q, 0.17 - cos(b) * 0.17 * (1 - 0.12 * smooth(0.6, 1, v)), sin(a) * sin(b) ** 0.72 * 0.29 * q]; }, (u, v) => [u * 1.7, v * 0.62]), [0.62, 0.12, 0.1], [1.72, 0, 2.62]);
  // yarn basket
  const c = [-2.42, 0, 2.62]; f.add('basket', lathe([[0.001, 0], [0.15, 0], [0.165, 0.02], [0.2, 0.17], [0.207, 0.18], [0.19, 0.175], [0.15, 0.06], [0.001, 0.05]], 30, 3), [0.62, 0.42, 0.25], c);
  for (const [x, y, z, r, t] of [[-0.07, 0.17, 0.04, 0.085, RED], [0.08, 0.16, 0.05, 0.08, CREAM], [0.01, 0.17, -0.09, 0.082, [0.12, 0.3, 0.19]], [0, 0.25, 0.02, 0.07, [0.8, 0.58, 0.25]]]) {
    const at = [c[0] + x, y, c[2] + z]; f.add('linen', ball(r * 0.96, 14), t, at);
    for (let k = 0; k < 9; k++) {
      const ax = norm([rs() - 0.5, rs() - 0.5, rs() - 0.5]), u = norm([ax[1], -ax[0], 0]), w = [ax[1] * u[2] - ax[2] * u[1], ax[2] * u[0] - ax[0] * u[2], ax[0] * u[1] - ax[1] * u[0]];
      for (let e = -1; e <= 1; e++) { const o = e * 0.0085, q = sqrt(r * r - o * o); f.add('linen', tube(Array.from({ length: 21 }, (_, i) => { const a = (i / 20) * TAU; return [0, 1, 2].map((d) => (u[d] * cos(a) + w[d] * sin(a)) * q + ax[d] * o); }), 0.0042, 4, { caps: false }), t, at); }
    }
  }
  for (const s of [-1, 1]) { f.add('table', tube([[c[0] + s * 0.02, 0.2, c[2]], [c[0] + s * 0.17, 0.47, c[2] + 0.06]], 0.0045, 6), [0.85, 0.62, 0.4]); f.add('table', ball(0.011, 8), [0.6, 0.1, 0.08], [c[0] + s * 0.17, 0.473, c[2] + 0.06]); }
  // wooden train
  const PINE = [0.8, 0.56, 0.34], PAINT = [0.66, 0.09, 0.08];
  const car = (x, z, ry, fill) => {
    const m = place([x, 0.004, z], [0, ry, 0]), at = (p, r) => m.clone().multiply(place(p, r)), B = (s, p, t) => R.add('table', rbox(s, 0.006, 0.08, undefined, { lean: true }), { m: at(p), tint: t });
    B([0.25, 0.022, 0.12], [0, 0.05, 0], PINE);
    for (const e of [-0.08, 0.08]) for (const s of [-0.075, 0.06]) { R.add('table', lathe([[0.001, 0], [0.031, 0], [0.031, 0.016], [0.001, 0.016]], 16), { m: at([e, 0.031, s], [PI / 2, 0, 0]), tint: [0.62, 0.08, 0.07] }); R.add('iron', ball(0.008, 7), { m: at([e, 0.031, s + (s > 0 ? 0.017 : 0)]), tint: GOLD }); }
    fill(at, B);
  };
  car(2.42, 2.02, 0.06, (at, B) => {
    R.add('table', lathe([[0.001, 0], [0.046, 0], [0.05, 0.006], [0.05, 0.14], [0.046, 0.146], [0.001, 0.148]], 20), { m: at([-0.005, 0.115, 0], [0, 0, PI / 2]), tint: [0.16, 0.36, 0.22] });
    B([0.085, 0.13, 0.11], [0.065, 0.13, 0], PAINT); B([0.11, 0.016, 0.135], [0.065, 0.202, 0], PINE);
    R.add('table', lathe([[0.014, 0], [0.014, 0.05], [0.024, 0.07], [0.001, 0.071]], 14), { m: at([-0.115, 0.155, 0]), tint: PINE }); R.add('iron', ball(0.016, 10), { m: at([-0.055, 0.168, 0]), tint: GOLD });
  });
  car(2.73, 2.02, -0.06, (at, B) => { for (const s of [-1, 1]) B([0.24, 0.05, 0.014], [0, 0.086, s * 0.054], PAINT); for (let i = 0; i < 12; i++) R.put('bauble', { pos: [2.73 + (rs() - 0.5) * 0.17, 0.115 + rs() * 0.03, 2.02 + (rs() - 0.5) * 0.06], r: 0.021, tint: [[0.8, 0.04, 0.05], [0.95, 0.62, 0.2], [0.12, 0.26, 0.17]][i % 3] }); });
  car(3.04, 2.06, -0.2, (at) => { R.add('gift', giftUV(rbox([0.13, 0.1, 0.1], 0.003, 0.05), 1), { m: at([0, 0.112, 0]) }); R.add('satin', rbox([0.018, 0.103, 0.103], 0.001, 0.05), { m: at([0, 0.112, 0]), tint: RED }); bow(R, at([0, 0.17, 0], [-0.9, 0, 0]), 0.07, RED, 0.3); });
  for (const x of [2.575, 2.885]) R.add('iron', tube([[x - 0.04, 0.054, 2.02], [x + 0.04, 0.054, 2.025]], 0.004, 6), { tint: GOLD });
  // a sheepskin before the rocking chair
  f.add('fleece', sheet(34, 22, (u, v) => { const a = u * TAU, r = v * (1 + 0.16 * sin(a * 2 + 0.6) + 0.1 * noise(cos(a) * 2, sin(a) * 2, 4)); return [cos(a) * r * 0.46, 0.004 + 0.03 * sqrt(max(0, 1 - v * v)) * (1 + 0.7 * noise(cos(a) * r * 6, sin(a) * r * 6, 2)), sin(a) * r * 0.62]; }, (u, v) => [cos(u * TAU) * v * 0.5, sin(u * TAU) * v * 0.66]), [0.9, 0.85, 0.76], [2.5, 0, 2.9], [0, 0.7, 0]);
  // behind the sofa, for tall screens: a braided rug with the last gifts to wrap
  const braid = [RED, CREAM, [0.12, 0.27, 0.17], CREAM, [0.5, 0.12, 0.09], [0.62, 0.45, 0.25]], rug = [0.3, 0, 6.15];
  f.add('cable', sheet(56, 26, (u, v) => { const a = u * TAU, r = v * (1 + 0.006 * sin(a * 40)); return [cos(a) * r * 1.05, 0.004 + 0.014 * sqrt(max(0, 1 - v ** 8)) * (0.6 + 0.4 * abs(sin(v * PI * 13))), sin(a) * r * 0.78]; }, (u, v) => [u * 5, v * 0.9]), [1, 1, 1], rug, undefined, undefined, { color: (P, q) => [...braid[floor(min(12.9, Math.hypot(q[0] / 1.05, q[2] / 0.78) * 13)) % 6], 0] });
  const box = (x, y, z, s, ry, k, ribbon) => { const m = place([rug[0] + x, y + s[1] / 2, rug[2] + z], [0, ry, 0]), g = s.map((e) => e + 0.004); R.add('gift', giftUV(rbox(s, 0.004, 0.07), k), { m }); R.add('satin', rbox([0.03, g[1], g[2]], 0.002, 0.07), { m, tint: ribbon }); R.add('satin', rbox([g[0], g[1], 0.03], 0.002, 0.07), { m, tint: ribbon }); bow(R, m.clone().multiply(place([0, s[1] / 2 + 0.012, 0], [-0.9, 0, 0])), 0.13, ribbon, 0.4); };
  box(-0.36, 0.018, -0.1, [0.4, 0.24, 0.3], 0.3, 0, CREAM); box(-0.33, 0.258, -0.09, [0.24, 0.16, 0.2], -0.2, 1, RED); box(0.08, 0.018, 0.12, [0.28, 0.18, 0.24], -0.35, 2, [0.72, 0.5, 0.2]); box(0.42, 0.018, -0.2, [0.26, 0.3, 0.24], 0.5, 1, [0.1, 0.27, 0.16]);
  for (const [x, z, k] of [[0.35, 0.3, 1], [0.47, 0.24, 2], [-0.12, 0.42, 3]]) pinecone(R, place([rug[0] + x, 0.05, rug[2] + z], [1.3, k * 1.9, 0.2]), 0.08, k + 500);
  lantern(R, rug[0] - 0.62, 0.018, rug[2] + 0.28, 0.17, 0.3, 91);
  nutcracker(R, place([4.08, 0, 0.72], [0, -0.75, 0], 0.98)); lantern(R, 3.02, 0, 0.42, 0.2, 0.36, 90);
}

export function furnish(R) {
  bookcase(R); door(R); sideboard(R); skis(R); woodpile(R); clock(R); pegs(R); sled(R); rocker(R); sofa(R); chandelier(R); floorThings(R);
  lamp(R, 4.08, 2.22, 14, 0.4); lamp(R, -2.96, 0.64, 9, 1.1);
  R.lamps.push([1.6, 2.5, 8.8, 26], [-2.4, 2.4, 8.6, 17]); // the glow of the rest of the house, behind the viewer
  // boughs along two of the beams, and lights under the eaves
  const { left: L, right: Q, top: T } = PLAN;
  for (const [z, seed, n] of [[2.3, 311, 620], [5, 312, 480]]) garland(R, (t) => { const k = (t * 5) % 1; return [mix(L + 0.1, Q - 0.1, t), T - 0.255 - 0.6 * k * (1 - k), z + 0.1]; }, { n, len: 0.14, lights: 54, berries: 22, cones: 10, seed, thick: 0.025 });
  for (const [x, s] of [[L + 0.09, 1], [Q - 0.09, -1]]) {
    const path = (t) => { const k = (t * 9) % 1; return [x, T - 0.3 - 0.44 * k * (1 - k), mix(0.15, 8.6, t)]; };
    for (let i = 0; i < 64; i++) { const p = path((i + 0.5) / 64); lightBulb(R, [p[0] + s * 0.012, p[1], p[2]], 0, i % 2 ? 1.8 : 0, i % 7); }
    R.add('plain', tube(Array.from({ length: 109 }, (_, i) => path(min(0.9999, i / 108))), 0.0018, 4), { tint: [0.05, 0.08, 0.05] });
  }
}
