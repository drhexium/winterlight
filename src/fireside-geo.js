/* The fireside room, in metres, Y up. The back wall stands at z = 0 and the camera looks along -z.
 * Everything here is pure geometry, so fireside-bake.mjs can build the same room in Node
 * and trace the light of the fire, the candles and the window into it. */
import * as THREE from 'three';
import { furnish } from './fireside-decor.js';

const { sin, cos, PI, max, min, abs, hypot, floor, sqrt, round } = Math;
const TAU = PI * 2;
export const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => max(a, min(b, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const seeded = (k) => () => { k = (k * 16807) % 2147483647; return k / 2147483647; };

/* ---- repeatable noise ---- */
const hash3 = (x, y, z) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
export function noise(x, y, z) {
  const i = floor(x), j = floor(y), k = floor(z);
  let u = x - i, v = y - j, w = z - k;
  u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w);
  const g = (a, b, c) => hash3(i + a, j + b, k + c);
  return mix(
    mix(mix(g(0, 0, 0), g(1, 0, 0), u), mix(g(0, 1, 0), g(1, 1, 0), u), v),
    mix(mix(g(0, 0, 1), g(1, 0, 1), u), mix(g(0, 1, 1), g(1, 1, 1), u), v), w) - 0.5;
}
const fbm = (x, y, z) => noise(x, y, z) + 0.5 * noise(x * 2.1, y * 2.1, z * 2.1) + 0.25 * noise(x * 4.3, y * 4.3, z * 4.3);

/* ---- one growing mesh per material ---- */
class Bucket {
  constructor() { this.p = []; this.n = []; this.uv = []; this.c = []; this.x = []; }
  get count() { return this.p.length / 3; }
}
const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _nm = new THREE.Matrix3();

export class Room {
  constructor() { this.b = {}; this.inst = {}; this.lamps = []; this.proxy = []; }
  bucket(name) { return (this.b[name] ??= new Bucket()); }
  /* raw: {p:[[x,y,z]], uv:[[u,v]], x:[...], n?, c?} ; normals are smoothed across equal positions */
  add(name, g, { m = null, tint = [1, 1, 1], heat = 0, color = null } = {}) {
    const b = this.bucket(name), base = b.count;
    const P = m ? g.p.map((q) => _v.set(...q).applyMatrix4(m).toArray()) : g.p;
    let N;
    if (g.n) {
      if (m) { _nm.getNormalMatrix(m); N = g.n.map((q) => _n.set(...q).applyMatrix3(_nm).normalize().toArray()); } else N = g.n;
    } else N = weldNormals(P, g.x);
    for (let i = 0; i < P.length; i++) {
      b.p.push(...P[i]); b.n.push(...N[i]); b.uv.push(...(g.uv ? g.uv[i] : [0, 0]));
      const c = color ? color(P[i], g.p[i], i, N[i]) : null;
      b.c.push(...(c ?? tint), ...(c && c.length > 3 ? [] : [typeof heat === 'function' ? heat(P[i], g.p[i], i) : heat]));
    }
    for (const i of g.x) b.x.push(base + i);
  }
  put(name, item) { (this.inst[name] ??= []).push(item); }
}

function weldNormals(P, X) {
  const key = (q) => `${round(q[0] * 5e4)},${round(q[1] * 5e4)},${round(q[2] * 5e4)}`;
  const ids = new Map(), at = P.map((q) => { const k = key(q); let i = ids.get(k); if (i === undefined) ids.set(k, (i = ids.size)); return i; });
  const acc = new Float64Array(ids.size * 3);
  for (let i = 0; i < X.length; i += 3) {
    const a = P[X[i]], b = P[X[i + 1]], c = P[X[i + 2]];
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) acc[at[X[i + k]] * 3 + j] += n[j];
  }
  return at.map((i) => { const x = acc[i * 3], y = acc[i * 3 + 1], z = acc[i * 3 + 2], l = hypot(x, y, z) || 1; return [x / l, y / l, z / l]; });
}

export const place = (pos, rot = [0, 0, 0], s = 1) =>
  new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s));

/* ---- shapes ---- */
/* A box with softened edges, finely divided. Faces: any of 'xXyYzZ' (capital = positive side). */
export function rbox(size, r, step = 0.08, faces = 'xXyYzZ', { warp = null, uvScale = 1, uvOff = [0, 0], turn = false, lean = false } = {}) {
  const half = size.map((s) => s / 2);
  const cut = (h) => {
    const rr = min(r, h * 0.98), out = lean ? [-h, -h + rr] : [-h, -h + rr * 0.3, -h + rr], len = 2 * (h - rr), n = max(1, round(len / step));
    for (let i = 1; i < n; i++) out.push(-h + rr + (len * i) / n);
    if (lean) out.push(h - rr, h); else out.push(h - rr, h - rr * 0.3, h);
    return out.filter((v, i) => !i || v - out[i - 1] > 1e-6);
  };
  const p = [], uv = [], x = [], n = [];
  for (const f of faces) {
    const a = 'xyz'.indexOf(f.toLowerCase()), s = f === f.toLowerCase() ? -1 : 1, i1 = (a + 1) % 3, i2 = (a + 2) % 3;
    const U = cut(half[i1]), V = cut(half[i2]), base = p.length;
    for (const vv of V) for (const uu of U) {
      const q = [0, 0, 0]; q[a] = s * half[a]; q[i1] = uu; q[i2] = vv;
      const inner = q.map((c, k) => clamp(c, -half[k] + min(r, half[k]), half[k] - min(r, half[k])));
      const d = q.map((c, k) => c - inner[k]), l = hypot(...d) || 1, nn = d.map((c) => c / l);
      const w = inner.map((c, k) => c + nn[k] * min(r, half[k]));
      p.push(warp ? warp(w, nn) : w); n.push(nn);
      // u runs along the longest side so timber grain follows it
      let c0 = q[i1], c1 = q[i2];
      if (a === 1) { c0 = q[0]; c1 = q[2]; } else if (a === 0) { c0 = q[2]; c1 = q[1]; } else { c0 = q[0]; c1 = q[1]; }
      if (turn) [c0, c1] = [c1, c0];
      uv.push([c0 * uvScale + uvOff[0], c1 * uvScale + uvOff[1]]);
    }
    const w = U.length;
    for (let j = 0; j < V.length - 1; j++) for (let i = 0; i < w - 1; i++) {
      const k = base + j * w + i;
      if (s > 0) x.push(k, k + 1, k + w, k + 1, k + w + 1, k + w); else x.push(k, k + w, k + 1, k + 1, k + w, k + w + 1);
    }
  }
  return warp ? { p, uv, x } : { p, uv, x, n };
}

/* f(u,v) -> point; both 0..1 */
export function sheet(nu, nv, f, uvf = (u, v) => [u, v], flip = false) {
  const p = [], uv = [], x = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { p.push(f(i / nu, j / nv)); uv.push(uvf(i / nu, j / nv)); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const k = j * (nu + 1) + i, w = nu + 1;
    if (flip) x.push(k, k + w, k + 1, k + 1, k + w, k + w + 1); else x.push(k, k + 1, k + w, k + 1, k + w + 1, k + w);
  }
  return { p, uv, x };
}
/* profile [[radius, y]...] bottom to top */
export const lathe = (profile, seg = 24, uvs = 1, wob = null) => sheet(seg, profile.length - 1, (u, v) => {
  const [r, y] = profile[round(v * (profile.length - 1))], a = -u * TAU, k = wob ? wob(a, y) : 1;
  return [cos(a) * r * k, y, sin(a) * r * k];
}, (u, v) => { const [r, y] = profile[round(v * (profile.length - 1))]; return [u * TAU * max(r, 0.01) * uvs, y * uvs]; });

const vsub = (a, b) => a.map((c, i) => c - b[i]), vadd = (a, b, k = 1) => a.map((c, i) => c + b[i] * k);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = hypot(...a) || 1; return a.map((c) => c / l); };
/* swept tube through points; radius may be number or (t, angle)=>r */
export function tube(path, radius, seg = 8, { up = [0.13, 0.98, 0.11], caps = true, flat = 1, uvs = 1 } = {}) {
  const p = [], uv = [], x = []; let run = 0, N = null;
  path.forEach((c, j) => {
    const d = norm(vsub(path[min(j + 1, path.length - 1)], path[max(j - 1, 0)]));
    N = norm(N ? vsub(N, d.map((k) => k * (N[0] * d[0] + N[1] * d[1] + N[2] * d[2]))) : cross(d, abs(d[1]) > 0.95 ? [1, 0, 0] : up));
    const B = cross(d, N);
    if (j) run += hypot(...vsub(c, path[j - 1]));
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * TAU, r = typeof radius === 'function' ? radius(j / (path.length - 1), a) : radius;
      p.push(c.map((k, q) => k + (N[q] * cos(a) + B[q] * sin(a) * flat) * r)); uv.push([run * uvs, (i / seg) * TAU * max(0.004, r) * uvs]);
    }
  });
  const w = seg + 1;
  for (let j = 0; j < path.length - 1; j++) for (let i = 0; i < seg; i++) { const k = j * w + i; x.push(k, k + 1, k + w, k + 1, k + w + 1, k + w); }
  if (caps) for (const [j, s] of [[0, 1], [path.length - 1, 0]]) {
    const c = p.length; p.push([...path[j]]); uv.push([0, 0]);
    for (let i = 0; i < seg; i++) { const k = j * w + i; x.push(...(s ? [c, k + 1, k] : [c, k, k + 1])); }
  }
  return { p, uv, x };
}
export const ball = (r, seg = 12, sc = [1, 1, 1], lump = 0, seed = 0) => sheet(seg, round(seg * 0.7), (u, v) => {
  const a = -u * TAU, b = v * PI, d = [cos(a) * sin(b), -cos(b), sin(a) * sin(b)];
  const k = r * (1 + (lump ? lump * fbm(d[0] * 2 + seed, d[1] * 2 + seed * 0.7, d[2] * 2) * 2 : 0));
  return d.map((c, i) => c * k * sc[i]);
}, (u, v) => [u * TAU * r, v * PI * r]);

const curve = (pts, n) => new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))).getPoints(n).map((q) => q.toArray());

/* ---------------- the room plan ---------------- */
export const PLAN = {
  fire: { x: 0.42, half: 0.53, floor: 0.36, spring: 0.93, rise: 0.15, front: 0.56, back: 0.02 },
  hearth: 0.34, mantelY: 1.4, mantelTop: 1.57, mantelFront: 0.86,
  window: { x0: -2.42, x1: -0.86, y0: 0.88, y1: 2.42 },
  tree: { x: 2.2, z: 0.72, h: 2.12, r: 0.62 },
  left: -4.3, right: 4.4, top: 3.35, front: 9.2,
  door: { x0: 3.2, x1: 4.06, h: 2.04 }, beams: [0.95, 2.3, 3.65, 5, 6.35, 7.7],
};
const FX = PLAN.fire.x;
const archY = (x) => { // inner line of the fire opening
  const { half, spring, rise } = PLAN.fire, t = clamp(abs(x) / half, 0, 1);
  return spring + rise * (sqrt(max(0, 1 - t * t * 0.86)) - 0.374) / 0.626;
};

