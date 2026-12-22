import { fire } from './hearth.js';
import * as THREE from 'three';
import {
  B,
  Ctx,
  box,
  cyl,
  sph,
  conebt,
  prism,
  slab,
  flatDisc,
  G,
  mulberry,
  sstep,
} from './core.js';
import { MA, cm } from './models.js';
import { buildSpruceGeometry } from './trees.js';
import { buildTerrain } from './world.js';
import { range } from './mountains.js';
import { addBlocks } from './quality.js';
import { snowPoints, smokePoints, burstPoints, mistVeils } from './render.js';
import { makePerson, makePet } from './people.js';
import { expeditionTruck } from './vehicles.js';

const { sin, cos, PI } = Math;
const fireY = -24;
export const campView = {
  yaw: 0,
  elev: -0.085,
  zoom: 0.282,
  panX: 14,
  panY: -10,
};
/* Two summits stand either side of the moon at the end of the pass */
const peaks = range([
  [[-1500, 700, 190], [-1240, 960, 130], [-960, 1130, 210], [-720, 1230, 140], [-520, 1200, 186], [-290, 1190, 236], [-150, 1300, 150], [10, 1390, 104], [170, 1310, 146],
    [330, 1200, 214], [510, 1250, 156], [760, 1200, 200], [1010, 1060, 136], [1290, 860, 196], [1560, 420, 150], [1640, -100, 180], [1450, -760, 130],
    [900, -1300, 110], [0, -1560, 80], [-900, -1300, 120], [-1480, -640, 150], [-1660, 60, 180], [-1500, 700, 190]],
  [[-900, 1840, 190], [-560, 1900, 158], [-240, 1930, 200], [60, 1960, 148], [260, 1920, 192], [620, 1900, 160], [960, 1800, 196]],
]);
export function campHeight(x, y) {
  const d = Math.hypot(x, y * 1.12);
  const rise =
    sstep(96, 310, d) *
    (13 +
      7 * sin(x * 0.034) +
      8 * cos(y * 0.026) +
      4 * sin(0.061 * x + 0.09 * y));
  return d < 370
    ? rise
    : THREE.MathUtils.lerp(rise, Math.max(18 + 0.06 * Math.min(200, d - 370), peaks(x, y)), sstep(370, 700, d));
}
/* Everything pressed into the clearing: boot prints and the truck's ruts, as one height map */
export const campPrintBox = [-130, -130, 260, 260];
function trodden(trails) {
  const N = 1040, [x0, y0, size] = campPrintBox, cell = size / N;
  const data = new Uint8Array(N * N);
  const press = (i, j, v) => {
    if (i >= 0 && j >= 0 && i < N && j < N) data[j * N + i] = Math.max(data[j * N + i], Math.round(255 * Math.min(1, v)));
  };
  // sole and heel, each a soft oval
  const boot = (x, y, yaw, deep) => {
    const fx = -sin(yaw), fy = cos(yaw), reach = 2.6;
    for (let j = Math.floor((y - reach - y0) / cell); j <= (y + reach - y0) / cell; j++)
      for (let i = Math.floor((x - reach - x0) / cell); i <= (x + reach - x0) / cell; i++) {
        const dx = x0 + (i + 0.5) * cell - x, dy = y0 + (j + 0.5) * cell - y;
        const along = dx * fx + dy * fy, across = dx * fy - dy * fx;
        const sole = Math.hypot((along - 0.45) / 1.15, across / 0.66), heel = Math.hypot((along + 1.05) / 0.62, across / 0.54);
        press(i, j, (1.55 - Math.min(sole, heel)) * 1.15 * deep);
      }
  };
  for (const points of trails) {
    let side = 1, left = 0;
    for (let k = 1; k < points.length; k++) {
      const [ax, ay] = points[k - 1], [bx, by] = points[k];
      const d = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / d, uy = (by - ay) / d;
      for (; left < d; left += 4.1) {
        const wob = sin(left * 5.1 + k) * 0.25;
        side = -side;
        boot(ax + ux * left - uy * (side * 0.95 + wob), ay + uy * left + ux * (side * 0.95 + wob), Math.atan2(-ux, uy) + side * -0.12 + wob * 0.3, 0.86 + 0.14 * sin(left * 3.3));
      }
      left -= d;
    }
  }
  // two ruts with a tread pattern curve out of the clearing
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const x = x0 + (i + 0.5) * cell, y = y0 + (j + 0.5) * cell, s = y + 49, r = Math.hypot(x, y);
      if (y > -28 || r > 118) continue;
      const path = x - (48 + 0.48 * s + 0.006 * s * s), dist = Math.abs(Math.abs(path) - 9 + 0.25 * sin(y * 0.4));
      if (dist > 3) continue;
      const tread = 0.5 + 0.5 * sin((y + 0.52 * Math.abs(path)) * 3.27);
      press(i, j, (1 - sstep(0.9, 3, dist)) * (1 - sstep(-54, -28, y)) * (1 - sstep(80, 118, r)) * (0.62 + 0.26 * tread * (1 - sstep(0.8, 1.5, dist))));
    }
  const map = new THREE.DataTexture(data, N, N, THREE.RedFormat, THREE.UnsignedByteType);
  map.minFilter = map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}
