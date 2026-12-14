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