/* Fill a rectangle with fitted stones on a small grid. to(u,v,out) -> world point */
/* a mapping can mirror a shape; then its triangles must turn round */
function facing(g, to) {
  const o = to(0.1, 0.1, 0), [a, b, c] = [to(0.11, 0.1, 0), to(0.1, 0.11, 0), to(0.1, 0.1, 0.01)].map((q) => vsub(q, o)), k = cross(a, b);
  if (k[0] * c[0] + k[1] * c[1] + k[2] * c[2] < 0) for (let i = 0; i < g.x.length; i += 3) [g.x[i + 1], g.x[i + 2]] = [g.x[i + 2], g.x[i + 1]];
  return g;
}
function masonry(R, w, h, to, { cell = 0.062, seed = 7, blocked = null, depth = 0.045, tone = 1, big = [6, 3], bucket = 'stone', soot = null } = {}) {
  const rs = seeded(seed), nx = max(1, round(w / cell)), ny = max(1, round(h / cell)), cx = w / nx, cy = h / ny;
  const used = new Uint8Array(nx * ny);
  const open = (i, j) => i < nx && j < ny && !used[j * nx + i] && !(blocked && blocked((i + 0.5) * cx, (j + 0.5) * cy));
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    if (!open(i, j)) continue;
    let bw = 2 + floor(rs() * (big[0] - 1)), bh = 1 + floor(rs() ** 1.1 * big[1]);
    if (bh === 1) bw = max(bw, 3);
    let k = 0; while (k < bw && open(i + k, j)) k++;
    if (nx - i - k === 1 && open(i + k, j)) k++;
    bw = k;
    let q = 1; for (; q < bh; q++) { let ok = true; for (let e = 0; e < bw; e++) if (!open(i + e, j + q)) ok = false; if (!ok) break; }
    bh = q;
    for (let a = 0; a < bw; a++) for (let b = 0; b < bh; b++) used[(j + b) * nx + i + a] = 1;
    const x0 = i * cx, y0 = j * cy, W = bw * cx, H = bh * cy, gap = 0.0065, sd = rs() * 90, out = (rs() - 0.35) * 0.024;
    const cor = Array.from({ length: 4 }, () => [(rs() - 0.5) * 0.013, (rs() - 0.5) * 0.013]);
    const g = rbox([W - gap * 2, H - gap * 2, depth * 2], 0.017, 0.05, 'xXyYZ', {
      lean: true, uvScale: 1.35, uvOff: [rs() * 3, rs() * 3],
      warp: (c, n) => {
        const u = c[0] / W + 0.5, v = c[1] / H + 0.5;
        const o = [0, 1].map((e) => mix(mix(cor[0][e], cor[1][e], u), mix(cor[2][e], cor[3][e], u), v));
        const f = fbm(c[0] * 9 + sd, c[1] * 9, c[2] * 9 + sd * 0.3), s = 0.011;
        return [c[0] + o[0] + n[0] * f * s * 0.8, c[1] + o[1] + n[1] * f * s * 0.8, c[2] + n[2] * (f * s * 1.7 + out) - (c[2] < 0 ? depth * 0.5 : 0)];
      },
    });
    const t = (0.74 + rs() * 0.5) * tone, warm = rs();
    const tint = rs() < 0.12 ? [t * 1.02, t * 0.8, t * 0.62] : [t * mix(0.92, 1.08, warm), t * mix(0.94, 0.99, warm), t * mix(1.02, 0.85, warm)];
    g.p = g.p.map((c) => to(x0 + W / 2 + c[0], y0 + H / 2 + c[1], c[2])); facing(g, to);
    R.add(bucket, g, soot ? { color: (P) => { const k = soot(P); return [tint[0] * k, tint[1] * k, tint[2] * k, 0]; } } : { tint });
  }
}
const mortar = (R, nu, nv, f, flip = false, tint = [0.42, 0.39, 0.36]) => R.add('stone', sheet(nu, nv, f, (u, v) => [u * 3, v * 3], flip), { tint });

/* A round or split log lying along x. */
function log(R, { len, r, wedge = 0, seed = 1, m, char = 0, heat = null, seg = 18, step = 0.035, pale = [1, 0.86, 0.68] }) {
  const rs = seeded(seed * 977 + 13), k0 = rs() * 60, rows = max(step > 0.05 ? 4 : 8, round(len / step));
  const knots = Array.from({ length: 3 }, () => [rs() * len - len / 2, rs() * TAU, r * (0.14 + rs() * 0.2)]);
  const rad = (x, a) => {
    let q = r * (1 + 0.13 * fbm(x * 5 + k0, cos(a) * 1.2 + k0, sin(a) * 1.2) + 0.05 * noise(x * 22, a * 3.2, k0));
    q *= 1 + 0.045 * (x / len); // taper
    for (const [kx, ka, kh] of knots) { const da = Math.atan2(sin(a - ka), cos(a - ka)); q += kh * Math.exp(-((x - kx) ** 2 + (da * r) ** 2) / (r * r * 0.12)); }
    return q;
  };
  const bend = (x) => [r * 0.35 * sin(x * 3.4 / max(len, 0.1) + k0), r * 0.3 * sin(x * 2.7 / max(len, 0.1) + k0 * 2)];
  const ragged = (a, s) => s * (len / 2 + r * 0.16 * noise(cos(a) * 1.8 + k0, sin(a) * 1.8, s * 3));
  const at = (t, a, f = 1) => { const s = t * 2 - 1, x = s * len / 2 * (1 - (1 - f) * 0) + (abs(s) > 0.92 ? (ragged(a, sign(s)) - sign(s) * len / 2) * (abs(s) - 0.92) / 0.08 : 0), b = bend(x), q = rad(x, a) * f; return [x, cos(a) * q + b[0], sin(a) * q + b[1]]; };
  const sign = Math.sign, a0 = wedge ? PI / 2 - wedge / 2 : 0, span = wedge || TAU;
  const side = char ? 'char' : 'bark';
  const opts = (extra = {}) => ({ m, heat: heat ?? 0, ...extra });
  R.add(side, sheet(rows, wedge ? max(5, round(seg * wedge / TAU)) : seg, (u, v) => at(u, a0 + v * span), (u, v) => [u * len * 2.2 + k0, v * span * r * 2.2], true), opts({ tint: char ? [1, 1, 1] : [0.85 + rs() * 0.4, 0.85 + rs() * 0.3, 0.85 + rs() * 0.25] }));
  const cen = (t) => { const x = (t * 2 - 1) * len / 2, b = bend(x); return [x, b[0] - r * 0.1, b[1]]; };
  if (wedge) for (const e of [0, 1]) {
    R.add(char ? 'char' : 'wood', sheet(rows, 5, (u, v) => { const o = at(u, a0 + e * span), c = cen(u), q = c.map((k, i) => mix(k, o[i], v)); const w = noise(q[0] * 9 + k0, v * 5, e * 7) * r * 0.16; return [q[0], q[1] + w, q[2] + (v > 0 && v < 1 ? w : 0)]; },
      (u, v) => [u * len * 0.9 + k0, v * r * 1.2 + e], !e), opts({ tint: pale }));
  }
  for (const s of [0, 1]) {
    const n = wedge ? 10 : seg, c = cen(s), ex = ragged(1, s ? 1 : -1);
    R.add(char ? 'char' : 'end', sheet(n, step > 0.05 ? 1 : 3, (u, v) => { const o = at(s, a0 + u * span); return [mix(ex + (s ? 1 : -1) * r * 0.03, o[0], v) + noise(u * 9, v * 5, k0) * r * 0.1 * v * (1 - v) * 4, mix(c[1], o[1], v), mix(c[2], o[2], v)]; },
      (u, v) => { const a = a0 + u * span; return char ? [a * r * 2, v * r * 2] : [0.5 + cos(a) * v * 0.47, 0.5 + sin(a) * v * 0.47]; }, !s), opts({ tint: pale }));
  }
}

function boards(R, bucket, { along, across, w, len, to, seed, tint, step = 0.09, crown = 0.004, hole = null, uv = 1, gapTone = 0.22 }) {
  const rs = seeded(seed), n = round(across / w), bw = across / n;
  for (let i = 0; i < n; i++) {
    let s = -rs() * len;
    while (s < along) {
      const e = s + len * (0.7 + rs() * 0.6), a = max(0, s), b = min(along, e); s = e;
      if (b - a < 0.02) continue;
      const parts = hole ? hole(a, b, i * bw, (i + 1) * bw) : [[a, b]], t = 0.8 + rs() * 0.42, hue = rs(), off = [rs() * 7, rs() * 7], lift = (rs() - 0.5) * 0.0025;
      for (const [q0, q1] of parts) {
        if (q1 - q0 < 0.01) continue;
        const prof = [0, 0.025, 0.09, 0.5, 0.91, 0.975, 1], out = [-0.008, 0.0, 0.7, 1, 0.7, 0.0, -0.008];
        const g = { p: [], uv: [], x: [] }, m = max(1, round((q1 - q0) / step)), cl = [];
        for (let j = 0; j < prof.length; j++) for (let k = 0; k <= m; k++) {
          const al = mix(q0 + 0.0003, q1 - 0.0003, k / m), ac = (i + prof[j]) * bw;
          g.p.push(to(al, ac, (out[j] < 0 ? out[j] : out[j] * crown + lift))); g.uv.push([al * uv + off[0], prof[j] * bw * uv + off[1]]);
          const d = (out[j] < 0 ? gapTone : out[j] === 0 ? 0.62 : 1) * (k === 0 && q0 === a || k === m && q1 === b ? 0.55 : 1) * t;
          cl.push([tint[0] * d, tint[1] * d * mix(0.95, 1.03, hue), tint[2] * d * mix(0.86, 1.06, hue), 0]);
        }
        const W = m + 1;
        for (let j = 0; j < prof.length - 1; j++) for (let k = 0; k < m; k++) { const c = j * W + k; g.x.push(c, c + 1, c + W, c + 1, c + W + 1, c + W); }
        // facing is decided by the mapping: compare with outward
        const A = to(0, 0, 0), o = vsub(to(0, 0, 1), A), al = vsub(to(1, 0, 0), A), ac = vsub(to(0, 1, 0), A), c = cross(al, ac);
        if (c[0] * o[0] + c[1] * o[1] + c[2] * o[2] < 0) for (let z = 0; z < g.x.length; z += 3) [g.x[z + 1], g.x[z + 2]] = [g.x[z + 2], g.x[z + 1]];
        R.add(bucket, g, { color: (P, q, idx) => cl[idx] });
      }
    }
  }
}

/* Round peeled logs laid in courses, with mortar pressed into the joints.
 * along = length, to(a, height, out) -> world, spans(y0,y1) -> pieces left between openings */
const COURSE = 0.2094;
function logWall(R, { along, seed, to, shift = 0, step = 0.14, spans = () => [[-0.1, along + 0.1]] }) {
  const rs = seeded(seed), r = 0.1185, back = -0.062, n = round(PLAN.top / COURSE) + (shift ? 1 : 0), seg = 10;
  for (let i = 0; i < n; i++) {
    const yc = (i + 0.5 - shift) * COURSE, k = rs() * 90, dir = rs() < 0.5 ? -1 : 1, off = [rs() * 5, rs() * 5], t = 0.8 + rs() * 0.36, hue = rs(), ph = rs() * 6;
    const knots = Array.from({ length: round(along * 1.3) }, () => [rs() * along, (rs() - 0.5) * 2.4, 0.006 + rs() * 0.008]);
    const rad = (a, th) => { let q = r * (1 + 0.035 * dir * (a / along * 2 - 1) + 0.05 * fbm(a * 1.1 + k, cos(th) * 0.9, sin(th) * 0.9 + k) + 0.012 * noise(a * 7 + k, th * 3, k)); for (const [ka, kt, kh] of knots) { const d = (a - ka) ** 2 + ((th - kt) * r) ** 2; if (d < 0.02) q += kh * Math.exp(-d / 0.0011); } return q; };
    const tint = [t * mix(0.98, 1.06, hue), t * mix(0.92, 0.95, hue), t * mix(0.9, 0.78, hue)];
    for (const [a0, a1] of spans(yc - r, yc + r)) {
      const m = max(1, round((a1 - a0) / step)), g = sheet(m, seg, (u, v) => { const a = mix(a0, a1, u), th = mix(-1.72, 1.72, v), q = rad(a, th); return [a, yc + 0.006 * sin(a * 0.9 + ph) + sin(th) * q, back + 0.005 * sin(a * 1.3 + ph * 2) + cos(th) * q]; }, (u, v) => [mix(a0, a1, u) * dir + off[0], mix(-1.72, 1.72, v) * r + off[1]]);
      g.p = g.p.map((c) => to(...c)); facing(g, to);
      R.add('pine', g, { tint });
    }
    const yj = yc + COURSE / 2; // chinking in the joint above
    for (const [a0, a1] of spans(yj - 0.02, yj + 0.02)) {
      const m = max(1, round((a1 - a0) / (step * 1.3))), g = sheet(m, 2, (u, v) => { const a = mix(a0, a1, u); return [a, yj + 0.006 * sin(a * 0.9 + ph) + (v - 0.5) * 0.062, 0.021 - 0.006 * sin(v * PI) + 0.0045 * noise(a * 9, v * 2 + k, k)]; }, (u, v) => [mix(a0, a1, u) * 3 + off[0], v * 0.19 + off[1]]);
      g.p = g.p.map((c) => to(...c)); facing(g, to);
      R.add('stone', g, { tint: [1.35, 1.24, 1.05] });
    }
  }
}

