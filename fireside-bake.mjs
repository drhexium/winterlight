/* Traces the light of the fire, the candles and the window through the fireside room once, offline.
 *   node fireside-bake.mjs [quality 0.25..2]
 * Writes src/fireside-cloth.bin (the draped throw) and src/fireside-light.bin (5 values per vertex).
 * Run it again after any change to src/fireside-geo.js. */
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { cpus } from 'node:os';
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import * as THREE from 'three';
import { buildRoom, PLAN, CHAIR, CLOTH } from './src/fireside-geo.js';

const { sin, cos, PI, max, min, abs, hypot, sqrt, round, floor } = Math;
const here = (f) => new URL(f, import.meta.url);

/* ---------------- the throw falls over the arm of the chair ---------------- */
function drape() {
  const { clothU: U, clothV: V, w, h } = CLOTH, W = U + 1, N = W * (V + 1);
  const p = new Float64Array(N * 3), q = new Float64Array(N * 3);
  const parts = CHAIR.parts.map((k) => {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(...k.c), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(k.rot ?? [0, 0, 0]))), new THREE.Vector3(1, 1, 1));
    return { m: m.elements, i: m.clone().invert().elements, h: k.s.map((s) => s / 2 + (k.puff ?? 0) * 0.55), r: k.r };
  });
  const turn = -0.16;
  for (let j = 0; j <= V; j++) for (let i = 0; i < W; i++) {
    const a = (i / U - 0.5) * w, b = (j / V - 0.5) * h, k = (j * W + i) * 3;
    p[k] = 0.2 + b * cos(turn) - a * sin(turn); p[k + 1] = 0.74 + 0.012 * sin(a * 21 + b * 6) + 0.01 * sin(b * 17); p[k + 2] = 0.27 + a * cos(turn) + b * sin(turn);
  }
  q.set(p);
  const C = [], add = (a, b, s) => { const l = hypot(p[a * 3] - p[b * 3], p[a * 3 + 1] - p[b * 3 + 1], p[a * 3 + 2] - p[b * 3 + 2]); C.push([a, b, l, s]); };
  const id = (i, j) => j * W + i, du = w / U, dv = h / V;
  for (let j = 0; j <= V; j++) for (let i = 0; i < W; i++) {
    if (i < U) C.push([id(i, j), id(i + 1, j), du, 1]); if (j < V) C.push([id(i, j), id(i, j + 1), dv, 1]);
    if (i < U && j < V) { const d = hypot(du, dv); C.push([id(i, j), id(i + 1, j + 1), d, 0.35], [id(i + 1, j), id(i, j + 1), d, 0.35]); }
    if (i < U - 1) C.push([id(i, j), id(i + 2, j), du * 2, 0.22]); if (j < V - 1) C.push([id(i, j), id(i, j + 2), dv * 2, 0.22]);
  }
  const skin = 0.014;
  for (let s = 0; s < 1500; s++) {
    for (let k = 0; k < N; k++) for (let e = 0; e < 3; e++) { const i = k * 3 + e, v = (p[i] - q[i]) * 0.985; q[i] = p[i]; p[i] += v - (e === 1 ? 9.8 / 200 / 200 : 0); }
    for (let it = 0; it < 7; it++) {
      for (const [a, b, l, st] of C) {
        const i = a * 3, j = b * 3, x = p[j] - p[i], y = p[j + 1] - p[i + 1], z = p[j + 2] - p[i + 2], d = sqrt(x * x + y * y + z * z) || 1e-9, f = ((d - l) / d) * 0.5 * st;
        p[i] += x * f; p[i + 1] += y * f; p[i + 2] += z * f; p[j] -= x * f; p[j + 1] -= y * f; p[j + 2] -= z * f;
      }
      for (let k = 0; k < N; k++) {
        const i = k * 3; let hit = false;
        for (const c of parts) {
          const [x, y, z] = [p[i], p[i + 1], p[i + 2]], I = c.i;
          const l = [I[0] * x + I[4] * y + I[8] * z + I[12], I[1] * x + I[5] * y + I[9] * z + I[13], I[2] * x + I[6] * y + I[10] * z + I[14]];
          const g = l.map((v, e) => abs(v) - (c.h[e] - c.r)), o = g.map((v) => max(v, 0)), out = hypot(...o), ins = min(max(g[0], g[1], g[2]), 0), dist = out + ins - c.r - skin;
          if (dist >= 0) continue;
          let n; if (out > 1e-6) n = o.map((v, e) => (v / out) * Math.sign(l[e])); else { const e = g.indexOf(max(...g)); n = [0, 0, 0]; n[e] = Math.sign(l[e]); }
          const M = c.m, wn = [M[0] * n[0] + M[4] * n[1] + M[8] * n[2], M[1] * n[0] + M[5] * n[1] + M[9] * n[2], M[2] * n[0] + M[6] * n[1] + M[10] * n[2]];
          for (let e = 0; e < 3; e++) p[i + e] -= wn[e] * dist; hit = true;
          if (s > 120) { const d = [0, 1, 2].map((e) => p[i + e] - q[i + e]), nd = d[0] * wn[0] + d[1] * wn[1] + d[2] * wn[2]; for (let e = 0; e < 3; e++) p[i + e] -= (d[e] - nd * wn[e]) * 0.8; } // wool grips
        }
        if (p[i + 1] < 0.012) { p[i + 1] = 0.012; hit = true; }
        if (hit && it === 6) for (let e = 0; e < 3; e++) q[i + e] += (p[i + e] - q[i + e]) * 0.92; // friction
      }
    }
  }
  const v = new THREE.Vector3(), out = new Float32Array(N * 3);
  for (let k = 0; k < N; k++) v.set(p[k * 3], p[k * 3 + 1], p[k * 3 + 2]).applyMatrix4(CHAIR.m).toArray(out, k * 3);
  return out;
}