function forest(root, mat, random) {
  const batches = new Map(),
    dummy = new THREE.Object3D();
  // kinds 0-4 for the woods; +5 marks the trees that frame the clearing, drawn in full detail
  const geos = [0, 1, 2, 3, 4].map((i) => buildSpruceGeometry(B, i, 1));
  const close = [0, 1, 2, 3, 4].map((i) => buildSpruceGeometry(B, i, 2));
  function tree(x, y, h, v) {
    const key = v + ':' + Math.floor(x / 180) + ',' + Math.floor(y / 180);
    if (!batches.has(key)) batches.set(key, { v, trees: [] });
    dummy.position.set(x, y, campHeight(x, y) - 1.5);
    dummy.rotation.set(0, 0, random() * 6.28);
    dummy.scale.set(h * 0.95, h * 0.95, h);
    dummy.updateMatrix();
    batches.get(key).trees.push(dummy.matrix.clone());
  }
  for (let i = 0; i < 1350; i++) {
    const a = random() * PI * 2,
      d = 106 + random() ** 1.5 * 555;
    const x = d * cos(a),
      y = d * sin(a);
    if (y < 0 && Math.abs(x) < 130 && d < 345) continue;
    if (y > 0 && Math.abs(x) < 34 + d * 0.2) continue;
    if (y > 0 && y < 117 && x > 30 && x < 119) continue;
    const h = (29 + random() * 52) * (Math.abs(x) < 104 ? 0.75 : 1);
    tree(x, y, h, (random() < 0.42 ? 1 : random() < 0.4 ? 0 : random() < 0.72 ? 4 : 3) + (d < 172 ? 5 : 0));
  }
  [
    [-98, 47, 83],
    [-83, 91, 59],
    [-48, 96, 43],
    [78, 99, 66],
    [121, 79, 78],
    [143, -23, 91],
    [-139, -24, 88],
    [-103, -70, 55],
    [108, -67, 53],
    [-78, -82, 19],
    [78, -82, 21],
  ].forEach(([x, y, h], i) => tree(x, y, h, 5 + [1, 4, 0][i % 3]));
  // Keep a narrow moonlit pass between two overlapping treelines.
  for (let i = 0; i < 130; i++) {
    const x = random() * 134 - 67,
      y = 87 + random() * 155;
    tree(x, y, 12 + random() * 22 + Math.abs(x) * 0.32, [1, 0, 1, 4][i % 4]);
  }
  // a far treeline at the foot of the summits, simple shapes only
  const line = [0, 1, 4].map((i) => ({ geo: buildSpruceGeometry(B, i, 0), at: [] }));
  for (let i = 0; i < 620; i++) {
    const a = PI * (0.5 + (random() - 0.5) * 0.62), d = 560 + random() ** 0.8 * 430;
    const x = d * cos(a), y = d * sin(a), z = campHeight(x, y);
    if (z > 74 || Math.sin(x * 0.017 + 2) + Math.sin(y * 0.023 + x * 0.006) < -0.35 + (Math.abs(x) < 120 ? 0.5 : 0)) continue;
    const h = 20 + random() * 24;
    dummy.position.set(x, y, z - 1.5);
    dummy.rotation.set(0, 0, random() * 6.28);
    dummy.scale.set(h, h, h);
    dummy.updateMatrix();
    line[i % 3].at.push(dummy.matrix.clone());
  }
  for (const { geo, at } of line) {
    const m = new THREE.InstancedMesh(geo, mat, at.length);
    at.forEach((t, i) => m.setMatrixAt(i, t));
    m.computeBoundingSphere();
    root.add(m);
  }
  const outer = [],
    near = [];
  for (const { v, trees } of batches.values()) {
    const m = new THREE.InstancedMesh(
      v > 4 ? close[v - 5] : geos[v],
      mat,
      trees.length,
    );
    trees.forEach((t, i) => m.setMatrixAt(i, t));
    m.layers.enable(2);
    m.computeBoundingSphere();
    m.boundingSphere.radius += 6;
    root.add(m);
    (v < 5 ? outer : near).push(m);
    m.userData.kind = v % 5;
  }
  return (cam, profile) => {
    const fine = profile.taps >= 8 ? close : geos;
    for (const m of near) m.geometry = fine[m.userData.kind];
    for (const m of outer) {
      const reach = Math.max(545, profile.radius + 195);
      m.visible =
        cam.position.distanceTo(m.boundingSphere.center) <
        reach + m.boundingSphere.radius;
    }
  };
}