/* A fir sprig pointing along dir. Instances share one needle mesh. */
const sprig = (R, set, pos, dir, len, roll, tone = 1) => R.put(set, { pos, dir: norm(dir), len, roll, tone });
const lightBulb = (R, pos, hue = 0, power = 1, group = 0) => { R.put('bulb', { pos, hue, group, r: 0.0085 }); if (power) R.lamps.push([...pos, 0.05 * power]); };

function bow(R, m, s, tint, tails = 1) {
  const g = (fn, nu = 10, nv = 3) => { const q = sheet(nu, nv, fn, (u, v) => [u * 0.3, v * 0.1]); return q; };
  for (const e of [-1, 1]) {
    R.add('satin', g((u, v) => { const a = u * TAU, w = (v - 0.5) * s * 0.42 * (0.55 + 0.45 * sin(a / 2)); return [e * s * 0.62 * sin(a / 2) ** 1.0, s * 0.3 * sin(a) * sin(a / 2) + s * 0.12 * sin(a / 2), w + s * 0.05]; }, 16), { m, tint });
    if (tails) R.add('satin', g((u, v) => { const w = (v - 0.5) * s * 0.3; return [e * (s * (0.1 + 0.42 * u) + s * 0.05 * sin(u * 7)) + w * 0.8, -s * (0.08 + 1.15 * u * tails) + abs(v - 0.5) * (u > 0.95 ? s * 0.2 : 0), s * (0.06 + 0.05 * sin(u * 8 + e))]; }), { m, tint });
  }
  R.add('satin', ball(s * 0.13, 10, [1, 0.9, 0.8]), { m: m.clone().multiply(place([0, s * 0.06, s * 0.06])), tint });
}

function pinecone(R, m, s, seed) {
  const g = { p: [], uv: [], x: [] };
  for (let i = 0; i < 62; i++) {
    const t = i / 62, a = i * 2.39996, y = t, r = 0.40 * sin(PI * min(1, 0.2 + t * 0.78)) ** 0.8, w = 0.15 * (1 - t * 0.55), l = r + 0.1, k = g.p.length;
    const d = [cos(a), sin(a)], q = [-sin(a), cos(a)], P = (o, side, h) => [d[0] * o + q[0] * side, y + h, d[1] * o + q[1] * side];
    g.p.push(P(r * 0.3, 0, -0.02), P(l * 0.78, w, 0.045), P(l, w * 0.55, 0.085), P(l, -w * 0.55, 0.085), P(l * 0.78, -w, 0.045), P(l * 0.8, 0, -0.01));
    for (let z = 0; z < 6; z++) g.uv.push([a, t]);
    g.x.push(k, k + 2, k + 1, k, k + 3, k + 2, k, k + 4, k + 3, k + 5, k + 1, k + 2, k + 5, k + 2, k + 3, k + 5, k + 3, k + 4, k, k + 1, k + 5, k, k + 5, k + 4);
  }
  const lit = seeded(seed)() * 0.25 + 0.9;
  R.add('plain', g, { m: m.clone().multiply(place([0, -0.45 * s, 0], [0, 0, 0], s)), color: (P, q) => { const e = smooth(0.34, 0.5, hypot(q[0], q[2])) * 0.5; return [mix(0.17, 0.5, e) * lit, mix(0.095, 0.36, e) * lit, mix(0.05, 0.24, e) * lit, 0]; } });
}

function candle(R, x, y, z, r, h, seed = 1) {
  const rs = seeded(seed * 71 + 5), k = rs() * 9;
  const prof = [[r * 0.985, 0], [r, 0.004]]; for (let i = 1; i <= 6; i++) prof.push([r, (h * i) / 6 - (i === 6 ? 0.003 : 0)]);
  prof.push([r * 0.94, h], [r * 0.8, h - 0.004], [r * 0.45, h - 0.009], [0.0005, h - 0.01]);
  const g = lathe(prof, 20, 1);
  g.p = g.p.map(([a, b, c]) => [a, b + (b > h * 0.9 ? 0.005 * noise(a / r * 1.4 + k, c / r * 1.4, k) * 2 : 0), c]);
  R.add('wax', g, { m: place([x, y, z]), tint: [0.93, 0.86, 0.72], heat: (P, q) => smooth(h - r * 2.6 - 0.02, h, q[1]) * 0.9 + 0.1 * smooth(0, h, q[1]) });
  R.add('plain', tube([[x, y + h - 0.01, z], [x + 0.001, y + h + 0.007, z]], 0.0013, 5), { tint: [0.03, 0.025, 0.02] });
  R.put('candle', { pos: [x, y + h + 0.004, z], s: 0.034 + r * 0.16 });
  R.lamps.push([x, y + h + 0.028, z, 0.42]);
}

function stocking(R, x, y, z, s, turn, style, seed) {
  const rs = seeded(seed * 311);
  const line = curve([[0, 0, 0], [0.002, -0.09, 0], [0.0, -0.18, 0.002], [0.008, -0.262, 0.004], [0.047, -0.327, 0.008], [0.108, -0.35, 0.012], [0.158, -0.352, 0.014], [0.19, -0.352, 0.014]], 34);
  const wide = (t) => mix(0.075, 0.068, smooth(0, 0.35, t)) + 0.014 * Math.exp(-(((t - 0.6) / 0.11) ** 2)) - 0.006 * smooth(0.7, 0.86, t); // the toe closes like a dome
  const seg = 22, p = [], uv = [], x_ = [], rows = line.length; let run = 0;
  line.forEach((c, j) => {
    const a = line[max(0, j - 1)], b = line[min(rows - 1, j + 1)], d = norm([b[0] - a[0], b[1] - a[1], 0]), q = [d[1], -d[0]], t = j / (rows - 1);
    if (j) run += hypot(c[0] - a[0], c[1] - a[1]) * (j === rows - 1 ? 1 : 0.5) * (j > 0 && j < rows - 1 ? 2 * 0.5 : 1);
    for (let i = 0; i <= seg; i++) {
      const an = (i / seg) * TAU, w = max(0.002, wide(t) * sqrt(max(0, 1 - max(0, (t - 0.87) / 0.13) ** 2))), th = w * mix(0.5, 0.62, smooth(0.5, 0.8, t)) * (1 + 0.25 * noise(t * 5 + seed, cos(an), 3)), e = 1 + 0.07 * noise(t * 7 + seed * 3, cos(an) * 1.4, sin(an) * 1.4);
      p.push([c[0] - q[0] * cos(an) * w * e, c[1] - q[1] * cos(an) * w * e, c[2] + sin(an) * th * e + 0.0]);
      uv.push([(i / seg) * 0.36 * (style.cable ? 1.7 : 1), (j / (rows - 1)) * 0.52 * (style.cable ? 1.7 : 1)]);
    }
  });
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < seg; i++) { const k = j * (seg + 1) + i, w = seg + 1; x_.push(k, k + 1, k + w, k + 1, k + w + 1, k + w); }
  const m = place([x, y - 0.075 * s, z], [0.05 + rs() * 0.05, (rs() - 0.5) * 0.35, (rs() - 0.5) * 0.07], [s * turn, s, s]);
  if (turn < 0) for (let i = 0; i < x_.length; i += 3) [x_[i + 1], x_[i + 2]] = [x_[i + 2], x_[i + 1]];
  const drop = (P) => max(0, y - P[1]);
  const trim = [0.9, 0.84, 0.74];
  R.add(style.cable ? 'cable' : 'knit', { p, uv, x: x_ }, { m, color: (P, q, i) => {
    const t = floor(i / (seg + 1)) / (rows - 1), heel = smooth(0.082, 0.07, hypot(q[0] + 0.045, q[1] + 0.31)), toe = t > 0.845 ? 1 : 0;
    let c = style.main;
    if (style.band && t > 0.12 && t < 0.5 && floor(t * 26) % 4 === 1) c = style.band;
    if (toe || heel > 0.5) c = style.toe ?? trim;
    return [...c, drop(P)];
  } });
  // cuff: a thick folded band of fleece
  const cuff = sheet(26, 9, (u, v) => { const a = -u * TAU, h = v * 0.1 - 0.05, b = sqrt(max(0, 1 - (v * 2 - 1) ** 2 * 0.86)), w = 0.075 + 0.014 * b, n = 1 + 0.07 * fbm(cos(a) * 3 + seed, h * 40, sin(a) * 3); return [cos(a) * w * n, h, sin(a) * w * 0.62 * n]; }, (u, v) => [u * 0.5, v * 0.1]);
  R.add('fleece', turn < 0 ? { ...cuff, x: cuff.x.map((_, i, a) => a[i % 3 === 1 ? i + 1 : i % 3 === 2 ? i - 1 : i]) } : cuff, { m: m.clone().multiply(place([0, 0.022, 0])), tint: style.cuff ?? trim, heat: drop });
  R.add('satin', tube(curve([[-0.05, 0.05, 0], [-0.035, 0.09, 0], [-0.018, 0.105, 0.0], [-0.008, 0.09, 0], [-0.03, 0.045, 0]], 14), 0.0035, 6), { m, tint: style.main });
  R.add('iron', tube(curve([[x, y + 0.045, z - 0.045], [x, y + 0.03, z - 0.005], [x, y + 0.012, z + 0.008], [x, y + 0.03, z + 0.018]], 10), 0.004, 7), { tint: [0.9, 0.62, 0.28] });
  // something for the morning
  const top = (dx, dy, dz) => _v.set(dx * turn, dy, dz).applyMatrix4(m).toArray();
  if (style.cane) for (const [dx, tilt] of style.cane) {
    const c0 = [dx, -0.03, 0.0], path = curve([c0, [dx + tilt * 0.4, 0.1, 0], [dx + tilt * 0.75, 0.165, 0.002], [dx + tilt * 0.75 + 0.021, 0.19, 0.004], [dx + tilt * 0.75 + 0.043, 0.172, 0.005], [dx + tilt * 0.75 + 0.046, 0.15, 0.005]], 40);
    const g = tube(path, 0.0085, 10);
    R.add('ceramic', g, { m, color: (P, q, i) => { const j = floor(i / 11), a = (i % 11) / 10; return ((j * 0.16 + a) % 1) < 0.45 ? [0.72, 0.05, 0.06, 0] : [0.93, 0.89, 0.83, 0]; } });
  }
  if (style.sprigs) for (let i = 0; i < 7; i++) sprig(R, 'needle', top((rs() - 0.5) * 0.08, 0.035, (rs() - 0.5) * 0.03), [(rs() - 0.5) * 1.2, 1.2, 0.2 + rs() * 0.4], 0.1 + rs() * 0.05, rs() * 6, 1.05);
  if (style.box) { const M = m.clone().multiply(place([0.012, 0.07, 0], [0.1, 0.3, 0.14])); R.add('gift', giftUV(rbox([0.085, 0.09, 0.05], 0.003, 0.05), style.box), { m: M }); R.add('satin', rbox([0.013, 0.0925, 0.0525], 0.002, 0.05), { m: M, tint: [0.85, 0.62, 0.25] }); }
}
const giftUV = (g, cell) => ({ ...g, uv: g.uv.map(([u, v]) => [cell * 0.25 + 0.004 + (((u * 1.6) % 1) + 1) % 1 * 0.242, v * 1.6]) });

function present(R, x, y, z, w, h, d, ry, cell, ribbon) {
  const m = place([x, y + h / 2, z], [0, ry, 0]);
  const g = rbox([w, h, d], 0.004, 0.06, 'xXYzZ');
  g.uv = g.uv.map(([u, v]) => [cell * 0.25 + 0.006 + clamp(u / max(w, d) + 0.5, 0, 1) * 0.238, v / 0.45 + 0.5]);
  R.add('gift', g, { m });
  R.add('satin', rbox([0.028, h + 0.004, d + 0.004], 0.002, 0.06, 'xXYzZ'), { m, tint: ribbon });
  R.add('satin', rbox([w + 0.004, h + 0.003, 0.028], 0.002, 0.06, 'xXYzZ'), { m, tint: ribbon });
  bow(R, place([x, y + h + 0.012, z], [-1.2, ry + 0.4, 0]), min(0.1, w * 0.36), ribbon, 0.4);
}

