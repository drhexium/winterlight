import * as THREE from 'three';
import { B, box, sph, cyl, conebt, allocObj, packId, rnd } from './core.js';
import { MA, cm } from './models.js';

const mk = (b, mat) => {
  const m = new THREE.Mesh(b.geometry(), mat);
  return m;
};

const part = (mat, objId, sub, fn) => {
  const b = new B();
  const id = packId(objId, sub);
  fn((g, m) => b.add(g, m, id));
  return mk(b, mat);
};

const { atan2, sin, cos, PI, max } = Math;

// Solve the hip and knee against a requested boot position in the sagittal plane.
// Positive pitch moves the chest forward and a hanging boot backward.
function placeBoot(leg,back,drop,roll){
  const upper=6.6,lower=6.2;
  const length=Math.min(upper+lower,Math.hypot(back,drop));
  const knee=Math.acos(Math.max(-1,Math.min(1,(length*length-upper*upper-lower*lower)/(2*upper*lower))));
  const hip=atan2(back,drop)-atan2(lower*sin(knee),upper+lower*cos(knee));
  leg.hip.rotation.x=hip;
  leg.knee.rotation.x=knee;
  leg.ankle.rotation.x=roll-hip-knee;
}

/* Full multi-joint articulated villager (hips, knees, ankles, chest, head, shoulders, elbows)
 * Local coordinate convention: -Y = forward (face direction), +Z = up, +X = character's left.
 * Rotation around +X: negative swings limb FORWARD (-Y), positive swings limb BACKWARD (+Y).
 * Therefore: human knees always have rotation.x >= 0; human elbows always have rotation.x <= 0.
 */