/* ---------------- bounding volume tree over every triangle ---------------- */
function buildTree(T) {
  const n = T.length / 9, cen = new Float32Array(n * 3), lo = new Float32Array(n * 3), hi = new Float32Array(n * 3), idx = new Uint32Array(n).map((_, i) => i);
  for (let i = 0; i < n; i++) for (let e = 0; e < 3; e++) { const a = T[i * 9 + e], b = T[i * 9 + 3 + e], c = T[i * 9 + 6 + e]; lo[i * 3 + e] = min(a, b, c); hi[i * 3 + e] = max(a, b, c); cen[i * 3 + e] = (lo[i * 3 + e] + hi[i * 3 + e]) / 2; }
  const box = [], meta = [];
  const make = (s, e) => {
    const k = meta.length / 2, L = [1e9, 1e9, 1e9], H = [-1e9, -1e9, -1e9], cl = [1e9, 1e9, 1e9], ch = [-1e9, -1e9, -1e9]; meta.push(0, 0);
    for (let i = s; i < e; i++) for (let a = 0; a < 3; a++) { const t = idx[i] * 3 + a; L[a] = min(L[a], lo[t]); H[a] = max(H[a], hi[t]); cl[a] = min(cl[a], cen[t]); ch[a] = max(ch[a], cen[t]); }
    box.push(...L, ...H);
    if (e - s <= 4) { meta[k * 2] = s; meta[k * 2 + 1] = e - s; return k; }
    let best = 1e30, ax = -1, cut = 0; const B = 12;
    for (let a = 0; a < 3; a++) {
      const w = ch[a] - cl[a]; if (w < 1e-7) continue;
      const cnt = new Uint32Array(B), bl = Array.from({ length: B }, () => [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]);
      for (let i = s; i < e; i++) { const t = idx[i] * 3, b = min(B - 1, floor(((cen[t + a] - cl[a]) / w) * B)), q = bl[b]; cnt[b]++; for (let c = 0; c < 3; c++) { q[c] = min(q[c], lo[t + c]); q[c + 3] = max(q[c + 3], hi[t + c]); } }
      const area = (q) => { const x = q[3] - q[0], y = q[4] - q[1], z = q[5] - q[2]; return x < 0 ? 0 : x * y + y * z + z * x; }, grow = (q, r) => { for (let c = 0; c < 3; c++) { q[c] = min(q[c], r[c]); q[c + 3] = max(q[c + 3], r[c + 3]); } };
      const right = Array(B).fill(0); let q = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], c = 0;
      for (let b = B - 1; b > 0; b--) { grow(q, bl[b]); c += cnt[b]; right[b] = area(q) * c; }
      q = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; c = 0;
      for (let b = 0; b < B - 1; b++) { grow(q, bl[b]); c += cnt[b]; const f = area(q) * c + right[b + 1]; if (c && c < e - s && f < best) { best = f; ax = a; cut = cl[a] + (w * (b + 1)) / B; } }
    }
    let m = (s + e) >> 1;
    if (ax >= 0) { let i = s, j = e - 1; while (i <= j) { if (cen[idx[i] * 3 + ax] < cut) i++; else { const t = idx[i]; idx[i] = idx[j]; idx[j--] = t; } } if (i > s && i < e) m = i; }
    make(s, m); const r = make(m, e); meta[k * 2] = r; meta[k * 2 + 1] = 0; return k;
  };
  make(0, n);
  return { box, meta, idx };
}
const shared = (A, src) => { const b = new A(new SharedArrayBuffer(src.length * A.BYTES_PER_ELEMENT)); b.set(src); return b; };

