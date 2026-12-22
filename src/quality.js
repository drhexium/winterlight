import * as THREE from 'three';

export const levels = [
  {
    name: 'Low-end',
    shadow: 512,
    taps: 3,
    fps: 30,
    blur: 1,
    pose: 12,
    radius: 280,
    air: 0,
  },
  {
    name: 'Economy',
    shadow: 1024,
    taps: 5,
    fps: 30,
    blur: 2,
    pose: 15,
    radius: 355,
    air: 6,
  },
  {
    name: 'Balanced',
    shadow: 1536,
    taps: 8,
    fps: 60,
    blur: 2,
    pose: 24,
    radius: 450,
    air: 9,
  },
  {
    name: 'Ultra',
    shadow: 2048,
    taps: 12,
    fps: 60,
    blur: 3,
    pose: 60,
    radius: Infinity,
    air: 14,
  },
];
export const levelIndex = (n) =>
  Number.isFinite(+n) ? Math.max(0, Math.min(3, Math.round(+n))) : 2;

// Judge rendered frames, excluding host pauses, compilation and the first window after a switch.
export class Governor {
  constructor() {
    this.reset();
  }
  reset() {
    this.limit = 3;
    this.retry = 24000;
    this.lastUp = -Infinity;
    this.restart();
  }
  restart() {
    this.start = null;
    this.frames = 0;
    this.good = 0;
  }
  sample(now, target, level) {
    if (this.start === null) {
      this.start = now + 2000;
      return;
    }
    if (now < this.start) return;
    this.frames++;
    const elapsed = now - this.start;
    if (elapsed < 4000) return;
    const rate = (1000 * this.frames) / elapsed;
    this.start = now;
    this.frames = 0;
    if (rate < target * 0.85 && level > 0) {
      this.retry =
        now - this.lastUp < 14000 ? Math.min(240000, this.retry * 2) : 24000;
      this.limit = level - 1;
      this.restart();
    } else if (rate >= target * 0.97 && this.limit < 3) {
      this.good += elapsed;
      if (this.good >= this.retry) {
        this.limit++;
        this.lastUp = now;
        this.restart();
      }
    } else this.good = 0;
  }
}

// Each 32-unit square stores only the overlapping lights, in their original order.
// A zero byte terminates a list. A full 64-light list needs no terminator.
export function lightGrid(u) {
  const bytes = new Uint8Array(32 * 32 * 64);
  for (let y = 0; y < 32; y++)
    for (let x = 0; x < 32; x++) {
      let dst = (y * 32 + x) * 64;
      for (let i = 0; i < u.uNLP.value; i++) {
        const l = u.uLP.value[i];
        if (
          Math.max(
            Math.abs(x * 32 - 496 - l.x),
            Math.abs(y * 32 - 496 - l.y),
          ) <=
          l.w * 1.17 + 16
        )
          bytes[dst++] = i + 1;
      }
    }
  const tex = new THREE.DataTexture(bytes, 512, 32);
  tex.needsUpdate = true;
  return tex;
}

// Keep vertex attributes shared. The renderer can reject whole blocks on close-up views.
export function addBlocks(root, mesh, size) {
  const g = mesh.geometry,
    p = g.attributes.position,
    idx = g.index?.array;
  const cells = new Map();
  for (let i = 0; i < (idx?.length ?? p.count); i += 3) {
    const a = idx ? idx[i] : i,
      b = idx ? idx[i + 1] : i + 1,
      c = idx ? idx[i + 2] : i + 2;
    const key =
      Math.floor(p.getX(a) / size) + ',' + Math.floor(p.getY(a) / size);
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(a, b, c);
  }
  for (const indices of cells.values()) {
    const block = new THREE.BufferGeometry();
    for (const [name, attr] of Object.entries(g.attributes))
      block.setAttribute(name, attr);
    block.setIndex(indices);
    const box = new THREE.Box3(),
      v = new THREE.Vector3();
    for (const i of indices) box.expandByPoint(v.fromBufferAttribute(p, i));
    block.boundingBox = box;
    block.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const part = new THREE.Mesh(block, mesh.material);
    part.layers.enable(2);
    part.matrixAutoUpdate = false;
    root.add(part);
  }
}