export function makePerson(mat, o) {
  const s = (o.H ?? 17) / 34;
  const objId = allocObj({ kind: o.skater ? 'skater' : 'person', label: o.skater ? 'Ice Skater' : 'Villager' });
  const coat = cm(o.coat);
  const scarf = cm(o.scarf);
  const hat = cm(o.hat);
  const hair = cm(o.hair);
  const pants = cm(o.pants ?? '#28366e');

  const root = new THREE.Group();
  const pelvis = new THREE.Group();
  root.add(pelvis);
  root.scale.setScalar(s);

  const hipZ = 14.2;
  const thighLen = 6.6;
  const shinLen = 6.2;

  // 2-joint articulated legs: Hip -> Thigh -> Knee -> Shin -> Ankle/Boot
  const legs = [-1, 1].map((sx, idx) => {
    const hip = new THREE.Group();
    hip.position.set(sx * 2.15, 0, hipZ);
    hip.add(part(mat, objId, 2 + idx, (add) => {
      add(sph([0, 0, 0], 2.15, 10), pants);
      add(conebt([0, 0, 0], [0, 0, -thighLen], 2.25, 1.92, 10), pants);
      add(sph([0, 0, -thighLen], 1.88, 10), pants);
    }));

    const knee = new THREE.Group();
    knee.position.set(0, 0, -thighLen);
    knee.add(part(mat, objId, 2 + idx, (add) => {
      add(conebt([0, 0, 0], [0, 0, -shinLen], 1.88, 1.62, 10), pants);
    }));

    const ankle = new THREE.Group();
    ankle.position.set(0, 0, -shinLen);
    ankle.add(part(mat, objId, 2 + idx, (add) => {
      const bootMat = o.skater ? MA.cream : MA.iron;
      add(cyl([0, -0.2, -0.4], 1.68, 1.72, 1.8, 10), bootMat);
      add(sph([0, -1.15, -1.1], 2.05, 10, [0.92, 1.38, 0.68]), bootMat);
      if (o.skater) {
        add(box([0, -1.15, -2.55], [0.55, 6.4, 0.85]), MA.iceline);
      }
    }));

    knee.add(ankle);
    hip.add(knee);
    pelvis.add(hip);
    return { hip, knee, ankle };
  });

  // Upper torso / chest group (counter-rotates naturally against pelvis!)
  const chest = new THREE.Group();
  chest.position.set(0, 0, hipZ);
  const long = o.long !== false;
  const botR = long ? 5.45 : 4.85;
  chest.add(part(mat, objId, 1, (add) => {
    // Hip-length winter jacket / parka so upper thigh & knee articulation stay clearly visible!
    add(conebt([0, 0, long ? -1.15 : -0.2], [0, 0, 11.8], botR, 4.35, 14), coat);
    add(sph([0, 0, 11.3], 4.45, 12, [1.14, 0.95, 0.56]), coat);
    if (long) add(cyl([0, 0, -1.0], 5.58, 5.42, 1.15, 14), MA.foam);
    // Snug knitted scarf + draped tail
    add(cyl([0, 0, 12.7], 4.45, 4.45, 2.6, 14), scarf);
    add(conebt([1.75, -3.65, 12.0], [2.45, -4.65, 5.0], 1.22, 1.02, 8), scarf);
  }));
  pelvis.add(chest);

  // Articulated Head group (turns, nods, and looks around independently!)
  const head = new THREE.Group();
  head.position.set(0, 0, 14.2);
  head.add(part(mat, objId, 1, (add) => {
    add(sph([0, 0, 3.2], 4.45, 16), MA.skin);
    for (const sx of [-1, 1]) {
      add(sph([sx * 1.55, -4.12, 3.5], 0.52, 8), MA.dark);
      add(sph([sx * 2.32, -3.72, 2.2], 0.62, 8, [1.1, 0.5, 0.8]), MA.blush);
    }
    add(sph([0, 1.15, 4.5], 4.68, 14, [1, 0.92, 0.72]), hair);
    if(o.beard){
      add(sph([0,-2.14,1.34],3.54,12,[1.02,.66,.68]),hair);
      add(sph([0,-4.29,2.52],.72,8,[.96,.81,.82]),MA.skin);
      add(sph([0,-4.42,1.44],.84,8,[1.08,.22,.29]),MA.woodd);
    }
    if(o.camper && o.hatKind!=='cap'){
      add(sph([0,.52,6],4.81,14,[1,1,.84]),hat);
      add(cyl([0,.14,4.99],5.02,5.04,1.9,18),scarf);
    }else if (o.hatKind === 'cap') {
      add(sph([0, 0.55, 5.4], 4.68, 14, [1, 1, 0.68]), hat);
      add(sph([0, -3.3, 4.4], 2.75, 10, [1.15, 0.65, 0.22]), hat);
    } else {
      add(sph([0, 0.45, 5.7], 4.88, 14, [1, 1, 0.80]), hat);
      add(cyl([0, 0.25, 4.5], 5.0, 5.0, 1.62, 14), MA.foam);
      add(sph([0, 0.45, 10.5], 1.65, 10), MA.foam);
    }
  }));
  chest.add(head);

  // 2-joint articulated arms: Shoulder -> UpperArm -> Elbow -> ForeArm -> Mitten (+ Mug / Lantern)
  const upperLen = 4.9;
  const foreLen = 4.6;
  const arms = [-1, 1].map((sx, idx) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(sx * 4.85, 0, 10.8);
    shoulder.add(part(mat, objId, 4 + idx, (add) => {
      add(sph([0, 0, 0], 1.82, 10), coat);
      add(conebt([0, 0, 0], [sx * 0.25, 0, -upperLen], 1.82, 1.56, 10), coat);
      add(sph([sx * 0.25, 0, -upperLen], 1.52, 10), coat);
    }));

    const elbow = new THREE.Group();
    elbow.position.set(sx * 0.25, 0, -upperLen);
    const hasProp = (o.mug || o.lantern) && sx > 0;
    elbow.add(part(mat, objId, 4 + idx, (add) => {
      add(conebt([0, 0, 0], [sx * 0.15, 0, -foreLen], 1.54, 1.36, 10), coat);
      add(sph([sx * 0.18, 0, -foreLen - 0.55], 1.44, 10), scarf);
      if (hasProp && o.mug) {
        // Mug held upright in right mitten when elbow is bent ~75 deg forward!
        add(cyl([sx * 0.15, -1.75, -foreLen - 0.4], 1.32, 1.42, 3.1, 12, [0.95, 0, 0]), MA.mug);
        add(cyl([sx * 0.15, -2.55, -foreLen + 0.15], 1.38, 1.38, 0.65, 12, [0.95, 0, 0]), MA.foam);
      } else if (hasProp && o.lantern) {
        add(cyl([sx * 0.2, -0.4, -foreLen - 1.6], 0.2, 0.2, 1.6, 6, [0.55, 0, 0]), MA.iron);
        add(box([sx * 0.2, -1.2, -foreLen - 3.4], [2.4, 2.4, 3.4], [0.55, 0, 0]), MA.lamp);
        add(cyl([sx * 0.2, -0.7, -foreLen - 1.7], 1.65, 0.5, 1.0, 8, [0.55, 0, 0]), MA.iron);
      }
    }));

    shoulder.add(elbow);
    chest.add(shoulder);
    return { shoulder, elbow };
  });

  const st = { t0: rnd() * 12, wave: 0, spin: 0, blend: null, idleSeed: rnd() * 20 };
  root.userData = {
    objId,
    react() {
      st.wave = 1.45;
      if (o.skater) st.spin = 1.0;
    },
  };

  const tick = (t, dt, mv, spdFrac = 1) => {
    // Smoothly blend between walking and standing so limbs never snap abruptly!
    const targetBlend = mv ? 1 : 0;
    if (st.blend === null) st.blend = targetBlend;
    else st.blend += (targetBlend - st.blend) * Math.min(1, dt * 8.5);
    const w = st.blend;
    const idleW = 1 - w;

    // A boot spends 62% of a walk cycle on the ground, giving two brief
    // double-support phases. Only a child's sprint has an aerial phase.
    const pace = mv ? Math.min(1.6,spdFrac) : 0;
    const runTarget = o.H<13 ? THREE.MathUtils.smoothstep(pace,.9,1.22) : 0;
    st.run=(st.run||0)+(runTarget-(st.run||0))*Math.min(1,dt*7);
    const run=st.run;
    const cadence=.72+.32*pace+.27*run;
    st.ph=((st.ph??st.t0)+dt*cadence)%1;
    const cycle=st.ph,ph=cycle*2*PI;
    const contact=.62-.20*run;
    const stride=Math.min(11,pace*10.5/Math.sqrt(16/(o.H??17))/s/cadence*contact);
    const shift=sin(t*.85+st.idleSeed);
    const load=cos(2*ph-.75);
    const rise=(.51-.25*load)*w+.79*idleW+run*(.38-.63*load);
    pelvis.position.z=rise;
    pelvis.position.x=-sin(ph-.37)*.48*w+shift*.24*idleW;
    pelvis.rotation.z=-cos(ph-.38)*.052*w;
    for(let i=0;i<2;i++){
      const leg=legs[i],f=(cycle+i*.5)%1;
      const swing=Math.max(0,(f-contact)/(1-contact));
      const lift=sin(PI*swing);
      const travel=f<contact ? f/contact-.5 : .5-swing*swing*(3-2*swing);
      const back=travel*stride*w;
      const roll=(.20*sin(2*PI*swing)+.08*lift)*w;
      placeBoot(leg,back,hipZ+rise-2.49-lift*(.96+2.6*run)*w,roll);
      leg.hip.rotation.y=(i===0?1:-1)*.025;
    }
    chest.position.z=hipZ+sin(t*1.7+st.t0)*.12*idleW;
    chest.rotation.z=cos(ph-.38)*.092*w+sin(t*.65+st.idleSeed)*.08*idleW;
    chest.rotation.x=(.055+.16*run)*w+sin(t*1.5+st.t0)*.018*idleW;

    // Expressive Head look-around & nod
    const lookYaw = sin(t * 0.52 + st.idleSeed * 1.3) * 0.28 + sin(t * 1.15 + st.t0) * 0.10;
    const lookPitch = sin(t * 0.8 + st.t0) * 0.07;
    head.rotation.z = lookYaw * (0.35 * w + 1.0 * idleW);
    head.rotation.x = lookPitch;

    // --- 2-Joint Arm Kinematics (Shoulder + Elbow + Cozy Idle Gestures / Cocoa Sipping!) ---
    for (let i = 0; i < 2; i++) {
      const sx = i === 0 ? -1 : 1;
      // Opposite arm swings forward with opposite leg!
      const sap=(i===0?-1:1)*cos(ph-.32);
      const walkShX=-(.13+.14*pace+.18*run)*sap+.06;
      const walkElX=-.19-.11*max(0,sap)-.79*run;

      const hasProp = (o.mug || o.lantern) && sx > 0;
      if (hasProp) {
        if (o.mug) {
          // Periodic warm sip of hot cocoa while standing!
          const sipCycle = sin(t * 0.62 + st.idleSeed);
          const sip = idleW * max(0, (sipCycle - 0.62) / 0.38);
          const sipSmooth = sip * sip * (3 - 2 * sip);
          arms[i].shoulder.rotation.x = -0.32 - 0.34 * sipSmooth + walkShX * 0.15 * w;
          arms[i].shoulder.rotation.z = -0.16 * sipSmooth;
          arms[i].shoulder.rotation.y = -0.14; // outward clearance on right arm (sx=+1)
          arms[i].elbow.rotation.x = -0.92 - 0.58 * sipSmooth;
          if (sipSmooth > 0.05) head.rotation.x += 0.18 * sipSmooth;
        } else {
          // Holding glowing lantern steady slightly ahead & outward so it lights the path
          arms[i].shoulder.rotation.x = -0.38 + sin(ph) * 0.10 * w;
          arms[i].shoulder.rotation.y = -0.16;
          arms[i].shoulder.rotation.z = 0;
          arms[i].elbow.rotation.x = -0.62 + cos(ph) * 0.10 * w;
        }
      } else {
        // Conversational / expressive idle gestures when standing (never frozen at sides!)
        const talk = 0.5 + 0.5 * sin(t * 1.9 + st.idleSeed + i * 1.7);
        const chatActive = 0.35 + 0.65 * max(0, sin(t * 0.48 + st.idleSeed * 0.7));
        const idleShX = -0.16 - 0.24 * talk * chatActive;
        const idleElX = -0.34 - 0.54 * talk * chatActive;

        // Outward shoulder abduction is -sx * positiveAngle so arms clear the coat cleanly!
        arms[i].shoulder.rotation.x = walkShX * w + idleShX * idleW;
        arms[i].shoulder.rotation.y = -sx * (0.14 + 0.05 * Math.abs(sap) * w + 0.06 * talk * idleW);
        arms[i].shoulder.rotation.z = sx * (0.08 * chatActive * idleW);
        arms[i].elbow.rotation.x = walkElX * w + idleElX * idleW;
      }
    }

    // Friendly multi-joint wave reaction when clicked!
    if (st.wave > 0) {
      st.wave = max(0, st.wave - dt * 0.72);
      const wv = Math.min(1, st.wave * 2.2);
      arms[1].shoulder.rotation.x = arms[1].shoulder.rotation.x * (1 - wv) + (-2.35) * wv;
      arms[1].shoulder.rotation.y = arms[1].shoulder.rotation.y * (1 - wv) + (-0.35 + sin(t * 15) * 0.28) * wv;
      arms[1].elbow.rotation.x = arms[1].elbow.rotation.x * (1 - wv) + (-0.45 + cos(t * 15) * 0.35) * wv;
      pelvis.position.z += Math.abs(sin(t * 10)) * 1.1 * wv;
    }
  };

  return { group: root, tick, objId, legs, arms, pelvis, chest, head, st };
}