/* A firm cushion: thick middle, pinched corners */
function cushion(R, bucket, m, w, h, t, tint, uvs = 1) {
  for (const s of [-1, 1]) R.add(bucket, sheet(16, 16, (u, v) => {
    const a = u * 2 - 1, b = v * 2 - 1, e = max(0, (1 - a * a) * (1 - b * b)), pin = 1 - 0.07 * (1 - a * a) * abs(b) ** 3, pin2 = 1 - 0.07 * (1 - b * b) * abs(a) ** 3;
    return [a * w / 2 * pin2, b * h / 2 * pin, s * (t / 2 * e ** 0.42 + 0.012 * noise(a * 3 + s, b * 3, s) * e)];
  }, (u, v) => [u * w * uvs, v * h * uvs], s < 0), { m, tint });
}

/* ---- the armchair, facing +z in its own space ---- */
export const CHAIR = { m: place([-1.62, 0, 1.46], [0, 0.98, 0]), parts: [
  { c: [0, 0.25, 0.02], s: [0.84, 0.24, 0.8], r: 0.07 },
  { c: [0, 0.43, 0.07], s: [0.56, 0.19, 0.7], r: 0.085, puff: 0.03 },
  { c: [-0.385, 0.41, 0.03], s: [0.2, 0.46, 0.82], r: 0.095, puff: 0.012 },
  { c: [0.385, 0.41, 0.03], s: [0.2, 0.46, 0.82], r: 0.095, puff: 0.012 },
  { c: [0, 0.66, -0.35], s: [0.8, 0.72, 0.23], r: 0.105, rot: [-0.17, 0, 0], puff: 0.03 },
] };

const PUT = { clothU: 44, clothV: 60, w: 0.86, h: 1.42 };
export const CLOTH = PUT;
export { cushion, curve };

