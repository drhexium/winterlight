import {addBlocks} from './quality.js';
import * as THREE from 'three';
import { grade,buildEisbach } from './eisbach.js';
import { buildSnowCover } from './snowcover.js';
import {
  B, Ctx, M, box, sph, cyl, conebt, snowDome, snowRidge, rnd, rr, fbm, ridgeFbm, sstep,
  packId, flatDisc, ovalBerm, DEG,
} from './core.js';
import {
  MA, house, stall, STALL_THEMES, church, gifts, festoon,
  snowman, lamp, barrel, bench, pondArch,
  buildOutcropGeometry,
  boulderCluster, splitRailFence,
  dwarfPine, villageSignpost,
  rathaus, bandstand, watermill, buildWaterwheelGeometry,
  stoneBridge, rowBuildings, lCornerBuilding, balconyChalet,
  blacksmithForge, warmingLodge, woodshed, alleyLantern, crookLantern, watchtower,
} from './models.js';
import { pine, buildSpruceGeometry, buildBirchGeometry, buildLarchGeometry } from './trees.js';
import { range, addRange } from './mountains.js';
import {shopDoor, startVisit, visitShop, walks} from './street.js';
import { makePerson, makeSkater, stepSkaters, makePet } from './people.js';
import { snowPoints, smokePoints, burstPoints, skateTrails, mistVeils } from './render.js';

/* The range behind the town. Seen from the square, the horn stands left of the church and the moon rises in the gap beside it. */
const alps = range([
  [[-1520, 860, 190], [-1330, 1060, 140], [-1130, 1190, 226], [-930, 1330, 150], [-700, 1440, 104], [-470, 1340, 178], [-350, 1330, 160],
    [-185, 1235, 292], [-10, 1350, 164], [90, 1390, 186], [250, 1430, 128], [430, 1330, 206], [570, 1390, 146], [735, 1235, 258], [920, 1330, 152],
    [1110, 1190, 214], [1330, 1040, 142], [1540, 800, 200], [1640, 420, 150], [1680, 40, 206], [1600, -420, 140], [1420, -860, 176], [1080, -1240, 116],
    [640, -1490, 118], [120, -1640, 60], [-420, -1580, 80], [-880, -1370, 136], [-1300, -960, 182], [-1580, -470, 150], [-1690, 60, 208], [-1640, 500, 150], [-1520, 860, 190]],
  [[-1300, 1690, 196], [-1040, 1820, 150], [-800, 1900, 176], [-610, 1880, 138], [-330, 1930, 196], [-60, 1930, 164], [240, 1890, 214], [560, 1920, 160], [900, 1830, 208], [1240, 1700, 170]],
]);


// A shared sampled channel drives the water, carved bed and navigation clearance.
export const STREAM_IN = [
 [-389,456],[-363,424],[-331,414],[-286,380],[-267,323],[-239,285],[-174,263],[-142,240],
 [-119,214],[-114,183],[-108,153],[-112,125],[-114,96],[-111,77],[-114,54],[-109,32],[-94,8]
];
export const STREAM_OUT = [
 [-46,-52],[-49,-74],[-46,-96],[-51,-120],[-65,-150],[-68,-175],[-48,-202],[-31,-228],[-12,-238],
 [24,-243],[64,-263],[101,-274],[166,-270],[215,-292],[244,-337],[310,-366],[356,-417],[420,-451],[494,-516]
];
const reaches=[STREAM_IN,STREAM_OUT].map(pts=>{
  const curve=new THREE.CatmullRomCurve3(pts.map(([x,y])=>new THREE.Vector3(x,y,0)));
  return curve.getSpacedPoints(Math.ceil(curve.getLength()/2));
});
const channels=new Map();
const cell=(x,y)=>Math.floor(x/32)+Math.floor(y/32)*1024;
for(const reach of reaches)for(let i=1;i<reach.length;i+=3){
  const a=reach[i-1],b=reach[Math.min(i+2,reach.length-1)];
  const dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy;
  const seg={a,dx,dy,len};
  for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){
    const id=cell(a.x,a.y)+j+k*1024;
    if(!channels.has(id))channels.set(id,[]);
    channels.get(id).push(seg);
  }
}
export function streamDist(x,y){
  const list=channels.get(cell(x,y));
  if(!list)return 100;
  let d=10000;
  for(const {a,dx,dy,len} of list){
    const u=x-a.x,v=y-a.y;
    const t=Math.max(0,Math.min(1,(u*dx+v*dy)/len));
    d=Math.min(d,(u-t*dx)**2+(v-t*dy)**2);
  }
  return Math.sqrt(d);
}

/* Asymmetric stepped town basin footprint (organic historic growth, not a symmetric box!) */
function townBasinOutDist(x, y) {
  // West wing reaches x=-312, East wing reaches x=+348, South y=-250, North y=+252
  const dx = Math.max(0, -314 - x, x - 348);
  const dy = Math.max(0, -252 - y, y - 252);
  return Math.hypot(dx, dy);
}

/* Winding southern approach road south of BR1 bridge (-12, -238) */
const southRoadX = (y) => (y >= -242 ? -12 : -12 + Math.sin((y + 242) * 0.009) * 32);

/* ---------------- Expansive 3.7 km Alpine Valley & Graded Asymmetric Town Basin ---------------- */
function hillside(x, y) {
  const outD = townBasinOutDist(x, y);
  let z = 0;

  if (outD > 0) {
    const th = Math.atan2(y, x);
    const northBias = 0.48 + 0.52 * sstep(-0.85, 0.40, Math.sin(th));

    let valleyCut = 1.0;
    if (y < -238) {
      const dRoad = Math.abs(x - southRoadX(y));
      valleyCut = 0.22 + 0.78 * sstep(38, 195, dRoad);
    }

    const footT = sstep(0, 320, outD);
    const roll = fbm(x * 0.0042 + 3.1, y * 0.0042 + 1.9, 4);
    z = (14 + 52 * roll) * footT * northBias * valleyCut;

    const r = Math.hypot(x * 0.90, y);
    if (r > 560 && outD > 130) {
      const rise = alps(x, y) * sstep(560, 900, r) * (0.3 + 0.7 * valleyCut);
      const k = Math.max(0, 14 - Math.abs(rise - z)) / 14; // the foothills lean into the first slopes
      z = Math.max(z, rise) + k * k * 3.5;
    }
  }

  if(y>230&&x<0){
    // Ease the source channel into the mountain without sending water uphill.
    const blend=sstep(230,260,y)*(1-sstep(14,50,streamDist(x,y)));
    z=z*(1-blend)+blend*(y-230)*.044;
  }
  // Channel out through a wooded ravine instead of flowing back uphill.
  if(y<-244 && x>0)z+=(Math.min(z,-.057*(-244-y))-z)*sstep(0,55,-244-y)*(1-sstep(14,53,streamDist(x,y)));
  return z + grade(y);
}

export function terrainZ(x,y){
  let z=hillside(x,y);
  // Carve recessed Eisbach brook channel smoothly along both inlet & outlet reaches
  if (Math.abs(x) < 540 && y > -555 && y < 500) {
    // Keep pond interior flat at z=0 so skating pond ice disc sits cleanly
    const inPond = Math.hypot((x + 66) / 57, (y + 20) / 41) < 0.96;
    if (!inPond) {
      const ds = streamDist(x, y);
      if (ds < 12.5) {
        z -= 4.2 * (1 - sstep(6.6, 12.5, ds));
      }
    }
  }

  return z;
}

const MTN_SNOW = () => M('msnow', ['#3c54ae', '#627ed8', '#90acf4', '#c0d5ff', '#e6f0ff', '#fbfdff'], { noise: 0.06, kind: 5 });

export function buildTerrain(height=terrainZ) {
  const b = new B();
  const N = 356;
  const MAX = 1820;
  const coords = new Float32Array(N + 1);
  for (let i = 0; i <= N; i++) {
    const u = (i / N) * 2 - 1;
    const s = Math.sign(u);
    const a = Math.abs(u);
    coords[i] = s * MAX * (0.17 * a + 0.83 * Math.pow(a, 2.02));
  }

  const Z = new Float32Array((N + 1) * (N + 1));
  const zi = (i, j) => j * (N + 1) + i;
  for (let j = 0; j <= N; j++) {
    for (let i = 0; i <= N; i++) {
      Z[zi(i, j)] = Math.hypot(coords[i], coords[j]) > 800 ? 0 : height(coords[i], coords[j]); // beyond, the range has its own mesh
    }
  }

  const VN = new Float32Array((N + 1) * (N + 1) * 3);
  for (let j = 0; j <= N; j++) {
    for (let i = 0; i <= N; i++) {
      const iL = Math.max(0, i - 1), iR = Math.min(N, i + 1);
      const jD = Math.max(0, j - 1), jU = Math.min(N, j + 1);
      const dx = Math.max(1, coords[iR] - coords[iL]);
      const dy = Math.max(1, coords[jU] - coords[jD]);
      const nx = -(Z[zi(iR, j)] - Z[zi(iL, j)]) / dx;
      const ny = -(Z[zi(i, jU)] - Z[zi(i, jD)]) / dy;
      const nz = 1.0;
      const l = Math.hypot(nx, ny, nz) || 1;
      const idx = zi(i, j) * 3;
      VN[idx] = nx / l;
      VN[idx + 1] = ny / l;
      VN[idx + 2] = nz / l;
    }
  }

  const mSnow = MTN_SNOW();
  const gr = MA.ground;
  const drift = MA.drift;
  const grId = packId(1, 1);
  const mtnId = packId(2, 1);

  const emitTri = (iA, jA, iB, jB, iC, jC) => {
    const A = [coords[iA], coords[jA], Z[zi(iA, jA)]];
    const Bv = [coords[iB], coords[jB], Z[zi(iB, jB)]];
    const C = [coords[iC], coords[jC], Z[zi(iC, jC)]];
    const zc = (A[2] + Bv[2] + C[2]) / 3;
    const cx = (A[0] + Bv[0] + C[0]) / 3;
    const cy = (A[1] + Bv[1] + C[1]) / 3;
    const r = Math.hypot(cx * 0.90, cy);

    const ux = Bv[0] - A[0], uy = Bv[1] - A[1], uz = Bv[2] - A[2];
    const vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2];
    let fnx = uy * vz - uz * vy;
    let fny = uz * vx - ux * vz;
    let fnz = ux * vy - uy * vx;
    const fl = Math.hypot(fnx, fny, fnz) || 1;
    fnx /= fl; fny /= fl; fnz /= fl;
    if (fnz < 0) { fnx = -fnx; fny = -fny; fnz = -fnz; }

    const isAlpine = r > 560;
    const mat = isAlpine ? mSnow : (zc > 6 ? drift : gr);
    const id = isAlpine ? mtnId : grId;

    const verts = [[A, zi(iA, jA)], [Bv, zi(iB, jB)], [C, zi(iC, jC)]];
    for (const [P, vIdx] of verts) {
      b.p.push(P[0], P[1], P[2]);
      if (isAlpine) {
        const sx = fnx * 0.28 + VN[vIdx * 3] * 0.72;
        const sy = fny * 0.28 + VN[vIdx * 3 + 1] * 0.72;
        const sz = fnz * 0.28 + VN[vIdx * 3 + 2] * 0.72;
        const sl = Math.hypot(sx, sy, sz) || 1;
        b.n.push(sx / sl, sy / sl, sz / sl);
      } else {
        b.n.push(VN[vIdx * 3], VN[vIdx * 3 + 1], VN[vIdx * 3 + 2]);
      }
      b.m.push(mat);
      b.i.push(id);
    }
  };

  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const cx = (coords[i] + coords[i + 1]) * 0.5;
      const cy = (coords[j] + coords[j + 1]) * 0.5;
      if (Math.hypot(cx, cy) > 725) continue; // the range takes over
      if (cx * cy >= 0) {
        emitTri(i, j, i + 1, j, i, j + 1);
        emitTri(i + 1, j, i + 1, j + 1, i, j + 1);
      } else {
        emitTri(i, j, i + 1, j, i + 1, j + 1);
        emitTri(i, j, i + 1, j + 1, i, j + 1);
      }
    }
  }
  // The range is indexed; the valley floor was written as plain triangles
  for (let i = 0; i < b.m.length; i++) b.indices.push(i);
  addRange(b, height, mSnow);
  return b;
}

const placeAt = (x, y, z = 0, yaw = 0, s = 1) => new THREE.Matrix4().compose(
  new THREE.Vector3(x, y, z),
  new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), yaw),
  new THREE.Vector3(s, s, s),
);

/* ============================================================================
 * ASYMMETRIC WIDE-ROAD BLOCK & T-JUNCTION ALLEY NETWORK
 * ============================================================================ */
const NS_ROADS = [
  { name: 'Mühlenstraße',   x: -176, y0: -182, y1: 182, w: 25, kind: 'street' },
  { name: 'Gerbergasse',    x: -248, y0: -182, y1: 26,  w: 15, kind: 'alley' },
  { name: 'Hauptstraße',    x: -12,  y0: -246, y1: -82, w: 32, kind: 'avenue' },
  { name: 'Kirchgasse',     x: -22,  y0: 96,   y1: 228, w: 16, kind: 'alley' },
  { name: 'Rathausstraße',  x: 138,  y0: -182, y1: 218, w: 28, kind: 'avenue' },
  { name: 'Bäckerhofgasse', x: 208,  y0: 14,   y1: 218, w: 15, kind: 'alley' },
  { name: 'Schmiedstraße',  x: 274,  y0: -156, y1: 164, w: 24, kind: 'street' },
];