/* Authentic weight-shifting lateral-push ice-skating kinematics with collision avoidance & dual-blade trail emission */
export function makeSkater(mat, o) {
  const H = o.H ?? 16.0;
  const p = makePerson(mat, { ...o, skater: true, H, long: false, speed: 6 });
  const { group: g, legs, arms, pelvis, chest, head, st } = p;

  const initWave = 1 + 0.07 * sin(o.ph * 2 + o.ph);
  const ix = o.cx + cos(o.ph) * o.ax * initWave;
  const iy = o.cy + sin(o.ph) * o.ay * initWave;
  const tx0 = -sin(o.ph) * o.ax * o.dir;
  const ty0 = cos(o.ph) * o.ay * o.dir;
  const tLen = Math.hypot(tx0, ty0) || 1;
  const baseSpeed = Math.max(10.5, Math.min(18.5, Math.hypot(o.ax, o.ay) * 0.72 * o.sp));
  const ivx = (tx0 / tLen) * baseSpeed;
  const ivy = (ty0 / tLen) * baseSpeed;

  const sk = {
    x: ix,
    y: iy,
    vx: ivx,
    vy: ivy,
    yaw: atan2(ivx, -ivy),
    baseSpeed,
    stridePh: o.ph * 2.0,
    o,
    scale: H/34,
  };
  g.position.set(ix, iy, 0.55);
  g.rotation.z = sk.yaw;

  p.sk = sk;
  const style=.5+.5*cos(o.ph*2.35);
  const blade=new THREE.Vector3();
  let bank=0;
  p.applySkatePose = (t, dt) => {
    g.position.set(sk.x, sk.y, 0.55);

    let spinOff = 0;
    let spinAmt = 0;
    if (st.spin > 0) {
      st.spin = max(0, st.spin - dt * 0.85);
      spinAmt = Math.sin(st.spin * PI);
      spinOff = (1 - st.spin) * PI * 4;
    }
    g.rotation.z = sk.yaw + spinOff;

    const curSpeed = Math.hypot(sk.vx, sk.vy);
    const effort=Math.min(1.2,curSpeed/sk.baseSpeed);
    const breath=sin(t*.72+o.ph*3);
    sk.stridePh+=dt*(1.55+.45*style+.66*effort+.12*breath);
    const ph=sk.stridePh;
    const glide=sin(ph)*(1-spinAmt);
    const push=Math.abs(glide);
    bank+=(sk.turnBank-bank)*(1-Math.exp(-dt*4));
    // Stay low through the weight transfer and rise slightly on one edge.
    const crouch=(.85+.9*style+.35*breath+.55*(1-push))*(1-.65*spinAmt);
    pelvis.position.set(-1.36*glide,0,1.5-crouch);
    pelvis.rotation.set(0,0,.065*glide);
    const lean=(.16+.14*style+.046*breath+.045*(1-push))*(1-.72*spinAmt);
    chest.rotation.set(lean,.17*bank-.065*glide,.13*glide);
    head.rotation.set(-lean*.74+.035*sin(t*.9+o.ph),-.085*bank,bank*.32-.11*glide);
    for(let i=0;i<2;i++){
      const side=i===0?-1:1,leg=legs[i],arm=arms[i];
      const out=max(0,side*glide);
      const recover=out*(.5-.5*side*cos(ph));
      const extension=out*(.73+.27*side*cos(ph));
      const spread=side*(.04+extension*(.36+.12*style));
      leg.hip.rotation.y=-spread;
      leg.hip.rotation.z=side*(.06+.28*extension);
      leg.ankle.rotation.y=spread;
      const back=-.7+extension*4.6+recover*1.35;
      const drop=14.2+pelvis.position.z-2.98-1.6*recover;
      placeBoot(leg,back,drop, .27*recover);
      const reach=.26+.56*(1-style)+.095*breath+.12*push;
      arm.shoulder.rotation.set(-.22-lean-.36*side*glide-.28*spinAmt,
        -side*reach*(1-.8*spinAmt),.1*glide);
      arm.elbow.rotation.x=-.26-.32*style-.17*max(0,side*glide)-.68*spinAmt;
      const emitter=i===0?o.leftEmitter:o.rightEmitter;
      if(emitter){
        // Use the blade transform itself so lifted feet leave no phantom marks.
        leg.ankle.localToWorld(blade.set(0,-1.15,-2.975));
        emitter.step(blade.x,blade.y,t,blade.z<.81&&spinAmt<.55,1-.34*out);
      }
    }
  };

  return p;
}

