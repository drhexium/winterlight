import * as THREE from 'three';

export const DEG = Math.PI / 180;
export const EL = 26 * DEG;
export const SE = Math.sin(EL);
export const CE = Math.cos(EL);

export const hexc = (h) => {
  const c = parseInt(h.slice(1), 16);
  return [(c >> 16 & 255) / 255, (c >> 8 & 255) / 255, (c & 255) / 255];
};

export const mulberry = (a) => () => {
  a |= 0;
  a = (a + 0x6D2B79F5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const rnd = mulberry(2026);
export const rr = (a, b) => a + (b - a) * rnd();

/* ---------------- 24-bit smooth material ramp library (62 continuous stops + metadata) ----------------
 * Width = 64 texels per material row:
 *   texels 0 .. 61 : smooth cosine-interpolated float RGB color stops
 *   texel  62      : (noiseAmp, emisStrength, flickGroup, matKind)
 *                    matKind: 0=smooth, 1=brick, 2=stone, 3=wood, 4=ice, 5=mountain
 */
export const RAMP_STEPS = 62;
export const LIB = { names: [], ramps: [], noise: [], emis: [], flick: [], kind: [] };

export function M(name, ramp, o = {}) {
  const existing = LIB.names.indexOf(name);
  if (existing >= 0) return existing;
  const cols = ramp.map(hexc);
  const out = [];
  const last = Math.max(1, cols.length - 1);
  for (let k = 0; k < RAMP_STEPS; k++) {
    const t = (k / (RAMP_STEPS - 1)) * last;
    const a = Math.min(cols.length - 1, Math.floor(t));
    const b = Math.min(cols.length - 1, a + 1);
    const lin = t - a;
    // Smooth hermite interpolation between stops for rich, band-free 24-bit transitions
    const f = lin * lin * (3 - 2 * lin);
    out.push([
      cols[a][0] * (1 - f) + cols[b][0] * f,
      cols[a][1] * (1 - f) + cols[b][1] * f,
      cols[a][2] * (1 - f) + cols[b][2] * f,
    ]);
  }
  LIB.names.push(name);
  LIB.ramps.push(out);
  LIB.noise.push(o.noise ?? 0.03);
  LIB.emis.push(o.emis ? (typeof o.emis === 'number' ? o.emis : 1) : 0);
  LIB.flick.push(o.flick ?? 0);
  LIB.kind.push(o.kind ?? (o.streak ? 5 : 0));
  return LIB.names.length - 1;
}

export const G = (name, hex, flick = 0, boost = 1) =>
  M(name, [hex, hex], { emis: boost, flick, noise: 0 });

export function rampTexture() {
  const n = Math.max(1, LIB.names.length);
  const W = 64;
  const data = new Float32Array(W * n * 4);
  for (let m = 0; m < n; m++) {
    for (let k = 0; k < RAMP_STEPS; k++) {
      data.set([...LIB.ramps[m][k], 1], (m * W + k) * 4);
    }
    data.set([LIB.noise[m], LIB.emis[m], LIB.flick[m], LIB.kind[m]], (m * W + 62) * 4);
  }
  const tex = new THREE.DataTexture(data, W, n, THREE.RGBAFormat, THREE.FloatType);
  tex.minFilter = tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

/* ---------------- 24-bit hierarchical object + sub-part ID registry ----------------
 * rawId = objId * 256 + subId
 *   objId = 0       : sky
 *   objId = 1 .. 7  : ground, mountains, ice basin, paths, delicate wires (no dark outer outline)
 *   objId >= 16     : foreground & interactive 3D objects
 */
let NEXT_OBJ = 16;
export const OBJ_SHIFT = 256;
export const ID2INFO = new Map();

export function allocObj(info = {}) {
  const objId = NEXT_OBJ++;
  ID2INFO.set(objId, info);
  return objId;
}

export function packId(objId, subId = 1) {
  return objId * OBJ_SHIFT + (subId & 255);
}

export function unpackObj(rawId) {
  return Math.floor(rawId / OBJ_SHIFT);
}

/* ---------------- merged static geometry builder ---------------- */
export class B {
  constructor() {
    this.indices = [];
    this.p = [];
    this.n = [];
    this.m = [];
    this.i = [];
  }

  add(geo, mat, rawId) {
    if (!geo.attributes.normal) geo.computeVertexNormals();
    // Retain shared vertices for curved joints, rooftops and instanced trees.
    const g=geo, base=this.m.length;
    const count=g.index?.count??g.attributes.position.count;
    for(let i=0;i<count;i++)this.indices.push(base+(g.index?g.index.getX(i):i));
    const pa = g.attributes.position;
    const na = g.attributes.normal;
    const c = pa.count;
    for (let k = 0; k < c; k++) {
      this.p.push(pa.getX(k), pa.getY(k), pa.getZ(k));
      this.n.push(na.getX(k), na.getY(k), na.getZ(k));
      this.m.push(mat);
      this.i.push(rawId);
    }
    geo.dispose?.();
  }

  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('aMat', new THREE.Float32BufferAttribute(this.m, 1));
    g.setAttribute('aId', new THREE.Float32BufferAttribute(this.i, 1));
    if(this.indices.length)g.setIndex(this.indices);
    g.computeBoundingSphere();
    return g;
  }
}

export class Ctx {
  constructor(b, matrix, tag, info = {}, fixedObjId = null) {
    this.b = b;
    this.T = matrix;
    this.tag = tag;
    this.info = info;
    this.objId = fixedObjId !== null ? fixedObjId : allocObj({ ...info, tag });
    this.keys = new Map();
    this.nextSub = 1;
  }

  id(key) {
    const k = key || 'x';
    if (!this.keys.has(k)) {
      const sub = Math.min(255, this.nextSub++);
      this.keys.set(k, packId(this.objId, sub));
    }
    return this.keys.get(k);
  }

  add(geo, mat, key, overrideRawId = null) {
    geo.applyMatrix4(this.T);
    this.b.add(geo, mat, overrideRawId !== null ? overrideRawId : this.id(key));
  }
}

/* ---------------- exact 3D geometric primitives (Z up, -Y front, +Y north) ---------------- */
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();
const _upZ = new THREE.Vector3(0, 0, 1);

function strip(g) {
  if (g.attributes.uv) g.deleteAttribute('uv');
  if (g.attributes.uv1) g.deleteAttribute('uv1');
}

function xf(g, c, rot, sc) {
  _e.set(rot[0], rot[1], rot[2], 'XYZ');
  _q.setFromEuler(_e);
  _m.compose(_p.set(c[0], c[1], c[2]), _q, _s.set(sc[0], sc[1], sc[2]));
  g.applyMatrix4(_m);
  strip(g);
  return g;
}

export const box = (c, s, rot = [0, 0, 0]) => xf(new THREE.BoxGeometry(1, 1, 1), c, rot, s);

export function sph(c, r, seg = 14, sc = [1, 1, 1], rot = [0, 0, 0]) {
  const g = new THREE.SphereGeometry(1, seg, Math.max(8, Math.round(seg * 0.7)));
  g.rotateX(Math.PI / 2);
  return xf(g, c, rot, [r * sc[0], r * sc[1], r * sc[2]]);
}

export function cyl(c, r0, r1, h, seg = 14, rot = [0, 0, 0]) {
  let g = new THREE.CylinderGeometry(r1, r0, h, seg, 1);
  g.rotateX(Math.PI / 2);
  g = xf(g, c, rot, [1, 1, 1]);
  if (seg <= 8) {
    const fg = g.toNonIndexed();
    g.dispose();
    fg.computeVertexNormals();
    return fg;
  }
  return g;
}

export function conebt(p0, p1, r0, r1, seg = 8) {
  const a = new THREE.Vector3(...p0);
  const b = new THREE.Vector3(...p1);
  const d = b.clone().sub(a);
  const h = d.length() || 0.001;
  const g = new THREE.CylinderGeometry(r1, r0, h, seg, 1);
  g.rotateX(Math.PI / 2);
  const dir = d.normalize();
  const q = new THREE.Quaternion();
  if (dir.z < -0.9999) q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI);
  else q.setFromUnitVectors(_upZ, dir);
  g.applyMatrix4(new THREE.Matrix4().compose(a.add(b).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1)));
  strip(g);
  return g;
}