export function buildRoom(cloth = null) {
  const R = new Room(), rs = seeded(2412), { window: W, hearth: HY } = PLAN;

  /* ---- shell ---- */
  const { left: LW, right: RW, top: TOP, front: FW, door: DR } = PLAN;
  logWall(R, { along: RW - LW, seed: 11, to: (a, c, o) => [LW + a, c, o], step: 0.13, spans: (y0, y1) => {
    let q = [[-0.1, RW - LW + 0.1]]; const cut = (x0, x1) => { q = q.flatMap(([m, n]) => [[m, min(n, x0 - LW)], [max(m, x1 - LW), n]].filter(([i, j]) => j - i > 0.02)); };
    if (y1 > W.y0 - 0.02 && y0 < W.y1 + 0.02) cut(W.x0 - 0.05, W.x1 + 0.05);
    if (y0 < DR.h + 0.02) cut(DR.x0 - 0.03, DR.x1 + 0.03);
    cut(FX - 0.8, FX + 0.8); return q;
  } });
  // the side walls sit half a course lower, so the corners interlock
  for (const [x, k] of [[LW, 1], [RW, -1]]) logWall(R, { along: FW, seed: 23 + k, shift: 0.5, step: 0.2, to: (a, c, o) => [x + o * k, c, a] });
  boards(R, 'wood', { along: FW, across: RW - LW, w: 0.19, len: 3, seed: 31, tint: [0.62, 0.47, 0.34], step: 0.2, crown: 0.004, uv: 0.8, to: (a, c, o) => [LW + c, TOP - o, a] });
  for (const z of PLAN.beams) { const k = z * 7; R.add('pine', tube(Array.from({ length: 45 }, (_, i) => [mix(LW - 0.05, RW + 0.05, i / 44), TOP - 0.115 + 0.008 * noise(i * 0.12, k, 1), z + 0.012 * noise(i * 0.1, k, 5)]), (t, an) => 0.125 * (1 + 0.05 * fbm(t * 9 + k, cos(an), sin(an))), 16, { caps: false }), { tint: [0.74, 0.62, 0.5] }); }
  boards(R, 'floor', { along: RW - LW, across: FW, w: 0.15, len: 1.7, seed: 41, tint: [0.62, 0.43, 0.28], step: 0.1, crown: 0.0014, uv: 0.75, to: (a, c, o) => [LW + a, o, c] });
  // dark backing, so no daylight slips between the boards
  const dark = { tint: [0.0008, 0.0006, 0.0005] }, pane = (x0, x1, y0, y1) => R.add('plain', sheet(8, 8, (u, v) => [mix(x0, x1, u), mix(y0, y1, v), -0.016]), dark);
  pane(PLAN.left - 0.03, W.x0, -0.03, PLAN.top + 0.03); pane(W.x1, PLAN.right + 0.03, -0.03, PLAN.top + 0.03); pane(W.x0, W.x1, -0.03, W.y0); pane(W.x0, W.x1, W.y1, PLAN.top + 0.03);
  const shell = (f, flip) => R.add('plain', sheet(8, 8, f, undefined, flip), dark); // facing the room
  shell((u, v) => [mix(PLAN.left, PLAN.right, u), PLAN.top + 0.014, v * PLAN.front], false); shell((u, v) => [mix(PLAN.left, PLAN.right, u), -0.014, v * PLAN.front], true);
  for (const x of [PLAN.left - 0.014, PLAN.right + 0.014]) shell((u, v) => [x, mix(-0.03, PLAN.top + 0.03, v), mix(-0.03, PLAN.front, u)], x < 0);

  /* ---- chimney breast ---- */
  const { half, front, back, floor: F0 } = PLAN.fire, bx = 1.0, top = PLAN.top;
  const inside = (x, y, grow = 0) => abs(x) < half + grow && y < archY(x) + grow;
  {
    const g = sheet(60, 40, (u, v) => [FX + mix(-bx, bx, u), mix(HY, 1.46, v), front - 0.012], (u, v) => [u * 3, v * 3]), x = [];
    for (let i = 0; i < g.x.length; i += 3) if (![0, 1, 2].some((k) => { const q = g.p[g.x[i + k]]; return inside(q[0] - FX, q[1], 0.02); })) x.push(g.x[i], g.x[i + 1], g.x[i + 2]);
    R.add('stone', { ...g, x }, { tint: [0.42, 0.39, 0.36] });
  }
  masonry(R, bx * 2, 1.42 - HY, (u, v, o) => [FX - bx + u, HY + v, front - 0.035 + o], { seed: 5, blocked: (u, v) => inside(u - bx, v + HY, 0.05) });
  for (const s of [-1, 1]) {
    mortar(R, 4, 14, (u, v) => [FX + s * (bx - 0.012), mix(HY, 1.46, v), mix(0, front - 0.02, u)], s < 0);
    masonry(R, front - 0.03, 1.42 - HY, (u, v, o) => [FX + s * (bx - 0.035 + o), HY + v, s > 0 ? front - 0.03 - u : u], { seed: 17 + s });
  }
  // voussoirs around the arch, a shade paler and proud of the wall
  const ring = []; for (let i = 0; i <= 200; i++) { const a = mix(-1, 1, i / 200) * half; ring.push([a, archY(a)]); }
  const N = 13; let along = [0]; for (let i = 1; i < ring.length; i++) along.push(along[i - 1] + hypot(ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1]));
  const onArc = (s) => { let i = 1; while (i < 200 && along[i] < s) i++; const t = (s - along[i - 1]) / (along[i] - along[i - 1]); return [mix(ring[i - 1][0], ring[i][0], t), mix(ring[i - 1][1], ring[i][1], t)]; };
  for (let k = 0; k < N; k++) {
    const L = along[200], a = onArc((k + 0.04) * L / N), b = onArc((k + 0.96) * L / N), sd = rs() * 50, tall = 0.165 + (k === 6 ? 0.045 : rs() * 0.015);
    const fan = (q) => norm([q[0] * 1.0, 0.62]);
    const g = rbox([1, 1, 0.13], 0.09, 0.2, 'xXyYZ', { uvScale: 0.2, uvOff: [rs() * 4, rs() * 4], warp: (c, n) => {
      const u = c[0] + 0.5, v = c[1] + 0.5, base = [mix(a[0], b[0], u), mix(a[1], b[1], u)], d = fan(base), f = fbm(c[0] * 1.6 + sd, c[1] * 1.8, sd) * 0.009;
      return [FX + base[0] + d[0] * v * tall + n[0] * f * 0.6, base[1] + d[1] * v * tall + n[1] * f * 0.6, front - 0.02 + c[2] * 0.9 + n[2] * f * 1.4 + (k === 6 ? 0.012 : 0)];
    } });
    const t = 0.94 + rs() * 0.28; R.add('stone', g, { tint: [t * 1.03, t * 0.95, t * 0.84] });
  }
  for (const s of [-1, 1]) for (let y = F0 - 0.02, k = 0; y < archY(half) - 0.02; k++) { // jambs
    const h = min(0.13 + rs() * 0.07, archY(half) + 0.02 - y), w = k % 2 ? 0.2 : 0.14, sd = rs() * 40, t = 0.88 + rs() * 0.3;
    R.add('stone', rbox([w, h - 0.01, 0.15], 0.017, 0.04, 'xXyYZ', { uvScale: 1.3, uvOff: [sd, sd * 2], warp: (c, n) => { const f = fbm(c[0] * 9 + sd, c[1] * 9, c[2] * 9) * 0.012; return [c[0] + n[0] * f, c[1] + n[1] * f, c[2] + n[2] * f]; } }), { m: place([FX + s * (half + w / 2), y + h / 2, front - 0.03]), tint: [t * 1.03, t * 0.95, t * 0.85] });
    y += h;
  }
  // upper breast
  const ux = 0.86, uz = 0.42;
  mortar(R, 30, 40, (u, v) => [FX + mix(-ux, ux, u), mix(1.5, top, v), uz - 0.012]);
  masonry(R, ux * 2, top - 1.55, (u, v, o) => [FX - ux + u, 1.55 + v, uz - 0.035 + o], { seed: 29 });
  for (const s of [-1, 1]) {
    mortar(R, 3, 20, (u, v) => [FX + s * (ux - 0.012), mix(1.5, top, v), mix(0, uz - 0.02, u)], s < 0);
    masonry(R, uz - 0.03, top - 1.55, (u, v, o) => [FX + s * (ux - 0.035 + o), 1.55 + v, s > 0 ? uz - 0.03 - u : u], { seed: 37 + s });
  }

  /* ---- raised hearth ---- */
  const hx = 1.24, hz = 1.0;
  mortar(R, 40, 6, (u, v) => [FX + mix(-hx, hx, u), v * HY, hz - 0.045]);
  masonry(R, hx * 2, HY - 0.055, (u, v, o) => [FX - hx + u, v, hz - 0.068 + o], { seed: 43, cell: 0.056 });
  for (const s of [-1, 1]) { mortar(R, 12, 4, (u, v) => [FX + s * (hx - 0.022), v * HY, u * hz], s < 0); masonry(R, hz - 0.05, HY - 0.055, (u, v, o) => [FX + s * (hx - 0.045 + o), v, s > 0 ? hz - 0.05 - u : u], { seed: 47 + s, cell: 0.056 }); }
  let sx = -hx - 0.03;
  while (sx < hx) { // flagstones, with a hewn front edge
    let w = 0.42 + rs() * 0.34; if (hx + 0.03 - sx - w < 0.26) w = hx + 0.03 - sx;
    const sd = rs() * 70, t = 0.9 + rs() * 0.24;
    R.add('stone', rbox([w - 0.008, 0.06, hz + 0.05], 0.013, 0.042, 'xXyYZ', { uvScale: 1.1, uvOff: [sd, sd * 0.7], warp: (c, n) => { const f = fbm(c[0] * 6 + sd, c[1] * 9, c[2] * 6) * (n[1] > 0.7 ? 0.006 : 0.017); return [c[0] + n[0] * f * 0.4, c[1] + n[1] * f, c[2] + n[2] * f]; } }), { m: place([FX + sx + w / 2, HY - 0.028, (hz + 0.05) / 2]), color: (P) => { const s2 = 1 - 0.42 * smooth(0.45, 0.05, hypot(P[0] - FX, (P[2] - 0.45) * 1.4)); return [t * 0.98 * s2, t * 0.93 * s2, t * 0.87 * s2, 0]; } });
    sx += w;
  }

  /* ---- firebox: sooty brick ---- */
  const soot = (P) => mix(0.3, 0.055, smooth(0.35, 0.95, P[1] + 0.1 * noise(P[0] * 5, P[1] * 5, P[2] * 5))) * mix(1, 0.62, smooth(0.3, 0.05, P[2]));
  const bricks = (w, h, to, seed) => {
    const r2 = seeded(seed); const bh = 0.068, bw = 0.2;
    for (let j = 0; j * bh < h; j++) for (let i = -1; i * bw < w; i++) {
      const x0 = max(0, i * bw + (j % 2) * bw / 2), x1 = min(w, (i + 1) * bw + (j % 2) * bw / 2); if (x1 - x0 < 0.02) continue;
      const sd = r2() * 60, t = 0.75 + r2() * 0.5, o0 = r2() * 0.006;
      const g = rbox([x1 - x0 - 0.008, bh - 0.008, 0.04], 0.006, 0.07, 'xXyYZ', { lean: true, uvScale: 1.6, uvOff: [sd, sd] });
      g.n = undefined; g.p = g.p.map((c) => to((x0 + x1) / 2 + c[0], j * bh + bh / 2 + c[1], c[2] - 0.016 + o0 + 0.004 * noise(c[0] * 20 + sd, c[1] * 20, 1))); facing(g, to);
      R.add('stone', g, { color: (P) => { const k = soot(P) * t; return [k * 1.0, k * 0.62, k * 0.47, 0]; } });
    }
  };
  for (const g of [sheet(2, 2, (u, v) => [FX + mix(-0.7, 0.7, u), mix(0.25, 1.4, v), back - 0.035]), sheet(2, 2, (u, v) => [FX - half - 0.03, mix(0.25, 1.4, v), mix(front - 0.12, back - 0.04, u)], undefined), sheet(2, 2, (u, v) => [FX + half + 0.03, mix(0.25, 1.4, v), mix(back - 0.04, front - 0.12, u)], undefined)]) R.add('plain', { ...g, x: [...g.x, ...[...g.x].reverse()], n: g.p.map(() => [0, 0, 1]) }, { tint: [0.02, 0.016, 0.014] });
  const bh2 = 0.4;
  const wallL = (s) => (u, v, o) => { const x0 = s * (half - 0.0), x1 = s * bh2, z = mix(front - 0.05, back, u / 0.53), L = hypot(x1 - x0, front - 0.05 - back), nx = -s * (front - 0.05 - back) / L, nz = -(x0 - x1) * s / L; const q = clamp(u / 0.53, 0, 1); return [FX + mix(x0, x1, q) + nx * o, F0 - 0.03 + v, z - nz * o * -1]; };
  const flipIf = (f, s) => (s < 0 ? (u, v, o) => f(u, v, o) : (u, v, o) => f(0.53 - u, v, o));
  bricks(0.53, 0.86, flipIf(wallL(-1), 1), 3); bricks(0.53, 0.86, flipIf(wallL(1), -1), 4);
  bricks(bh2 * 2, 0.86, (u, v, o) => [FX - bh2 + u, F0 - 0.03 + v, back + o], 5);
  R.add('stone', sheet(20, 12, (u, v) => { const z = mix(back - 0.02, front, v); return [FX + mix(-half, half, u), F0 - 0.012 + 0.004 * noise(u * 9, v * 9, 1), z]; }, (u, v) => [u * 1.3, v * 0.8], true), { tint: [0.16, 0.145, 0.135] });
  R.add('stone', sheet(8, 8, (u, v) => [FX + mix(-half, half, u), 1.2, mix(back - 0.04, front - 0.03, v)]), { tint: [0.05, 0.045, 0.04] });
  R.add('stone', sheet(16, 6, (u, v) => { const x = mix(-half, half, u); return [FX + x, mix(archY(x) - 0.0, 1.2, v), front - 0.1]; }, undefined, true), { tint: [0.06, 0.055, 0.05] });

  /* ---- grate, embers and burning logs ---- */
  const gy = F0 + 0.075;
  for (let i = 0; i < 8; i++) { const x = FX - 0.27 + i * 0.077; R.add('iron', tube(curve([[x, gy + 0.075, 0.475], [x, gy + 0.012, 0.462], [x, gy - 0.004, 0.43], [x, gy, 0.3], [x, gy + 0.004, 0.13], [x, gy + 0.06, 0.1]], 14), 0.0085, 7), { tint: [0.1, 0.09, 0.085] }); }
  for (const z of [0.42, 0.16]) R.add('iron', tube([[FX - 0.31, gy - 0.012, z], [FX, gy - 0.012, z], [FX + 0.31, gy - 0.012, z]], 0.009, 7), { tint: [0.1, 0.09, 0.085] });
  for (const s of [-1, 1]) {
    for (const z of [0.42, 0.16]) R.add('iron', tube([[FX + s * 0.3, F0 - 0.01, z], [FX + s * 0.3, gy, z]], 0.009, 7), { tint: [0.1, 0.09, 0.085] });
    const x = FX + s * 0.335; // andirons
    R.add('iron', tube(curve([[x, F0 - 0.01, 0.5], [x, F0 + 0.12, 0.49], [x, F0 + 0.23, 0.49]], 8), 0.011, 9), { tint: [0.13, 0.115, 0.1] });
    R.add('iron', ball(0.026, 14), { m: place([x, F0 + 0.25, 0.49]), tint: [0.62, 0.42, 0.2] });
    R.add('iron', tube(curve([[x - 0.06, F0 - 0.008, 0.535], [x - 0.035, F0 + 0.035, 0.5], [x, F0 + 0.05, 0.49], [x + 0.035, F0 + 0.035, 0.5], [x + 0.06, F0 - 0.008, 0.535]], 14), 0.009, 7), { tint: [0.13, 0.115, 0.1] });
  }
  for (let i = 0; i < 190; i++) { // bed of coals
    const a = rs() * TAU, q = sqrt(rs()), x = cos(a) * q * 0.33, z = 0.29 + sin(a) * q * 0.17, up = rs() < 0.35, y = up ? gy + 0.012 + 0.03 * (1 - q) * rs() : F0 + 0.0 + 0.045 * (1 - q * q) + rs() * 0.012, r = 0.011 + rs() * 0.016;
    R.add('ember', ball(r, 11, [1 + rs() * 0.6, 0.65 + rs() * 0.3, 1 + rs() * 0.5], 0.42, rs() * 50), { m: place([FX + x, y, z], [rs() * 3, rs() * 3, rs()]), tint: [0.5, 0.46, 0.43], heat: () => clamp(1.15 - q * 0.85 + (rs() - 0.5) * 0.3, 0.06, 1) });
  }
  R.add('stone', sheet(26, 16, (u, v) => { const x = u * 2 - 1, z = v * 2 - 1, e = max(0, 1 - x * x * 0.9) * max(0, 1 - z * z); return [FX + x * 0.4, F0 - 0.008 + 0.055 * e * (0.7 + 0.6 * (noise(x * 6, z * 5, 4) + 0.5)), 0.29 + z * 0.22]; }, (u, v) => [u, v * 0.6], true), { tint: [0.5, 0.48, 0.46] });
  const burn = (lo, hi) => (P) => clamp(smooth(hi, lo, P[1]) * 0.95 + 0.42 * noise(P[0] * 11, P[1] * 11, P[2] * 11) + 0.05, 0.02, 1);
  log(R, { len: 0.62, r: 0.06, seed: 3, char: 1, m: place([FX - 0.02, gy + 0.075, 0.175], [0.3, 0.05, 0.03]), heat: burn(gy + 0.02, gy + 0.15), seg: 22 });
  log(R, { len: 0.58, r: 0.062, wedge: 2.5, seed: 8, char: 1, m: place([FX + 0.03, gy + 0.035, 0.37], [0.65, -0.07, -0.02]), heat: burn(gy + 0.0, gy + 0.13), seg: 24 });
  log(R, { len: 0.47, r: 0.047, seed: 5, char: 1, m: place([FX - 0.09, gy + 0.135, 0.27], [1.1, 0.5, 0.3]), heat: burn(gy + 0.08, gy + 0.25), seg: 20 });
  log(R, { len: 0.45, r: 0.05, wedge: 2.2, seed: 12, char: 1, m: place([FX + 0.12, gy + 0.145, 0.25], [2.2, -0.55, -0.36]), heat: burn(gy + 0.1, gy + 0.28), seg: 22 });

  /* ---- mantel beam on two corbels ---- */
  const { mantelY: MY, mantelTop: MT, mantelFront: MF } = PLAN;
  R.add('beam', rbox([2.42, MT - MY, MF - 0.2], 0.02, 0.028, 'xXyYZ', { uvScale: 0.95, uvOff: [0.3, 0.12], warp: hewn(3, 0.011) }), { m: place([FX, (MT + MY) / 2, (MF + 0.2) / 2]), tint: [0.72, 0.5, 0.33] });
  for (const s of [-1, 1]) R.add('beam', rbox([0.13, 0.2, 0.26], 0.018, 0.035, 'xXyZ', { warp: (c, n) => { const h = hewn(9 + s, 0.006)(c, n); return [h[0], h[1], h[2] * (h[2] > 0 ? 1 - 0.75 * smooth(0.05, -0.1, h[1]) : 1)]; } }), { m: place([FX + s * 0.93, MY - 0.095, front + 0.1]), tint: [0.6, 0.41, 0.27] });

  /* ---- garland over the mantel ---- */
  const nails = [-1.2, -0.66, 0, 0.66, 1.2], gz = MF - 0.03;
  const swag = (t) => { const f = t * 4, i = min(3, floor(f)), u = f - i, x = mix(nails[i], nails[i + 1], u), dip = 4 * u * (1 - u); return [FX + x, MT + 0.018 - 0.085 * dip, gz + 0.02 + 0.018 * dip]; };
  for (let i = 0; i < 560; i++) {
    const t = rs(), c = swag(t), a = rs() * TAU, s = rs() < 0.5 ? -1 : 1, r = 0.02 * rs();
    const dir = [s * (0.75 + rs() * 0.5), sin(a) * 0.72 + 0.1, cos(a) * 0.62 + 0.42];
    sprig(R, 'needle', [c[0], c[1] + sin(a) * r, c[2] + cos(a) * r - 0.01], dir, 0.085 + rs() * 0.075, rs() * 6.3, 0.8 + rs() * 0.45);
  }
  for (const s of [-1, 1]) for (let i = 0; i < 90; i++) { // tails down each end
    const t = rs(), a = rs() * TAU, y = MT - t * 0.62; sprig(R, 'needle', [FX + s * (1.215 + 0.02 * sin(t * 9)) + cos(a) * 0.012, y, gz + sin(a) * 0.012], [cos(a) * 0.8 + s * 0.2, -0.75 + rs() * 0.4, sin(a) * 0.8 + 0.25], (0.08 + rs() * 0.06) * (1 - t * 0.35), rs() * 6, 0.8 + rs() * 0.4); }
  for (let i = 0; i < 46; i++) { const c = swag((i + 0.5) / 46), a = rs() * TAU; lightBulb(R, [c[0], c[1] + 0.03 * sin(a) + 0.008, c[2] + 0.045 + 0.02 * rs()], 0, 1, i % 7); }
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) lightBulb(R, [FX + s * (1.215 + 0.035 * sin(i * 2.4)), MT - 0.05 - i * 0.062, gz + 0.05], 0, 0.8, i % 7);
  for (let i = 0; i < 26; i++) { const c = swag(rs()); for (let k = 0; k < 3; k++) R.put('berry', { pos: [c[0] + (rs() - 0.5) * 0.034, c[1] + (rs() - 0.4) * 0.05, c[2] + 0.052 + rs() * 0.024], r: 0.0078 + rs() * 0.003, tint: [0.62, 0.03, 0.035] }); }
  for (const [t, a] of [[0.07, 0.4], [0.2, -0.5], [0.33, 0.3], [0.46, -0.6], [0.58, 0.5], [0.71, -0.3], [0.83, 0.6], [0.94, -0.4]]) { const c = swag(t); pinecone(R, place([c[0], c[1] + 0.012, c[2] + 0.062], [1.15 + a * 0.4, a, a * 1.4]), 0.062, t * 99 + 1); }
  for (const i of [1, 3]) bow(R, place([FX + nails[i], MT + 0.022, gz + 0.09], [-0.05, 0, 0]), 0.105, [0.58, 0.035, 0.05], 1);

  /* ---- stockings ---- */
  const red = [0.6, 0.045, 0.055], cream = [0.86, 0.79, 0.68], green = [0.075, 0.21, 0.13];
  const styles = [
    { main: red, cane: [[-0.03, -0.03], [0.012, 0.03]] },
    { main: cream, cable: 1, cuff: [0.6, 0.05, 0.06], toe: cream, sprigs: 1 },
    { main: green, band: cream, toe: red, box: 1 },
    { main: red, band: cream, sprigs: 1, cane: [[0.0, -0.025]] },
  ];
  [-0.86, -0.53, 0.53, 0.86].forEach((x, i) => stocking(R, FX + x - 0.03, MY + 0.025, MF + 0.035, 1.02 + (i % 2) * 0.05, 1, styles[i], i + 2));

  /* ---- on the mantel ---- */
  candle(R, FX - 1.02, MT, 0.6, 0.036, 0.2, 1); candle(R, FX - 0.9, MT, 0.52, 0.034, 0.13, 2); candle(R, FX - 0.8, MT, 0.62, 0.03, 0.085, 3);
  candle(R, FX + 0.42, MT, 0.55, 0.034, 0.15, 4); candle(R, FX + 0.52, MT, 0.63, 0.03, 0.1, 5);
  lantern(R, FX + 0.92, MT, 0.57, 0.16, 0.27, 9);
  const house = (x, z, w, h, d, ry) => { // little china cottages with a tea light inside
    const m = place([x, MT, z], [0, ry, 0]), t = [0.88, 0.85, 0.8];
    R.add('ceramic', rbox([w, h, d], 0.004, 0.03, 'xXyzZ'), { m: m.clone().multiply(place([0, h / 2, 0])), tint: t });
    for (const s of [-1, 1]) R.add('ceramic', rbox([w * 0.8, 0.008, d + 0.02], 0.003, 0.05), { m: m.clone().multiply(place([s * w * 0.26, h + w * 0.23, 0], [0, 0, -s * 0.8])), tint: [0.95, 0.94, 0.92] });
    R.add('ceramic', sheet(2, 2, (u, v) => [mix(-w / 2, w / 2, u) * (1 - v), h + v * w * 0.5, d / 2 - 0.0005]), { m, tint: t });
    for (const [wx, wy] of [[-0.25, 0.62], [0.25, 0.62], [-0.25, 0.25], [0, 1.18]]) R.add('glow', sheet(2, 2, (u, v) => [w * wx + (u - 0.5) * w * 0.2, h * wy + (v - 0.5) * h * 0.2, d / 2 + 0.0012]), { m, tint: [1, 0.55, 0.2], heat: 1 });
    R.add('plain', rbox([w * 0.2, h * 0.38, 0.004], 0.001, 0.05), { m: m.clone().multiply(place([w * 0.25, h * 0.2, d / 2])), tint: [0.42, 0.06, 0.06] });
    R.add('ceramic', rbox([w * 0.13, w * 0.42, w * 0.13], 0.002, 0.05), { m: m.clone().multiply(place([w * 0.24, h + w * 0.42, -d * 0.1])), tint: t });
  };
  house(FX - 0.56, 0.52, 0.115, 0.115, 0.09, 0.14); house(FX - 0.41, 0.47, 0.09, 0.15, 0.08, -0.1); house(FX - 0.27, 0.54, 0.1, 0.09, 0.08, -0.22);
  for (const [x, z, h] of [[-0.66, 0.44, 0.2], [-0.335, 0.6, 0.12], [-0.17, 0.46, 0.17], [0.66, 0.46, 0.21], [0.75, 0.5, 0.13]]) { // bottle-brush trees
    R.add('fleece', lathe(Array.from({ length: 15 }, (_, i) => { const t = i / 14; return [h * 0.29 * (1 - t) ** 0.85 * (0.82 + 0.24 * (i % 2)) + 0.001, 0.02 + t * h]; }), 16, 1, (a, y) => 1 + 0.16 * noise(cos(a) * 6 + h * 90, y * 90, sin(a) * 6)), { m: place([FX + x, MT, z]), color: (P, q) => { const f = 0.35 * smooth(-0.1, 0.4, noise(q[0] * 80, q[1] * 60, q[2] * 80)); return [mix(0.09, 0.75, f), mix(0.21, 0.8, f), mix(0.13, 0.8, f), 0]; } });
    R.add('wood', lathe([[h * 0.09, 0], [h * 0.09, 0.02], [0.001, 0.021]], 12), { m: place([FX + x, MT, z]), tint: [0.6, 0.42, 0.28] });
  }

  /* ---- wreath on the chimney breast ---- */
  const wy = 2.1, wr = 0.235;
  for (let i = 0; i < 430; i++) { const a = rs() * TAU, q = rs() * TAU, c = [FX + cos(a) * wr, wy + sin(a) * wr, uz + 0.05]; const o = [cos(a) * cos(q), sin(a) * cos(q), sin(q)]; sprig(R, 'needle', vadd(c, o, 0.02), [-sin(a) * 0.9 + o[0] * 0.75, cos(a) * 0.9 + o[1] * 0.75, max(-0.1, o[2]) * 0.75 + 0.15], 0.075 + rs() * 0.055, rs() * 6, 0.8 + rs() * 0.4); }
  for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU, o = (rs() - 0.5) * 0.09; lightBulb(R, [FX + cos(a) * (wr + o), wy + sin(a) * (wr + o), uz + 0.108], 0, 1, i % 7); }
  for (let i = 0; i < 13; i++) { const a = rs() * TAU, o = (rs() - 0.5) * 0.06; for (let k = 0; k < 3; k++) R.put('berry', { pos: [FX + cos(a) * (wr + o) + (rs() - 0.5) * 0.03, wy + sin(a) * (wr + o) + (rs() - 0.5) * 0.03, uz + 0.1 + rs() * 0.015], r: 0.008, tint: [0.62, 0.03, 0.035] }); }
  for (const a of [0.5, 2.6, 3.9, 5.5]) pinecone(R, place([FX + cos(a) * wr, wy + sin(a) * wr, uz + 0.1], [1.3, 0.3, a]), 0.06, a * 9);
  bow(R, place([FX, wy - wr + 0.01, uz + 0.125]), 0.15, [0.58, 0.035, 0.05], 1.1);

  /* ---- window ---- */
  buildWindow(R, rs);

  /* ---- basket of split logs and fire irons on the hearth ---- */
  basket(R, FX + 1.02, HY + 0.003, 0.78, rs);
  const tx = FX - 0.98, tz = 0.76;
  R.add('iron', lathe([[0.001, 0], [0.09, 0.0], [0.09, 0.012], [0.02, 0.022], [0.012, 0.05]], 20), { m: place([tx, HY + 0.003, tz]), tint: [0.12, 0.11, 0.1] });
  R.add('iron', tube([[tx, HY + 0.02, tz], [tx, HY + 0.33, tz], [tx, HY + 0.64, tz]], 0.0085, 8), { tint: [0.12, 0.11, 0.1] });
  R.add('iron', tube(Array.from({ length: 25 }, (_, i) => { const a = (i / 24) * TAU; return [tx + cos(a) * 0.055, HY + 0.52, tz + sin(a) * 0.055]; }), 0.005, 6, { caps: false }), { tint: [0.12, 0.11, 0.1] });
  R.add('iron', ball(0.02, 12), { m: place([tx, HY + 0.655, tz]), tint: [0.66, 0.45, 0.2] });
  [0.3, 2.4, 4.5].forEach((a, i) => {
    const x = tx + cos(a) * 0.062, z = tz + sin(a) * 0.062;
    R.add('iron', tube([[x, HY + 0.09, z], [x, HY + 0.35, z], [x, HY + 0.58, z]], 0.0052, 7), { tint: [0.13, 0.12, 0.11] });
    R.add('iron', ball(0.012, 10, [1, 1.9, 1]), { m: place([x, HY + 0.59, z]), tint: [0.66, 0.45, 0.2] });
    if (i === 0) R.add('iron', rbox([0.082, 0.11, 0.01], 0.004, 0.03, undefined, { warp: (c) => [c[0], c[1], c[2] - c[0] * c[0] * 7] }), { m: place([x, HY + 0.075, z], [0.05, 0, 0]), tint: [0.13, 0.12, 0.11] });
    if (i === 1) R.add('fleece', lathe([[0.012, 0.11], [0.024, 0.09], [0.034, 0.02], [0.034, 0.0]].reverse(), 14), { m: place([x, HY + 0.01, z]), tint: [0.3, 0.22, 0.14] });
    if (i === 2) R.add('iron', tube(curve([[x, HY + 0.1, z], [x, HY + 0.03, z], [x + 0.02, HY + 0.045, z + 0.01]], 6), 0.005, 6), { tint: [0.13, 0.12, 0.11] });
  });

  /* ---- Christmas tree ---- */
  buildTree(R, rs);

  /* ---- presents ---- */
  const gold = [0.78, 0.55, 0.2], silk = [0.62, 0.04, 0.055], ivory = [0.88, 0.82, 0.7];
  present(R, 1.86, 0, 1.16, 0.36, 0.23, 0.27, 0.22, 0, gold); present(R, 1.87, 0.243, 1.13, 0.22, 0.13, 0.18, -0.2, 2, silk);
  present(R, 2.33, 0, 1.33, 0.3, 0.3, 0.3, -0.28, 1, ivory); present(R, 2.72, 0, 1.05, 0.34, 0.2, 0.3, 0.1, 3, silk);
  present(R, 1.72, 0, 1.5, 0.2, 0.115, 0.16, -0.5, 3, gold); present(R, 2.1, 0, 1.62, 0.17, 0.09, 0.24, 0.6, 2, silk);

  /* ---- rug ---- */
  R.add('rug', sheet(64, 44, (u, v) => { const x = u * 2 - 1, z = v * 2 - 1, e = smooth(1, 0.96, max(abs(x), abs(z))); return [0.24 + x * 1.32 + 0.008 * sin(z * 6), 0.004 + 0.014 * e + 0.0035 * noise(u * 14, v * 10, 2) * e, 2.0 + z * 0.88 + 0.008 * sin(x * 5)]; }, (u, v) => [u, 1 - v], true), {});
  for (const s of [-1, 1]) for (let i = 0; i < 84; i++) { const z = 2.0 + mix(-0.87, 0.87, i / 83), x = 0.24 + s * 1.315; R.add('linen', tube([[x, 0.01, z], [x + s * 0.03, 0.007, z + (rs() - 0.5) * 0.01], [x + s * 0.065, 0.004, z + (rs() - 0.5) * 0.024]], 0.0045, 4), { tint: [0.8, 0.72, 0.58] }); }

  /* ---- armchair, throw and cushion ---- */
  for (const q of CHAIR.parts) {
    const m = CHAIR.m.clone().multiply(place(q.c, q.rot));
    R.add('leather', rbox(q.s, q.r, 0.05, undefined, { uvScale: 2.1, uvOff: [q.c[0] * 5, q.c[1] * 7], warp: (c, n) => { const h = q.s.map((s) => s / 2), e = (1 - (c[0] / h[0]) ** 2) * (1 - (c[1] / h[1]) ** 2), f = (1 - (c[0] / h[0]) ** 2) * (1 - (c[2] / h[2]) ** 2); const k = (q.puff ?? 0) * (abs(n[2]) * e + abs(n[1]) * f) + 0.006 * fbm(c[0] * 6 + q.c[0] * 9, c[1] * 6, c[2] * 6); return c.map((v, i) => v + n[i] * k); } }), { m, tint: [0.86, 0.62, 0.46] });
  }
  for (const [x, z] of [[-0.36, 0.34], [0.36, 0.34], [-0.36, -0.32], [0.36, -0.32]]) R.add('wood', lathe([[0.02, 0], [0.03, 0.12], [0.001, 0.13]], 10), { m: CHAIR.m.clone().multiply(place([x, 0, z])), tint: [0.34, 0.22, 0.14] });
  for (const s of [-1, 1]) for (let i = 0; i < 15; i++) { const a = -0.2 + (i / 14) * (PI + 0.4); R.add('iron', ball(0.0068, 7, [1, 1, 0.6]), { m: CHAIR.m.clone().multiply(place([s * 0.385 + cos(a) * 0.078, 0.54 + sin(a) * 0.078 - (i < 1 || i > 13 ? 0.02 : 0), 0.443])), tint: [0.62, 0.43, 0.2] }); }
  cushion(R, 'plaid', CHAIR.m.clone().multiply(place([-0.09, 0.71, -0.13], [-0.36, 0.1, 0.12])), 0.4, 0.4, 0.17, [1, 1, 1], 1.6);
  if (cloth) {
    const { clothU: U, clothV: V, w, h } = PUT, P = (i, j) => { const k = (j * (U + 1) + i) * 3; return [cloth[k], cloth[k + 1], cloth[k + 2]]; };
    const g = sheet(U, V, (u, v) => P(round(u * U), round(v * V)), (u, v) => [u * w, v * h]);
    const n = weldNormals(g.p, g.x), t = 0.011;
    R.add('cable', { ...g, n, p: g.p.map((q, i) => vadd(q, n[i], t)) }, { tint: [0.84, 0.76, 0.64] });
    R.add('cable', { ...g, n: n.map((q) => q.map((c) => -c)), p: g.p.map((q, i) => vadd(q, n[i], -0.004)), x: g.x.map((_, i, a) => a[i % 3 === 1 ? i + 1 : i % 3 === 2 ? i - 1 : i]) }, { tint: [0.8, 0.72, 0.6] });
    for (const j of [0, V]) for (let i = 0; i <= U; i++) for (let k = 0; k < 1; k++) { const a = P(i, j), b = P(i, j ? V - 1 : 1), d = norm(vsub(a, b)); R.add('linen', tube([a, vadd(vadd(a, d, 0.035), [0, -0.012, 0]), vadd(vadd(a, d, 0.055), [(rs() - 0.5) * 0.012, -0.045, (rs() - 0.5) * 0.012])], 0.0042, 5), { tint: [0.84, 0.76, 0.64] }); }
  }

  /* ---- little table: cocoa, cookies for Santa, a book ---- */
  buildTable(R, rs);
  furnish(R);
  // three sprigs in five come first, so the low preset can draw a thinner but even set
  const nd = R.inst.needle; R.inst.needle = [...nd.filter((_, i) => i % 5 < 3), ...nd.filter((_, i) => i % 5 > 2)];
  return R;
}