const ALBEDO = { stone: [0.5, 0.47, 0.43], wood: [0.62, 0.52, 0.42], pine: [0.56, 0.4, 0.26], floor: [0.62, 0.52, 0.42], beam: [0.6, 0.5, 0.4], bark: [0.25, 0.2, 0.16], end: [0.6, 0.45, 0.3], char: [0.06, 0.05, 0.05], ember: [0.1, 0.1, 0.1], iron: [0.6, 0.6, 0.6], leather: [0.36, 0.2, 0.13], rug: [0.4, 0.16, 0.12], table: [0.6, 0.5, 0.4], gift: [0.5, 0.25, 0.2], plaid: [0.45, 0.12, 0.1], page: [0.9, 0.9, 0.9], basket: [0.7, 0.6, 0.5] };
const FIRE = { x: PLAN.fire.x, y: PLAN.fire.floor + 0.09, z: 0.28 };

if (isMainThread) {
  const t0 = Date.now(), q = Number(process.argv[2]) || 1;
  const cloth = drape();
  const cq = new Int16Array(cloth.length).map((_, i) => round(cloth[i] * 8192));
  writeFileSync(here('src/fireside-cloth.bin'), Buffer.from(cq.buffer));
  const R = buildRoom(Float32Array.from(cq, (v) => v / 8192)); // exactly what the page will build
  const tri = [], alb = [];
  for (const [name, b] of Object.entries(R.b)) if (name !== 'shade') for (let i = 0; i < b.x.length; i += 3) {
    for (let k = 0; k < 3; k++) tri.push(b.p[b.x[i + k] * 3], b.p[b.x[i + k] * 3 + 1], b.p[b.x[i + k] * 3 + 2]);
    const c = b.x[i] * 4, a = ALBEDO[name] ?? [0.9, 0.9, 0.9]; alb.push(min(0.85, (a[0] * b.c[c] * 0.5 + a[1] * b.c[c + 1] * 0.36 + a[2] * b.c[c + 2] * 0.14)));
  }
  for (const s of R.inst.needle) { // each sprig blocks light like two crossed blades
    const [x, y, z] = s.pos, d = s.dir, l = s.len, a = abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], u = [d[1] * a[2] - d[2] * a[1], d[2] * a[0] - d[0] * a[2], d[0] * a[1] - d[1] * a[0]], v = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]];
    for (const e of [u, v]) { const w = l * 0.075; tri.push(x + d[0] * l * 0.1 + e[0] * w, y + d[1] * l * 0.1 + e[1] * w, z + d[2] * l * 0.1 + e[2] * w, x + d[0] * l * 0.1 - e[0] * w, y + d[1] * l * 0.1 - e[1] * w, z + d[2] * l * 0.1 - e[2] * w, x + d[0] * l, y + d[1] * l, z + d[2] * l); alb.push(0.06); }
  }
  const F = PLAN.front, L = PLAN.left, RR = PLAN.right, T = PLAN.top; // the wall behind the viewer
  tri.push(L, 0, F, RR, 0, F, RR, T, F, L, 0, F, RR, T, F, L, T, F); alb.push(0.3, 0.3);
  const TT = shared(Float32Array, tri), tree = buildTree(TT);
  const pts = [], owner = []; let kind = 0;
  for (const b of Object.values(R.b)) { for (let i = 0; i < b.count; i++) { pts.push(b.p[i * 3], b.p[i * 3 + 1], b.p[i * 3 + 2], b.n[i * 3], b.n[i * 3 + 1], b.n[i * 3 + 2], 0); owner.push(kind); } kind++; }
  const nv = owner.length;
  for (const s of R.inst.needle) pts.push(s.pos[0] + s.dir[0] * s.len * 0.6, s.pos[1] + s.dir[1] * s.len * 0.6, s.pos[2] + s.dir[2] * s.len * 0.6, ...s.dir, 0.03);
  for (const k of ['berry', 'bauble']) for (const s of R.inst[k]) pts.push(s.pos[0], s.pos[1], s.pos[2], 0, 0.1, 0.995, s.r * 1.3);
  const n = pts.length / 7, P = shared(Float32Array, pts), out = new Float32Array(new SharedArrayBuffer(n * 20)), next = new Int32Array(new SharedArrayBuffer(4));
  const data = { q, n, P, T: TT, alb: shared(Float32Array, alb), box: shared(Float32Array, tree.box), meta: shared(Uint32Array, tree.meta), idx: shared(Uint32Array, tree.idx), lamps: shared(Float32Array, R.lamps.flat()), out, next };
  console.log(`${n} points, ${alb.length} triangles, ${R.lamps.length} lamps, prepared in ${Date.now() - t0} ms`);
  await Promise.all(Array.from({ length: max(1, cpus().length - 2) }, () => new Promise((ok, no) => new Worker(new URL(import.meta.url), { workerData: data }).on('error', no).on('exit', ok))));
  // smooth the bounced light between close neighbours that face the same way
  const cell = 0.045, grid = new Map(), key = (x, y, z) => `${x},${y},${z}`, sm = Float32Array.from(out);
  for (let i = 0; i < nv; i++) { const k = key(floor(P[i * 7] / cell), floor(P[i * 7 + 1] / cell), floor(P[i * 7 + 2] / cell)); (grid.get(k) ?? grid.set(k, []).get(k)).push(i); }
  for (let i = 0; i < nv; i++) {
    const a = i * 7, c = [0, 1, 2].map((e) => floor(P[a + e] / cell)), s = [0, 0, 0]; let W = 0;
    for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) for (const j of grid.get(key(c[0] + x, c[1] + y, c[2] + z)) ?? []) {
      if (owner[j] !== owner[i]) continue; const b = j * 7, d2 = (P[a] - P[b]) ** 2 + (P[a + 1] - P[b + 1]) ** 2 + (P[a + 2] - P[b + 2]) ** 2; if (d2 > cell * cell) continue;
      const dn = P[a + 3] * P[b + 3] + P[a + 4] * P[b + 4] + P[a + 5] * P[b + 5]; if (dn < 0.8) continue;
      const w = Math.exp(-d2 / (cell * cell * 0.22)) * ((dn - 0.8) / 0.2) ** 2; W += w; for (let e = 0; e < 3; e++) s[e] += out[j * 5 + 2 + e] * w;
    }
    if (W > 0) for (let e = 0; e < 3; e++) sm[i * 5 + 2 + e] = s[e] / W;
  }
  const scale = [1, 1, 0, 0, 0];
  for (let e = 2; e < 5; e++) { const v = Float32Array.from({ length: n }, (_, i) => sm[i * 5 + e]).sort(); scale[e] = v[floor(n * 0.997)]; }
  const bytes = new Uint8Array(n * 5); // planar, stored as differences so it packs small
  for (let e = 0; e < 5; e++) { let prev = 0; for (let i = 0; i < n; i++) { const v = round(sqrt(min(1, sm[i * 5 + e] / scale[e])) * 127) * 2; bytes[e * n + i] = (v - prev) & 255; prev = v; } }
  const head = new Float32Array([n, ...scale.slice(2)]), pack = deflateSync(bytes, { level: 9 });
  writeFileSync(here('src/fireside-light.bin'), Buffer.concat([Buffer.from(head.buffer), pack]));
  console.log(`scales ${scale.map((v) => v.toFixed(3))}; ${(pack.length / 1024).toFixed(0)} KB; ${((Date.now() - t0) / 1000).toFixed(1)} s`);
} else {
  const { q, n, P, T, alb, box, meta, idx, lamps, out, next } = workerData;
  const stack = new Uint32Array(128); let hitT = 0, hitI = -1;
  const trace = (ox, oy, oz, dx, dy, dz, t0, t1, any) => {
    const ix = 1 / dx, iy = 1 / dy, iz = 1 / dz; let sp = 0; stack[sp++] = 0; hitT = t1; hitI = -1;
    while (sp) {
      const k = stack[--sp], b = k * 6;
      let a0 = (box[b] - ox) * ix, a1 = (box[b + 3] - ox) * ix, lo = a0 < a1 ? a0 : a1, hi = a0 < a1 ? a1 : a0;
      a0 = (box[b + 1] - oy) * iy; a1 = (box[b + 4] - oy) * iy; if (a0 > a1) { const t = a0; a0 = a1; a1 = t; } if (a0 > lo) lo = a0; if (a1 < hi) hi = a1;
      a0 = (box[b + 2] - oz) * iz; a1 = (box[b + 5] - oz) * iz; if (a0 > a1) { const t = a0; a0 = a1; a1 = t; } if (a0 > lo) lo = a0; if (a1 < hi) hi = a1;
      if (hi < lo || hi < t0 || lo > hitT) continue;
      const c = meta[k * 2 + 1];
      if (!c) { stack[sp++] = meta[k * 2]; stack[sp++] = k + 1; continue; }
      for (let i = meta[k * 2], e = i + c; i < e; i++) {
        const v = idx[i] * 9, x = T[v], y = T[v + 1], z = T[v + 2], e1 = T[v + 3] - x, e2 = T[v + 4] - y, e3 = T[v + 5] - z, f1 = T[v + 6] - x, f2 = T[v + 7] - y, f3 = T[v + 8] - z;
        const p1 = dy * f3 - dz * f2, p2 = dz * f1 - dx * f3, p3 = dx * f2 - dy * f1, det = e1 * p1 + e2 * p2 + e3 * p3; if (det > -1e-12 && det < 1e-12) continue;
        const inv = 1 / det, s1 = ox - x, s2 = oy - y, s3 = oz - z, u = (s1 * p1 + s2 * p2 + s3 * p3) * inv; if (u < 0 || u > 1) continue;
        const q1 = s2 * e3 - s3 * e2, q2 = s3 * e1 - s1 * e3, q3 = s1 * e2 - s2 * e1, w = (dx * q1 + dy * q2 + dz * q3) * inv; if (w < 0 || u + w > 1) continue;
        const t = (f1 * q1 + f2 * q2 + f3 * q3) * inv; if (t > t0 && t < hitT) { hitT = t; hitI = idx[i]; if (any) return true; }
      }
    }
    return hitI >= 0;
  };
  let seed = 1; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const seen = (x, y, z, a, b, c, t0) => { const d = hypot(a - x, b - y, c - z); return !trace(x, y, z, (a - x) / d, (b - y) / d, (c - z) / d, t0, d - 0.02, true); };
  const fp = (side) => { const u = rnd(), h = rnd(); return [FIRE.x + (side + (u - 0.5) * 0.9) * 0.2, FIRE.y + 0.13 + h * 0.3, FIRE.z + (rnd() - 0.5) * 0.12]; };
  const { x0, x1, y0, y1 } = PLAN.window, area = (x1 - x0) * (y1 - y0);
  const fireAt = (x, y, z, nx, ny, nz, t0) => { const p = fp(rnd() < 0.5 ? -0.6 : 0.6), a = p[0] - x, b = p[1] - y, c = p[2] - z, d2 = a * a + b * b + c * c, k = (a * nx + b * ny + c * nz) / sqrt(d2); return k > 0 && seen(x, y, z, ...p, t0) ? k / (d2 + 0.2) : 0; };
  const skyAt = (x, y, z, nx, ny, nz, t0) => { const a = x0 + rnd() * (x1 - x0) - x, b = y0 + rnd() * (y1 - y0) - y, c = -0.16 - z, d2 = a * a + b * b + c * c, d = sqrt(d2), k = (a * nx + b * ny + c * nz) / d; return k > 0 && c < 0 && seen(x, y, z, x + a, y + b, z + c, t0) ? (k * (-c / d) * area) / d2 / PI : 0; };
  const nl = lamps.length / 4;
  const lampAt = (x, y, z, nx, ny, nz, t0) => { // one lamp, chosen by how much it could matter
    let sum = 0, pick = -1, pw = 0; for (let i = 0; i < nl; i++) { const a = lamps[i * 4] - x, b = lamps[i * 4 + 1] - y, c = lamps[i * 4 + 2] - z, w = lamps[i * 4 + 3] / (a * a + b * b + c * c + 0.004); sum += w; if (rnd() * sum < w) { pick = i; pw = w; } }
    const i = pick * 4, a = lamps[i] - x, b = lamps[i + 1] - y, c = lamps[i + 2] - z, d = hypot(a, b, c), k = (a * nx + b * ny + c * nz) / d; return k > 0 && (d < 0.03 || seen(x, y, z, lamps[i], lamps[i + 1], lamps[i + 2], t0)) ? k * sum : 0;
  };
  const VN = round(28 * q), SN = round(36 * q), LN = round(56 * q), HN = round(150 * q);
  for (;;) {
    const s = Atomics.add(next, 0, 256); if (s >= n) break;
    for (let i = s; i < min(n, s + 256); i++) {
      seed = i * 7919 + 17; const a = i * 7, nx = P[a + 3], ny = P[a + 4], nz = P[a + 5], free = P[a + 6], e = free ? 0 : 0.0045, x = P[a] + nx * e, y = P[a + 1] + ny * e, z = P[a + 2] + nz * e, t0 = free || 1e-4;
      for (const side of [0, 1]) { let v = 0; for (let k = 0; k < VN; k++) if (seen(x, y, z, ...fp(side ? 0.75 : -0.75), t0)) v++; out[i * 5 + side] = v / VN; }
      let sky = 0, lamp = 0, ind = 0, sk2 = 0, lp2 = 0;
      for (let k = 0; k < SN; k++) sky += skyAt(x, y, z, nx, ny, nz, t0); for (let k = 0; k < LN; k++) lamp += lampAt(x, y, z, nx, ny, nz, t0);
      const tx = abs(nx) > 0.8 ? 0 : 1, l1 = tx ? hypot(nz, ny) : hypot(nz, nx), ux = tx ? 0 : nz / l1, uy = tx ? -nz / l1 : 0, uz = tx ? ny / l1 : -nx / l1, vx = ny * uz - nz * uy, vy = nz * ux - nx * uz, vz = nx * uy - ny * ux, r0 = rnd();
      for (let k = 0; k < HN; k++) {
        const r = sqrt((k + rnd()) / HN), f = 2 * PI * (k * 0.618034 + r0), c = cos(f) * r, d = sin(f) * r, g = sqrt(max(0, 1 - r * r));
        let ox = x, oy = y, oz = z, dx = ux * c + vx * d + nx * g, dy = uy * c + vy * d + ny * g, dz = uz * c + vz * d + nz * g, w = 1, tt = t0;
        for (let b = 0; b < 3; b++) {
          if (!trace(ox, oy, oz, dx || 1e-9, dy || 1e-9, dz || 1e-9, tt, 1e9, false)) break;
          const h = hitI * 9; w *= alb[hitI]; if (w < 0.01) break;
          let mx = (T[h + 4] - T[h + 1]) * (T[h + 8] - T[h + 2]) - (T[h + 5] - T[h + 2]) * (T[h + 7] - T[h + 1]), my = (T[h + 5] - T[h + 2]) * (T[h + 6] - T[h]) - (T[h + 3] - T[h]) * (T[h + 8] - T[h + 2]), mz = (T[h + 3] - T[h]) * (T[h + 7] - T[h + 1]) - (T[h + 4] - T[h + 1]) * (T[h + 6] - T[h]);
          const l = hypot(mx, my, mz) || 1, sg = mx * dx + my * dy + mz * dz > 0 ? -1 / l : 1 / l; mx *= sg; my *= sg; mz *= sg;
          ox += dx * hitT + mx * 0.001; oy += dy * hitT + my * 0.001; oz += dz * hitT + mz * 0.001; tt = 1e-4;
          ind += w * fireAt(ox, oy, oz, mx, my, mz, tt); sk2 += w * skyAt(ox, oy, oz, mx, my, mz, tt); lp2 += w * lampAt(ox, oy, oz, mx, my, mz, tt);
          const z1 = rnd() * 2 - 1, ph = rnd() * 2 * PI, rr = sqrt(1 - z1 * z1); dx = mx + rr * cos(ph); dy = my + rr * sin(ph); dz = mz + z1; const dl = hypot(dx, dy, dz) || 1; dx /= dl; dy /= dl; dz /= dl;
        }
      }
      // the sampled rays already carry the cosine, so their mean is irradiance
      out[i * 5 + 2] = ind / HN; out[i * 5 + 3] = sky / SN + sk2 / HN; out[i * 5 + 4] = lamp / LN + lp2 / HN;
    }
  }
  parentPort.close?.();
}