// Flat, pointed fir bough: root -> widest at 55% -> tip, with a raised spine
export function blade(root, tip, width) {
  const d = [tip[0] - root[0], tip[1] - root[1]], l = Math.hypot(d[0], d[1]) || 1;
  const s = [-d[1] / l, d[0] / l], o = [d[0] / l, d[1] / l];
  const m = [root[0] + (tip[0] - root[0]) * 0.6, root[1] + (tip[1] - root[1]) * 0.6, root[2] + (tip[2] - root[2]) * 0.55];
  const L = [m[0] + s[0] * width, m[1] + s[1] * width, m[2] - width * 0.5];
  const R = [m[0] - s[0] * width, m[1] - s[1] * width, m[2] - width * 0.5];
  const unit = (x, y, z) => { const n = Math.hypot(x, y, z) || 1; return [x / n, y / n, z / n]; };
  const points = [root, L, tip, root, tip, R];
  const top = unit(o[0] * 0.3, o[1] * 0.3, 1);
  const normals = [top, unit(s[0], s[1], 0.6), top, top, top, unit(-s[0], -s[1], 0.6)];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals.flat(), 3));
  strip(g);
  return g;
}

export function frond(root, tip, width, thick = 1) {
  const d = [tip[0] - root[0], tip[1] - root[1], tip[2] - root[2]];
  const l = Math.hypot(d[0], d[1]) || 1;
  const sx = (-d[1] / l) * width, sy = (d[0] / l) * width;
  const m = [root[0] + d[0] * 0.55, root[1] + d[1] * 0.55, root[2] + d[2] * 0.55];
  const L = [m[0] + sx, m[1] + sy, m[2] - thick * 0.6];
  const R = [m[0] - sx, m[1] - sy, m[2] - thick * 0.6];
  const U = [m[0], m[1], m[2] + thick];
  const tris = [root, U, L, root, R, U, U, tip, L, U, R, tip, root, L, R, L, tip, R];
  const unit = (x, y, z) => { const n = Math.hypot(x, y, z) || 1; return [x / n, y / n, z / n]; };
  const side = [-d[1] / l, d[0] / l], out = [d[0] / l, d[1] / l];
  const up = new Map([
    [root, unit(0, 0, 1)], [U, unit(out[0] * 0.15, out[1] * 0.15, 1)], [tip, unit(out[0] * 0.55, out[1] * 0.55, 0.8)],
    [L, unit(side[0], side[1], 0.42)], [R, unit(-side[0], -side[1], 0.42)],
  ]);
  const down = unit(out[0] * 0.2, out[1] * 0.2, -1);
  const normals = tris.map((v, i) => (i < 12 ? up.get(v) : down));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(tris.flat(), 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals.flat(), 3));
  return g;
}