function hewn(seed, amt) {
  return (c, n) => { const f = fbm(c[0] * 3.1 + seed, c[1] * 9, c[2] * 9 + seed) * 1.2 + 0.5 * noise(c[0] * 13 + seed, c[1] * 16, c[2] * 16); return c.map((v, i) => v + n[i] * f * amt); };
}

function lantern(R, x, y, z, w, h, seed) {
  const t = [0.1, 0.092, 0.085], m = place([x, y, z], [0, 0.25, 0]), at = (p) => m.clone().multiply(p);
  R.add('iron', rbox([w, 0.018, w], 0.004, 0.05), { m: at(place([0, 0.012, 0])), tint: t });
  R.add('iron', rbox([w, 0.014, w], 0.004, 0.05), { m: at(place([0, h * 0.7, 0])), tint: t });
  for (const a of [-1, 1]) for (const b of [-1, 1]) R.add('iron', rbox([0.009, h * 0.7, 0.009], 0.002, 0.06), { m: at(place([a * w * 0.46, h * 0.35, b * w * 0.46])), tint: t });
  R.add('iron', lathe([[w * 0.68, 0], [w * 0.4, h * 0.13], [w * 0.16, h * 0.17], [w * 0.15, h * 0.23], [w * 0.2, h * 0.235], [0.001, h * 0.28]], 4), { m: at(place([0, h * 0.71, 0], [0, PI / 4, 0])), tint: t });
  R.add('iron', tube(Array.from({ length: 17 }, (_, i) => { const a = (i / 16) * PI; return [cos(a) * w * 0.3, h * 0.96 + sin(a) * h * 0.2, 0]; }), 0.0032, 6), { m, tint: t });
  candle(R, x, y + 0.02, z, w * 0.24, h * 0.3, seed);
}

