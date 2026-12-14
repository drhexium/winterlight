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
import { MA, cm, buildSpruceGeometry } from './models.js';
import { terrainZ, buildTerrain } from './world.js';
import { addBlocks } from './quality.js';
import { snowPoints, smokePoints, burstPoints } from './render.js';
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
    : THREE.MathUtils.lerp(rise, 0.345 * terrainZ(x, y), sstep(370, 630, d));
}
function forest(root, mat, random) {
  const batches = new Map(),
    dummy = new THREE.Object3D();
  const geos = [0, 1, 2, 3].map((i) => buildSpruceGeometry(B, i, true));
  const full = buildSpruceGeometry(B, 1);
  for (const g of [...geos, full]) {
    const a = g.attributes.aMat.array;
    for (let i = 0; i < a.length; i++) if (a[i] === MA.roofSnow) a[i] = MA.snow;
  }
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
    tree(x, y, h, random() < 0.58 ? 1 : random() < 0.65 ? 0 : 3);
  }
  for (const [x, y, h] of [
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
  ])
    tree(x, y, h, 4);
  // Keep a narrow moonlit pass between two overlapping treelines.
  for (let i = 0; i < 130; i++) {
    const x = random() * 134 - 67,
      y = 87 + random() * 155;
    tree(x, y, 12 + random() * 22 + Math.abs(x) * 0.32, i % 3 === 0 ? 0 : 1);
  }
  const outer = [];
  for (const { v, trees } of batches.values()) {
    const m = new THREE.InstancedMesh(
      v === 4 ? full : geos[v],
      mat,
      trees.length,
    );
    trees.forEach((t, i) => m.setMatrixAt(i, t));
    m.layers.enable(2);
    m.computeBoundingSphere();
    m.boundingSphere.radius += 6;
    root.add(m);
    if (v !== 4) outer.push(m);
  }
  return (cam, profile) => {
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
      beard: i % 3 !== 1,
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
    c.add(
      flatDisc([0, 0, -0.088], 13, model === 'raptor' ? 32 : 26, 24, 0.25),
      cm('#263666'),
      'shadow',
    );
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
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4;
    rod(
      [5.9 * cos(a), fireY + 5.9 * sin(a), 1.2],
      [1.3 * cos(a), fireY + 1.3 * sin(a), 3.7 + random() * 2],
      1.14,
      cm('#291922'),
    );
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
  for (let i = 0; i < 12; i++) {
    const x = 29 + (i % 5) * 2.35 + Math.floor(i / 5) * 1.12,
      z = 1.32 + Math.floor(i / 5) * 2;
    rod([x, -18, z], [x, -8, z], 1.2, MA.woodd);
    rod([x, -18.3, z], [x, -18, z], 1, MA.ochre);
  }
  // Disturbed snow, paired boot prints, embedded rocks and drifts at the tree line.
  const trace = cm('#7288be');
  for (const [x, y, tx, ty] of [
    [20, -55, 23, -7],
    [23, -7, 31, 20],
    [-11, -14, -18, 8],
    [-44, 11, -22, -9],
    [31, 20, 52, -9],
  ]) {
    const n = Math.hypot(tx - x, ty - y) / 3.2;
    for (let i = 0; i < n; i++)
      add(
        flatDisc(
          [
            x + ((tx - x) * i) / n + (i % 2 ? 0.93 : -0.93),
            y + ((ty - y) * i) / n,
            0.01,
          ],
          0.69,
          1.32,
          8,
          0.055,
        ),
        trace,
      );
  }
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
  for (let i = 0; i < 18; i++) {
    const y = -86 + i * 3;
    add(
      flatDisc(
        [-12 + 0.1 * y + 4 * sin(y * 0.11) + (i % 2 ? 1 : -1), y, 0.015],
        0.74,
        1.31,
        9,
        0.04,
      ),
      trace,
    );
  }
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
  return {
    root,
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
