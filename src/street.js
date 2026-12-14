import * as THREE from 'three';
import { B, box, sph, packId, rnd, sstep } from './core.js';
import { MA } from './models.js';

export const counts = { people: [36, 48], cats: [5, 9], dogs: [4, 9] };
export function countFor(key, value) {
  const [fallback, max] = counts[key];
  return value == null || !Number.isFinite(+value)
    ? fallback
    : Math.max(0, Math.min(max, Math.round(+value)));
}

// Local X starts at the jamb so the glazing and hardware follow the hinge.
export function shopDoor(root, mat, id, x, y, z) {
  const b = new B();
  const panel = (p, size, m) => b.add(box(p, size), m, packId(id, 96));
  panel([4.2, 0, 8.6], [8.35, 0.56, 17.1], MA.woodd);
  panel([4.2, -0.33, 4], [6.5, 0.18, 6], MA.wood);
  for (const u of [2.6, 5.8])
    for (const h of [10.1, 13.7])
      panel([u, -0.32, h], [2.65, 0.16, 3], MA.festoon);
  b.add(sph([7.4, -0.68, 7.6], 0.52, 8), MA.gold, packId(id, 96));
  const leaf = new THREE.Mesh(b.geometry(), mat);
  leaf.position.set(x - 4.2, y, z);
  root.add(leaf);
  return { x, y, z, leaf };
}

export function startVisit(a) {
  a.visit = { t: 0, x: a.x, y: a.y, end: 8.5 + 3 * rnd(), yaw: a.yaw };
  a.movable = false;
  a.vx = a.vy = a.wait = 0;
}

export function visitShop(a, t, dt, surfaceZ) {
  const v = a.visit,
    d = a.door,
    g = a.p.group;
  v.t += dt*.73;
  const leaving = v.t > v.end / 2;
  const u = Math.max(0, Math.min(v.t, v.end - v.t));
  // Approach, climb the step, pass the fully open leaf, then close it behind.
  const open = sstep(0.78, 1.49, u) * (1 - sstep(2.46, 3.23, u));
  d.leaf.rotation.z = open * 1.52;
  g.visible = u < 3.25;
  const oldX = a.x,
    oldY = a.y;
  a.x = v.x + (d.x - v.x) * sstep(0, 0.82, u);
  const approach = Math.min(1, u / 0.83);
  a.y =
    v.y +
    (d.y - 4.2 - v.y) * approach +
    11.1 * Math.min(1, Math.max(0, (u - 1.28) / 1.3));
  const rise = sstep(-6, -1.2, a.y - d.y);
  a.yaw = leaving
    ? 0
    : v.yaw +
      Math.atan2(Math.sin(Math.PI - v.yaw), Math.cos(Math.PI - v.yaw)) *
        sstep(0, 0.52, u);
  g.rotation.z = a.yaw;
  g.position.set(a.x, a.y, surfaceZ(a.x, a.y) * (1 - rise) + d.z * rise);
  const speed = Math.hypot(a.x - oldX, a.y - oldY) / dt;
  a.p.tick(t, dt, speed > 1, speed * a.cad);
  // The outside handle is on the walker's right as they face the storefront.
  if (!leaving) {
    const reach = sstep(0.48, 0.84, u) * (1 - sstep(1.05, 1.48, u));
    const arm = a.p.arms[0];
    arm.shoulder.rotation.x += (-1.38 - arm.shoulder.rotation.x) * reach;
    arm.elbow.rotation.x += (-0.31 - arm.elbow.rotation.x) * reach;
  }
  if (v.t >= v.end) {
    a.visit = null;
    a.movable = true;
    a.progT = a.spdS = 0;
  }
}

export const walks = [
  [
    [-18, 14],
    [10, 56],
    [17, -26],
  ],
  [
    [4, -22],
    [27, -70],
    [86, -35],
  ],
  [
    [19, -154],
    [-10, -185],
    [29, -90],
  ],
  [
    [19, -92],
    [-23, -96],
    [-87, -69],
  ],
  [
    [98, -124],
    [130, -96],
    [113, -163],
  ],
  [
    [98, -60],
    [85, 14],
    [141, -12],
  ],
  [
    [50, -126],
    [25, -145],
    [22, -94],
  ],
  [
    [66, -126],
    [90, -98],
    [86, -161],
  ],
  [
    [143, 50],
    [120, 90],
    [85, 51],
  ],
  [
    [-80, -116],
    [-72, -96],
    [-120, -73],
  ],
  [
    [56, 126],
    [28, 94],
    [-17, 60],
  ],
  [
    [72, 12],
    [107, 45],
    [116, -44],
  ],
  [
    [-73, 38],
    [-14, 57],
    [-22, 95],
  ],
  [
    [185, -96],
    [137, -104],
    [140, -34],
  ],
  [
    [-9, -219],
    [7, -162],
    [56, -174],
  ],
  [
    [-149, 9],
    [-151, 78],
    [-135, 102],
  ],
];