// Faceted fabric sections, with raised seams along the curved poles.
function dome(c, blue) {
  const canvas = cm(blue ? '#36a8ce' : '#f29821'),
    binding = blue ? MA.iron : MA.red;
  const glow = G(
    blue ? 'teal tent' : 'honey tent',
    blue ? '#8bcfef' : '#ffc341',
    2,
    blue ? 0.71 : 0.97,
  );
  const w = blue ? 13 : 16,
    h = blue ? 14 : 16,
    d = blue ? 16 : 18;
  const arc = Array.from({ length: 15 }, (_, j) => [
    w * cos((j * PI) / 14),
    h * sin((j * PI) / 14),
  ]);
  const add = (g, m) => c.add(g, m, 'tent');
  add(prism([[w, 0], ...arc.slice(1, -1), [-w, 0]], -d, d), canvas);
  for (const y of [-d, -3, d]) {
    for (let j = 0; j < 14; j++) {
      const [x, z] = arc[j],
        [x1, z1] = arc[j + 1];
      add(conebt([x, y, z], [x1, y, z1], 0.35, 0.35, 6), binding);
      if (j >= 4 && j <= 9 && y === -3)
        add(slab(arc[j], arc[j + 1], -2, d, 0.36, 0.33), MA.snow);
    }
  }
  const door = [
    [-w * 0.57, 1],
    [-w * 0.54, h * 0.43],
    [-w * 0.33, h * 0.7],
    [0, h * 0.79],
    [w * 0.32, h * 0.7],
    [w * 0.54, h * 0.43],
    [w * 0.57, 1],
  ];
  add(prism(door, -d - 0.23, -d), glow);
  for (let k = 1; k < 10; k++) {
    const f = k / 10, x = -w * 0.72 + w * 1.44 * f;
    add(cyl([x, -d - 0.5, h * 0.86 - sin(f * PI) * 1.6], 0.95, 0.95, 0.3, 8, [PI / 2, 0, 0]), k % 2 ? MA.cream : MA.red);
  }
  for (let i = 1; i < door.length; i++) {
    const p = door[i - 1],
      q = door[i];
    add(
      conebt([p[0], -d - 0.4, p[1]], [q[0], -d - 0.4, q[1]], 0.37, 0.37, 6),
      binding,
    );
  }
  add(box([0, -d - 0.44, h * 0.4], [0.23, 0.26, h * 0.78]), binding);
  add(box([0, 0, 0.68], [2 * w + 0.42, d * 2 + 0.63, 1.42]), MA.iron);
  for (const s of [-1, 1])
    for (const y of [-d, d]) {
      add(
        conebt(
          [s * w * 0.86, y, h * 0.51],
          [s * (w + 6), y + Math.sign(y) * 3, 0],
          0.09,
          0.09,
          5,
        ),
        MA.gold,
      );
    }
}
function canvasTent(c) {
  const tarp = cm('#b69459'),
    edge = cm('#785032'),
    light = G('lit canvas', '#ffc963', 3, 0.97);
  const add = (g, m) => c.add(g, m, 'canvas');
  add(
    prism(
      [
        [-16, 0],
        [-16, 12],
        [0, 23],
        [16, 12],
        [16, 0],
      ],
      -15,
      15,
    ),
    tarp,
  );
  add(
    prism(
      [
        [-10, 1],
        [-10, 13],
        [0, 19],
        [10, 13],
        [10, 1],
      ],
      -15.15,
      -15,
    ),
    light,
  );
  add(box([0, -15.31, 7], [0.45, 0.25, 14]), edge);
  for (const s of [-1, 1])
    for (let k = 0; k < 7; k++) {
      const f = (k + 0.5) / 7;
      add(cyl([s * 14 * f, -27.1, 22 - 6.8 * f - 0.7], 1.25, 1.25, 0.35, 10, [PI / 2, 0, 0]), k % 2 ? MA.cream : MA.red);
    }
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * PI * 2;
    add(sph([3 * cos(a), -15.8, 20 + 3 * sin(a) - 1.5], 0.95, 7), k % 4 ? MA.green : MA.redS);
  }
  for (const s of [-1, 1]) {
    add(box([s * 12.6, -15.6, 9.4], [1.8, 0.7, 4.2]), MA.redS);
    add(sph([s * 12.6 + s * 0.9, -15.6, 7.4], 1.25, 8, [1.35, 0.5, 0.85]), MA.redS);
    add(box([s * 12.6, -15.6, 11.7], [2.3, 0.9, 1.0]), MA.cream);
  }
  for (const s of [-1, 1]) {
    const a = [0, 23],
      b = [s * 18, 11.8];
    add(slab(a, b, -16, 16, 0.65, 0.38), edge);
    add(slab(a, b, -14, 16, 0.48, 0.85), MA.snow);
    add(slab([0, 22], [s * 14, 15.2], -27, -15, 0.4), tarp);
    add(cyl([s * 13.8, -26.8, 7.67], 0.27, 0.27, 15.4, 8), MA.iron);
    add(
      conebt([s * 14, -27, 15.3], [s * 22, -31, 0.2], 0.1, 0.1, 5),
      MA.orange,
    );
    for (const y of [-14, 14])
      add(conebt([s * 16, y, 12], [s * 24, y, 0], 0.1, 0.1, 6), MA.gold);
    add(box([s * 16.1, 2, 7], [0.18, 13, 6]), light);
    add(box([s * 16.31, 2, 7], [0.22, 0.52, 6]), edge);
  }
}