const EW_ROADS = [
  { name: 'Obere Marktstraße', y: 96,   x0: -188, x1: 286, w: 28, kind: 'avenue' },
  { name: 'Kirchplatzweg',     y: 164,  x0: 138,  x1: 338, w: 22, kind: 'street' },
  { name: 'Bergweg',           y: 182,  x0: -265, x1: -22, w: 20, kind: 'street' },
  { name: 'Braugasse',         y: 26,   x0: -305, x1: -176,w: 16, kind: 'alley' },
  { name: 'Rathausgasse',      y: 14,   x0: 138,  x1: 342, w: 16, kind: 'alley' },
  { name: 'Südpromenade',      y: -96,  x0: -255, x1: 286, w: 28, kind: 'avenue' },
  { name: 'Untere Straße',     y: -182, x0: -248, x1: 215, w: 22, kind: 'street' },
];

/* Asymmetric Courtyard & Garden Block Grounds */
const COURTYARDS = [
  [-102, -32, 112, 171, 'c'],
  [153, 200, 23, 81, 'c'], [216, 261, 23, 81, 'c'],
  [153, 203, -81, 5, 'c'], [216, 261, -48, 5, 'c'],
  [-240, -190, 36, 94, 'g'], [-240, -190, -81, 16, 'c'], [-238, -190, -168, -112, 'g'],
  [153, 200, 112, 152, 'c'], [216, 261, 112, 152, 'g'],
  [288, 338, 100, 148, 'g'], [288, 338, 25, 76, 'g'], [288, 336, -48, 0, 'g'],
];