function buildWindow(R, rs) {
  const { x0, x1, y0, y1 } = PLAN.window, w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, t = [0.56, 0.38, 0.25], z = -0.07;
  const bar = (c, s, tint = t, seed = 1) => R.add('wood', rbox(s, 0.007, 0.06, undefined, { uvScale: 0.9, uvOff: [seed, seed * 1.7], turn: s[1] > s[0], warp: hewn(seed, 0.002) }), { m: place(c), tint });
  // reveal and casing
  for (const [c, s] of [[[cx, y1 + 0.06, 0.035], [w + 0.3, 0.14, 0.12]], [[x0 - 0.06, (y0 + y1) / 2, 0.03], [0.14, h, 0.105]], [[x1 + 0.06, (y0 + y1) / 2, 0.03], [0.14, h, 0.105]]]) bar(c, s, [0.5, 0.33, 0.21], c[0] * 3 + 9);
  for (const [c, s] of [[[cx, y1 + 0.012, -0.08], [w, 0.03, 0.2]], [[x0 - 0.012, (y0 + y1) / 2, -0.08], [0.03, h, 0.2]], [[x1 + 0.012, (y0 + y1) / 2, -0.08], [0.03, h, 0.2]]]) bar(c, s, [0.46, 0.3, 0.19], c[1] * 5);
  bar([cx, y0 - 0.02, 0.04], [w + 0.34, 0.05, 0.36], [0.62, 0.43, 0.28], 4);
  bar([cx, y0 - 0.085, 0.02], [w + 0.2, 0.09, 0.13], [0.48, 0.32, 0.2], 6);
  // sashes and glazing bars
  for (const s of [-1, 1]) {
    const c = cx + s * w / 4, hw = w / 4;
    for (const e of [-1, 1]) bar([c + e * (hw - 0.026), (y0 + y1) / 2, z], [0.05, h, 0.045], t, s * 3 + e);
    bar([c, y0 + 0.032, z], [hw * 2 - 0.05, 0.062, 0.045], t, s + 11); bar([c, y1 - 0.026, z], [hw * 2 - 0.05, 0.05, 0.045], t, s + 13);
    bar([c, (y0 + y1) / 2, z], [0.022, h - 0.06, 0.03], t, s + 15);
    for (const f of [1 / 3, 2 / 3]) bar([c, y0 + 0.03 + (h - 0.03) * f, z], [hw * 2 - 0.05, 0.022, 0.03], t, s + 17 + f);
  }
  for (const s of [-1, 1]) R.add('iron', tube(curve([[cx + s * 0.02, 1.6, z + 0.03], [cx + s * 0.02, 1.6, z + 0.05], [cx + s * 0.02, 1.54, z + 0.053]], 6), 0.006, 7), { tint: [0.6, 0.42, 0.2] });
  // on the sill
  candle(R, cx + 0.36, y0 + 0.005, 0.1, 0.036, 0.17, 21); candle(R, cx + 0.46, y0 + 0.005, 0.13, 0.034, 0.1, 22); candle(R, cx + 0.27, y0 + 0.005, 0.13, 0.03, 0.075, 23);
  lantern(R, x0 + 0.2, y0 + 0.005, 0.08, 0.15, 0.26, 24);
  for (let i = 0; i < 46; i++) { const s = i % 2 ? 1 : -1, x = cx + 0.36 + (rs() - 0.5) * 0.5; sprig(R, 'needle', [x, y0 + 0.012 + rs() * 0.012, 0.15 + rs() * 0.03], [s * 1, 0.12 + rs() * 0.25, (rs() - 0.2) * 0.8], 0.09 + rs() * 0.04, rs() * 6, 0.9); }
  pinecone(R, place([cx + 0.13, y0 + 0.035, 0.16], [1.4, 0.4, 0.2]), 0.062, 77); pinecone(R, place([cx + 0.58, y0 + 0.035, 0.16], [1.5, -0.5, 1.2]), 0.056, 78);
  // string of lights along the head of the window
  for (let i = 0; i <= 26; i++) { const u = i / 26, k = (u * 3) % 1; lightBulb(R, [x0 - 0.1 + u * (w + 0.2), y1 + 0.085 - 0.13 * 4 * k * (1 - k), 0.108], 0, 0.8, i % 7); }
  for (let s = 0; s < 3; s++) R.add('plain', tube(Array.from({ length: 13 }, (_, i) => { const k = i / 12; return [x0 - 0.1 + ((s + k) / 3) * (w + 0.2), y1 + 0.091 - 0.13 * 4 * k * (1 - k), 0.103]; }), 0.0017, 5), { tint: [0.05, 0.08, 0.05] });
  // heavy linen curtain gathered at the left
  R.add('linen', sheet(120, 24, (u, v) => { const tie = Math.exp(-(((v - 0.62) / 0.16) ** 2)), sp = mix(0.52, 0.2, tie * 0.9), a = u * TAU * 7.5, f = 0.036 * (1 - 0.35 * tie); return [x0 - 0.36 + (u - 0.18) * sp + 0.012 * sin(a * 0.5 + v * 3), mix(2.62, 0.03, v), 0.155 + f * sin(a + 0.6 * sin(v * 4)) + 0.02 * noise(u * 9, v * 5, 1)]; }, (u, v) => [u * 1.4, v * 2.6], true), { tint: [0.6, 0.075, 0.075] });
  R.add('iron', tube([[x0 - 0.62, 2.64, 0.155], [cx, 2.64, 0.155], [x1 + 0.14, 2.64, 0.155]], 0.011, 9), { tint: [0.14, 0.12, 0.1] });
  R.add('iron', ball(0.022, 12), { m: place([x1 + 0.15, 2.64, 0.155]), tint: [0.14, 0.12, 0.1] });
}

function basket(R, x, y, z, rs) {
  const h = 0.2, rx = 0.2, rz = 0.155;
  const wall = (a, v) => { const k = 0.84 + 0.16 * v + 0.02 * sin(v * PI); return [cos(a) * rx * k, v * h, sin(a) * rz * k]; };
  const m = place([x, y, z], [0, -0.16, 0]);
  R.add('plain', sheet(40, 5, (u, v) => wall(-u * TAU, v).map((c, i) => (i === 1 ? c : c * 0.95)), undefined, true), { m, tint: [0.12, 0.07, 0.035] });
  for (let j = 0; j < 10; j++) R.add('wood', tube(Array.from({ length: 73 }, (_, i) => { const a = (i / 72) * TAU, c = wall(a, (j + 0.5) / 10), o = 1 + 0.03 * sin(a * 18 + (j % 2) * PI); return [c[0] * o, c[1], c[2] * o]; }), 0.0098, 6, { caps: false, uvs: 2 }), { m, tint: j % 2 ? [0.72, 0.47, 0.27] : [0.62, 0.4, 0.23] });
  R.add('wood', tube(Array.from({ length: 73 }, (_, i) => { const a = (i / 72) * TAU, c = wall(a, 1.02); return [c[0] * 1.02, c[1] + 0.004 * sin(a * 24), c[2] * 1.02]; }), 0.0145, 8, { caps: false, uvs: 2 }), { m, tint: [0.7, 0.46, 0.26] });
  for (const s of [-1, 1]) R.add('wood', tube(Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * PI; return [s * (rx * 1.02 + 0.012), h + sin(a) * 0.06, cos(a) * 0.055]; }), 0.0085, 7, { uvs: 2 }), { m, tint: [0.66, 0.42, 0.24] });
  const put = [[-0.09, 0.15, 0.03, 0.055, 1.35, 0.1], [0.02, 0.14, 0.05, 0.058, 1.62, -0.12], [0.115, 0.15, 0.01, 0.05, 1.45, 0.2], [-0.045, 0.235, 0.0, 0.056, 1.5, 0.05], [0.066, 0.238, 0.02, 0.052, 1.66, -0.1], [0.01, 0.312, -0.01, 0.048, 1.4, 0.16]];
  put.forEach(([px, py, pz, r, ry, tilt], i) => log(R, { len: 0.29 + rs() * 0.05, r, wedge: i % 3 === 1 ? 0 : 1.9 + rs() * 0.7, seed: 40 + i, seg: 18, m: m.clone().multiply(place([px, py, pz], [i * 1.3, ry, tilt], 1)) }));
}