export function prism(pts, y0, y1) {
  const sh = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1])));
  const g = new THREE.ExtrudeGeometry(sh, { depth: y1 - y0, bevelEnabled: false });
  g.rotateX(Math.PI / 2);
  g.translate(0, y1, 0);
  strip(g);
  return g;
}

export function prismX(ptsYZ, x0, x1) {
  const sh = new THREE.Shape(ptsYZ.map((p) => new THREE.Vector2(p[0], p[1])));
  const g = new THREE.ExtrudeGeometry(sh, { depth: x1 - x0, bevelEnabled: false });
  g.applyMatrix4(new THREE.Matrix4().set(
    0, 0, 1, x0,
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 0, 1,
  ));
  strip(g);
  return g;
}

/* Lying snow on one roof plane. A-B is the upper edge, C-D the lower (C below A). Lumpy, thicker
 * low down, rounded at the free edges, with a ragged lip hanging past the eave. */
export function snowBlanket(A, B, C, D, depth, { ridge = true, sides = true } = {}) {
  const v3 = (p) => new THREE.Vector3(...p);
  const a = v3(A), b = v3(B), c = v3(C), d = v3(D);
  const len = a.distanceTo(b), slope = a.distanceTo(c) || 1;
  const across = b.clone().sub(a).normalize(), down = c.clone().sub(a).normalize();
  const N = new THREE.Vector3().crossVectors(down, across).normalize();
  if (N.z < 0) N.negate();
  // both halves of a gable share their upper edge, so they share a seed and meet cleanly
  const seed = ((a.x + b.x) * 3.17 + (a.y + b.y) * 1.93 + (a.z + b.z) * 0.71) % 97;
  const R = 1.7, eu = Math.min(0.2, R / len), ev = Math.min(0.2, R / slope);
  const steps = (e, inner) => Array.from({ length: inner }, (_, i) => e + ((1 - 2 * e) * i) / (inner - 1));
  const us = [0, eu * 0.2, eu * 0.55, ...steps(eu, Math.max(3, Math.round(len / 2.4))), 1 - eu * 0.55, 1 - eu * 0.2, 1];
  const vs = [...steps(0, 7).map((v) => v * (1 - ev)), 1 - ev * 0.55, 1 - ev * 0.2, 1];
  if (!ridge) vs.splice(1, 0, ev * 0.2, ev * 0.55, ev);
  vs.sort((x, y) => x - y);
  const round = (dist) => Math.sqrt(Math.max(0, 1 - (1 - Math.min(dist / R, 1)) ** 2));

  const nu = us.length, nv = vs.length;
  const pos = [], base = [];
  const p = new THREE.Vector3(), q = new THREE.Vector3(), off = new THREE.Vector3();
  const upright = new THREE.Vector3(0, 0, 1 / Math.max(0.35, N.z));
  for (let j = 0; j < nv; j++)
    for (let i = 0; i < nu; i++) {
      const u = us[i];
      const end = 1 + Math.max(-0.4, (fbm(u * len * 0.24 + seed, 5.5 + seed, 2) - 0.42) * 4.4) / slope;
      const t = vs[j] * end;
      p.copy(a).lerp(b, u);
      q.copy(c).lerp(d, u);
      p.lerp(q, t);
      let lip = round((end - t) * slope);
      if (sides) lip *= round(Math.min(u, 1 - u) * len);
      if (!ridge) lip *= round(t * slope);
      const lump = fbm(u * len * 0.15 + seed * 3.1, vs[j] * slope * 0.15 + seed, 2) - 0.5;
      const fine = fbm(u * len * 0.45 + seed, vs[j] * slope * 0.45 + seed * 2.3, 2) - 0.5;
      const h = depth * Math.max(0.35, 1 + lump * 1.5 + fine * 0.45) * (0.9 + 0.3 * vs[j]) * (0.3 + 0.7 * lip);
      off.copy(N);
      if (ridge) off.lerpVectors(upright, N, sstep(0, 0.3, vs[j]));
      base.push(p.x, p.y, p.z);
      pos.push(p.x + off.x * h, p.y + off.y * h, p.z + off.z * h);
    }

  const index = [];
  for (let j = 0; j < nv - 1; j++)
    for (let i = 0; i < nu - 1; i++) {
      const k = j * nu + i;
      index.push(k, k + nu, k + 1, k + 1, k + nu, k + nu + 1);
    }
  const facing = new THREE.Vector3().crossVectors(down, across).dot(N);
  if (facing < 0) index.reverse();
  const top = new THREE.BufferGeometry();
  top.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  top.setIndex(index);
  top.computeVertexNormals();
  const normals = [...top.attributes.normal.array];
  top.dispose();

  // skirt: drop the free edges back to the roof
  const skirt = (ids, out) => {
    const n = out.clone().addScaledVector(N, 0.55).normalize();
    for (let s = 0; s < ids.length - 1; s++) {
      const first = pos.length / 3;
      for (const k of [ids[s], ids[s + 1]]) {
        pos.push(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]);
        normals.push(n.x, n.y, n.z);
      }
      for (const k of [ids[s], ids[s + 1]]) {
        pos.push(base[k * 3] - N.x * 0.25, base[k * 3 + 1] - N.y * 0.25, base[k * 3 + 2] - N.z * 0.25);
        normals.push(n.x, n.y, n.z);
      }
      index.push(first, first + 2, first + 1, first + 1, first + 2, first + 3);
    }
  };
  const rows = [...Array(nv).keys()], cols = [...Array(nu).keys()];
  skirt(rows.map((j) => j * nu), across.clone().negate());
  skirt(rows.map((j) => j * nu + nu - 1), across);
  skirt(cols.map((i) => (nv - 1) * nu + i), down);
  if (!ridge) skirt(cols, down.clone().negate());

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  g.setIndex(index);
  return g;
}