export function buildWorld(mat) {
  const root = new THREE.Group();
  const smokeO = [];
  const lightPools = [];

  /* ---------- Static 2D Obstacle Registry for Zero-Collision Pedestrian & Animal Navigation ---------- */
  const obstacles = [];
  const addCircleObs = (x, y, r, label = 'obs') => obstacles.push({ k: 'c', x, y, r, label });
  const addBoxObs = (x, y, w, d, yaw = 0, label = 'obs') => obstacles.push({
    k: 'b', x, y, hw: w * 0.5, hd: d * 0.5, c: Math.cos(yaw), s: Math.sin(yaw), label,
  });
  const addEllipseObs = (x, y, rx, ry, label = 'pond') => obstacles.push({ k: 'e', x, y, rx, ry, label });
  const addSegmentObs = (x0, y0, x1, y1, r = 1.6, label = 'fence') => obstacles.push({
    k: 's', x0, y0, x1, y1, r, label,
  });

  const onBridgeDeck = (x, y) => (
    (Math.abs(x - (-12)) <= 13.2 && Math.abs(y - (-238)) <= 17)
    || (Math.abs(x - (-114)) <= 17.2 && Math.abs(y - 96) <= 9.6)
    || (Math.abs(x - (-46)) <= 17.2 && Math.abs(y - (-96)) <= 9.2)
  );

  function pushOutObstacles(px, py, rad) {
    let x = px, y = py;
    for (let i = 0; i < obstacles.length; i++) {
      const o = obstacles[i];
      if (o.k === 'c') {
        const dx = x - o.x, dy = y - o.y;
        const minD = o.r + rad;
        const d2 = dx * dx + dy * dy;
        if (d2 < minD * minD) {
          const d = Math.sqrt(d2);
          if (d < 1e-4) { x = o.x + minD; }
          else { x = o.x + (dx / d) * minD; y = o.y + (dy / d) * minD; }
        }
      } else if (o.k === 'b') {
        const dx = x - o.x, dy = y - o.y;
        if (Math.abs(dx) + Math.abs(dy) > (o.hw + o.hd + rad) * 1.45) continue;
        let lx = dx * o.c + dy * o.s;
        let ly = -dx * o.s + dy * o.c;
        const qx = Math.max(-o.hw, Math.min(o.hw, lx));
        const qy = Math.max(-o.hd, Math.min(o.hd, ly));
        const ex = lx - qx, ey = ly - qy;
        const ed2 = ex * ex + ey * ey;
        if (ed2 < rad * rad) {
          const ed = Math.sqrt(ed2);
          if (ed > 1e-4) {
            lx = qx + (ex / ed) * rad;
            ly = qy + (ey / ed) * rad;
          } else {
            const pxPen = o.hw - Math.abs(lx);
            const pyPen = o.hd - Math.abs(ly);
            if (pxPen < pyPen) lx = (lx >= 0 ? 1 : -1) * (o.hw + rad);
            else ly = (ly >= 0 ? 1 : -1) * (o.hd + rad);
          }
          x = o.x + lx * o.c - ly * o.s;
          y = o.y + lx * o.s + ly * o.c;
        }
      } else if (o.k === 'e') {
        const erx = o.rx + rad, ery = o.ry + rad;
        const ux = (x - o.x) / erx, uy = (y - o.y) / ery;
        const u2 = ux * ux + uy * uy;
        if (u2 < 1.0) {
          const u = Math.sqrt(u2);
          if (u < 1e-4) { x = o.x + erx; }
          else { x = o.x + (ux / u) * erx; y = o.y + (uy / u) * ery; }
        }
      } else if (o.k === 's') {
        const vx = o.x1 - o.x0, vy = o.y1 - o.y0;
        const l2 = vx * vx + vy * vy || 1;
        const tProj = Math.max(0, Math.min(1, ((x - o.x0) * vx + (y - o.y0) * vy) / l2));
        const cx = o.x0 + tProj * vx, cy = o.y0 + tProj * vy;
        const dx = x - cx, dy = y - cy;
        const minD = o.r + rad;
        const d2 = dx * dx + dy * dy;
        if (d2 < minD * minD) {
          const d = Math.sqrt(d2) || 1e-4;
          x = cx + (dx / d) * minD;
          y = cy + (dy / d) * minD;
        }
      }
    }
    if (!onBridgeDeck(x, y)) {
      const sd = streamDist(x, y);
      const minSD = 10.1 + rad;
      if (sd < minSD) {
        const gx = streamDist(x + 0.6, y) - streamDist(x - 0.6, y);
        const gy = streamDist(x, y + 0.6) - streamDist(x, y - 0.6);
        const gl = Math.hypot(gx, gy) || 1;
        x += (gx / gl) * (minSD - sd);
        y += (gy / gl) * (minSD - sd);
      }
    }
    return [x, y];
  }

  /* ---------- 1. 3.7 km Alpine Valley & Graded Asymmetric Town Basin ---------- */
  const tb = buildTerrain();
  const tm = new THREE.Mesh(tb.geometry(), mat);
  addBlocks(root,tm,400);

  const sb = new B();
  const P = (fn, x, y, z, yaw, s, info, extra) => {
    const base=grade(y);
    if(info.pos)info.pos[2]+=base;
    const c = new Ctx(sb, placeAt(x, y, z+base, yaw, s), info.kind + '@' + Math.round(x) + '_' + Math.round(y), info);
    const start=sb.p.length;
    const r = fn(c, extra);
    // Follow the slope under bridges and the ring of presents around the tree.
    if(info.kind==='gifts'||fn===bench||info.label?.endsWith('Bridge')){
      for(let j=start;j<sb.p.length;j+=3)sb.p[j+2]+=grade(sb.p[j+1])-base;
    }
    // Extend only the foundation course down to the local ground plane.
    if(info.kind==='house'||info.kind==='stall'||info.kind==='church'){
      for(let i=start;i<sb.p.length;i+=3){
        if(sb.p[i+2]<=z+base+.06) sb.p[i+2]+=Math.min(0,grade(sb.p[i+1])-base)-.22;
      }
    }
    return { c, r, pos: [x, y, z] };
  };

  /* ---------- 2. Winding Eisbach Millstream (Inlet to Market Pond + Outlet South) & 3 Stone Bridges ---------- */
  const banks=new Ctx(sb,new THREE.Matrix4(),'Eisbach',{kind:'pond',label:'Eisbach river'},4);
  const updateRiver=buildEisbach(root,banks,reaches,hillside);
  // Snow-capped masonry sluices under the rink fence at both connections.
  for(const [x,y,dir] of [[-48,-65,-1],[-104,16,1]]){
    const face=y+dir*2.7;
    for(const side of [-1,1]){
      banks.add(box([x+side*8.6,y,1],[4.4,6,6]),MA.stone,'abutment');
      banks.add(snowRidge([x+side*8.6,y-3.2,3.95],[x+side*8.6,y+3.2,3.95],2.45,1.5),MA.roofSnow,'snow');
    }
    banks.add(box([x,y-dir*1.6,.9],[14,1.3,4.2]),MA.dark,'sluice');
    for(let i=0;i<13;i++){
      const a=i*Math.PI/12;
      const p=[x+7*Math.cos(a),face,.1+3.7*Math.sin(a)];
      banks.add(box(p,[2.1,3.8,2.1],[0,-a,0]),i===6?MA.stonel:MA.stone,'arch');
      banks.add(box([p[0],p[1],p[2]+1.15],[2.25,4,.65],[0,-a,0]),MA.snowrim,'snow');
    }
  }
  // BR1: Hauptstraße South Stone Arch Bridge (-12, -238)
  // BR2: Obere Marktstraße Millstream Bridge (-114, 96)
  // BR3: Südpromenade Pond-Outlet Bridge (-46, -96)
  P((c) => stoneBridge(c, 34, 24), -12, -238, 0, 0, 1.0, { kind: 'pond', label: 'Hauptstraße Stone Arch Bridge', pos: [-12, -238, 8] });
  P((c) => stoneBridge(c, 28, 22), -114, 96, 0, Math.PI / 2, 1.0, { kind: 'pond', label: 'Millstream Stone Bridge', pos: [-114, 96, 8] });
  P((c) => stoneBridge(c, 28, 20), -46, -96, 0, Math.PI / 2, 1.0, { kind: 'pond', label: 'Südpromenade Stone Bridge', pos: [-46, -96, 8] });
  addBoxObs(-27.7, -238, 3.2, 24, 0, 'bridge-parapet'); addBoxObs(3.7, -238, 3.2, 24, 0, 'bridge-parapet');
  addBoxObs(-114, 108.7, 22, 3.2, 0, 'bridge-parapet'); addBoxObs(-114, 83.3, 22, 3.2, 0, 'bridge-parapet');
  addBoxObs(-46, -83.3, 20, 3.2, 0, 'bridge-parapet');  addBoxObs(-46, -108.7, 20, 3.2, 0, 'bridge-parapet');
  lightPools.push([-12, -238, 4, 38, 12], [-114, 96, 4, 32, 12], [-46, -96, 4, 32, 12]);

  /* ---------- 3. Wide Cobblestone Streets (24-32u), Staggered T-Junction Alleys (15-16u) & Plazas ---------- */
  {
    const rc = new Ctx(sb, new THREE.Matrix4(), 'road-grid', { kind: 'path' }, 5);

    // Sample all road surfaces on the same grade and river bed as the snow.
    function pavement([x,y,z],[w,d,h]){
      const g=new THREE.PlaneGeometry(w,d,Math.ceil(w/2.5),Math.ceil(d/2.5));
      g.translate(x,y,z+h*.5);
      const pos=g.attributes.position;
      for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)+terrainZ(pos.getX(i),pos.getY(i)));
      g.computeVertexNormals();
      return g;
    }
    // Grand Expanded Marktplatz: stretches from North Tree Court (+84) all the way down behind the Clock Tower (-186)!
    rc.add(pavement([57, -51, 0.14], [166, 270, 0.34]), MA.cobbleStreet, 'plaza');
    // Open Paved Pond-to-Market Promenade seamlessly connecting Südring, Gasthof Courtyard & Skating Pond
    rc.add(pavement([-52, -68, 0.13], [96, 216, 0.30]), MA.cobbleStreet, 'plaza');
    // Close the bare rectangle between the pond promenade and Obere Marktstraße
    rc.add(pavement([-64, 61, 0.125], [80, 44, 0.30]), MA.cobbleStreet, 'plaza');

    for (const st of NS_ROADS) {
      const len = st.y1 - st.y0;
      const cy = (st.y0 + st.y1) / 2;
      const isAlley = st.kind === 'alley';
      rc.add(pavement([st.x, cy, isAlley ? 0.12 : 0.16], [st.w, len, 0.32]), isAlley ? MA.cobbleAlley : MA.cobbleStreet, 'road');
    }
    for (const st of EW_ROADS) {
      const len = st.x1 - st.x0;
      const cx = (st.x0 + st.x1) / 2;
      const isAlley = st.kind === 'alley';
      rc.add(pavement([cx, st.y, isAlley ? 0.11 : 0.15], [len, st.w, 0.32]), isAlley ? MA.cobbleAlley : MA.cobbleStreet, 'road');
    }

    // Winding Southern Country Road south of BR1 Bridge (y = -248 .. -465)
    const sSteps = 28;
    for (let k = 0; k < sSteps; k++) {
      const yA = -248 - (k / sSteps) * 215;
      const yB = -248 - ((k + 1) / sSteps) * 215;
      const xA = southRoadX(yA), xB = southRoadX(yB);
      const mx = (xA + xB) / 2, my = (yA + yB) / 2;
      const mz = terrainZ(mx, my);
      const ang = Math.atan2(yB - yA, xB - xA);
      const segL = Math.hypot(xB - xA, yB - yA) + 1.4;
      rc.add(box([mx, my, mz + 0.16], [segL, 26.0, 0.36], [0, 0, ang]), MA.cobbleStreet, 'road');
      if (k % 2 === 0) {
        const nx = -Math.sin(ang), ny = Math.cos(ang);
        for (const side of [-1, 1]) {
          const bx = mx + nx * side * 15.5;
          const by = my + ny * side * 15.5;
          rc.add(sph([bx, by, terrainZ(bx, by) + 0.35], 4.8, 7, [1.6, 0.95, 0.30], [0, 0, ang]), MA.drift, 'berm');
        }
      }
    }

    // Low Stone & Timber Courtyard/Garden Walls (with wide open alley gateways)
    for (const [x0, x1, y0, y1, kind] of COURTYARDS) {
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const bw = x1 - x0, bd = y1 - y0;
      addBoxObs(cx, cy, bw + 0.8, bd + 0.8, 0, 'courtyard');
      rc.T.identity();
      if (kind === 'c') {
        rc.add(pavement([cx, cy, 0.08], [bw - 1.0, bd - 1.0, 0.24]), MA.cobbleAlley, 'yard');
      }
      rc.T.identity();
      const wallStart=sb.p.length;
      const wMat = kind === 'c' ? MA.stone : MA.wood;
      const wh = kind === 'c' ? 3.0 : 2.5;
      for (const sy of [-1, 1]) {
        const wy = sy < 0 ? y0 + 0.4 : y1 - 0.4;
        const seg = Math.max(4, (bw - 11.0) / 2);
        for (const sx of [-1, 1]) {
          const wx = cx + sx * (bw / 2 - seg / 2);
          rc.add(box([wx, wy, wh / 2], [seg, 0.9, wh]), wMat, 'ywall');
          rc.add(snowRidge([wx - seg / 2, wy, wh], [wx + seg / 2, wy, wh], 0.85, 1.25), MA.roofSnow, 'rsnow');
        }
      }
      for (const sx of [-1, 1]) {
        const wx = sx < 0 ? x0 + 0.4 : x1 - 0.4;
        const seg = Math.max(4, (bd - 11.0) / 2);
        for (const sy of [-1, 1]) {
          const wy = cy + sy * (bd / 2 - seg / 2);
          rc.add(box([wx, wy, wh / 2], [0.9, seg, wh]), wMat, 'ywall');
          rc.add(snowRidge([wx, wy - seg / 2, wh], [wx, wy + seg / 2, wh], 0.85, 1.25), MA.roofSnow, 'rsnow');
        }
      }
      for(let j=wallStart;j<sb.p.length;j+=3)sb.p[j+2]+=grade(sb.p[j+1]);
    }

    // Asymmetric North-East Stone Churchyard Terrace (x in [-4, +116], y in [120, 232], z = +3.6u)
    const tz = 3.6;
    rc.T.makeTranslation(0,0,grade(176));
    rc.add(box([56, 176, tz / 2], [120, 112, tz]), MA.stone, 'terrace');
    rc.add(box([56, 176, tz + 0.14], [117, 109, 0.30]), MA.cobbleStreet, 'terrace');
    // Retaining walls + ceremonial south steps at x = +56, y = 112..120
    for (const [wx, wy, ww, wd] of [
      [17, 120.8, 42, 1.6], [95, 120.8, 42, 1.6],
      [-3.2, 176, 1.6, 112], [115.2, 176, 1.6, 112], [56, 231.2, 120, 1.6],
    ]) {
      rc.add(box([wx, wy, tz + 1.7], [ww, wd, 3.4]), MA.stonel, 'parapet');
      const along = ww > wd, reach = (along ? ww : wd) / 2;
      rc.add(snowRidge(along ? [wx - reach, wy, tz + 3.35] : [wx, wy - reach, tz + 3.35],
        along ? [wx + reach, wy, tz + 3.35] : [wx, wy + reach, tz + 3.35], 1.15, 1.45), MA.roofSnow, 'rsnow');
      addBoxObs(wx, wy, ww + 0.8, wd + 0.8, 0, 'terrace-wall');
    }
    for (let s = 0; s < 5; s++) {
      const sy = 112.5 + s * 1.65;
      const sh = ((s + 1) / 5) * tz;
      rc.add(box([56, sy, sh / 2], [32 - s * 0.5, 2.0, sh]), MA.stonel, 'step');
    }
  }

  /* ---------- 4. Market-Side Frozen Skating Pond (-66, -20) — Right Next to Marktplatz! ---------- */
  const pcx = -66, pcy = -20, AX = 55, AY = 39;
  mat.uniforms.uPondC.value.set(pcx, pcy);
  addEllipseObs(pcx, pcy, AX + 4.8, AY + 4.8, 'skating-pond');
  const iceTrails = skateTrails({ cx: pcx, cy: pcy, ax: AX, ay: AY, z: 0.76, maxSegs: 4096, life: 15.5 });
  iceTrails.mesh.layers.set(1);
  root.add(iceTrails.mesh);
  {
    const iceCtx = new Ctx(sb, new THREE.Matrix4(), 'pond-ice', { kind: 'pond' }, 4);
    iceCtx.add(flatDisc([pcx, pcy, 0.32], AX, AY, 64, 0.8), MA.ice, 'ice');

    const N = 24, gapIdx = 0; // Archway at k=0 (+X East side!) opening DIRECTLY onto Marktplatz & Christmas Market!
    const gapAng = ((gapIdx + 0.5) / N) * Math.PI * 2;
    iceCtx.add(ovalBerm(pcx, pcy, 0.18, AX - 1, AY - 1, AX + 9, AY + 8, 2.5, 64, gapAng, 0.22), MA.snow, 'berm');

    const fc = new Ctx(sb, new THREE.Matrix4(), 'pond-fence', { kind: 'pond', label: 'Market Ice Skating Pond', pos: [pcx, pcy, 12] });
    const fx = AX + 3.0, fy = AY + 3.0;
    let archP0 = null, archP1 = null;
    for (let k = 0; k < N; k++) {
      const a0 = (k / N) * Math.PI * 2, a1 = ((k + 1) / N) * Math.PI * 2;
      const x0 = pcx + Math.cos(a0) * fx, y0 = pcy + Math.sin(a0) * fy;
      const x1 = pcx + Math.cos(a1) * fx, y1 = pcy + Math.sin(a1) * fy;
      if (k === gapIdx) { archP0 = [x0, y0]; archP1 = [x1, y1]; continue; }
      fc.add(box([x0, y0, 4.5], [2.0, 2.0, 9.0]), MA.wood, 'post');
      fc.add(snowDome(x0, y0, 9.0, 8.9, 1.65, 1.7), MA.roofSnow, 'rsnow');
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      const L = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(y1 - y0, x1 - x0);
      for (const z of [3.3, 7.0]) fc.add(box([mx, my, z], [L + 0.5, 1.1, 1.3], [0, 0, ang]), MA.wood, 'rail');
      fc.add(snowRidge([x0, y0, 7.55], [x1, y1, 7.55], 0.82, 1.15), MA.roofSnow, 'rsnow');
    }
    if (archP0 && archP1) {
      const ax = (archP0[0] + archP1[0]) / 2, ay = (archP0[1] + archP1[1]) / 2;
      const span = Math.hypot(archP1[0] - archP0[0], archP1[1] - archP0[1]);
      const ang = Math.atan2(archP1[1] - archP0[1], archP1[0] - archP0[0]);
      P((c) => pondArch(c, span), ax, ay, 0.2, ang, 0.95, { kind: 'pond', label: 'Skating Pond Market Archway', pos: [ax, ay, 18] });
      lightPools.push([ax, ay, 4, 38, 12]);
    }
  }

  /* ---------- 5. Asymmetric Civic & Monumental Landmarks ---------- */
  // C1: St. Nicholas Parish Church on NE Stone Terrace (+56, +182, +3.75u)
  const churchScale = 0.84;
  const churchX = 56, churchY = 182, churchZ = 3.75;
  const ch = P(
    church, churchX, churchY, churchZ, 0, churchScale,
    { kind: 'church', label: 'St. Nicholas Parish Church', pos: [churchX, churchY, 68] },
  );
  addBoxObs(churchX, churchY + 14, 30, 62, 0, 'church');
  lightPools.push([churchX, churchY - 34, 4, 54, 13]);

  const bellWorld = new THREE.Vector3(...ch.r.bellLocal).applyMatrix4(ch.c.T);
  const bellGroup = new THREE.Group();
  bellGroup.position.copy(bellWorld);
  bellGroup.scale.setScalar(churchScale);
  {
    const bb = new B();
    const bid = packId(ch.c.objId, 240);
    bb.add(cyl([0, 0, -1.2], 0.8, 0.8, 2.2, 10), MA.iron, bid);
    bb.add(sph([0, 0, -2.5], 2.1, 14, [1, 1, 0.85]), MA.bell, bid);
    bb.add(cyl([0, 0, -4.8], 3.4, 2.0, 4.6, 16), MA.bell, bid);
    bb.add(cyl([0, 0, -7.2], 3.9, 3.3, 1.1, 16), MA.bell, bid);
    bb.add(sph([0, 0, -8.2], 1.15, 10), MA.gold1, bid);
    const bm = new THREE.Mesh(bb.geometry(), mat);
    bm.frustumCulled = false;
    bellGroup.add(bm);
  }
  root.add(bellGroup);

  const clockWorld = new THREE.Vector3(...ch.r.clockLocal).applyMatrix4(ch.c.T);
  const clockGroup = new THREE.Group();
  clockGroup.position.copy(clockWorld);
  clockGroup.scale.setScalar(churchScale);
  const makeHand = (len, w, sub) => {
    const hb = new B();
    hb.add(box([0, -0.1, len * 0.42], [w, 0.5, len]), MA.dark, packId(ch.c.objId, sub));
    const m = new THREE.Mesh(hb.geometry(), mat);
    m.frustumCulled = false;
    return m;
  };
  const hourHand = makeHand(4.1, 0.95, 241);
  const minHand = makeHand(5.5, 0.72, 242);
  clockGroup.add(hourHand, minHand);
  root.add(clockGroup);

  // C2: Stepped-Gable Town Hall (Rathaus) on East Marktplatz (+176, +52)
  {
    const { c, r } = P(
      (cx) => rathaus(cx, { w: 54, d: 44, gi: 1 }),
      176, 52, 0, -Math.PI / 2, 1.0,
      { kind: 'house', gi: 1, label: 'Town Hall (Rathaus)', pos: [176, 52, 44] },
    );
    addBoxObs(176, 52, 56, 46, -Math.PI / 2, 'rathaus');
    const v = new THREE.Vector3(...r.chimney).applyMatrix4(c.T);
    smokeO.push([v.x, v.y, v.z, 1.1]);
    lightPools.push([142, 52, 3, 54, 1]);
  }

  // C3: Single Asymmetric Medieval Stadtturm Watchtower guarding East flank of Hauptstraße Bridge (+21, -213)
  P(
    (cx) => watchtower(cx, { w: 25, gi: 2 }),
    21, -213, 0, -Math.PI / 2, 1.0,
    { kind: 'house', gi: 2, label: 'Medieval Stadtturm Clock Tower', pos: [21, -213, 46] },
  );
  addBoxObs(21, -213, 28, 28, -Math.PI / 2, 'watchtower');
  lightPools.push([8, -213, 3, 38, 12]);

  // C4: Octagonal Carolers' Bandstand Pavilion centered in the spacious Southern Christmas Market Plaza (+58, -106)
  P(bandstand, 58, -106, 0.2, 0, 1.0, { kind: 'stall', label: "Carolers' Bandstand Pavilion", msg: 'Hark! The town choir sings Christmas carols!', pos: [58, -106, 18] });
  addCircleObs(58, -106, 13.6, 'bandstand');
  lightPools.push([58, -106, 3, 46, 14]);

  // T1: Grand Christmas Tree standing uncrowded in its open North-East Marktplatz Court (+76, +46)
  const tx = 76, ty = 46;
  P((c) => pine(c, { H: 104, R: 32, tiers: 10, xmas: true, seed: 3 }), tx, ty, 0.2, 0, 0.96, { kind: 'tree', label: 'Grand Christmas Tree', pos: [tx, ty, 58] });
  P((c) => gifts(c), tx, ty, 0.2, 0, 0.85, { kind: 'gifts', label: 'Wrapped Presents', pos: [tx, ty - 14, 10] });
  addCircleObs(tx, ty, 24.5, 'xmas-tree');
  lightPools.push([tx, ty - 4, 4, 64, 9, 42]);
  // the snowman's own lantern post, in front of him where its light falls on his face
  P(crookLantern, 15, -5, 0.2, 0.35, 1, { kind: 'lamp', label: 'Snowman Lantern', pos: [15, -5, 16] });
  addCircleObs(15, -5, 2.6, 'lamp');
  lightPools.push([21, -9, 15, 44, 12, 15], [34, -14, 22, 42, 12, 25]); // and the lantern in his hand

  // M1: Alte Mühle Watermill right on the Eisbach inlet feeding the Market Skating Pond (-143, +50)!
  const mill = P(
    (cx) => watermill(cx, { w: 34, d: 44, gi: 3 }),
    -143, 50, 0, 0, 1.0,
    { kind: 'house', gi: 3, label: 'Alte Mühle Watermill', pos: [-143, 50, 30] },
  );
  addBoxObs(-141, 50, 40, 46, 0, 'watermill');
  {
    const v = new THREE.Vector3(...mill.r.chimney).applyMatrix4(mill.c.T);
    smokeO.push([v.x, v.y, v.z, 1.0]);
    lightPools.push([-143, 24, 3, 38, 3]);
  }
  const wheelWorld = new THREE.Vector3(...mill.r.wheelLocal).applyMatrix4(mill.c.T);
  const wheelGroup = new THREE.Group();
  wheelGroup.position.copy(wheelWorld);
  {
    const wm = new THREE.Mesh(buildWaterwheelGeometry(B, mill.c.objId), mat);
    wm.frustumCulled = false;
    wheelGroup.add(wm);
  }
  root.add(wheelGroup);

  /* ---------- 6. Asymmetric Commercial Rows, L-Corner Gasthof/Bakery, Workshops & Residential Blocks ---------- */
  const addSmoke = (c, pts, sc = 0.9) => {
    for (const pt of pts) {
      if (!pt) continue;
      const v = new THREE.Vector3(...pt).applyMatrix4(c.T);
      smokeO.push([v.x, v.y, v.z, sc]);
    }
  };

  const doors=[];
  // Attached Multi-Unit Row Shophouses & Townhouses (removed Lebkuchen block behind Clock Tower to open the Southern Market Plaza!)
  [
    [-65,   126, 62, 26, 0,          1, true,  'North-West Merchant Row'],
    [ 189.5,-67, 69, 26, 0,          3, true,  'Weinstube & Glassblower Row'],
    [-65,   158, 62, 24, Math.PI,    2, false, 'Bergweg Half-Timber Row'],
    [-214,   65, 54, 42, Math.PI / 2,1, false, 'Mühlenstraße Cooper Row'],
    [ 238.5, 53, 54, 41, Math.PI / 2,5, false, 'Brick Guildmaster Townhouses'],
  ].forEach(([x, y, w, d, yaw, seed, shops, label], idx) => {
    const gi = (idx % 5) + 1;
    const units = w >= 60 ? 3 : 2;
    const { c, r } = P(
      (cx) => rowBuildings(cx, { w, d, units, shops, gi, seed }),
      x, y, 0, yaw, 1.0,
      { kind: 'house', gi, label, pos: [x, y, 32] },
    );
    for(const dx of r.entrances) doors.push(shopDoor(root,mat,c.objId,x+dx,y-d/2,grade(y)+2.2));
    addBoxObs(x, y, w + 2, d + 3, yaw, label);
    addSmoke(c, r.chimneys, 0.85);
    if (shops) lightPools.push([x, y + (yaw === 0 ? -18 : 18), 3, 44, gi]);
  });

  // L-Shaped 90° Corner Buildings:
  // H1 Grand L-Wing Gasthof moved west into the former South Millway Cottage space (-131, -140) and rotated 180° (Math.PI) to open the view to the Ice Skating Rink!
  // S1 Corner Bakery on East Marktplatz (removed S2 block behind Clock Tower to open the Southern Market Plaza!)
  [
    [-131, -140.0, 62, 52, 'L_NE', true,  false, MA.plaster,  2, Math.PI, 'Grand L-Wing Gasthof & Tavern'],
    [ 178,  -22.5, 48, 51, 'L_SE', false, true,  MA.roseWall, 3, 0,       'Corner Bakery & Konditorei'],
  ].forEach(([x, y, vw, vd, shape, isInn, isShop, wallMat, gi, yaw, label]) => {
    const { c, r } = P(
      (cx) => lCornerBuilding(cx, { vw, vd, shape, isInn, isShop, wallMat, gi }),
      x, y, 0, yaw, 1.0,
      { kind: 'house', gi, label, pos: [x, y, 34] },
    );
    const wx = vw * 0.54, wy = vd * 0.52;
    const eastSide = (shape === 'L_NW' || shape === 'L_SW' || shape === 'L_NE');
    const northSide = (shape === 'L_NW' || shape === 'L_NE');
    const cxA = eastSide ? (vw * 0.5 - wx * 0.5) : (-vw * 0.5 + wx * 0.5);
    const cyB = northSide ? (vd * 0.5 - wy * 0.5) : (-vd * 0.5 + wy * 0.5);
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    addBoxObs(x + cxA * cy, y + cxA * sy, wx + 2.4, vd + 2.4, yaw, label + '-A');
    addBoxObs(x - cyB * sy, y + cyB * cy, vw + 2.4, wy + 2.4, yaw, label + '-B');
    addSmoke(c, r.chimneys, isInn ? 1.15 : 0.85);
    lightPools.push([x + (isInn ? 32 : -24), y + 26, 3, 48, gi]);
  });

  // W2 Pondside Skate & Cocoa Lodge (-147, -20), W1 Blacksmith Forge (238.5, -21.5)
  {
    const l = P((cx) => warmingLodge(cx, { w: 48, d: 26, gi: 3 }), -147, -20, 0, Math.PI / 2, 1.0, { kind: 'house', gi: 3, label: 'Pondside Skate & Cocoa Lodge', pos: [-147, -20, 24] });
    addBoxObs(-147, -20, 50, 30, Math.PI / 2, 'warming-lodge');
    addSmoke(l.c, [l.r.chimney], 0.95);
    lightPools.push([-128, -20, 3, 42, 3]);

    const f = P((cx) => blacksmithForge(cx, { w: 41, d: 49, gi: 5 }), 238.5, -21.5, 0, 0, 1.0, { kind: 'house', gi: 5, label: 'Village Blacksmith Forge', pos: [238.5, -21.5, 28] });
    addBoxObs(238.5, -21.5, 44, 51, 0, 'blacksmith-forge');
    addSmoke(f.c, [f.r.chimney], 1.15);
    lightPools.push([258, -24, 3, 38, 7]);
  }

  // Individual Half-Timber & Brick Townhouses (South Millway Cottage removed!)
  const COTTAGES = [
    [-141.0, 134.0, 40, 38, -Math.PI / 2, 0, 1, 'Millstream Weaver House'],
    [ -59.0, 212.0, 46, 32,  0,           1, 2, 'Kirchgasse Parsonage Cottage'],
    [-215.0, -11.0, 50, 44,  Math.PI / 2, 1, 3, 'Dyer Brick Townhouse'],
    [-215.0, -62.0, 46, 36,  0,           0, 4, 'Saddler Corner Cottage'],
    [ 176.0, 131.5, 37, 44, -Math.PI / 2, 0, 1, 'Old Cantor Stone House'],
    [ 238.5, 131.5, 37, 41,  Math.PI / 2, 0, 2, 'Bäckerhof Half-Timber House'],
    [ 178.5,-143.0, 46, 46, -Math.PI / 2, 1, 3, 'Farrier Brick Cottage'],
    [ 311.0, -24.0, 44, 42, -Math.PI / 2, 0, 4, 'East Meadow Half-Timber House'],
  ];
  COTTAGES.forEach(([x, y, w, d, yaw, brick, gi, label], idx) => {
    const { c, r } = P(
      (cx) => house(cx, { hw: (w / 2) - 2.0, d: d - 3.0, wh: 23.5, rise: 15.5, brick, gi, chimLeft: idx % 2 }),
      x, y, 0, yaw, 0.94,
      { kind: 'house', gi, label, pos: [x, y, 28] },
    );
    addBoxObs(x, y, w * 0.96, d * 0.96, yaw, label);
    if ((idx % 2) === 0) addSmoke(c, [r.chimney], 0.8);
  });

  // Swiss / Bavarian Larch-Wood Balcony Chalets on Hillside & Outer Garden Lots
  const CHALETS = [
    [-220.0, 140.0, 44, 46,  Math.PI / 2, 2, 'NW Brookside Balcony Chalet'],
    [-171.0, 216.0, 48, 36,  0,           3, 'Upper Pine-Edge Chalet'],
    [-280.0, -11.0, 44, 40,  Math.PI / 2, 4, 'West Meadow Balcony Chalet'],
    [-276.0,  62.0, 44, 42,  0,           5, 'Braugasse Larch Chalet'],
    [-214.0,-144.0, 44, 42,  0,           1, 'SW Orchard Balcony Chalet'],
    [ 178.0, 197.0, 44, 38,  0,           2, 'NE Crest Balcony Chalet'],
    [ 243.0, 197.0, 46, 38,  0,           3, 'NE Foothill Larch Chalet'],
    [ 312.0, 124.0, 44, 42, -Math.PI / 2, 4, 'East Brookview Chalet'],
    [ 313.0,  51.0, 46, 44, -Math.PI / 2, 5, 'Rathausgasse Orchard Chalet'],
    [ 236.0,-138.0, 44, 42,  Math.PI,     1, 'SE Meadow Balcony Chalet'],
  ];
  CHALETS.forEach(([x, y, w, d, yaw, gi, label], idx) => {
    const { c, r } = P(
      (cx) => balconyChalet(cx, { w: w - 3, d: d - 3, gi }),
      x, y, 0, yaw, 0.96,
      { kind: 'house', gi, label, pos: [x, y, 26] },
    );
    addBoxObs(x, y, w * 0.98, d * 0.98, yaw, label);
    if ((idx % 2) === 0) addSmoke(c, [r.chimney], 0.85);
  });

  // Chalets staggered in small groups along the high pasture.
  const pasture=[[-220,332],[-194,338],[-154,294],[-84,311],[-39,294],
    [64,332],[105,346],[170,306],[222,320],[266,299],[-35,402],[25,415]];
  pasture.forEach(([x,y],i)=>{
    const z=hillside(x,y)-grade(y);
    const scale=.77+(i%3)*.07;
    const {c,r}=P(ctx=>balconyChalet(ctx,{w:40,d:30,gi:1+i%5}),x,y,z,(i%5-2)*.11,scale,
      {kind:'house',gi:1+i%5,label:'Upper pasture chalet',pos:[x,y,z+22]});
    c.add(box([0,0,-4],[40,30,8]),MA.stone,'footing');
    if(i%3===0)addSmoke(c,[r.chimney],.7);
  });

  // Asymmetric Rear Courtyard Woodsheds
  [
    [-94, 138, 10, 8], [198, 72, 9, 12], [254, -4, 9, 11], [-234, 86, 10, 9], [326, 70, 11, 9],
  ].forEach(([x, y, w, d]) => {
    P((cx) => woodshed(cx, w, d), x, y, 0, 0, 1.0, { kind: 'house', gi: 1, label: 'Courtyard Woodshed', pos: [x, y, 10] });
    addBoxObs(x, y, w + 2, d + 2, 0, 'woodshed');
  });

  /* ---------- 7. Spacious 14-Stall Christkindlmarkt in the Southern Market Plaza (Behind Clock Tower, NOT Crammed Around Tree!) ---------- */
  const STALL_LAYOUT = [
    // West Pond- & Bridge-Walk Row (spaced 32u apart along x = +6, facing East into the Southern Market Plaza!)
    [  6, -156,  90, 0], [  6, -124,  90, 15], [  6,  -92,  90, 3], [  6,  -58,  90, 1],
    // Central Bandstand Courtyard Row (framing North & South of the Bandstand at (58, -106) with wide open space!)
    [ 44, -156, 180, 2], [ 74, -156, 180, 8],  [ 44,  -56,   0, 9], [ 74,  -56,   0, 11],
    // East Rathausstraße Row (spaced 32u apart along x = +112, facing West into the Southern Market Plaza!)
    [112, -156, -90, 4], [112, -124, -90, 5],  [112,  -92, -90, 12],[112,  -58, -90, 10],
    // Skating Pond North Boardwalk Kiosk & Church-Terrace Steps Kiosk (zero stalls around the Grand Xmas Tree!)
    [ -4,   16, -90, 13],[ 20,  115,   0, 14],
  ];
  STALL_LAYOUT.forEach(([x, y, yd, thIdx], k) => {
    const yr = yd * DEG;
    const theme = STALL_THEMES[thIdx % STALL_THEMES.length];
    const { c, r } = P(
      (cx) => stall(cx, { gi: 7, theme: thIdx % 5 }),
      x, y, 0.2, yr, 0.62,
      { kind: 'stall', k, label: theme.name, msg: theme.msg, pos: [x, y, 16] },
    );
    addBoxObs(x, y, 17.2, 13.0, yr, 'stall-' + k);
    if (r.steam) {
      const sv = new THREE.Vector3(...r.steam).applyMatrix4(c.T);
      smokeO.push([sv.x, sv.y, sv.z, 0.52]);
    }
  });
  lightPools.push([14, -108, 3, 52, 7], [58, -148, 3, 48, 7], [58, -62, 3, 48, 7], [106, -108, 3, 52, 7]);

  /* ---------- 8. Street Lamps, Alley Iron Lanterns, Irregular Town Trees, Props & Festoon Canopies ---------- */
  const STREET_LAMPS = [
    [-28, -210], [-2, -176], [124, -172], [-6, -106], [124, -106],
    [-4, -44], [124, -44], [124, 18], [124, 76], [16, 78], [-12, 42],
    [38, 112], [74, 112], [-162, -78], [-162, 78], [260, -74], [260, 82],
    [-86, -86], [-66, 26],
  ];
  const lampTops = [];
  STREET_LAMPS.forEach(([x, y], k) => {
    P(lamp, x, y, 0, 0, 0.84, { kind: 'lamp', k, label: 'Street Lantern', pos: [x, y, 30] });
    addCircleObs(x, y, 2.8, 'street-lamp');
    lampTops.push([x, y, 30+grade(y)]);
    if (lightPools.length < 56) lightPools.push([x, y, 2, 36, 12, 31.5]);
  });

  // Curb-placed Wrought-Iron Lanterns along the Wide 15-16u Side Alleys (keeping alley lanes unobstructed!)
  const ALLEY_LAMPS = [
    [-15.5, 142], [-15.5, 194], [201.5, 56], [201.5, 134],
    [-241.5, -42], [-241.5, -124], [-238, 32.5], [192, 20.5], [296, 20.5],
  ];
  ALLEY_LAMPS.forEach(([x, y], k) => {
    P(alleyLantern, x, y, 0, 0, 0.94, { kind: 'lamp', k: 100 + k, label: 'Alleyway Lantern', pos: [x, y, 21] });
    addCircleObs(x, y, 2.1, 'alley-lamp');
    if (lightPools.length < 63) lightPools.push([x, y, 2, 28, 12, 17.5]);
  });

  // Organic, Asymmetric Town Trees (cleared front sightlines into BOTH the Ice Skating Pond and Southern Market Plaza!)
  [
    [14, 196, 3.75, 88, 23, 8, 11],  [98, 162, 3.75, 76, 20, 7, 12], [100, 214, 3.75, 94, 24, 8, 13],
    [-104, 66, 0, 78, 21, 7, 15],    [-164, 174, 0, 72, 19, 7, 16],  [-182, -216, 0, 106, 27, 8, 19],
    [148, -206, 0, 88, 23, 7, 18],   [296, -86, 0, 86, 22, 7, 20],   [-286, -88, 0, 96, 25, 8, 21],
  ].forEach(([x, y, z, H, R, tiers, seed]) => {
    P((c) => pine(c, { H, R, tiers, seed }), x, y, z, seed * 0.6, 0.74, { kind: 'pine', label: 'Town Spruce', pos: [x, y, z + H * 0.4] });
    addCircleObs(x, y, R * 0.74 * 0.62, 'town-spruce');
  });

  // Benches, Tavern Barrels, Asymmetric Country Fences, Welcome Signpost & Boulders
  P(bench, -8, -42, 0.2, 1.45, 0.86, { kind: 'bench', label: 'Pondside Bench', pos: [-8, -42, 8] });
  addBoxObs(-8, -42, 18.0, 5.6, 1.45, 'bench');
  P(bench, 52, 8, 0.2, 0, 0.86, { kind: 'bench', label: 'Christmas Tree Plaza Bench', pos: [52, 8, 8] });
  addBoxObs(52, 8, 18.0, 5.6, 0, 'bench');
  P(bench, -92, -110, 0, 0, 0.88, { kind: 'bench', label: 'Gasthof Pond-View Bench', pos: [-92, -110, 8] });
  addBoxObs(-92, -110, 18.4, 5.8, 0, 'bench');
  P(barrel, -104, -112, 0, 0.3, 0.85, { kind: 'barrel', label: 'Gasthof Tavern Barrel', pos: [-104, -112, 9] });
  addCircleObs(-104, -112, 5.0, 'barrel');
  P(barrel, -98, -118, 0, 0.8, 0.82, { kind: 'barrel', label: 'Gasthof Tavern Barrel', pos: [-98, -118, 9] });
  addCircleObs(-98, -118, 4.9, 'barrel');
  P(barrel, 39, -106, 0.2, 0.4, 0.80, { kind: 'barrel', label: 'Glühwein Table Barrel', pos: [39, -106, 9] });
  addCircleObs(39, -106, 4.8, 'barrel');
  P(villageSignpost, -32, -264, terrainZ(-32, -264)-grade(-264), 0.22, 0.96, { kind: 'lamp', label: 'Town Welcome Signpost', pos: [-32, -264, 22] });
  addCircleObs(-32, -264, 2.8, 'signpost');

  {
    const sc = new Ctx(sb, new THREE.Matrix4(), 'south-meadow', { kind: 'ground' }, 7);
    // Asymmetric country pasture fence on West meadow + winding boulder/shrub cluster on East brook bank!
    const fW = [[-36, -268], [-68, -276], [-104, -284], [-142, -290], [-178, -292]].map(([x, y]) => [x, y, terrainZ(x, y)]);
    const fE = [[66, -230], [98, -238], [132, -248]].map(([x, y]) => [x, y, terrainZ(x, y)]);
    splitRailFence(sc, fW);
    splitRailFence(sc, fE);
    for (const fPts of [fW, fE]) {
      for (let i = 0; i < fPts.length - 1; i++) {
        addSegmentObs(fPts[i][0], fPts[i][1], fPts[i + 1][0], fPts[i + 1][1], 1.6, 'rail-fence');
      }
    }

    [
      [-76, -292, 1.1, 1], [44, -278, 1.15, 2], [-162, -264, 1.3, 3], [168, -256, 1.25, 4],
      [-308, -142, 1.2, 5], [344, -92, 1.2, 6],
    ].forEach(([x, y, s, seed]) => {
      const bc = new Ctx(sb, placeAt(x, y, terrainZ(x, y), seed, 1), 'boulder', { kind: 'ground' }, 7);
      boulderCluster(bc, s, seed);
      addCircleObs(x, y, 5.5 * s, 'boulder');
    });
    [
      [-52, -280, 0.95, 1], [28, -276, 1.05, 2], [-118, -294, 1.15, 3], [116, -252, 1.1, 4],
    ].forEach(([x, y, s, seed]) => {
      const dc = new Ctx(sb, placeAt(x, y, terrainZ(x, y), seed * 0.7, 1), 'shrub', { kind: 'pine', label: 'Mountain Pine' }, 7);
      dwarfPine(dc, s, seed);
      addCircleObs(x, y, 6.2 * s, 'dwarf-pine');
    });
  }

  // Overhead Festoon String-Light Canopies across the New Southern Christmas Market Plaza & Northern Tree Court!
  {
    const fc = new Ctx(sb, new THREE.Matrix4(), 'festoon', { kind: 'festoon', label: 'Market Festoon Lights', pos: [58, -106, 26] });
    // Continue the market canopy around the rink, leaving the skating lanes open.
    festoon(fc,lampTops[14],lampTops[18],5,11);
    festoon(fc,lampTops[18],lampTops[10],3.7,7);
    festoon(fc,lampTops[13],lampTops[17],5,9);
    const bandTop = [58, -106, 23+grade(-106)];
    festoon(fc, lampTops[1], bandTop, 5.5, 8);
    festoon(fc, lampTops[2], bandTop, 5.5, 8);
    festoon(fc, lampTops[3], bandTop, 5.0, 7);
    festoon(fc, lampTops[4], bandTop, 5.0, 7);
    festoon(fc, lampTops[5], bandTop, 5.5, 8);
    festoon(fc, lampTops[6], bandTop, 5.5, 8);
    festoon(fc, lampTops[7], lampTops[9], 6.0, 8);
    festoon(fc, lampTops[11], lampTops[12], 4.0, 5);
  }

  const sm = new THREE.Mesh(sb.geometry(), mat);
  addBlocks(root,sm,135);

  /* ---------- 9. Diverse Alpine Forest Ecosystem, Meadow Glades & Granite Rock Outcrops ---------- */
  // bare-trunked pines (2) read as palms from the square, so another spruce takes their place
  const KIND = [0, 1, 4, 3];
  const spruceGeos = KIND.map((v) => buildSpruceGeometry(B, v));
  const birchGeo = buildBirchGeometry(B);
  const larchGeo = buildLarchGeometry(B);
  const outcropGeo = buildOutcropGeometry(B);

  const VAR_MAX = [1220, 820, 440, 580];
  const BIRCH_MAX = 290;
  const LARCH_MAX = 270;
  const ROCK_MAX = 135;

  const spruceMeshes = spruceGeos.map((g, i) => new THREE.InstancedMesh(g, mat, VAR_MAX[i]));
  const birchMesh = new THREE.InstancedMesh(birchGeo, mat, BIRCH_MAX);
  const larchMesh = new THREE.InstancedMesh(larchGeo, mat, LARCH_MAX);
  const rockMesh = new THREE.InstancedMesh(outcropGeo, mat, ROCK_MAX);

  const spruceCounts = [0, 0, 0, 0];
  let birchCount = 0;
  let larchCount = 0;
  let rockCount = 0;

  const spruceColors = VAR_MAX.map((n) => new Float32Array(n * 3));
  const birchColors = new Float32Array(BIRCH_MAX * 3);
  const larchColors = new Float32Array(LARCH_MAX * 3);
  const rockColors = new Float32Array(ROCK_MAX * 3);
  const tmpObj = new THREE.Object3D();

  for (let tries = 0; tries < 150000; tries++) {
    const doneSpruce = spruceCounts.every((c, i) => c >= VAR_MAX[i]);
    if (doneSpruce && birchCount >= BIRCH_MAX && larchCount >= LARCH_MAX && rockCount >= ROCK_MAX) break;

    const ang = rnd() * Math.PI * 2;
    const rad = 228 + Math.pow(rnd(), 0.84) * 960;
    const x = Math.cos(ang) * rad * 1.08;
    const y = Math.sin(ang) * rad;

    const outD = townBasinOutDist(x, y);
    if(outD<16 || pasture.some(([hx,hy])=>Math.hypot(hx-x,hy-y)<34))continue;
    if(y>255 && y<490 && Math.abs(x)<290 && Math.sin(x*.021+y*.009)>-.42)continue;
    const sDist = streamDist(x, y);
    if (sDist < 17) continue;
    if (y < -238) {
      const dRoad = Math.abs(x - southRoadX(y));
      const clearW = y > -375 ? 132 : 80;
      if (dRoad < clearW + fbm(x * 0.02, y * 0.02, 2) * 38) continue;
    }

    const z = terrainZ(x, y);
    const timberline = 58 + Math.max(0,grade(y)*.63) + fbm(x * 0.0065 + 5.2, y * 0.0065 + 1.4, 3) * 42;
    const grove = fbm(x * 0.0062 + 9.1, y * 0.0062 + 2.7, 3);
    const glade = ridgeFbm(x * 0.0045 + 3.4, y * 0.0045 + 7.9, 2);

    // Craggy snow-capped granite rock outcrops tucked naturally along woodland glade edges & stream/foothill ribs (never dotting distant peaks!)
    if (rockCount < ROCK_MAX && rad < 740 && z < timberline + 4 && (z > timberline - 14 || (grove < 0.34 && glade > 0.60)) && rnd() < 0.09) {
      const rs = rr(7.5, 16.0);
      tmpObj.position.set(x, y, z - 1.1);
      tmpObj.rotation.set(rr(-0.08, 0.08), rr(-0.08, 0.08), rnd() * 6.28);
      tmpObj.scale.set(rs * rr(0.88, 1.25), rs * rr(0.85, 1.20), rs * rr(0.75, 1.15));
      tmpObj.updateMatrix();
      rockMesh.setMatrixAt(rockCount, tmpObj.matrix);
      rockColors[rockCount * 3] = 3 * 256;
      rockColors[rockCount * 3 + 1] = rr(0.3, 0.8);
      rockColors[rockCount * 3 + 2] = 0.5;
      rockCount++;
      continue;
    }

    if (z > timberline) continue;
    if (z > timberline - 16 && rnd() < (z - (timberline - 16)) / 17) continue;

    // Natural open snowy mountain glades & pastures (only scattered saplings / birches enter glades!)
    const inGlade = grove < 0.34 || glade > 0.76;
    if (inGlade && rnd() < 0.86) continue;

    const altNorm = sstep(6, timberline, z);
    const altFactor = 1.0 - 0.44 * sstep(34, timberline, z);

    // Riparian & meadow-edge Multi-Stem Silver Birches
    const birchPref = (sDist < 62 || outD < 190 || inGlade) && z < 46;
    if (birchPref && rnd() < (sDist < 48 ? 0.38 : 0.16) && birchCount < BIRCH_MAX) {
      const h = rr(19, 37) * altFactor;
      tmpObj.position.set(x, y, z - 0.5);
      tmpObj.rotation.set(rr(-0.06, 0.06), rr(-0.06, 0.06), rnd() * 6.28);
      tmpObj.scale.set(h * rr(0.90, 1.18), h * rr(0.90, 1.18), h);
      tmpObj.updateMatrix();
      birchMesh.setMatrixAt(birchCount, tmpObj.matrix);
      birchColors[birchCount * 3] = 3 * 256;
      birchColors[birchCount * 3 + 1] = rr(0.35, 0.90);
      birchColors[birchCount * 3 + 2] = 0.5;
      birchCount++;
      continue;
    }

    // Golden-ochre Dormant Winter Alpine Larches (sunny ridges & upper subalpine stands)
    const larchZone = fbm(x * 0.008 + 14.2, y * 0.008 + 6.1, 2);
    if (larchZone > 0.52 && rnd() < (0.14 + altNorm * 0.18) && larchCount < LARCH_MAX) {
      const h = rr(24, 52) * altFactor;
      tmpObj.position.set(x, y, z - 0.8);
      tmpObj.rotation.set(rr(-0.05, 0.05), rr(-0.05, 0.05), rnd() * 6.28);
      tmpObj.scale.set(h * rr(0.84, 1.14), h * rr(0.84, 1.14), h);
      tmpObj.updateMatrix();
      larchMesh.setMatrixAt(larchCount, tmpObj.matrix);
      larchColors[larchCount * 3] = 3 * 256;
      larchColors[larchCount * 3 + 1] = rr(0.30, 0.88);
      larchColors[larchCount * 3 + 2] = rr(0.10, 0.40);
      larchCount++;
      continue;
    }

    // Choose among the 4 distinct conifer archetypes based on elevation, glade edge & slope ecology:
    //   0 = Tall Slender Norway Spruce, 1 = Snow-Blanketed Subalpine Fir,
    //   2 = Broad Bare-Trunk Scots/Stone Pine, 3 = Young Understory Sapling
    let v = 0;
    const pick = rnd();
    if (inGlade || (grove < 0.44 && pick < 0.42)) {
      v = 3; // Young bushy saplings cluster naturally along glade edges!
    } else if (altNorm > 0.42 && pick < 0.48) {
      v = 1; // Snow-laden subalpine firs thrive on higher slopes!
    } else if (altNorm < 0.55 && pick < 0.22) {
      v = 2; // a broader spruce mixes subtly through lower & mid woodland
    } else if (pick < 0.22) {
      v = 1;
    } else if (pick > 0.86) {
      v = 3;
    } else {
      v = 0; // Towering slender Norway Spruces form the majestic alpine canopy backbone
    }

    if (spruceCounts[v] >= VAR_MAX[v]) {
      v = spruceCounts.findIndex((c, i) => c < VAR_MAX[i]);
      if (v < 0) continue;
    }
    const idx = spruceCounts[v];

    // Wide organic height & silhouette aspect-ratio variation per archetype!
    let h, aspect, hueRange;
    if (v === 0) {
      h = rr(32, 68) * altFactor * (0.82 + 0.34 * grove);
      aspect = rr(0.74, 1.02);
      hueRange = [0.34, 0.70];
    } else if (v === 1) {
      h = rr(23, 52) * altFactor * (0.85 + 0.28 * grove);
      aspect = rr(0.86, 1.16);
      hueRange = [0.64, 0.98];
    } else if (v === 2) {
      h = rr(27, 55) * altFactor * (0.86 + 0.26 * grove);
      aspect = rr(0.95, 1.34);
      hueRange = [0.04, 0.36];
    } else {
      h = rr(11, 23) * (0.85 + 0.25 * altFactor);
      aspect = rr(0.94, 1.28);
      hueRange = [0.18, 0.58];
    }

    tmpObj.position.set(x, y, z - (v === 3 ? 0.4 : 1.0));
    tmpObj.rotation.set(rr(-0.045, 0.045), rr(-0.045, 0.045), rnd() * 6.28);
    tmpObj.scale.set(h * aspect, h * aspect * rr(0.92, 1.08), h);
    tmpObj.updateMatrix();
    spruceMeshes[v].setMatrixAt(idx, tmpObj.matrix);
    spruceColors[v][idx * 3] = 3 * 256;
    spruceColors[v][idx * 3 + 1] = rr(0.14, 0.94); // per-tree shade/age contrast
    spruceColors[v][idx * 3 + 2] = rr(hueRange[0], hueRange[1]); // per-tree botanical hue
    spruceCounts[v]++;
  }

  // Outer woods occupy a few dozen pixels per tree. A fixed world-space
  // boundary keeps their silhouettes stable even when the camera moves.
  const ridgeline=KIND.map(v=>buildSpruceGeometry(B,v,0));
  const birchLite=buildBirchGeometry(B,true), larchLite=buildLarchGeometry(B,true);
  const woods=[];
  const compactSpruce=KIND.map(v=>buildSpruceGeometry(B,v,1));
  let poseRate=60;
  const eye=new THREE.Vector3();
  function detail(camera,profile){
    poseRate=profile.pose;
    eye.copy(camera.position);
    for(const {chunk,full,lite,mid} of woods){
      const d=eye.distanceTo(chunk.boundingSphere.center);
      const boundary=profile.radius+(chunk.geometry===full?24:-24);
      chunk.geometry=d<=boundary?full:profile.taps>=8?mid:lite;
    }
  }
  const addInst = (m, count, cols) => {
    const variant=spruceGeos.indexOf(m.geometry);
    // Tight spatial batches let the view and shadow cameras cull entire hillsides.
    const cells = new Map();
    const matrix = new THREE.Matrix4();
    for (let i=0;i<count;i++) {
      m.getMatrixAt(i,matrix);
      const far=variant>=0 && Math.hypot(matrix.elements[12],matrix.elements[13])>480 && streamDist(matrix.elements[12],matrix.elements[13])>65;
      const key=(far?'far':'near')+Math.floor(matrix.elements[12]/245)+','+Math.floor(matrix.elements[13]/245);
      if (!cells.has(key)) cells.set(key,[]);
      cells.get(key).push(i);
    }
    for (const [key,indices] of cells) {
      const geometry=key.startsWith('far')?ridgeline[variant]:m.geometry;
      const chunk=new THREE.InstancedMesh(geometry,m.material,indices.length);
      const colors=new Float32Array(indices.length*3);
      indices.forEach((source,index)=>{
        m.getMatrixAt(source,matrix);
        chunk.setMatrixAt(index,matrix);
        colors.set(cols.subarray(source*3,source*3+3),index*3);
      });
      chunk.instanceColor=new THREE.InstancedBufferAttribute(colors,3);
      chunk.computeBoundingSphere();
      chunk.boundingSphere.radius+=8;
      chunk.layers.enable(2);
      chunk.matrixAutoUpdate=false;
      const lite=variant>=0?ridgeline[variant]:m===birchMesh?birchLite:m===larchMesh?larchLite:geometry;
      if(lite!==geometry)woods.push({chunk,full:geometry,lite,mid:compactSpruce[variant]??lite});
      root.add(chunk);
    }
  };
  spruceMeshes.forEach((m, v) => addInst(m, spruceCounts[v], spruceColors[v]));
  addInst(birchMesh, birchCount, birchColors);
  addInst(larchMesh, larchCount, larchColors);
  addInst(rockMesh, rockCount, rockColors);

  /* ---------- 10. Festive Snowman Welcoming Visitors Between Pond & Tree Court ---------- */
  const snX = 30, snY = 12;
  addCircleObs(snX, snY, 9.4, 'snowman');
  const snb = new B();
  const snc = new Ctx(snb, new THREE.Matrix4(), 'snowman', { kind: 'snowman', label: 'Marktplatz Snowman', pos: [snX, snY, 18] });
  snowman(snc);
  const snMesh = new THREE.Mesh(snb.geometry(), mat);
  snMesh.frustumCulled = false;
  const snG = new THREE.Group();
  snG.add(snMesh);
  snG.position.set(snX, snY, 0.2);
  snG.scale.setScalar(0.95);
  root.add(snG);

  /* ---------- Bind 64 Dynamic Light Pools ---------- */
  const nlp = Math.min(64, lightPools.length);
  mat.uniforms.uNLP.value = nlp;
  // Where each lamp really glows, for the light hanging in the air around it
  const airLamps = lightPools.slice(0, nlp).map(([x, y, z, , , top]) => new THREE.Vector3(x, y, (top ?? z + 9) + grade(y)));
  for (let i = 0; i < nlp; i++) {
    const [x, y, z, rad, grp] = lightPools[i];
    mat.uniforms.uLP.value[i].set(x, y, z+grade(y), rad);
    mat.uniforms.uLPGrp.value[i] = grp;
  }

  /* ---------- 11. Articulated Townsfolk & Animals with Predictive Collision Avoidance ---------- */
  const people = [];
  const landActors = [];
  const actorMap = new Map();

  const surfaceZ = (x, y) => {
    if(onBridgeDeck(x,y))return 2.12+grade(y);
    if (x >= -3 && x <= 115 && y >= 121 && y <= 231) return 3.75+grade(176);
    if (x >= 40 && x <= 72 && y >= 112 && y < 121) return grade(176)+((y - 112) / 9) * 3.75;
    return hillside(x,y)+.26;
  };

  const wrapAng = (a) => {
    let d = a % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
  };

  const vil = (x0, y0, o, beh) => {
    const H = o.H ?? 16.0;
    const r = H < 13.5 ? 2.9 : 3.7;
    const [x, y] = pushOutObstacles(x0, y0, r);
    const p = makePerson(mat, { H, ...o });
    p.group.position.set(x, y, surfaceZ(x, y));
    root.add(p.group);
    const b = beh || { type: 'stand', face: 0 };
    const initYaw = b.type === 'walk' && b.path?.length > 1
      ? Math.atan2(b.path[1][0] - x, -(b.path[1][1] - y))
      : (b.face ?? 0);
    p.group.rotation.z = initYaw;

    const actor = {
      kind: 'person',
      p,
      beh: b,
      x,
      y,
      vx: 0,
      vy: 0,
      yaw: initYaw,
      r,
      movable: b.type === 'walk',
      speed: (b.speed ?? 10.5)*.57,
      child:H<13, sprint:0, nextRun:10+(people.length%2)*11,
      path: b.path ?? null,
      idx: b.path && b.path.length > 1 ? 1 : 0,
      dir: 1,
      wait: 0,
      stallT: 0,
      t0: rnd() * 10,
      cad: Math.sqrt(16 / H) / 10.5,
    };
    people.push(actor);
    landActors.push(actor);
    actorMap.set(p.objId, {
      react: () => p.group.userData.react(),
      pos: () => [p.group.position.x, p.group.position.y, p.group.position.z + 16],
      kind: 'person',
    });
    return actor;
  };

  const outfit=i=>({
    coat:['#bc334e','#e4893b','#276971','#564694','#298865','#4266ba'][i%6],
    scarf:i%2?'#f4cb64':'#f9eee2',hat:i%3?'#ece7d9':'#ae3344',
    hair:'#46291d',hatKind:i%2?'beanie':'cap',H:13.6+i%3*.45,long:i%2===0
  });
  // Each visitor has an exclusive door. Stagger the first trips across both streets.
  for(const [i,n] of [1,4,0,5,2,3].entries()){
    const door=doors[n],x=door.x,y=door.y-11;
    const dest=n<3?[-24,74]:[140,-106];
    const path=[[x,y],[x,y-18],dest];
    const a=vil(x,y-6-i*4,outfit(i),{type:'walk',path,speed:9+i*.42});
    a.door=door;
    a.idx=i%2?2:0;
  }
  // Walkers along wide Hauptstraße, spacious Southern Market Plaza, Open Tree Court, Pond Boardwalk & Alleys!
  vil(-14, -225, { coat: '#2c7a8a', scarf: '#e8d048', hat: '#2c6070', hair: '#3a2418', hatKind: 'cap', long: false, lantern: true },
    { type: 'walk', path: [[-14, -256], [-12, -184], [27, -172], [27, -74]], speed: 11, loop: 'pingpong' });
  vil(33, -142, { coat: '#b0383e', scarf: '#f0e0d0', hat: '#f0e4d8', hair: '#5a3418', hatKind: 'beanie' },
    { type: 'walk', path: [[33, -172], [33, -72], [14, -20], [18, 56], [48, 94]], speed: 10.5, loop: 'pingpong' });
  vil(136, -60, { coat: '#3b8a50', scarf: '#e07a28', hat: '#2a6a3a', hair: '#2a1a14', hatKind: 'cap', long: false },
    { type: 'walk', path: [[136, -168], [136, 96], [-18, 96], [-145, 96]], speed: 11.5, loop: 'pingpong' });
  vil(88, -110, { coat: '#6a3a8a', scarf: '#f0e8e8', hat: '#c84a5a', hair: '#3a2418', hatKind: 'beanie', lantern: true },
    { type: 'walk', path: [[88, -144], [88, -74], [28, -74], [-14, -96], [-76, -96], [-174, -96]], speed: 10.5, loop: 'pingpong' });
  // Alleyway Strollers (Rathausgasse, Kirchgasse, Bäckerhofgasse)
  vil(186, 13, { coat: '#8a5a30', scarf: '#c84040', hat: '#704a2c', hair: '#4a2a1c', hatKind: 'cap', lantern: true },
    { type: 'walk', path: [[144, 13], [274, 13], [274, 96]], speed: 9.8, loop: 'pingpong' });
  vil(-23, 134, { coat: '#3a62c0', scarf: '#e8c040', hat: '#2a4a90', hair: '#2a1a14', hatKind: 'beanie', lantern: true },
    { type: 'walk', path: [[-23, 98], [-23, 182], [-120, 182]], speed: 9.8, loop: 'pingpong' });
  vil(209, 60, { coat: '#2d5aa8', scarf: '#e6e0d8', hat: '#2c4890', hair: '#4a3020', hatKind: 'cap' },
    { type: 'walk', path: [[209, 18], [209, 162], [272, 162]], speed: 10.5, loop: 'pingpong' });
  // Playful children running freely around the spacious, uncrowded Grand Christmas Tree Court!
  vil(44, 24, { coat: '#d04a38', scarf: '#f0e8e0', hat: '#f0e4d8', hair: '#6a3a24', hatKind: 'beanie', long: false, H: 12.0 },
    { type: 'walk', path: [[42, 22], [110, 22], [110, 82], [42, 82]], speed: 12 });
  vil(8, -26, { coat: '#3a62c0', scarf: '#e8c040', hat: '#2a4a90', hair: '#2a1a14', hatKind: 'beanie', long: false, H: 11.5 },
    { type: 'walk', path: [[6, -32], [8, 48], [36, 72], [14, 2]], speed: 11 });

  // Market Shoppers in the Southern Market Plaza, Carolers at Bandstand (58, -106), & Watchers by the Skating Pond!
  [
    [-19,  16, '#2d5aa8', '#e6e0d8', '#2c4890', 'beanie', true, -1.5], // Watching skaters on North-East Pond Boardwalk
    [  4, -22, '#a8423c', '#e8c040', '#e8d8c8', 'beanie', true, -1.6], // Watching skaters outside Pond Archway
    [ 19,-154, '#7a5a3a', '#4a8a50', '#4a3a2c', 'cap',    true, -1.5], // At West Market Row
    [ 19, -92, '#c8384a', '#e8e0e0', '#e8dcd0', 'beanie', false,-1.4], // At West Market Row
    [ 98,-124, '#2c8a48', '#e09a30', '#2a7a3a', 'cap',    true,  1.5], // At East Market Row
    [ 98, -60, '#8a48a8', '#f0e4dc', '#c84060', 'beanie', true,  1.4], // At East Market Row
    [ 50,-126, '#c84038', '#f0e8e0', '#f0e4dc', 'beanie', false, 3.0], // Caroler at Bandstand (58, -106)
    [ 66,-126, '#2e8a48', '#e8c040', '#2a6a3a', 'cap',    false,-3.0], // Caroler at Bandstand (58, -106)
    [143,  50, '#6a3a8a', '#e8d048', '#4a3a2c', 'cap',    true, -1.5], // Outside Rathaus Arcade
    [-80,-116, '#a8723c', '#c84040', '#704a2c', 'cap',    true,  0.3], // Outside rotated Gasthof overlooking Pond!
    [ 56, 126, '#3a62c0', '#f0e8e0', '#2c4890', 'beanie', false, 0.0], // On Church Terrace steps
    [ 72,  12, '#c8384a', '#e8c040', '#f0e4dc', 'beanie', true,  0.1], // Admiring Grand Xmas Tree in open plaza!
  ].forEach(([x, y, co, sc, ha, hk, mug], i) => {
    vil(x, y, { coat: co, scarf: sc, hat: ha, hair: '#4a2a1c', hatKind: hk, mug }, { type:'walk',path:walks[i],speed:8.8+(i%5)*.8 });
  });
  walks.forEach((route,i)=>{
    const path=[route[1],route[0],route[2]];
    vil(...path[0],{...outfit(i+2),lantern:i%5===1},{type:'walk',path,speed:9+i%4});
  });

  // 5 Ice Skaters on the Market Skating Pond (-66, -20) with real-time fading dual-blade trails & collision avoidance!
  const pondBounds = { cx: pcx, cy: pcy, ax: AX, ay: AY };
  const skaters = [
    ['#8a48a8', '#e8a0c0', '#c84060',  1, 0.00, 0.78, 0.76,  0,  0, 0.34],
    ['#3a62c0', '#e8e0e0', '#2a4a90',  1, 1.35, 0.62, 0.58, -4,  2, 0.41],
    ['#2e8a48', '#cc2a30', '#2e9a50',  1, 2.75, 0.40, 0.38,  4, -2, 0.48],
    ['#e87028', '#f0ece4', '#f0e4d8',  1, 4.05, 0.52, 0.68, -2, -2, 0.38],
    ['#c8384a', '#e8d048', '#f0e4d8',  1, 5.25, 0.72, 0.60,  3,  2, 0.44],
  ].map(([co, sc, ha, dir, ph, ra, rb, ox, oy, sp]) => {
    const p = makeSkater(mat, {
      coat: co, scarf: sc, hat: ha, hair: '#4a2a1c', hatKind: 'beanie', pants: '#3a3a58',
      cx: pcx + ox, cy: pcy + oy,
      ax: AX * (0.36 + 0.42 * ra),
      ay: AY * (0.36 + 0.42 * rb),
      ph, dir, sp, H: 16.0,
      leftEmitter: iceTrails.makeEmitter(0.26),
      rightEmitter: iceTrails.makeEmitter(0.26),
    });
    root.add(p.group);
    actorMap.set(p.objId, {
      react: () => p.group.userData.react(),
      pos: () => [p.group.position.x, p.group.position.y, 16],
      kind: 'skater',
    });
    return p;
  });

  for(const kind of ['cat','dog']){
    for(let i=0;i<9;i++){
      const cat=kind==='cat',p=makePet(mat,cat,i);
      const route=walks[(i*5+(cat?11:0))%walks.length];
      const path=[route[2],route[0],route[1]];
      const r=cat?2.1:2.9;
      const [x,y]=pushOutObstacles(...path[0],r);
      const speed=(cat?2.45:3.15)+i%4*.32;
      const a={kind,p,x,y,r,speed,path,vx:0,vy:0,yaw:0,movable:true,idx:1,dir:1,wait:0,
        beh:{loop:'cycle'},cad:1/speed,jump:0,rank:i,roam:2+(i*3+(cat?0:4))%8,rest:0};
      root.add(p.group);
      landActors.push(a);
      actorMap.set(p.objId,{react:()=>a.jump=.56,pos:()=>[a.x,a.y,p.group.position.z+4],kind});
    }
  }

  /* ---------- Navigation Grid + A* Pathfinding (actors route around buildings, stalls, pond, stream & standing folk) ---------- */
  const NAV = { x0: -330, y0: -292, cs: 3.5 };
  NAV.nx = Math.ceil((372 - NAV.x0) / NAV.cs);
  NAV.ny = Math.ceil((262 - NAV.y0) / NAV.cs);
  const NAVN = NAV.nx * NAV.ny;
  const navBlocked = new Uint8Array(NAVN);
  {
    const clr = 4.2;
    const standing = landActors.filter((a) => !a.movable);
    for (let j = 0; j < NAV.ny; j++) {
      for (let i = 0; i < NAV.nx; i++) {
        const cx = NAV.x0 + (i + 0.5) * NAV.cs;
        const cy = NAV.y0 + (j + 0.5) * NAV.cs;
        const [px, py] = pushOutObstacles(cx, cy, clr);
        let b = Math.abs(px - cx) + Math.abs(py - cy) > 1e-3;
        if (!b) {
          for (let s = 0; s < standing.length; s++) {
            const st = standing[s];
            if (Math.hypot(cx - st.x, cy - st.y) < st.r + clr + 0.8) { b = true; break; }
          }
        }
        navBlocked[j * NAV.nx + i] = b ? 1 : 0;
      }
    }
  }
  const navIdx = (x, y) => {
    const i = Math.floor((x - NAV.x0) / NAV.cs);
    const j = Math.floor((y - NAV.y0) / NAV.cs);
    return (i < 0 || j < 0 || i >= NAV.nx || j >= NAV.ny) ? -1 : j * NAV.nx + i;
  };
  const navCenter = (k) => [NAV.x0 + ((k % NAV.nx) + 0.5) * NAV.cs, NAV.y0 + (Math.floor(k / NAV.nx) + 0.5) * NAV.cs];
  const navFree = (k) => k >= 0 && navBlocked[k] === 0;
  const navFreeAt = (x, y) => navFree(navIdx(x, y));

  function nearestFree(x, y, maxR = 42) {
    const k0 = navIdx(x, y);
    if (navFree(k0)) return k0;
    const i0 = Math.floor((x - NAV.x0) / NAV.cs);
    const j0 = Math.floor((y - NAV.y0) / NAV.cs);
    const R = Math.ceil(maxR / NAV.cs);
    for (let r = 1; r <= R; r++) {
      let best = -1, bd = Infinity;
      for (let dj = -r; dj <= r; dj++) {
        for (let di = -r; di <= r; di++) {
          if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
          const i = i0 + di, j = j0 + dj;
          if (i < 0 || j < 0 || i >= NAV.nx || j >= NAV.ny) continue;
          const k = j * NAV.nx + i;
          if (navBlocked[k]) continue;
          const c = navCenter(k);
          const d = Math.hypot(c[0] - x, c[1] - y);
          if (d < bd) { bd = d; best = k; }
        }
      }
      if (best >= 0) return best;
    }
    return -1;
  }

  function lineFree(x0, y0, x1, y1) {
    const L = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.ceil(L / 1.2));
    for (let s = 1; s <= n; s++) {
      const f = s / n;
      if (!navFreeAt(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f)) return false;
    }
    return true;
  }

  const gScore = new Float32Array(NAVN);
  const cameFrom = new Int32Array(NAVN);
  const seenStamp = new Uint32Array(NAVN);
  const closedStamp = new Uint32Array(NAVN);
  let navStamp = 0;
  const heapK = new Int32Array(NAVN * 2);
  const heapF = new Float32Array(NAVN * 2);
  const NB = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]];

  function findPath(sx, sy, gx, gy) {
    const s = nearestFree(sx, sy, 24);
    const g = nearestFree(gx, gy, 42);
    if (s < 0 || g < 0) return null;
    navStamp++;
    const [gcx, gcy] = navCenter(g);
    const heur = (k) => {
      const c = navCenter(k);
      const dx = Math.abs(c[0] - gcx), dy = Math.abs(c[1] - gcy);
      return (Math.max(dx, dy) + (Math.SQRT2 - 1) * Math.min(dx, dy)) * 1.02;
    };
    let hn = 0;
    const push = (k, f) => {
      let i = hn++;
      heapK[i] = k; heapF[i] = f;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (heapF[p] <= heapF[i]) break;
        const tk = heapK[p], tf = heapF[p];
        heapK[p] = heapK[i]; heapF[p] = heapF[i];
        heapK[i] = tk; heapF[i] = tf;
        i = p;
      }
    };
    const pop = () => {
      const top = heapK[0];
      hn--;
      heapK[0] = heapK[hn]; heapF[0] = heapF[hn];
      let i = 0;
      for (;;) {
        const l = i * 2 + 1, r = l + 1;
        let m = i;
        if (l < hn && heapF[l] < heapF[m]) m = l;
        if (r < hn && heapF[r] < heapF[m]) m = r;
        if (m === i) break;
        const tk = heapK[m], tf = heapF[m];
        heapK[m] = heapK[i]; heapF[m] = heapF[i];
        heapK[i] = tk; heapF[i] = tf;
        i = m;
      }
      return top;
    };
    seenStamp[s] = navStamp; gScore[s] = 0; cameFrom[s] = -1;
    push(s, heur(s));
    let found = false;
    let expanded = 0;
    while (hn > 0 && expanded < 30000) {
      const k = pop();
      if (closedStamp[k] === navStamp) continue;
      closedStamp[k] = navStamp;
      expanded++;
      if (k === g) { found = true; break; }
      const ki = k % NAV.nx, kj = (k - ki) / NAV.nx;
      for (const [di, dj, w] of NB) {
        const i = ki + di, j = kj + dj;
        if (i < 0 || j < 0 || i >= NAV.nx || j >= NAV.ny) continue;
        const nk = j * NAV.nx + i;
        if (navBlocked[nk] || closedStamp[nk] === navStamp) continue;
        if (di !== 0 && dj !== 0 && (navBlocked[kj * NAV.nx + i] || navBlocked[j * NAV.nx + ki])) continue; // no corner cutting
        const ng = gScore[k] + w * NAV.cs;
        if (seenStamp[nk] !== navStamp || ng < gScore[nk]) {
          seenStamp[nk] = navStamp;
          gScore[nk] = ng;
          cameFrom[nk] = k;
          push(nk, ng + heur(nk));
        }
      }
    }
    if (!found) return null;
    const cells = [];
    for (let k = g; k >= 0; k = cameFrom[k]) cells.push(k);
    cells.reverse();
    const pts = cells.map(navCenter);
    if (navFreeAt(gx, gy)) pts[pts.length - 1] = [gx, gy];
    // String-pulling: keep only the turning points that are needed to avoid obstacles
    const out = [];
    let i = 0;
    while (i < pts.length - 1) {
      let j = Math.min(pts.length - 1, i + 60);
      while (j > i + 1 && !lineFree(pts[i][0], pts[i][1], pts[j][0], pts[j][1])) j--;
      out.push(pts[j]);
      i = j;
    }
    if (!out.length) out.push(pts[pts.length - 1]);
    return out;
  }

  // Snap every authored waypoint onto walkable ground & initialise route-following state
  for (const a of landActors) {
    if (!a.movable) continue;
    a.path = a.path.map(([px, py]) => {
      if (navFreeAt(px, py)) return [px, py];
      const k = nearestFree(px, py, 42);
      return k >= 0 ? navCenter(k) : [px, py];
    });
    a.route = null;
    a.ri = 0;
    a.spdS = 0;
    a.progT = 0;
    a.progP = [a.x, a.y];
    a.stuckN = 0;
    a.losT = rnd() * 0.25;
    a.animMoving = false;
  }

  const pool=landActors.slice();
  let activeIce=[];
  function setPopulation({people:total,cats,dogs}){
    const iceCount=Math.min(skaters.length,Math.floor(total/5));
    activeIce=skaters.slice(0,iceCount);
    skaters.forEach((p,i)=>p.group.visible=i<iceCount);
    landActors.length=0;
    for(const a of pool){
      a.enabled=a.kind==='person'?people.indexOf(a)<total-iceCount:a.rank<(a.kind==='cat'?cats:dogs);
      a.p.group.visible=a.enabled&&(!a.visit||Math.min(a.visit.t,a.visit.end-a.visit.t)<3.25);
      if(a.enabled)landActors.push(a);
      else if(a.visit){
        a.door.leaf.rotation.z=0;
        a.x=a.visit.x;a.y=a.visit.y;
        a.visit=null;a.movable=true;
      }
    }
  }

  /* ---------- 12. Particles ---------- */
  const snow = snowPoints(44000, new THREE.Vector3(-560, -520, -34), new THREE.Vector3(1120, 1040, 354));
  snow.layers.set(1);
  root.add(snow);

  const smoke = smokePoints(smokeO);
  smoke.layers.set(1);
  root.add(smoke);

  // Mist pooled along the treeline and in the folds of the valley, clear of the square itself
  const mist = mistVeils(Array.from({ length: 26 }, (_, i) => {
    const a = 0.10 + (i + 0.5) / 26 * 2.94 + 0.11 * Math.sin(i * 5.1);
    const d = 335 + (i * 0.618 % 1) * 400;
    const x = d * 1.15 * Math.cos(a), y = d * Math.sin(a);
    return [x, y, terrainZ(x, y) - 5, 150 + 90 * (i * 0.37 % 1), 30 + 26 * (i * 0.73 % 1), 0.8 + 0.3 * (i * 0.41 % 1)];
  }));
  root.add(mist);



  const bursts = burstPoints(180);
  bursts.points.layers.set(1);
  root.add(bursts.points);

  /* ---------- Per-Frame Simulation ---------- */
  const reactions = { snowHop: 0 };

  // If a narrow lane jams, step toward clear pavement before retrying the route.
  function stepAside(a) {
    let best=-Infinity;
    for(let i=0;i<16;i++){
      const angle=a.yaw+i*Math.PI/8;
      const dx=Math.cos(angle),dy=Math.sin(angle);
      const x=a.x+dx*8,y=a.y+dy*8;
      if(!navFreeAt(x,y) && !navFreeAt(a.x+dx*4,a.y+dy*4))continue;
      const [px,py]=pushOutObstacles(a.x+dx*3,a.y+dy*3,a.r);
      if(Math.hypot(px-a.x,py-a.y)<2.5)continue;
      let space=18;
      for(const b of landActors)if(a!==b)space=Math.min(space,Math.hypot(x-b.x,y-b.y)-b.r);
      if(space>best){
        best=space;
        a.detourX=dx;a.detourY=dy;
      }
    }
    if(best>-Infinity)a.detour=1.1;
  }

  function stepLandActors(t, dt) {
    const dtSim = Math.min(0.05, Math.max(0.001, dt));

    for (const a of landActors) { a.px0 = a.x; a.py0 = a.y; }

    // 1. Route following (A* paths) + predictive peer avoidance + stuck recovery
    for (let i = 0; i < landActors.length; i++) {
      const a = landActors[i];
      if(a.kind!=='person'){
        if(a.rest>0){
          a.rest=Math.max(0,a.rest-dtSim);
          if(a.jump>0)a.rest=0;
          else if(landActors.some(b=>b.kind==='person' && b.stallT>.45 && Math.hypot(a.x-b.x,a.y-b.y)<11))a.rest=Math.min(a.rest,.45);
          if(!a.rest){a.movable=true;a.roam=4+rnd()*6;a.route=null;a.progT=0;}
        }else if((a.roam-=dtSim)<=0&&!onBridgeDeck(a.x,a.y)&&!doors.some(d=>Math.hypot(d.x-a.x,d.y-a.y)<16)){
          a.rest=6+rnd()*(a.kind==='cat'?14:8);
          a.movable=false;
          a.animMoving=false;a.spdS=0;
        }
      }
      if(a.child){
        if(a.sprint>0)a.sprint=Math.max(0,a.sprint-dtSim);
        else if((a.nextRun-=dtSim)<=0){a.sprint=1.6+rnd()*1.4;a.nextRun=19+rnd()*16;}
      }
      if (!a.movable) {
        a.vx = 0; a.vy = 0;
        continue;
      }

      const advanceWp = (pause = true) => {
        if (a.beh.loop === 'pingpong') {
          if (a.idx + a.dir >= a.path.length || a.idx + a.dir < 0) a.dir = -a.dir;
          a.idx += a.dir;
        } else {
          a.idx = (a.idx + 1) % a.path.length;
        }
        a.stallT=a.detour=0;
        a.wait = pause ? (a.kind==='person'?.28+rnd()*1.04:.75+rnd()*1.6) : 0.35 + rnd() * 0.4;
        a.route = null;
        a.stuckN = 0;
      };

      if(a.kind==='person' && a.idleTime>1.7 && !a.detour){a.wait=0;stepAside(a);a.idleTime=0;}
      if (a.wait > 0) {
        a.wait -= dtSim;
        a.vx *= Math.max(0, 1 - dtSim * 12);
        a.vy *= Math.max(0, 1 - dtSim * 12);
        a.progT = 0;
        a.progP[0] = a.x; a.progP[1] = a.y;
        continue;
      }

      if (!a.route) {
        const goal = a.path[a.idx];
        a.route = findPath(a.x, a.y, goal[0], goal[1]);
        a.ri = 0;
        if (!a.route) { advanceWp(false); continue; }
      }

      // Advance along route nodes; opportunistically skip ahead when the way is clear (smooth natural corners)
      const last = a.route.length - 1;
      while (a.ri < last && Math.hypot(a.route[a.ri][0] - a.x, a.route[a.ri][1] - a.y) < 3.4) a.ri++;
      a.losT -= dtSim;
      if (a.losT <= 0) {
        a.losT = 0.25;
        if (a.ri < last && lineFree(a.x, a.y, a.route[a.ri + 1][0], a.route[a.ri + 1][1])) a.ri++;
      }
      const node = a.route[a.ri];
      const dx = node[0] - a.x;
      const dy = node[1] - a.y;
      const d = Math.hypot(dx, dy);

      if (a.ri === last && d < 2.0) {
        const visit=a.door&&a.idx===0;
        advanceWp(!onBridgeDeck(a.x,a.y));
        if(visit)startVisit(a);
        continue;
      }

      if(a.kind==='person' && !a.detour){
        a.stallT=a.animMoving?0:a.stallT+dtSim;
        if(a.stallT>.7){
          stepAside(a);
          a.stallT=0;
        }
      }

      // Stuck detection: if barely any progress for 1.2 s, replan; if still stuck, pick the next destination
      a.progT += dtSim;
      if (a.progT >= 1.2) {
        const moved = Math.hypot(a.x - a.progP[0], a.y - a.progP[1]);
        if (moved < Math.min(1.6,a.speed*.5)) {
          a.stuckN++;
          if (a.stuckN >= 2) { advanceWp(false); continue; }
          a.route = null;
          a.vx += (rnd() - 0.5) * a.speed;
          a.vy += (rnd() - 0.5) * a.speed;
        } else {
          a.stuckN = 0;
        }
        a.progT = 0;
        a.progP[0] = a.x; a.progP[1] = a.y;
        if (!a.route) continue;
      }

      const arrive = a.ri === last ? Math.max(0.45, Math.min(1, d / 7)) : 1;
      const pace=a.sprint>0?11.8:a.speed;
      let dvx = (dx / (d || 1)) * pace * arrive;
      let dvy = (dy / (d || 1)) * pace * arrive;

      // Predictive closest-approach steering around all other people & animals
      for (let j = 0; j < landActors.length; j++) {
        if (i === j) continue;
        const b = landActors[j];
        const minSep = a.r + b.r + 1.4;
        const avoidR = minSep + (b.rest>0?3.5:5.8);
        const rx = a.x - b.x;
        const ry = a.y - b.y;
        const dist = Math.hypot(rx, ry) || 0.001;
        if (dist > avoidR + 10) continue;

        const rvx = dvx - b.vx;
        const rvy = dvy - b.vy;
        const closing = rx * rvx + ry * rvy < 0;
        if (!closing && dist > minSep + 2.4) continue;

        const rv2 = rvx * rvx + rvy * rvy;
        const tStar = rv2 > 0.01 ? Math.max(0, Math.min(1.15, -(rx * rvx + ry * rvy) / rv2)) : 0;
        const fx = rx + rvx * tStar;
        const fy = ry + rvy * tStar;
        const fDist = Math.hypot(fx, fy) || 0.001;

        if (fDist < avoidR) {
          const uRaw = (avoidR - fDist) / (avoidR - minSep);
          const u = Math.min(2.4, uRaw * uRaw);
          // Right-hand pedestrian passing bias (-ry, rx) avoids head-on deadlocks
          dvx += ((fx / fDist) * 0.68 + (-ry / dist) * 0.74) * a.speed * u;
          dvy += ((fy / fDist) * 0.68 + (rx / dist) * 0.74) * a.speed * u;
        }
        if (dist < minSep + 2.2) {
          const push = ((minSep + 2.2 - dist) / 2.2) * a.speed * 1.45;
          dvx += (rx / dist) * push;
          dvy += (ry / dist) * push;
        }
      }

      if(a.detour>0){
        dvx=a.detourX*a.speed*.87;
        dvy=a.detourY*a.speed*.87;
        a.detour=Math.max(0,a.detour-dtSim);
        if(!a.detour)a.route=null;
      }
      const sp = Math.hypot(dvx, dvy) || 1;
      const clampedSp = Math.max(a.speed * 0.35, Math.min(pace * 1.04, sp));
      const tvx = (dvx / sp) * clampedSp;
      const tvy = (dvy / sp) * clampedSp;
      const blend = Math.min(1, dtSim * 7.5);
      a.vx += (tvx - a.vx) * blend;
      a.vy += (tvy - a.vy) * blend;
    }

    // 2. Integrate positions
    for (let i = 0; i < landActors.length; i++) {
      const a = landActors[i];
      if (!a.movable) continue;
      a.x += a.vx * dtSim;
      a.y += a.vy * dtSim;
    }

    // 3. Hard non-overlap relaxation (agent-vs-agent AND agent-vs-static-obstacles)
    for (let iter = 0; iter < 3; iter++) {
      for (let i = 0; i < landActors.length; i++) {
        const a = landActors[i];
        for (let j = i + 1; j < landActors.length; j++) {
          const b = landActors[j];
          if (!a.movable && !b.movable) continue;
          let dx = a.x - b.x;
          let dy = a.y - b.y;
          const minD = a.r + b.r + 1.0;
          const d2 = dx * dx + dy * dy;
          if (d2 < minD * minD) {
            let d = Math.sqrt(d2);
            if (d < 1e-4) { dx = 1; dy = 0; d = 1; }
            const nx = dx / d, ny = dy / d;
            const pen = minD - d;
            const wA = a.movable ? (b.movable ? 0.5 : 1.0) : 0.0;
            const wB = b.movable ? (a.movable ? 0.5 : 1.0) : 0.0;
            a.x += nx * pen * wA; a.y += ny * pen * wA;
            b.x -= nx * pen * wB; b.y -= ny * pen * wB;
            const rvn = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
            if (rvn < 0) {
              a.vx -= nx * rvn * wA; a.vy -= ny * rvn * wA;
              b.vx += nx * rvn * wB; b.vy += ny * rvn * wB;
            }
          }
        }
        if (a.movable) {
          const [ox, oy] = pushOutObstacles(a.x, a.y, a.r);
          if (ox !== a.x || oy !== a.y) {
            const nx = ox - a.x, ny = oy - a.y;
            const nl = Math.hypot(nx, ny) || 1;
            const unx = nx / nl, uny = ny / nl;
            const vn = a.vx * unx + a.vy * uny;
            if (vn < 0) { a.vx -= unx * vn; a.vy -= uny * vn; }
            a.x = ox; a.y = oy;
          }
        }
      }
    }

    // Measure ACTUAL ground speed so legs only walk when the body really travels (no moonwalking in place!)
    for (const a of landActors) {
      if (!a.movable) continue;
      const mdx = a.x - a.px0, mdy = a.y - a.py0;
      const inst = Math.hypot(mdx, mdy) / dtSim;
      a.spdS += (inst - a.spdS) * Math.min(1, dtSim * 10);
      a.animMoving = a.spdS > (a.kind==='person'?1.25:.62);
      a.idleTime=a.animMoving?0:(a.idleTime||0)+dtSim;
      if (inst > 0.8) {
        const tyaw = Math.atan2(mdx, -mdy);
        a.yaw = wrapAng(a.yaw + wrapAng(tyaw - a.yaw) * Math.min(1, dtSim * (a.kind === 'dog' ? 11 : 9.5)));
      }
    }

    for(const a of landActors){
      const at=a.p.group.position;
      if(snowAmount>0&&!a.jump)cover.walk(a,at.x,at.y,a.kind==='person'?3.4:2.0,a.kind==='person'?1:0.62);
      if(a.visit){visitShop(a,t,dtSim,surfaceZ);continue;}
      const g=a.p.group;
      g.rotation.z=a.yaw;
      g.position.set(a.x,a.y,surfaceZ(a.x,a.y)+cover.depthAt(a.x,a.y)*snowAmount*(a.kind==='person'?0.3:0.6));
      const far=poseRate<60 && eye.distanceToSquared(g.position)>420*420;
      a.poseTime=(a.poseTime||0)+dtSim;
      if(far&&!a.jump&&a.poseTime+0.001<1/poseRate)continue;
      const poseDt=a.poseTime;
      a.poseTime=0;
      if(a.kind==='person')a.p.tick(t,poseDt,a.animMoving,a.spdS*a.cad);
      else {
        a.jump=Math.max(0,a.jump-dtSim);
        const phase=a.jump/.56;
        g.position.z+=16*phase*(1-phase);
        a.p.tick(t,a.animMoving,poseDt,a.spdS*a.cad,a.rest>.55);
      }
    }
  }

  function update(t, dt, hour = 22, bellAmp = 0) {
    updateRiver(t,mat.uniforms.uDay.value,mat.uniforms.uFlick.value[12]);
    const h12 = ((hour % 12) + 12) % 12;
    const mins = (hour - Math.floor(hour)) * 60;
    hourHand.rotation.y = (h12 / 12) * Math.PI * 2;
    minHand.rotation.y = (mins / 60) * Math.PI * 2;

    bellGroup.rotation.y = bellAmp > 0 ? Math.sin(t * 10.5) * 0.56 * Math.min(1, bellAmp / 1.2) : 0;
    wheelGroup.rotation.x = -t * 0.42;

    stepLandActors(t, dt);
    cover.update(dt);
    stepSkaters(activeIce, t, dt, pondBounds);
    iceTrails.update(t, mat.uniforms.uDay.value);

    if (reactions.snowHop > 0) {
      reactions.snowHop = Math.max(0, reactions.snowHop - dt * 1.35);
      const k = reactions.snowHop;
      snG.position.z = 0.2 + Math.abs(Math.sin(k * Math.PI * 3)) * 9 * k;
      snG.rotation.z = Math.sin(k * 22) * 0.26 * k;
    } else {
      snG.position.z = 0.2;
      snG.rotation.z = Math.sin(t * 0.5) * 0.025;
    }

    snow.material.uniforms.uTime.value = t;
    smoke.material.uniforms.uTime.value = t;
    bursts.tick(dt);
  }

  /* ---------- Lying snow and footprints ---------- */
  let snowAmount = 1;
  const roadRects = [
    [57, -51, 166, 270], [-52, -68, 96, 216], [-64, 61, 80, 44], [56, 176, 112, 104],
    ...NS_ROADS.map((s) => [s.x, (s.y0 + s.y1) / 2, s.w, s.y1 - s.y0]),
    ...EW_ROADS.map((s) => [(s.x0 + s.x1) / 2, s.y, s.x1 - s.x0, s.w]),
  ];
  const onTerrace = (x, y) => x >= -3 && x <= 115 && y >= 121 && y <= 231;
  const cover = buildSnowCover({
    mat,
    material: MA.snowcover,
    rawId: packId(1, 1),
    base: (x, y) => (onBridgeDeck(x, y) ? 2.2 + grade(y) : onTerrace(x, y) ? 3.95 + grade(176) : hillside(x, y) + 0.3),
    roads: roadRects,
    obstacles,
    streamDist,
    pond: pondBounds,
    blocked: (x, y) => x >= 39 && x <= 73 && y >= 110 && y < 122, // church steps stay swept
    deck: onBridgeDeck,
  });
  root.add(cover.mesh);
  const setSnow = (amount, level) => {
    cover.uploadInterval = level < 2 ? 0.1 : 0.05;
    snowAmount = amount;
    mat.uniforms.uSnowDepth.value = amount;
    cover.mesh.visible = amount > 0;
  };

  // Static geometry is cached separately from doors, characters and moving props.
  root.traverse(o=>{
    if(o.isMesh&&o.layers.isEnabled(0)&&!o.layers.isEnabled(2))o.layers.enable(3);
  });
  function warmup(tEnd = 0, duration = 13.5) {
    const simDur = duration + Math.max(0, Math.min(45, tEnd));
    const step = 0.04;
    for (let wt = tEnd - simDur; wt < tEnd - 1e-4; wt += step) {
      update(wt, Math.min(step, tEnd - wt), 22, 0);
    }
    update(tEnd, 0.016, 22, 0);
  }

  return {
    airLamps,
    mist,
    root, snow, smoke, bursts, iceTrails, detail, update, warmup, reactions, actorMap, setSnow,
    setPopulation, auditState: { doors, get skaters(){return activeIce}, landActors, obstacles, pondBounds, pushOutObstacles, findPath },
    landmarks: {
      church: [churchX, churchY - 12, 68+grade(churchY)],
      tree: [tx, ty, 64+grade(ty)],
      snowman: [snX, snY, 18],
      pond: [pcx, pcy, 8],
    },
  };
}