function woodlandSquirrels(root, mat) {
  const fur = cm('#b45126'),
    red = cm('#dc7736'),
    chin = cm('#ffdb9e'),
    dark = cm('#41202a');
  const body = new B(),
    tail = new B();
  function oval(x, y, z, w, d, h, color) {
    body.add(sph([x, y, z], 1, 9, [w, d, h]), color, 1);
  }
  oval(0, 0, 1.58, 0.81, 0.82, 1.34, fur);
  oval(0, -0.52, 1.65, 0.59, 0.42, 1.06, chin);
  oval(0, -0.43, 3.04, 0.79, 0.8, 0.76, red);
  oval(0, -1.03, 2.86, 0.47, 0.49, 0.33, chin);
  oval(0, -1.5, 2.97, 0.19, 0.16, 0.13, dark);
  for (const side of [-1, 1]) {
    oval(0.56 * side, 0.17, 0.89, 0.54, 0.75, 0.73, red);
    oval(0.61 * side, -0.45, 0.24, 0.31, 0.83, 0.21, fur);
    oval(0.49 * side, -0.89, 1.99, 0.23, 0.49, 0.22, red);
    oval(0.63 * side, -0.87, 3.22, 0.16, 0.17, 0.2, dark);
    body.add(
      conebt(
        [0.45 * side, -0.16, 3.43],
        [0.64 * side, -0.02, 4.35],
        0.3,
        0.04,
        7,
      ),
      fur,
      1,
    );
  }
  const curl = [
    [0, 0, 0.32],
    [0.97, 0.34, 0.52],
    [1.68, 1.37, 0.78],
    [1.63, 2.51, 0.91],
    [1.04, 3.32, 0.68],
    [0.35, 3.63, 0.37],
    [-0.27, 3.61, 0.03],
  ];
  for (let i = 1; i < curl.length; i++) {
    const [y, z, r] = curl[i - 1],
      [a, b, w] = curl[i];
    tail.add(conebt([0, y, z], [0, a, b], r, w, 9), i > 4 ? red : fur, 1);
    if (i < 6) tail.add(sph([0, a, b], w, 9), i >= 4 ? red : fur, 1);
  }
  const torso = body.geometry(),
    brush = tail.geometry();
  return [
    [-44, -61, 0, 9, -5],
    [50, -66, 0, 9, 7],
    [-71, -46, 8.05, 0, 0],
  ].map(([x, y, z, dx, dy], i) => {
    const group = new THREE.Group(),
      face = new THREE.Mesh(torso, mat),
      plume = new THREE.Mesh(brush, mat);
    group.name = 'Squirrel ' + (i + 1);
    group.add(face, plume);
    root.add(group);
    plume.position.set(0, 0.59, 0.7);
    plume.scale.set(1.2, 1.24, 1.1);
    return {
      group,
      update(t) {
        const phase = (t + 6.1 * i) % (19 + i * 2);
        const forward = sstep(4, 5.55, phase),
          back = sstep(13, 14.55, phase);
        const stride = dx ? forward - back : 0;
        const hop = Math.sin(stride * 3 * PI) ** 2;
        const turn = sstep(10, 11, phase) - sstep(16, 17, phase);
        group.position.set(x + dx * stride, y + dy * stride, z + hop * 1.25);
        group.rotation.z =
          (dx ? Math.atan2(dx, -dy) : 1.53) - turn * (dx ? PI : 0.42);
        face.rotation.x =
          0.07 * sin(t * 4 + i) +
          hop * 0.65 +
          0.26 * Math.max(0, sin(t * 1.5 + i)) ** 6;
        plume.rotation.x = -0.18 - 0.14 * sin(t * 3 + i) - hop * 0.52;
        plume.rotation.y =
          0.23 * sin(t * 2 + i) +
          0.12 * sin(t * 9) * Math.max(0, cos(t + i)) ** 4;
      },
    };
  });
}
function company(root, mat) {
  const actorMap = new Map(),
    people = [];
  const colors = [
    '#c53424',
    '#399394',
    '#bd7b21',
    '#364d82',
    '#7d3731',
    '#336452',
    '#cc5025',
    '#6a729e',
    '#7c4928',
  ];
  const seats = [
    [-21, -21],
    [15, -10],
    [-8, -7],
    [21, -29],
    [-14, -39],
    [26, -4],
    [4, -5],
    [14, -41],
    [-29, -26],
  ];
  seats.forEach(([x, y], i) => {
    const seated = i !== 5 && i !== 8;
    const mug = i % 2 === 0;
    const p = makePerson(mat, {
      camper: true,
      beard: false,
      H: 19.1 + (i % 3) * 0.46,
      coat: colors[i],
      scarf: i % 3 === 0 ? '#eebe55' : '#a3c6c5',
      hat: colors[(i + 2) % 9],
      hair: '#442c26',
      pants: '#36445c',
      hatKind: i % 3 === 0 ? 'cap' : undefined,
      long: false,
      mug: false,
    });
    // The enamel cup pivots independently of the wrist as it approaches the mouth.
    let cup;
    if (mug) {
      const shape = new B();
      shape.add(
        cyl([0, 0, 0], 1.29, 1.42, 3.04, 12),
        i % 4 ? MA.red : MA.cream,
        1,
      );
      shape.add(cyl([0, 0, 1.54], 1.45, 1.45, 0.21, 12), MA.iron, 1);
      shape.add(cyl([0, 0, 1.67], 1.24, 1.24, 0.1, 12), MA.woodd, 1);
      cup = new THREE.Mesh(shape.geometry(), mat);
      p.arms[1].elbow.add(cup);
    }
    const angle = Math.atan2(-x, y - fireY);
    p.group.position.set(x, y, 0);
    p.group.rotation.z = angle;
    root.add(p.group);
    actorMap.set(p.objId, {
      react: p.group.userData.react,
      pos: () => [p.group.position.x, p.group.position.y, 11],
    });
    let chair;
    if (seated) {
      const b = new B(),
        fabric = cm(colors[(i + 3) % 9]);
      b.add(box([0, 0, 4.35], [8.6, 7, 0.54]), fabric, 1);
      b.add(box([0, 4, 8.4], [8.6, 0.64, 8.8], [-0.13, 0, 0]), fabric, 1);
      for (const d of [-1, 1]) {
        for (const s of [-1, 1])
          b.add(
            conebt(
              [d * 4, s * 3.7, 0.1],
              [d * 4, -s * 3.3, 6.6],
              0.23,
              0.23,
              6,
            ),
            MA.stone,
            1,
          );
        b.add(
          conebt([d * 4, 2.7, 0], [d * 4, 4.6, 13], 0.22, 0.22, 6),
          MA.iron,
          1,
        );
        b.add(box([d * 4, 0, 6.7], [0.95, 7.3, 0.5]), fabric, 1);
      }
      chair = new THREE.Mesh(b.geometry(), mat);
      chair.position.set(x, y, 0);
      chair.rotation.z = angle;
      root.add(chair);
    }
    const phase = i * 2.235;
    people.push({
      p,
      chair,
      update(t, dt) {
        const visit = (t + 11 + i * 7) % 46;
        let walking = false;
        if (i === 5) {
          // A short trip to the kettle, a pause, then an unhurried return.
          const k = sstep(8, 14, visit) - sstep(20, 26, visit);
          p.group.position.set(x + 6 * k + 1.6 * sin(k * PI), y + 23 * k, 0);
          const travel =
            sin(PI * sstep(8, 14, visit)) - sin(PI * sstep(20, 26, visit));
          walking = Math.abs(travel) > 0.12;
          p.group.rotation.z =
            angle +
            (-3.39 - angle) * sstep(7, 8.5, visit) +
            3.6 * sstep(19, 20.6, visit) +
            (angle - 0.21) * sstep(25.5, 27, visit);
          p.tick(t, dt, walking, Math.abs(travel) * 0.51);
        } else p.tick(t, dt, false);
        if (!seated) return;
        const warm = sstep(0.15, 0.95, sin(t * 0.45 + phase));
        p.pelvis.position.z = -5.0;
        p.chest.rotation.x = 0.09 + 0.17 * warm + 0.024 * sin(t * 1.53 + phase);
        p.head.rotation.z += 0.22 * sin(0.37 * t + phase);
        p.head.rotation.x += 0.12 * warm;
        p.legs.forEach(({ hip, knee, ankle }, j) => {
          hip.rotation.x = -1.52;
          knee.rotation.x = 1.36 + 0.07 * sin(phase + j);
          ankle.rotation.x = -hip.rotation.x - knee.rotation.x;
        });
        p.arms.forEach(({ shoulder, elbow }, j) => {
          if (j === 1 && cup) {
            const sip = sstep(0.66, 0.97, sin(t * (0.36 + i * 0.018) + phase));
            shoulder.rotation.set(-0.57 - 0.54 * sip, 0.04, -0.35 - 0.32 * sip);
            elbow.rotation.x = -1.12 - 0.63 * sip;
            cup.quaternion
              .copy(shoulder.quaternion)
              .multiply(elbow.quaternion)
              .invert();
            cup.position
              .set(-1.22, -0.56, 0.84)
              .applyQuaternion(cup.quaternion);
            cup.position.z -= 5.1;
            cup.rotateX(0.1 + 0.48 * sip);
            p.head.rotation.z *= 1 - sip;
            p.head.rotation.x += 0.12 * sip;
            return;
          }
          if (p.st.wave > 0 && j === 1) return;
          shoulder.rotation.y = 0;
          shoulder.rotation.x = -0.48 - 0.65 * warm;
          shoulder.rotation.z = (j === 0 ? 1 : -1) * 0.22;
          elbow.rotation.x = -1.03 + 0.47 * warm;
        });
      },
    });
  });
  const dog = makePet(mat, false, 0);
  dog.group.name = 'Camp dog';
  root.add(dog.group);
  let jump = 0;
  actorMap.set(dog.objId, {
    react: () => {
      jump = 0.56;
    },
  });
  const squirrels = woodlandSquirrels(root, mat);
  return {
    actorMap,
    setPopulation(s) {
      people.forEach(({ p, chair }, i) => {
        p.group.visible = i < s.campers;
        if (chair) chair.visible = p.group.visible;
      });
      dog.group.visible = s.campDog > 0;
      squirrels.forEach(
        (animal, index) => (animal.group.visible = index < s.squirrels),
      );
    },
    animate(t, dt) {
      for (const a of people) if (a.p.group.visible) a.update(t, dt);
      for (const animal of squirrels)
        if (animal.group.visible) animal.update(t);
      if (!dog.group.visible) return;
      const u = t % 34;
      const travel = sstep(9, 13, u) - sstep(24, 28, u);
      const walking = (u > 9 && u < 13) || (u > 24 && u < 28);
      jump = Math.max(0, jump - dt);
      dog.group.position.set(
        -25 - 10 * travel,
        -40 - 3 * travel,
        14 * (jump / 0.56) * (1 - jump / 0.56),
      );
      dog.group.rotation.z =
        1.27 - 3.13 * (sstep(8, 9.3, u) - sstep(13, 15, u));
      dog.tick(t, walking, dt, 0.26, !walking && !jump);
    },
  };
}