/* The same blanket, placed where a thin tilted box of snow used to be */
export function snowPad(c, size, rot = [0, 0, 0], ridge = true) {
  const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rot[0], rot[1], rot[2], 'XYZ'));
  const x = new THREE.Vector3(1, 0, 0).applyMatrix4(m), y = new THREE.Vector3(0, 1, 0).applyMatrix4(m);
  const floor = new THREE.Vector3(0, 0, -size[2] / 2 + 0.15).applyMatrix4(m).add(new THREE.Vector3(...c));
  const alongY = Math.abs(y.z) >= Math.abs(x.z);
  const fall = alongY ? y : x, run = alongY ? x : y;
  if (fall.z > 0) fall.negate();
  const hf = (alongY ? size[1] : size[0]) / 2, hr = (alongY ? size[0] : size[1]) / 2;
  const at = (f, r) => floor.clone().addScaledVector(fall, f * hf).addScaledVector(run, r * hr).toArray();
  return snowBlanket(at(-1, -1), at(-1, 1), at(1, -1), at(1, 1), size[2] * 1.35, { ridge: ridge && Math.abs(fall.z) > 0.05 });
}

/* Smooth surface through rows of points; `fan` closes the first and/or last row on a centre point */
export function loft(rings, { closed = false, start = null, end = null } = {}) {
  const n = rings[0].length;
  const pos = rings.flat(2);
  const index = [];
  const last = closed ? n : n - 1;
  for (let j = 0; j < rings.length - 1; j++)
    for (let i = 0; i < last; i++) {
      const a = j * n + i, b = j * n + ((i + 1) % n);
      index.push(a, a + n, b, b, a + n, b + n);
    }
  for (const [point, row, turn] of [[start, 0, false], [end, rings.length - 1, true]]) {
    if (!point) continue;
    const c = pos.length / 3;
    pos.push(...point);
    for (let i = 0; i < last; i++) {
      const a = row * n + i, b = row * n + ((i + 1) % n);
      if (turn) index.push(c, b, a);
      else index.push(c, a, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  let up = 0;
  const nrm = g.attributes.normal.array;
  for (let k = 2; k < nrm.length; k += 3) up += nrm[k];
  if (up < 0) {
    index.reverse();
    g.setIndex(index);
    g.computeVertexNormals();
  }
  return g;
}

/* A lumpy cushion of snow on a post, lamp cap or lid. The support falls from zTop at the centre
 * to zEdge at the rim (equal for a flat top). */
export function snowDome(x, y, zTop, zEdge, r, thick) {
  const seed = x * 0.731 + y * 0.417 + zTop * 0.29;
  const seg = 10;
  const rings = [[0.36, 0.95], [0.68, 0.8], [0.91, 0.5], [1.05, 0.1], [0.9, -0.2]].map(([t, h], j) =>
    Array.from({ length: seg }, (_, i) => {
      const a = (i / seg) * Math.PI * 2;
      const wob = vnoise(seed + Math.cos(a) * 1.7, seed * 1.9 + Math.sin(a) * 1.7) - 0.5;
      const rr = r * t * (1 + wob * 0.34 * t);
      const floor = zTop + (zEdge - zTop) * Math.min(t, 1);
      return [x + Math.cos(a) * rr, y + Math.sin(a) * rr, floor + thick * h * (1 + wob * 0.5) - (j === 3 ? wob * thick * 0.5 : 0)];
    }));
  return loft(rings, { closed: true, start: [x, y, zTop + thick * (1 + (vnoise(seed, seed) - 0.5) * 0.35)] });
}

/* A rounded, uneven line of snow along the top of a rail, wall or beam running from p0 to p1 */
export function snowRidge(p0, p1, half, thick) {
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], dz = p1[2] - p0[2];
  const flat = Math.hypot(dx, dy) || 1, len = Math.hypot(flat, dz);
  const nx = -dy / flat, ny = dx / flat;
  const seed = p0[0] * 0.373 + p0[1] * 0.917 + p0[2];
  const n = Math.max(3, Math.round(len / 1.5));
  const cross = [[-0.84, -0.3], [-1.05, 0.14], [-0.9, 0.56], [-0.5, 0.92], [0, 1], [0.5, 0.92], [0.9, 0.56], [1.05, 0.14], [0.84, -0.3]];
  const us = [0, 0.45 / len, ...Array.from({ length: n - 1 }, (_, i) => (i + 1) / n), 1 - 0.45 / len, 1].sort((a, b) => a - b);
  const rings = us.map((u) => {
    const d = Math.min(u, 1 - u) * len;
    const e = Math.sqrt(Math.max(0, 1 - (1 - Math.min(d / 0.9, 1)) ** 2));
    const tall = thick * (0.2 + 0.8 * e) * (1 + (vnoise(seed + u * len * 0.42, seed) - 0.5) * 1.1);
    return cross.map(([s, h], k) => {
      const wide = half * (0.6 + 0.4 * e) * (1 + (vnoise(seed + u * len * 0.7, k < 4 ? 3.1 : 8.7) - 0.5) * 0.45);
      return [p0[0] + dx * u + nx * s * wide, p0[1] + dy * u + ny * s * wide, p0[2] + dz * u + h * tall];
    });
  });
  const mid = (p, ring) => [p[0], p[1], (ring[0][2] + ring[4][2]) / 2];
  return loft(rings, { start: mid(p0, rings[0]), end: mid(p1, rings[rings.length - 1]) });
}

export function slab(A, B, y0, y1, thickness, lift = 0) {
  const dx = B[0] - A[0];
  const dz = B[1] - A[1];
  const L = Math.hypot(dx, dz) || 1;
  let nx = -dz / L;
  let nz = dx / L;
  if (nz < 0) { nx = -nx; nz = -nz; }
  const aTop = [A[0] + nx * lift, A[1] + nz * lift];
  const bTop = [B[0] + nx * lift, B[1] + nz * lift];
  const bBot = [bTop[0] - nx * thickness, bTop[1] - nz * thickness];
  const aBot = [aTop[0] - nx * thickness, aTop[1] - nz * thickness];
  return prism([aTop, bTop, bBot, aBot], y0, y1);
}

export function star3D(cx, cy, cz, rOuter = 9.5, rInner = 4.0, depth = 3.2) {
  const verts = [];
  const ringPts = [];
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2 + Math.PI / 2;
    const r = k % 2 === 0 ? rOuter : rInner;
    ringPts.push([cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r]);
  }
  const frontApex = [cx, cy - depth, cz];
  const backApex = [cx, cy + depth, cz];
  const pushTri = (a, b, c) => {
    verts.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
  };
  for (let k = 0; k < 10; k++) {
    const p0 = ringPts[k];
    const p1 = ringPts[(k + 1) % 10];
    pushTri(frontApex, p0, p1);
    pushTri(backApex, p1, p0);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  g.computeVertexNormals();
  return g;
}

export function flatDisc(c, rx, ry, seg = 56, h = 0.8) {
  const g = new THREE.CylinderGeometry(1, 1, h, seg);
  g.rotateX(Math.PI / 2);
  return xf(g, c, [0, 0, 0], [rx, ry, 1]);
}

/* Smooth indexed elliptical snow berm with smoothed vertex normals & cleared entrance threshold */
export function ovalBerm(cx, cy, z0, rxIn, ryIn, rxOut, ryOut, height, seg = 64, gapAng = null, gapHalf = 0.22) {
  const prof = [0.0, 0.25, 0.50, 0.78, 1.0];
  const profZ = [0.0, 0.72, 1.0, 0.62, -0.15];
  const P = prof.length;
  const pos = [];
  const idx = [];

  for (let k = 0; k <= seg; k++) {
    const a = (k / seg) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    let gate = 1.0;
    if (gapAng !== null) {
      let da = Math.abs(((a - gapAng + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
      gate = sstep(gapHalf * 0.45, gapHalf * 1.35, da);
    }
    const h = height * (0.90 + 0.10 * Math.sin(a * 5 + 0.7)) * (0.12 + 0.88 * gate);
    for (let j = 0; j < P; j++) {
      const f = prof[j];
      const rx = rxIn + (rxOut - rxIn) * f;
      const ry = ryIn + (ryOut - ryIn) * f;
      pos.push(cx + ca * rx, cy + sa * ry, z0 + profZ[j] * h);
    }
  }
  for (let k = 0; k < seg; k++) {
    for (let j = 0; j < P - 1; j++) {
      const a = k * P + j;
      const b = (k + 1) * P + j;
      const c = (k + 1) * P + (j + 1);
      const d = k * P + (j + 1);
      idx.push(a, d, c, a, c, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/* ---------------- noise & math helpers ---------------- */
const hash2 = (x, y) => {
  const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return h - Math.floor(h);
};

export function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf_ = x - xi, yf_ = y - yi;
  const u = xf_ * xf_ * (3 - 2 * xf_);
  const v = yf_ * yf_ * (3 - 2 * yf_);
  return (hash2(xi, yi) * (1 - u) + hash2(xi + 1, yi) * u) * (1 - v)
    + (hash2(xi, yi + 1) * (1 - u) + hash2(xi + 1, yi + 1) * u) * v;
}

export function fbm(x, y, octaves = 4) {
  let a = 0.5, s = 0, f = 1;
  for (let k = 0; k < octaves; k++) {
    s += a * vnoise(x * f, y * f);
    f *= 2;
    a *= 0.5;
  }
  return s;
}

export function ridgeFbm(x, y, octaves = 4) {
  let a = 0.5, s = 0, f = 1, w = 1;
  for (let k = 0; k < octaves; k++) {
    let n = 1.0 - Math.abs(2.0 * vnoise(x * f, y * f) - 1.0);
    n = n * n * w;
    w = Math.min(1.0, Math.max(0.25, n * 1.8));
    s += a * n;
    f *= 2.05;
    a *= 0.5;
  }
  return s;
}

export const sstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