function wrapAngle(a) {
  let d = a % (PI * 2);
  if (d > PI) d -= PI * 2;
  if (d < -PI) d += PI * 2;
  return d;
}

/* Synchronous multi-skater steering, predictive collision avoidance & pond boundary solver */
export function stepSkaters(skaters, t, dt, pond) {
  const dtSim = Math.min(0.05, Math.max(0.001, dt));
  const maxRx = Math.max(10, pond.ax - 5.6);
  const maxRy = Math.max(8, pond.ay - 5.6);
  const minSep = 10.8;
  const avoidR = 22.0;

  const desired = skaters.map((p) => {
    const { sk } = p;
    const { o } = sk;
    const curAng = atan2((sk.y - o.cy) / o.ay, (sk.x - o.cx) / o.ax);
    const lookAng = curAng + 0.38 * o.dir;
    const wave = 1 + 0.07 * sin(lookAng * 2 + o.ph);
    const gx = o.cx + cos(lookAng) * o.ax * wave;
    const gy = o.cy + sin(lookAng) * o.ay * wave;
    let dx = gx - sk.x;
    let dy = gy - sk.y;
    const dl = Math.hypot(dx, dy) || 1;
    let dvx = (dx / dl) * sk.baseSpeed;
    let dvy = (dy / dl) * sk.baseSpeed;

    // Gentle rhythmic lateral skate-push S-curve weave
    const nx = -dvy / sk.baseSpeed;
    const ny = dvx / sk.baseSpeed;
    const sway = -cos(sk.stridePh) * 1.25;
    dvx += nx * sway;
    dvy += ny * sway;

    // Predictive time-to-closest-approach avoidance against all other skaters
    for (const other of skaters) {
      if (other === p) continue;
      const rx = sk.x - other.sk.x;
      const ry = sk.y - other.sk.y;
      const dist = Math.hypot(rx, ry) || 0.001;
      const rvx = dvx - other.sk.vx;
      const rvy = dvy - other.sk.vy;
      const rv2 = rvx * rvx + rvy * rvy;
      const tStar = rv2 > 0.01 ? Math.max(0, Math.min(1.25, -(rx * rvx + ry * rvy) / rv2)) : 0;
      const fx = rx + rvx * tStar;
      const fy = ry + rvy * tStar;
      const fDist = Math.hypot(fx, fy) || 0.001;

      if (fDist < avoidR) {
        const uRaw = (avoidR - fDist) / (avoidR - minSep);
        const u = Math.min(2.5, uRaw * uRaw);
        // Consistent right-hand passing bias (-ry, rx) prevents head-on symmetry deadlocks
        dvx += ((fx / fDist) * 0.74 + (-ry / dist) * 0.66) * sk.baseSpeed * u;
        dvy += ((fy / fDist) * 0.74 + (rx / dist) * 0.66) * sk.baseSpeed * u;
      }
      if (dist < 15.0) {
        const push = ((15.0 - dist) / 4.2) * sk.baseSpeed * 1.35;
        dvx += (rx / dist) * push;
        dvy += (ry / dist) * push;
      }
    }

    // Smooth inward steering near the oval pond snow berm
    const ex = (sk.x - pond.cx) / maxRx;
    const ey = (sk.y - pond.cy) / maxRy;
    const er = Math.hypot(ex, ey);
    if (er > 0.82) {
      const gxN = ex / (maxRx * maxRx);
      const gyN = ey / (maxRy * maxRy);
      const gLen = Math.hypot(gxN, gyN) || 1;
      const rimPush = ((er - 0.82) / 0.18) * sk.baseSpeed * 1.9;
      dvx -= (gxN / gLen) * rimPush;
      dvy -= (gyN / gLen) * rimPush;
    }

    const sp = Math.hypot(dvx, dvy) || 1;
    const clampedSp = Math.max(sk.baseSpeed * 0.45, Math.min(sk.baseSpeed * 1.32, sp));
    return [(dvx / sp) * clampedSp, (dvy / sp) * clampedSp];
  });

  const blendK = Math.min(1, dtSim * 5.2);
  skaters.forEach((p, i) => {
    const { sk } = p;
    sk.vx += (desired[i][0] - sk.vx) * blendK;
    sk.vy += (desired[i][1] - sk.vy) * blendK;
    sk.x += sk.vx * dtSim;
    sk.y += sk.vy * dtSim;
  });

  // Hard position separation & elliptical pond containment guarantee (zero overlap ever!)
  for (let iter = 0; iter < 3; iter++) {
    for (let i = 0; i < skaters.length; i++) {
      const a = skaters[i].sk;
      for (let j = i + 1; j < skaters.length; j++) {
        const b = skaters[j].sk;
        let dx = a.x - b.x;
        let dy = a.y - b.y;
        let d = Math.hypot(dx, dy);
        if (d < minSep) {
          if (d < 0.001) { dx = 1; dy = 0; d = 1; }
          const nx = dx / d;
          const ny = dy / d;
          const corr = (minSep - d) * 0.52;
          a.x += nx * corr; a.y += ny * corr;
          b.x -= nx * corr; b.y -= ny * corr;
          const rvn = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
          if (rvn < 0) {
            a.vx -= nx * rvn * 0.5; a.vy -= ny * rvn * 0.5;
            b.vx += nx * rvn * 0.5; b.vy += ny * rvn * 0.5;
          }
        }
      }
      const ex = (a.x - pond.cx) / maxRx;
      const ey = (a.y - pond.cy) / maxRy;
      const er = Math.hypot(ex, ey);
      if (er > 1.0) {
        a.x = pond.cx + (ex / er) * maxRx;
        a.y = pond.cy + (ey / er) * maxRy;
        const gxN = ex / (maxRx * maxRx);
        const gyN = ey / (maxRy * maxRy);
        const gLen = Math.hypot(gxN, gyN) || 1;
        const nx = gxN / gLen, ny = gyN / gLen;
        const vn = a.vx * nx + a.vy * ny;
        if (vn > 0) {
          a.vx -= nx * vn;
          a.vy -= ny * vn;
        }
      }
    }
  }

  for (const p of skaters) {
    const { sk } = p;
    if (Math.hypot(sk.vx, sk.vy) > 0.4) {
      const targetYaw = atan2(sk.vx, -sk.vy);
      const diff = wrapAngle(targetYaw - sk.yaw);
      sk.yaw = wrapAngle(sk.yaw + diff * Math.min(1, dtSim * 9.0));
      sk.turnBank = Math.max(-1.2, Math.min(1.2, diff * 4.5));
    } else {
      sk.turnBank = 0;
    }
    p.applySkatePose(t, dtSim);
  }
}