export function buildCamp(mat) {
  const root = new THREE.Group(),
    random = mulberry(22485);
  const u = mat.uniforms;
  const detail = forest(root, mat, random);
  addBlocks(
    root,
    new THREE.Mesh(buildTerrain(campHeight).geometry(), mat),
    320,
  );
  const b = new B();
  function place(x, y, yaw = 0) {
    const matrix = new THREE.Matrix4().makeRotationZ(yaw).setPosition(x, y, 0);
    return new Ctx(b, matrix, 'camp', {}, 6);
  }
  const add = (g, m) => b.add(g, m, 256);
  const rod = (a, b, r, m) => add(conebt(a, b, r, r, 8), m);
  function light(x, y, z, r, group = 12) {
    const i = u.uNLP.value++;
    u.uLP.value[i].set(x, y, z, r);
    u.uLPGrp.value[i] = group;
  }
  function lantern(x, y, z) {
    add(cyl([x, y, z + 1.62], 1.04, 0.93, 2.56, 10), MA.lamp);
    for (const h of [0.3, 3])
      add(cyl([x, y, z + h], 1.29, 1.18, 0.56, 10), MA.iron);
    for (const s of [-1, 1])
      rod([x + s, y, z], [x + s, y, z + 4], 0.13, MA.iron);
    rod([x - 1, y, z + 4], [x + 1, y, z + 4], 0.12, MA.iron);
    light(x, y, z + 2, 16);
  }
  for (const [model, x, y, yaw] of [
    ['defender', -77, -8, 1.02],
    ['cruiser', 79, 35, -0.79],
    ['raptor', 76, -20, -1.08],
  ]) {
    const c = place(x, y, yaw);
    expeditionTruck(c, model);
    const nose = model === 'raptor' ? 33 : 27;
    light(x + sin(yaw) * nose, y - cos(yaw) * nose, 9, 16);
  }
  // Keep the entire footprint of each shelter, including its guy ropes, clear.
  const tentBounds = [];
  function pitch(x, y, yaw, build) {
    const first = b.p.length;
    build(place(x, y, yaw));
    const bounds = new THREE.Box3();
    const point = new THREE.Vector3();
    for (let i = first; i < b.p.length; i += 3)
      bounds.expandByPoint(point.fromArray(b.p, i));
    tentBounds.push(bounds);
  }
  pitch(-59, 43, 0.16, (c) => dome(c, true));
  pitch(-10, 43, 0.035, canvasTent);
  pitch(40, 61, -0.085, (c) => dome(c, false));
  light(-56, 24, 5, 21, 2);
  light(38, 42, 5, 28, 2);
  light(-9, 18, 6, 25, 3);
  // Camp kitchen, enamel mugs, flasks, cooler and cook stove.
  for (const s of [-1, 1])
    for (const d of [-1, 1])
      rod(
        [31 + s * 10, 26 + d * 3, 0],
        [31 + s * 10, 26 - d * 3, 7.6],
        0.27,
        MA.iron,
      );
  add(box([31, 26, 7.75], [25, 8, 0.7]), MA.cream);
  add(box([30, 26, 8.6], [7, 4.6, 1.35]), MA.green);
  add(cyl([30, 26, 10.6], 1.58, 1.73, 2.85, 13), MA.iron);
  add(cyl([30, 26, 12.15], 1.83, 0.5, 0.75, 12), MA.stone);
  for (let i = 0; i < 8; i++) {
    const x = i < 4 ? 20 + i * 1.86 : 27 + i * 1.85,
      y = 24.4 + random() * 3;
    const h = i % 3 === 0 ? 4.1 : 1.75;
    add(
      cyl([x, y, 8 + h * 0.5], 0.78, 0.74, h, 10),
      [MA.copper, MA.red, MA.cream, MA.stone][i % 4],
    );
    add(cyl([x, y, 8 + h], 0.72, 0.72, 0.24, 10), MA.iron);
  }
  lantern(40, 26, 8.1);
  lantern(-27, 6, 0);
  lantern(-35, -29, 0);
  lantern(29, -35, 0);
  add(box([44, 20, 2.4], [9, 5.7, 4.8]), MA.red);
  add(box([44, 20, 5], [9.4, 6, 0.86]), MA.cream);
  // A low string of warm bulbs across the tarpaulin and kitchen.
  const posts = [
    [-63, 16, 23],
    [-29, 7, 23],
    [2, 8, 24],
    [41, 19, 24],
    [61, 12, 23],
  ];
  posts.forEach(([x, y, z], i) => {
    rod([x, y, 0], [x, y, z], 0.26, MA.wood);
    if (!i) return;
    let a = posts[i - 1];
    for (let j = 1; j <= 10; j++) {
      const f = j / 10,
        prev = posts[i - 1];
      const q = [
        prev[0] * (1 - f) + x * f,
        prev[1] * (1 - f) + y * f,
        prev[2] * (1 - f) + z * f - 4.1 * sin(f * PI),
      ];
      rod(a, q, 0.105, MA.iron);
      rod(q, [q[0], q[1], q[2] - 0.65], 0.125, MA.iron);
      add(
        sph([q[0], q[1], q[2] - 0.95], 0.51, 7, [0.9, 0.9, 1.27]),
        MA.festoon,
      );
      a = q;
    }
  });
  /* A sawn log or split billet: uneven bark, a slight bend and taper, pale cleft faces, growth
   * rings on the cut ends and, where it lies in the fire, charred wood with glowing checks. */
  function splitOrRound(p0, p1, r, { split = false, charFrom = 2, charTo = 2, turn = null, seed = 1 } = {}) {
    const hash = (n) => {
      const v = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453;
      return v - Math.floor(v);
    };
    const A = new THREE.Vector3(...p0),
      d = new THREE.Vector3(...p1).sub(A),
      len = d.length();
    d.divideScalar(len);
    const u = new THREE.Vector3(0, 0, 1).cross(d).normalize(),
      v = d.clone().cross(u);
    const spin = turn ?? hash(3) * PI * 2;
    // cross-section, counter-clockwise: a ring of bark, or a wedge cleft from the heart
    const shape = [];
    if (split) {
      shape.push({ x: -0.28, y: -0.2, face: 'split' });
      for (let j = 0; j <= 5; j++) {
        const a = -0.35 + (j / 5) * 2.75;
        shape.push({ x: cos(a) * 1.12 - 0.18, y: sin(a) * 1.12 - 0.12, face: j === 5 ? 'split' : 'bark' });
      }
    } else
      for (let j = 0; j < 11; j++) {
        const a = (j / 11) * PI * 2,
          k = 0.9 + hash(j + 7) * 0.2;
        shape.push({ x: cos(a) * k, y: sin(a) * k, face: 'bark' });
      }
    const rings = 7;
    const point = (i, j, grow = 1) => {
      const t = i / (rings - 1),
        q = shape[j % shape.length],
        c = cos(spin),
        s = sin(spin);
      const k = r * (1.06 - 0.12 * t) * (i && i < rings - 1 ? 0.95 + hash(i * 13 + (j % shape.length)) * 0.14 : 1) * grow;
      const bend = sin(t * PI) * r * 0.22 * (hash(5) - 0.5) * 2;
      return A.clone()
        .addScaledVector(d, t * len)
        .addScaledVector(u, (q.x * c - q.y * s) * k + bend)
        .addScaledVector(v, (q.x * s + q.y * c) * k);
    };
    const parts = new Map();
    const tri = (m, ...pts) => {
      if (!parts.has(m)) parts.set(m, []);
      for (const p of pts) parts.get(m).push(p.x, p.y, p.z);
    };
    for (let i = 0; i < rings - 1; i++)
      for (let j = 0; j < shape.length; j++) {
        const t = (i + 0.5) / (rings - 1),
          h = hash(i * 31 + j * 5);
        const burnt = t + (h - 0.5) * 0.16 > charFrom && t < charTo + (h - 0.5) * 0.16;
        const m = burnt
          ? h > 0.83 ? wood.ember : h < 0.2 ? wood.ash : wood.char
          : shape[j].face === 'split' ? wood.split : wood.bark[(j + seed) % 3];
        tri(m, point(i, j), point(i, j + 1), point(i + 1, j));
        tri(m, point(i, j + 1), point(i + 1, j + 1), point(i + 1, j));
      }
    // cut ends: bark rim, sapwood, a growth ring and the heart, each a hair proud of the last
    for (const [i, out] of [[0, -1], [rings - 1, 1]]) {
      const burnt = out > 0 ? charTo > 1 && charFrom < 1 : charFrom <= 0;
      const mid = new THREE.Vector3();
      for (let j = 0; j < shape.length; j++) mid.add(point(i, j));
      mid.divideScalar(shape.length);
      const layers = burnt
        ? [[1, wood.char], [0.55, wood.ember]]
        : [[1, wood.bark[seed % 3]], [0.84, wood.sap], [0.56, wood.ring], [0.45, wood.sap], [0.2, wood.heart]];
      layers.forEach(([k, m], n) => {
        const lift = d.clone().multiplyScalar(out * n * 0.035);
        const c = mid.clone().add(lift);
        for (let j = 0; j < shape.length; j++) {
          const a = c.clone().lerp(point(i, j).add(lift), k),
            b = c.clone().lerp(point(i, j + 1).add(lift), k);
          out > 0 ? tri(m, c, a, b) : tri(m, c, b, a);
        }
      });
    }
    for (const [m, pos] of parts) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.computeVertexNormals();
      add(g, m);
    }
  }
  // Stone ring, ember bed and split wood.
  add(flatDisc([0, fireY, 0], 9, 8, 24, 0.34), MA.woodd);
  add(
    flatDisc([0, fireY, 0.27], 5.9, 5.4, 24, 0.45),
    G('coals', '#fe4e0a', 15, 0.87),
  );
  for (let j = 0; j < 20; j++) {
    const a = (j * PI) / 10;
    add(
      sph(
        [7 * cos(a), fireY + 7 * sin(a), 0.78],
        1.39 + random() * 0.42,
        7,
        [1, 1.17, 0.82],
      ),
      j % 2 ? MA.stone : MA.stonel,
    );
  }
  const wood = {
    bark: [cm('#4a2e1e'), cm('#5c3b26'), cm('#3c2a22')],
    split: cm('#c8935a'),
    sap: cm('#dcb074'),
    ring: cm('#a9763f'),
    heart: cm('#86552e'),
    char: cm('#211519'),
    ash: cm('#57474c'),
    ember: G('log embers', '#ff6214', 15, 1.12),
  };
  const lean = Array.from({ length: 9 }, () => random());
  for (let i = 0; i < 5; i++) {
    const a = i * 1.257 + 0.35;
    splitOrRound(
      [6.0 * cos(a), fireY + 6.0 * sin(a), 1.25],
      [-1.1 * cos(a + 0.5), fireY - 1.1 * sin(a + 0.5), 6.0 + lean[i] * 1.6],
      0.95 + lean[i + 4] * 0.25,
      { split: i % 2 === 1, turn: 0.3, charFrom: 0.42, seed: i + 1 },
    );
  }
  splitOrRound([-5.0, fireY - 1.6, 1.3], [4.6, fireY + 2.2, 1.55], 1.05, { charFrom: 0.18, charTo: 0.82, seed: 8 });
  splitOrRound([-3.6, fireY + 3.6, 1.35], [3.4, fireY - 3.8, 2.2], 0.9, { split: true, charFrom: 0.2, charTo: 0.8, seed: 9 });
  splitOrRound([-10.4, fireY - 4.6, 1.3], [-1.6, fireY - 0.6, 3.1], 1.22, { charFrom: 0.62, seed: 12 });
  splitOrRound([10.2, fireY - 5.0, 1.3], [1.8, fireY - 0.4, 3.3], 1.18, { split: true, turn: 0.55, charFrom: 0.62, seed: 15 });
  // sawn-off branch stubs
  for (const [a, b] of [[[-7.6, fireY - 3.3, 1.9], [-8.3, fireY - 2.2, 3.6]], [[6.9, fireY - 3.2, 2.6], [7.9, fireY - 2.4, 4.0]]]) {
    add(conebt(a, b, 0.55, 0.36, 7), wood.bark[0]);
    add(sph(b, 0.36, 7, [1, 1, 0.45]), wood.sap);
  }

  const coal = G('coal cracks', '#ff5412', 15, 1.26);
  for (let i = 0; i < 64; i++) {
    const a = i * 2.4,
      r = 5.5 * Math.sqrt(i / 64);
    add(
      sph(
        [r * cos(a), fireY + r * sin(a), 0.75 + 0.39 * cos(i)],
        0.58,
        6,
        [1.34, 0.83, 0.88],
      ),
      i % 3 ? coal : cm('#321722'),
    );
  }
  for (let row = 0, i = 0; row < 3; row++)
    for (let k = 0; k < 5 - row; k++, i++) {
      const x = 29.2 + k * 2.62 + row * 1.31,
        z = 1.3 + row * 2.22,
        jog = sin(i * 7.3) * 0.7,
        r = 1.24 + sin(i * 3.1) * 0.12;
      splitOrRound([x, -18 + jog, z], [x + sin(i * 2.2) * 0.25, -8.2 + jog * 0.6, z], r, {
        split: i % 3 === 1,
        turn: i * 1.9,
        seed: 20 + i,
      });
      if (row === 2 || k === 0 || k === 4 - row)
        add(sph([x, -13 + jog, z + r * 0.86], 1, 9, [r * 0.72, 3.9, 0.34]), MA.snow);
    }
  for (const x of [27.5, 41.0])
    for (const y of [-16.4, -9.8]) rod([x, y, 0], [x + (x < 30 ? -0.35 : 0.35), y, 5.2], 0.34, MA.woodd);
  // Disturbed snow, paired boot prints, embedded rocks and drifts at the tree line.
  u.uTrample.value = trodden([
    [[20, -55], [23, -7], [31, 20], [52, -9]],
    [[-11, -14], [-18, 8]],
    [[-44, 11], [-22, -9]],
    Array.from({ length: 10 }, (_, i) => {
      const y = -96 + i * 6.6;
      return [-12 + 0.1 * y + 4 * sin(y * 0.11), y];
    }),
  ]);
  for (let i = 0; i < 380; i++) {
    const a = random() * 2 * PI,
      d = 87 + random() * 87;
    const x = d * cos(a),
      y = d * sin(a),
      z = campHeight(x, y);
    if (y < 0 && Math.abs(x) < 78) continue;
    const r = 1 + random() * 5;
    add(
      sph([x, y, z - 0.4], r, 7, [1.78, 1, 0.6]),
      i % 6 ? MA.drift : MA.stone,
    );
  }
  // Snow-dusted grasses and the remains of sawn branches frame the near bank.
  for (let i = 0; i < 88; i++) {
    const x = (random() < 0.5 ? 1 : -1) * (57 + random() * 42),
      y = -48 - random() * 32;
    const z = campHeight(x, y);
    for (let j = 0; j < 7; j++) {
      const a = random() * PI * 2,
        length = random() * 3.3;
      const start = [x + cos(a), y + sin(a), z];
      const tip = [x + cos(a) * length, y + sin(a) * length, z + random() * 4];
      add(conebt(start, tip, 0.23, 0.04, 4), j % 2 ? MA.ochre : MA.woodd);
    }
  }
  for (const [x, y, r] of [
    [-56, -64, 5.5],
    [-71, -46, 3.8],
    [60, -74, 4.6],
  ]) {
    add(cyl([x, y, 3], r * 1.24, r, 8.5, 10), MA.wood);
    add(cyl([x, y, 7.36], r * 0.95, r * 0.89, 0.48, 10), MA.ochre);
    add(sph([x - 1, y + 0.6, 7.6], r, 9, [0.84, 0.93, 0.14]), MA.snow);
    for (let j = 0; j < 7; j++) {
      const a = (PI * j) / 3.5;
      add(
        conebt(
          [x + r * 1.32 * cos(a), y + r * 1.32 * sin(a), 0],
          [x + r * 0.98 * cos(a), y + r * 0.98 * sin(a), 6.8],
          1.3,
          0.46,
          6,
        ),
        MA.woodd,
      );
    }
  }
  lantern(-55, -65, 8.2);
  addBlocks(root, new THREE.Mesh(b.geometry(), mat), 78);
  const actors = company(root, mat);
  root.traverse((o) => {
    if (o.isMesh && o.layers.isEnabled(0) && !o.layers.isEnabled(2))
      o.layers.enable(3);
  });
  const burn = fire(root, mat, fireY);
  const snow = snowPoints(
    44000,
    new THREE.Vector3(-560, -520, -34),
    new THREE.Vector3(1120, 1040, 354),
  );
  const smoke = smokePoints([
    [0, fireY, 9, 1.28],
    [0.5, fireY, 8, 0.83],
    [30, 26, 12, 0.19],
  ]);
  const bursts = burstPoints(120);
  for (const p of [snow, smoke, bursts.points]) {
    p.layers.set(1);
    root.add(p);
  }
  // Thin mist between the trunks behind the tents, and thicker in the pass below the moon
  const mist = mistVeils(Array.from({ length: 20 }, (_, i) => {
    const f = (i * 0.618) % 1;
    const y = 118 + f * 330, x = ((i / 19) * 2 - 1) * (150 + f * 260);
    return [x, y, campHeight(x, y) - 4, 95 + 70 * ((i * 0.37) % 1), 30 + 24 * f, 0.85 + 0.4 * f];
  }));
  root.add(mist);
  return {
    root,
    mist,
    detail,
    ...actors,
    tentBounds,
    snow,
    smoke,
    bursts,
    warmup() {
      actors.animate(0, 0.04);
    },
    update(t, dt) {
      actors.animate(t, dt);
      burn(t);
      snow.material.uniforms.uTime.value = smoke.material.uniforms.uTime.value =
        t;
      bursts.tick(dt);
    },
  };
}
