/* Lying snow: an uneven surface over the whole town (deep in the open, shallow on paths, heaped
 * against walls) plus a footprint map that walkers press into and fresh snow slowly fills. */
import * as THREE from 'three';
import { fbm, sstep } from './core.js';

const X0 = -360, X1 = 360, Y0 = -300, Y1 = 252;
const STEP = 2; // surface grid, world units
const TEXEL = 0.75; // footprint map resolution
const PRINT_LIFE = 2.6; // seconds until a fresh print has gone
const PRINT_FADE = 1.2; // the last part of that, over which it softens away

export function buildSnowCover({ mat, material, rawId, base, roads, obstacles, streamDist, pond, blocked, deck }) {
  const nx = Math.round((X1 - X0) / STEP) + 1, ny = Math.round((Y1 - Y0) / STEP) + 1;
  const depth = new Float32Array(nx * ny), ground = new Float32Array(nx * ny);

  // Signed distance to an obstacle outline: negative inside
  const distTo = (o, x, y) => {
    if (o.k === 'c') return Math.hypot(x - o.x, y - o.y) - o.r;
    const dx = x - o.x, dy = y - o.y;
    const u = Math.abs(dx * o.c + dy * o.s) - o.hw, v = Math.abs(-dx * o.s + dy * o.c) - o.hd;
    return u > 0 || v > 0 ? Math.hypot(Math.max(u, 0), Math.max(v, 0)) : Math.max(u, v);
  };
  // only the obstacles near a point matter: bucket them once
  const CELL = 40, buckets = new Map();
  for (const o of obstacles) {
    const reach = (o.k === 'c' ? o.r : Math.hypot(o.hw, o.hd)) + 15;
    for (let i = Math.floor((o.x - reach) / CELL); i <= Math.floor((o.x + reach) / CELL); i++)
      for (let j = Math.floor((o.y - reach) / CELL); j <= Math.floor((o.y + reach) / CELL); j++) {
        const key = i + ',' + j;
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key).push(o);
      }
  }

  const depthFor = (x, y) => {
    const edge = sstep(0, 46, Math.min(x - X0, X1 - x, y - Y0, Y1 - y));
    if (edge <= 0 || blocked(x, y)) return 0;
    if (deck(x, y)) return 0.65; // trodden snow on the bridges
    const big = fbm(x * 0.035 + 3.1, y * 0.035 + 7.7, 3) - 0.5;
    const small = fbm(x * 0.14 + 11.0, y * 0.14 + 2.0, 2) - 0.5;

    // how far inside (+) or outside (-) the nearest road or square
    let inside = -1e3;
    for (const [cx, cy, w, d] of roads) inside = Math.max(inside, Math.min(w / 2 - Math.abs(x - cx), d / 2 - Math.abs(y - cy)));
    const onPath = sstep(-2.5, 2.5, inside);
    const open = Math.max(0.9, 2.7 + big * 6.4 + small * 2.4);
    const path = Math.max(0.35, 0.85 + big * 0.7 + small * 0.9);
    // long low dunes combed by the wind across the open ground
    const dune = fbm(x * 0.018 + y * 0.012 + 5.0, y * 0.062 - x * 0.02 + 1.0, 2);
    let h = open + (path - open) * onPath + Math.max(0, dune - 0.42) * 7.5 * (1 - onPath);
    // shovelled banks along the edges of the paths
    if (inside < 0) h += 1.7 * Math.exp(-(((-inside - 3.2) / 2.4) ** 2)) * Math.max(0, 0.7 + small * 2.0);

    // drifts: snow heaps up against walls, more on some sides than others
    let drift = 0;
    for (const o of buckets.get(Math.floor(x / CELL) + ',' + Math.floor(y / CELL)) ?? []) {
      const sd = distTo(o, x, y);
      if (sd > 14) continue;
      const yard = o.label === 'courtyard';
      if (o.k === 'b' && !yard && o.label !== 'bench' && sd < -1.3) return 0; // under a roof
      // a soft slope that meets the wall high and runs out long on the lee side
      const heap = 0.2 + 1.55 * fbm(x * 0.06 + o.x, y * 0.06 + o.y, 2);
      const lee = x > o.x ? 1.25 : 0.8;
      const small = o.k === 'c' || o.label === 'bench';
      const reach = (small ? 5 : 11.5) * (0.7 + 0.4 * lee);
      const t = Math.max(0, 1 - Math.abs(yard ? sd : Math.max(sd, 0)) / reach);
      drift = Math.max(drift, (small ? 1.6 : 4.4) * heap * lee * t * t * (2.1 - 1.1 * t));
    }
    h += drift * (1 - 0.45 * onPath);

    // ridge of cleared snow around the rink, none on the ice
    const e = Math.hypot((x - pond.cx) / (pond.ax + 2), (y - pond.cy) / (pond.ay + 2));
    if (e < 0.99) return 0;
    h += 2.6 * Math.exp(-(((e - 1.09) / 0.055) ** 2));
    h *= sstep(0.99, 1.04, e) * sstep(10.6, 14.5, streamDist(x, y)) * edge;
    return h;
  };

  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const x = X0 + i * STEP, y = Y0 + j * STEP, k = j * nx + i;
      ground[k] = base(x, y);
      depth[k] = depthFor(x, y);
    }
  const raw = depth.slice();
  for (let j = 1; j < ny - 1; j++)
    for (let i = 1; i < nx - 1; i++) {
      const k = j * nx + i;
      if (raw[k] <= 0.02) continue;
      depth[k] = (raw[k] * 4 + (raw[k - 1] + raw[k + 1] + raw[k - nx] + raw[k + nx]) * 2 +
        raw[k - nx - 1] + raw[k - nx + 1] + raw[k + nx - 1] + raw[k + nx + 1]) / 16;
    }

  const pos = new Float32Array(nx * ny * 3), nrm = new Float32Array(nx * ny * 3);
  const height = (i, j) => {
    const k = Math.min(ny - 1, Math.max(0, j)) * nx + Math.min(nx - 1, Math.max(0, i));
    return ground[k] + depth[k];
  };
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const k = j * nx + i;
      const bare = depth[k] <= 0.02;
      pos.set([X0 + i * STEP, Y0 + j * STEP, ground[k] - (bare ? 1.6 : 0)], k * 3);
      const dx = (height(i + 1, j) - height(i - 1, j)) / (2 * STEP);
      const dy = (height(i, j + 1) - height(i, j - 1)) / (2 * STEP);
      const l = Math.hypot(dx * 2.1, dy * 2.1, 1); // slopes exaggerated so hummocks and drifts read from afar
      nrm.set([(-dx * 2.1) / l, (-dy * 2.1) / l, 1 / l], k * 3);
    }

  const index = [];
  for (let j = 0; j < ny - 1; j++)
    for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
      const q = [a, b, c, d];
      if (q.every((k) => depth[k] <= 0.02)) continue;
      const g = q.map((k) => ground[k]);
      if (Math.max(...g) - Math.min(...g) > 2.6) continue; // never drape over retaining walls
      index.push(a, b, d, a, d, c);
    }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  geometry.setAttribute('aSnow', new THREE.BufferAttribute(depth.map((d) => (d <= 0.02 ? 0 : d)), 1));
  geometry.setAttribute('aMat', new THREE.BufferAttribute(new Float32Array(nx * ny).fill(material), 1));
  geometry.setAttribute('aId', new THREE.BufferAttribute(new Float32Array(nx * ny).fill(rawId), 1));
  geometry.setIndex(index);
  geometry.computeBoundingSphere();
  geometry.boundingSphere.radius += 12;
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.layers.set(1); // colour pass only: it receives shadows but casts none and is never picked
  mesh.matrixAutoUpdate = false;

  /* ---- footprints ---- */
  const w = Math.round((X1 - X0) / TEXEL), ht = Math.round((Y1 - Y0) / TEXEL);
  const data = new Uint8Array(w * ht);
  const texture = new THREE.DataTexture(data, w, ht, THREE.RedFormat, THREE.UnsignedByteType);
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  mat.uniforms.uTrample.value = texture;
  // only the pressed texels are visited each frame
  const left = new Float32Array(w * ht), peak = new Uint8Array(w * ht);
  let pressed = [], dirty = false, since = 0;

  const stamp = (x, y, yaw, size) => {
    const fx = Math.sin(yaw), fy = -Math.cos(yaw);
    const rl = 2.3 * size, rw = 1.35 * size;
    const i0 = Math.max(0, Math.floor((x - rl - X0) / TEXEL)), i1 = Math.min(w - 1, Math.ceil((x + rl - X0) / TEXEL));
    const j0 = Math.max(0, Math.floor((y - rl - Y0) / TEXEL)), j1 = Math.min(ht - 1, Math.ceil((y + rl - Y0) / TEXEL));
    for (let j = j0; j <= j1; j++)
      for (let i = i0; i <= i1; i++) {
        const dx = X0 + (i + 0.5) * TEXEL - x, dy = Y0 + (j + 0.5) * TEXEL - y;
        const r = Math.hypot((dx * fx + dy * fy) / rl, (dy * fx - dx * fy) / rw);
        if (r >= 1) continue;
        const v = Math.round(255 * Math.min(1, (1 - r) * 1.9));
        const k = j * w + i;
        if (v <= data[k]) continue;
        if (left[k] <= 0) pressed.push(k);
        left[k] = PRINT_LIFE;
        data[k] = peak[k] = v;
        dirty = true;
      }
  };

  return {
    mesh,
    uploadInterval: 0.05,
    /* left and right prints alternate, a stride apart, behind anyone who is actually moving */
    walk(a, x, y, stride, size) {
      if (a.trailX === undefined) { a.trailX = x; a.trailY = y; a.foot = 1; return; }
      const dx = x - a.trailX, dy = y - a.trailY, d = Math.hypot(dx, dy);
      if (d < stride) return;
      if (d < stride * 4) {
        const yaw = Math.atan2(dx, -dy);
        a.foot = -a.foot;
        stamp(x + (-dy / d) * a.foot * size * 1.25, y + (dx / d) * a.foot * size * 1.25, yaw, size);
      }
      a.trailX = x;
      a.trailY = y;
    },
    depthAt(x, y) {
      const i = Math.round((x - X0) / STEP), j = Math.round((y - Y0) / STEP);
      return i < 0 || j < 0 || i >= nx || j >= ny ? 0 : depth[j * nx + i];
    },
    update(dt) {
      let n = 0;
      for (const k of pressed) {
        left[k] -= dt;
        const v = left[k] > 0 ? Math.round(peak[k] * Math.min(1, left[k] / PRINT_FADE)) : 0;
        if (v !== data[k]) { data[k] = v; dirty = true; }
        if (left[k] > 0) pressed[n++] = k;
      }
      pressed.length = n;
      since += dt;
      if (dirty && since >= this.uploadInterval) {
        texture.needsUpdate = true;
        dirty = false;
        since = 0;
      }
    },
  };
}