// Four-beat feline walk and diagonal canine trot.
export function makePet(mat,cat,index){
  const objId=allocObj({kind:cat?'cat':'dog',label:cat?'Village cat':'Village dog'});
  const fur=[MA.dog,MA.iron,MA.wood,MA.cream,MA.orange,MA.stone][(index+(cat?4:0))%6];
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  body.add(part(mat, objId, 1, (add) => {
    add(sph([0, 0, 6.4], 4.2, 14, [cat?.58:.78, 1.62, cat?.57:.76]), fur);
    add(sph([0, -2.2, 5.5], 3.2, 12, [cat?.62:.84, 1.35, cat?.46:.62]), MA.dogw);
    add(cyl([0, -5.2, 7.5], cat?2.45:3.1, cat?2.45:3.1, 1.3, 12, [PI / 2, 0, 0]), MA.redS);
    add(sph([0, -6.4, 6.1], 0.9, 8), MA.gold1);
  }));

  // Articulated pet Head & Neck group
  const neck = new THREE.Group();
  neck.position.set(0, -5.6, 8.2);
  neck.add(part(mat, objId, 1, (add) => {
    add(sph([0, -1.6, 1.4], 3.5, 14), fur);
    add(sph([0, cat?-4.3:-4.4, 0.3], cat?1.13:1.8, 10, [0.88, 1.25, 0.72]), MA.dogw);
    add(sph([0, cat?-5.25:-6.2, 0.7], cat?.5:.82, 8), MA.dark);
    for (const sx of [-1, 1]) {
      add(conebt([sx * 1.8, -0.8, 3.2], [sx * 2.3, -0.7, cat?6.8:6.6], 1.3, cat?.08:.35, 8), fur);
      add(sph([sx * 1.5, -4.4, 2.2], 0.55, 8), cat?MA.gold:MA.dark);
    }
  }));
  body.add(neck);

  // 4 Two-Joint pet Legs (Upper thigh/shoulder + Lower paw)
  const legs = [
    [-2.0, -4.0, 0],     // Front-Left
    [2.0, -4.0, PI],     // Front-Right
    [-2.0, 4.0, PI],     // Back-Left (diagonal pair with FR)
    [2.0, 4.0, 0],       // Back-Right (diagonal pair with FL)
  ].map(([x, y, phaseOff], idx) => {
    const upper = new THREE.Group();
    upper.position.set(x, y, 4.4);
    upper.add(part(mat, objId, 2 + idx, (add) => {
      add(sph([0, 0, 0], 1.15, 8), fur);
      add(conebt([0, 0, 0], [0, 0, -2.2], 1.15, 0.98, 8), fur);
    }));
    const paw = new THREE.Group();
    paw.position.set(0, 0, -2.2);
    paw.add(part(mat, objId, 2 + idx, (add) => {
      add(conebt([0, 0, 0], [0, 0, -2.1], 0.98, 0.85, 8), MA.dogw);
      add(sph([0, -0.3, -2.1], 0.95, 8, [0.95, 1.25, 0.65]), MA.dogw);
    }));
    upper.add(paw);
    body.add(upper);
    return { upper, paw, phaseOff:phaseOff+(cat&&y>0?PI/2:0), isFront: y < 0 };
  });

  const tail = new THREE.Group();
  tail.position.set(0, 6.4, 8.2);
  const tip=new THREE.Group();
  if(cat){
    tail.add(part(mat,objId,6,add=>add(conebt([0,0,0],[0,2,6],.94,.83,8),fur)));
    tip.position.set(0,2,6);
    tip.add(part(mat,objId,6,add=>{
      add(conebt([0,0,0],[0,-1,3],.84,.77,8),fur);
      add(conebt([0,-1,3],[0,-3.4,3.8],.77,.52,8),MA.dogw);
    }));
    tail.add(tip);
  }else tail.add(part(mat, objId, 6, (add) => add(conebt([0, 0, 0], [0, 2.8, 3.2], 1.45, 0.65, 8), fur)));
  body.add(tail);

  root.scale.setScalar((cat?.42:.58)+.028*(index%4));
  let blend = null;
  const dogPhase0 = 1.15+index*2.39;

  let dph = dogPhase0, sit=0;
  const tick = (t, mv, dt = 0.016, spdFrac = 1, seated=false) => {
    sit+=(Number(seated)-sit)*Math.min(1,dt*5);
    t+=dogPhase0;
    const targetBlend = mv ? 1 : 0;
    if (blend === null) blend = targetBlend;
    else blend += (targetBlend - blend) * Math.min(1, dt * 10);
    dph += dt * (cat?5.4:5.8) * (mv ? Math.max(0.45, Math.min(1.6, spdFrac)) : 1);
    const ph = dph;

    for (const l of legs) {
      const p = ph + l.phaseOff;
      const sp = sin(p);
      const cp = cos(p);
      // Swing forward (-X) with lifted knee/wrist bend during swing phase (cp > 0)
      l.upper.rotation.x = (-(cat?.42:.46) * sp) * blend+(l.isFront?.30:-1.22)*sit;
      const bendSign = l.isFront ? 1 : -0.7;
      l.paw.rotation.x = max(0, cp) * 0.59 * bendSign * blend+(l.isFront?0:1.75)*sit;
    }

    // Bounding quadruped spine pitch + bounce when trotting; curious snow-sniffing head bob when paused!
    body.position.z = -1.83*sit+Math.abs(sin(ph)) * (cat?.18:.28) * blend + sin(t * 2.4) * 0.12 * (1 - blend);
    body.rotation.x = -.35*sit + cos(ph) * 0.033 * blend;

    const sniff = max(0, sin(t * 1.5)) * (1 - blend);
    neck.rotation.x = .33*sit+(cat?.32:.93) * sniff + sin(ph * 2) * 0.05 * blend;
    neck.rotation.z = sin(t * 1.9) * 0.24 * (1 - blend) + sin(ph) * 0.06 * blend;
    neck.rotation.y = sin(t * 1.1) * 0.14 * (1 - blend);

    tail.rotation.z=cat?sin(t*2)*.37:sin(t*6)*(.51-.34*sit);
    tail.rotation.y=cat?.26*cos(t*2.4):0;
    tip.rotation.x=.42*sin(2.6*t);
    tip.rotation.z=.64*sin(t*2-.8);
    tail.rotation.x = 0.12 * sin(t * 3)-sit*(cat?.82:.35);
  };

  return { group: root, tick, objId };
}