function buildTree(R, rs) {
  const { x: X, z: Z, h: H, r: RR } = PLAN.tree, y0 = 0.24;
  R.add('bark', tube(curve([[X, 0.02, Z], [X + 0.01, 1, Z], [X, H - 0.05, Z]], 10), (t) => 0.036 * (1 - t * 0.85), 9, { uvs: 2 }), {});
  R.add('basket', lathe([[0.17, 0], [0.18, 0.02], [0.205, 0.2], [0.2, 0.215], [0.18, 0.2], [0.001, 0.19]], 28, 3), { m: place([X, 0, Z]), tint: [0.5, 0.32, 0.18] });
  R.add('fleece', lathe(Array.from({ length: 12 }, (_, i) => [RR * 0.42 * (1 - i / 11) ** 0.9 + 0.012, y0 + 0.05 + (i / 11) * (H - y0 - 0.25)]), 18, 1, (a, y) => 1 + 0.5 * noise(cos(a) * 3, y * 9, sin(a) * 3)), { m: place([X, 0, Z]), tint: [0.02, 0.035, 0.018] }); // dark heart
  const shape = (t) => RR * (1 - t) ** 0.86 * (0.94 + 0.12 * sin(t * 34)) + 0.02;
  let n = 0;
  for (let b = 0; b < 300; b++) {
    const t = ((b + 0.5) / 300) ** 1.18, y = y0 + t * (H - y0 - 0.06), a = b * 2.39996 + (rs() - 0.5) * 0.4, L = shape(t) * (0.84 + rs() * 0.28), dr = mix(-0.16, 0.42, t);
    const at = (u) => [X + cos(a) * L * u, y + L * (dr * u - 0.24 * u * u * (1 - t) + 0.12 * u ** 4), Z + sin(a) * L * u];
    R.add('bark', tube([at(0), at(0.5), at(0.95)], (q) => 0.006 * (1 - q * 0.7) * (1.4 - t), 4, { caps: false }), { tint: [0.6, 0.55, 0.5] });
    const m = max(5, round(L * 32));
    for (let i = 0; i < m; i++) {
      const u = mix(0.24, 1, (i + rs() * 0.5) / m), c = at(u), s = i % 2 ? 1 : -1, sp = mix(1.05, 0.25, u ** 2), l = mix(0.17, 0.125, u) * (0.85 + rs() * 0.35) * mix(1, 0.72, t);
      sprig(R, 'needle', c, [cos(a + s * sp), dr * 0.7 - 0.12 + (rs() - 0.5) * 0.35, sin(a + s * sp)], l, rs() * 6.3, mix(0.55, 1.12, u) * (0.88 + rs() * 0.24)); n++;
    }
  }
  for (let i = 0; i < 7; i++) sprig(R, 'needle', [X, H - 0.06, Z], [(rs() - 0.5) * 0.7, 1, (rs() - 0.5) * 0.7], 0.13, rs() * 6, 1.1);
  for (let i = 0; i < 210; i++) { const t = (i + 0.5) / 210, y = y0 + 0.02 + t * (H - y0 - 0.12), a = i * 0.47 + 0.4, r = shape(t) * (0.86 + 0.13 * rs()); lightBulb(R, [X + cos(a) * r, y + 0.01 - 0.12 * r, Z + sin(a) * r], 0, 1.1, i % 7); }
  const tones = [[0.8, 0.04, 0.05], [0.95, 0.62, 0.2], [0.8, 0.04, 0.05], [0.86, 0.8, 0.7], [0.12, 0.26, 0.17]];
  for (let i = 0; i < 84; i++) {
    const t = 0.12 + ((i + 0.5) / 84) ** 1.1 * 0.81, y = y0 + 0.02 + t * (H - y0), a = i * 2.39996 + 1.1, r = shape(t) * 1.06, q = 0.029 + rs() * 0.013 - t * 0.008, p = [X + cos(a) * r, y - 0.17 * r - 0.01, Z + sin(a) * r];
    R.put('bauble', { pos: p, r: q, tint: tones[i % 5] });
    R.add('iron', tube([[p[0], p[1] + q * 0.92, p[2]], [p[0], p[1] + q * 1.18, p[2]]], q * 0.24, 8), { tint: [0.8, 0.6, 0.28] });
  }
  for (let i = 0; i < 9; i++) { const t = 0.1 + i * 0.085, a = i * 2.1 + 2.4, r = shape(t); pinecone(R, place([X + cos(a) * r, y0 + t * (H - y0) - 0.15 * r, Z + sin(a) * r], [PI + 0.2, a, 0.1]), 0.055, i + 60); }
  // straw star
  const g = { p: [], uv: [], x: [] }, c = [0, 0, 0];
  for (const s of [1, -1]) for (let i = 0; i < 10; i++) { const a = PI / 2 + (i * PI) / 5, b = PI / 2 + ((i + 1) * PI) / 5, r1 = i % 2 ? 0.044 : 0.105, r2 = i % 2 ? 0.105 : 0.044, k = g.p.length; g.p.push([0, 0, 0.024 * s], [cos(a) * r1, sin(a) * r1, 0], [cos(b) * r2, sin(b) * r2, 0]); g.uv.push(c, c, c); g.x.push(...(s > 0 ? [k, k + 1, k + 2] : [k, k + 2, k + 1])); }
  g.n = []; for (let i = 0; i < g.p.length; i += 3) { const n2 = norm(cross(vsub(g.p[g.x[i + 1]], g.p[g.x[i]]), vsub(g.p[g.x[i + 2]], g.p[g.x[i]]))); g.n.push(n2, n2, n2); }
  g.uv = g.p.map(() => [0, 0]);
  R.add('star', g, { m: place([X, H + 0.075, Z + 0.01], [0, -0.35, 0]), tint: [1, 0.72, 0.3], heat: 1 });
  R.lamps.push([X, H + 0.08, Z + 0.06, 0.35]);
}

function buildTable(R, rs) {
  const x = -0.62, z = 1.92, y = 0.47, m = place([x, 0, z]), M = (p, r = [0, 0, 0], s = 1) => place([x + p[0], y + p[1], z + p[2]], r, s);
  R.add('table', { ...lathe([[0.001, -0.035], [0.3, -0.035], [0.322, -0.026], [0.328, -0.012], [0.322, -0.003], [0.305, 0], [0.27, 0], [0.235, 0], [0.2, 0], [0.165, 0], [0.13, 0], [0.095, 0], [0.06, 0], [0.03, 0], [0.001, 0]], 48, 1, (a) => 1 + 0.008 * noise(cos(a) * 4, sin(a) * 4, 2)), }, { m: M([0, 0, 0]), tint: [0.86, 0.62, 0.42] });
  const b = R.b.table; for (let i = 0; i < b.count; i++) { b.uv[i * 2] = b.p[i * 3] * 0.9; b.uv[i * 2 + 1] = b.p[i * 3 + 2] * 0.9; }
  for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + 0.5; R.add('wood', tube([[cos(a) * 0.17, y - 0.03, sin(a) * 0.17], [cos(a) * 0.21, y / 2, sin(a) * 0.21], [cos(a) * 0.25, 0, sin(a) * 0.25]], (t) => 0.021 - 0.006 * t, 10), { m, tint: [0.5, 0.33, 0.21] }); }
  // mug of cocoa
  const mx = -0.1, mz = 0.12, mug = M([mx, 0.002, mz], [0, -0.5, 0]);
  R.add('ceramic', lathe([[0.001, 0.0], [0.034, 0], [0.041, 0.006], [0.0432, 0.022], [0.0435, 0.026], [0.0435, 0.031], [0.0436, 0.05], [0.0436, 0.07], [0.0435, 0.082], [0.0435, 0.088], [0.0425, 0.0935], [0.04, 0.0925], [0.0393, 0.085], [0.0393, 0.075]], 30), { m: mug, color: (P, q) => (q[1] > 0.03 && q[1] < 0.086 ? [0.55, 0.045, 0.05, 0] : [0.88, 0.83, 0.74, 0]) });
  R.add('ceramic', tube(curve([[0.04, 0.075, 0], [0.062, 0.076, 0], [0.074, 0.055, 0], [0.066, 0.028, 0], [0.041, 0.02, 0]], 18), 0.0058, 9), { m: mug, tint: [0.88, 0.83, 0.74] });
  R.add('ceramic', lathe([[0.0395, 0.079], [0.02, 0.0795], [0.001, 0.0795]], 24), { m: mug, tint: [0.2, 0.1, 0.055] });
  for (const [a, c, d] of [[-0.013, 0.01, 0.2], [0.013, 0.012, 1], [0.002, -0.014, 2], [-0.02, -0.012, 1.4], [0.021, -0.01, 0.6]]) R.add('fleece', rbox([0.0165, 0.0145, 0.0165], 0.0055, 0.02), { m: mug.clone().multiply(place([a, 0.0835, c], [0.1 * d, d, 0.12])), tint: [0.97, 0.93, 0.87] });
  R.put('steam', { pos: [x + mx, y + 0.095, z + mz] });
  // cookies
  const px = 0.1, pz = 0.13;
  R.add('ceramic', lathe([[0.001, 0], [0.05, 0], [0.056, 0.004], [0.092, 0.0115], [0.0935, 0.0135], [0.09, 0.0145], [0.056, 0.0075], [0.001, 0.0065]], 36), { m: M([px, 0.001, pz]), tint: [0.9, 0.87, 0.8] });
  [[-0.03, 0.014, 0.012, 0.0, 0], [0.032, 0.014, 0.018, 0.05, 1], [0.002, 0.014, -0.036, -0.04, 2], [0.0, 0.027, 0.004, 0.12, 3], [0.03, 0.036, -0.012, 0.5, 4]].forEach(([a, h, c, t, k]) => {
    const Q = M([px + a, h, pz + c], [t, k, t * 0.6]);
    R.add('plain', ball(0.031, 18, [1, 0.24, 1], 0.16, k * 7), { m: Q, color: (P, q) => { const e = noise(q[0] * 90 + k, q[1] * 90, q[2] * 90) * 0.12, r = hypot(q[0], q[2]) / 0.031; return [0.6 + e - r * 0.13, 0.36 + e * 0.8 - r * 0.12, 0.16 + e * 0.4 - r * 0.07, 0]; } });
    for (let i = 0; i < 7; i++) { const an = i * 2.4 + k, r = 0.006 + 0.0066 * sqrt(i) * 1.2; R.add('plain', ball(0.0038, 6, [1, 0.8, 1]), { m: Q.clone().multiply(place([cos(an) * r, 0.0068 - r * r * 3, sin(an) * r])), tint: [0.09, 0.04, 0.022] }); }
  });
  // open book with a ribbon
  const bk = M([0.02, 0.004, -0.13], [0, 0.22, 0]);
  R.add('leather', rbox([0.31, 0.006, 0.205], 0.002, 0.04), { m: bk, tint: [0.42, 0.09, 0.07] });
  for (const s of [-1, 1]) {
    const top = (u) => 0.006 + 0.021 * (1 - (1 - min(1, u * 5)) ** 2) * (1 - 0.35 * u) + 0.002 * sin(u * 9);
    R.add('page', sheet(16, 8, (u, v) => [s * u * 0.148, top(u), (v - 0.5) * 0.196], (u, v) => [s > 0 ? 0.5 + u * 0.5 : 0.5 - u * 0.5, v], s > 0), { m: bk, tint: [0.93, 0.87, 0.74] });
    R.add('plain', sheet(1, 2, (u, v) => [s * 0.148, mix(0.003, top(1), v), (u - 0.5) * 0.196], undefined, s > 0), { m: bk, tint: [0.8, 0.72, 0.58] });
    for (const e of [-1, 1]) R.add('plain', sheet(12, 1, (u, v) => [s * u * 0.148, mix(0.003, top(u), v), e * 0.098], undefined, s * e < 0), { m: bk, tint: [0.8, 0.72, 0.58] });
  }
  candle(R, x - 0.19, y + 0.002, z - 0.06, 0.033, 0.075, 31); candle(R, x + 0.2, y + 0.002, z - 0.08, 0.028, 0.055, 32);
}

export { smooth, clamp, fbm, weldNormals, vadd, vsub, norm, log, sprig, lightBulb, bow, pinecone, candle, lantern, present, giftUV, hewn };
