/* The third scene: a stone fireplace on Christmas Eve. It has its own renderer because an
 * interior needs different things from the valley: real materials, traced light, a lens. */
import * as THREE from 'three';
import { buildRoom, PLAN, noise, seeded, mix, tube, ball, rbox, lathe, place } from './fireside-geo.js';
import { clockAt } from './fireside-decor.js';
import * as SH from './fireside-shaders.js';
import CLOTH from './fireside-cloth.bin';
import LIGHTS from './fireside-light.bin';

const { sin, cos, PI, max, min, abs, hypot, sqrt, round, floor } = Math;
const ZOOM_OUT = 1.9; // the whole room, from behind the sofa
export const roomView = { yaw: 0, elev: 0, zoom: 1 / 0.6, panX: 0, panY: 0 }; // opens stepped back: the hearth at 60% size
const clamp = (v, a, b) => max(a, min(b, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const LEVEL = [
  { samples: 0, steps: 14, taps: 12, bloom: 4, tex: 512, dofDiv: 4 },
  { samples: 2, steps: 20, taps: 22, bloom: 5, tex: 512, dofDiv: 2 },
  { samples: 4, steps: 30, taps: 40, bloom: 6, tex: 1024, dofDiv: 2 },
  { samples: 4, steps: 44, taps: 64, bloom: 6, tex: 1024, dofDiv: 2 },
];
// surface, repeats per metre (or per unit of uv), bump, roughness, metal, sheen, wrap, flags
const MATS = {
  stone: ['stone', [1, 1], 1.5, 1.0, 0, 0, 0.12], wood: ['wood', [0.55, 3.4], 0.5, 1.0, 0, 0, 0.1], beam: ['wood', [0.6, 3.2], 1.0, 1.05, 0, 0, 0.1],
  pine: ['pine', [0.5, 1.35], 1.35, 1, 0, 0, 0.1], shade: ['linen', [2.4, 2.4], 0.5, 1, 0, 0.1, 0.6, 'WAX'],
  floor: ['wood', [0.55, 3.2], 0.35, 0.58, 0, 0, 0.05], table: ['wood', [0.8, 3], 0.4, 0.66, 0, 0, 0.05], bark: ['bark', [2, 2], 1.6, 1, 0, 0, 0.1], end: ['end', [1, 1], 0.9, 1, 0, 0, 0.1],
  char: ['char', [2.1, 3.2], 1.7, 0.85, 0, 0, 0.35, 'CHAR'], ember: ['char', [16, 16], 1.2, 1, 0, 0, 0.4, 'EMBER'], iron: ['plain', [6, 6], 0.25, 0.52, 0.85, 0, 0], plain: ['plain', [6, 6], 0.3, 0.95, 0, 0.05, 0.15],
  satin: ['plain', [3, 8], 0.12, 0.44, 0, 0.7, 0.2], knit: ['knit', [11, 5.4], 1.25, 1, 0, 0.8, 0.28, 'SWAY'], cable: ['cable', [6.5, 5.2], 1.7, 1, 0, 0.75, 0.28], fleece: ['fleece', [5, 5], 1.1, 1, 0, 0.9, 0.4, 'SWAY'],
  ceramic: ['plain', [3, 3], 0.03, 0.24, 0, 0, 0.15], gift: ['gift', [1, 1], 0.08, 1, 0, 0.1, 0.1], wax: ['plain', [4, 4], 0.08, 0.5, 0, 0, 0.6, 'WAX'], glow: ['plain', [1, 1], 0, 1, 0, 0, 0, 'GLOW'], linen: ['linen', [2.4, 2.4], 0.7, 1, 0, 0.45, 0.35],
  basket: ['linen', [1.2, 1.2], 1.6, 0.9, 0, 0, 0.15], star: ['plain', [2, 2], 0.1, 0.36, 0.55, 0, 0.3, 'STAR'], rug: ['rug', [1, 1], 1.1, 1, 0, 0.3, 0.25], leather: ['leather', [1, 1], 0.9, 1, 0, 0.12, 0.1], plaid: ['plaid', [1, 1], 0.7, 1, 0, 0.5, 0.3], page: ['page', [1, 1], 0.05, 1, 0, 0, 0.3],
};

function noiseVolume(n = 48) {
  const rs = seeded(991), data = new Uint8Array(n * n * n * 4), sum = [];
  for (let c = 0; c < 4; c++) {
    const lat = [4, 8, 16].map((k) => ({ k, v: Float32Array.from({ length: k * k * k }, () => rs()) })), f = new Float32Array(n * n * n);
    lat.forEach(({ k, v }, o) => {
      const amp = [1, 0.5, 0.26][o], ax = Array.from({ length: n }, (_, i) => { const p = (i / n) * k, a = Math.floor(p), t = p - a; return [a, (a + 1) % k, t * t * (3 - 2 * t)]; });
      let q = 0;
      for (let z = 0; z < n; z++) { const [z0, z1, w] = ax[z]; for (let y = 0; y < n; y++) { const [y0, y1, u] = ax[y], A = (z0 * k + y0) * k, Bb = (z0 * k + y1) * k, C = (z1 * k + y0) * k, D = (z1 * k + y1) * k;
        for (let x = 0; x < n; x++) { const [x0, x1, t] = ax[x]; f[q++] += amp * mix(mix(mix(v[A + x0], v[A + x1], t), mix(v[Bb + x0], v[Bb + x1], t), u), mix(mix(v[C + x0], v[C + x1], t), mix(v[D + x0], v[D + x1], t), u), w); } } }
    });
    let lo = 9, hi = -9; for (const v of f) { lo = min(lo, v); hi = max(hi, v); } sum.push([lo, hi]);
    for (let i = 0; i < f.length; i++) data[i * 4 + c] = ((f[i] - lo) / (hi - lo)) * 255;
  }
  const t = new THREE.Data3DTexture(data, n, n, n);
  t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true;
  return t;
}

/* one spray of needles, unit length along +z */
function sprigGeometry(n) {
  const p = [], nr = [], uv = [], x = [], rs = seeded(77);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, a = i * 2.39996, z = 0.04 + t * 0.9, l = (0.27 + rs() * 0.09) * (1 - 0.45 * t * t) * (0.55 + 0.45 * min(1, t * 5)), sw = 0.62 + 0.5 * t, d = [cos(a), sin(a)], q = [-d[1], d[0]], w = 0.0165, k = p.length / 3;
    const tip = [d[0] * l * cos(sw), d[1] * l * cos(sw) + 0.02, z + l * sin(sw)], mid = [d[0] * l * 0.45 * cos(sw), d[1] * l * 0.45 * cos(sw), z + l * 0.45 * sin(sw)];
    p.push(d[0] * 0.012, d[1] * 0.012, z, mid[0] + q[0] * w, mid[1] + q[1] * w, mid[2], mid[0] - q[0] * w, mid[1] - q[1] * w, mid[2], ...tip);
    const nn = [d[0] * 0.75, d[1] * 0.75 + 0.35, -0.3]; for (let j = 0; j < 4; j++) nr.push(...nn);
    uv.push(0.02, 0, 0.45, 0, 0.45, 0, 1, 0); x.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
  }
  const s = p.length / 3;
  for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const a = (i / 4) * PI * 2; p.push(cos(a) * 0.017 * (1 - j * 0.7), sin(a) * 0.017 * (1 - j * 0.7), j * 0.95); nr.push(cos(a), sin(a), 0); uv.push(-1, 0); }
  for (let i = 0; i < 4; i++) { const a = s + i, b = s + ((i + 1) % 4); x.push(a, b, a + 4, b, b + 4, a + 4); }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nr, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(x);
  return g;
}

export function createRoom(renderer, onReady) {
  const gl3 = THREE.GLSL3, inst = (a, n, norm = false) => new THREE.InstancedBufferAttribute(a, n, norm);
  const U = {
    uTime: { value: 0 }, uFire: { value: new THREE.Vector3(PLAN.fire.x, PLAN.fire.floor + 0.3, 0.3) }, uFireC: { value: new THREE.Vector3() }, uGlowC: { value: new THREE.Vector3() }, uSkyC: { value: new THREE.Vector3() }, uLampC: { value: new THREE.Vector3() },
    uShadow: { value: 1 }, uLean: { value: 0 }, uAmb: { value: 1 }, uScale: { value: new THREE.Vector4(1, 1, 1, 1) }, uWin: { value: new THREE.Vector4(PLAN.window.x0, PLAN.window.y0, PLAN.window.x1, PLAN.window.y1) },
    uZen: { value: new THREE.Vector3() }, uHorz: { value: new THREE.Vector3() }, uGround: { value: new THREE.Vector3() }, uMoonC: { value: new THREE.Vector3() }, uMoonD: { value: new THREE.Vector3(-0.345, 0.166, -1).normalize() },
    uPorch: { value: new THREE.Vector3(-3.0, 1.4, -4.6) }, uWarm: { value: new THREE.Vector3() }, uWind: { value: 1 }, uH: { value: 720 }, uStars: { value: 1 }, uAurora: { value: 0 }, uMoonOn: { value: 1 }, uShoot: { value: new THREE.Vector4() },
    uDrift: { value: new THREE.Vector2() }, uStoke: { value: 0 }, uDraft: { value: 0 }, uBase: { value: new THREE.Vector3(PLAN.fire.x, PLAN.fire.floor + 0.08, 0.29) },
  };
  const material = (vert, frag, extra = {}, opts = {}) => new THREE.ShaderMaterial({ glslVersion: gl3, vertexShader: vert, fragmentShader: frag, uniforms: { ...U, ...extra }, ...opts });
  const premul = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation };

  /* ---- materials painted once ---- */
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false;
  const flat = new THREE.Scene(); flat.add(quad); const eye = new THREE.Camera();
  const pass = (mat, target) => { quad.material = mat; renderer.setRenderTarget(target); renderer.render(flat, eye); };
  const painted = {}, toPaint = [], aniso = min(8, renderer.capabilities.getMaxAnisotropy());
  function paint(name, size) {
    if (painted[name]) return painted[name];
    const big = name === 'rug' || name === 'gift' || name === 'pine' ? 2 : 1, s = size * big;
    const t = new THREE.WebGLRenderTarget(s, s, { count: 2, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: aniso });
    const m = new THREE.ShaderMaterial({ glslVersion: gl3, vertexShader: SH.FS_VERT, fragmentShader: SH.surfaceFrag(SH.SURFACES[name]), depthTest: false, depthWrite: false });
    toPaint.push([m, t]);
    return (painted[name] = t);
  }

  /* ---- geometry and its traced light ---- */
  const bytes = CLOTH, cq = new Int16Array(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  const R = buildRoom(Float32Array.from(cq, (v) => v / 8192));
  const scene = new THREE.Scene(), lit = [], tN = noiseVolume();
  const root = new THREE.Group(); scene.add(root);
  let total = 0;
  const maxSize = renderer.capabilities.maxTextureSize >= 8192 ? 1024 : 512;
  for (const [name, b] of Object.entries(R.b)) {
    const [surf, rep, bump, rough, metal, sheen, wrap, flag] = MATS[name], g = new THREE.BufferGeometry(), t = paint(surf, maxSize);
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2)); g.setAttribute('aCol', new THREE.Float32BufferAttribute(b.c, 4)); g.setIndex(b.x);
    const m = material(SH.ROOM_VERT, SH.ROOM_FRAG, { tA: { value: t.textures[0] }, tB: { value: t.textures[1] }, uRep: { value: new THREE.Vector2(...rep) }, uMat: { value: new THREE.Vector4(bump, rough, metal, 0) }, uSheen: { value: sheen }, uWrap: { value: wrap } }, { defines: flag ? { [flag]: 1 } : {}, side: ['satin', 'page', 'cable', 'linen', 'shade'].includes(name) ? THREE.DoubleSide : THREE.FrontSide });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; root.add(mesh); lit.push({ g, at: total, n: b.count }); total += b.count;
    b.p = b.n = b.uv = b.c = b.x = null;
  }
  // foliage, berries, baubles, bulbs
  const placed = (name, geo, mat, list, dir, extra) => {
    const n = list.length, P = new Float32Array(n * 4), D = new Float32Array(n * 4), X = new Float32Array(n * 2);
    list.forEach((s, i) => { P.set([...s.pos, s.len ?? s.r], i * 4); D.set(dir(s, i), i * 4); X[i * 2 + 1] = extra?.(s) ?? 1; });
    geo.setAttribute('iP', inst(P, 4)); geo.setAttribute('iD', inst(D, 4)); geo.setAttribute('iB', inst(X, 2)); geo.instanceCount = n;
    const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; root.add(mesh); return { g: geo, n, X, mesh };
  };
  const ballGeo = (seg) => { const s = new THREE.SphereGeometry(1, seg, round(seg * 0.7)), g = new THREE.InstancedBufferGeometry(); g.setIndex(s.index); g.setAttribute('position', s.attributes.position); g.setAttribute('normal', s.attributes.normal); return g; };
  const needle = placed('needle', sprigGeometry(40), material(SH.NEEDLE_VERT, SH.NEEDLE_FRAG, {}, { side: THREE.DoubleSide }), R.inst.needle, (s) => [...s.dir, s.roll], (s) => s.tone);
  needle.at = total; total += needle.n;
  const berry = placed('berry', ballGeo(8), material(SH.BALL_VERT, SH.BALL_FRAG, { uKind: { value: 1 } }), R.inst.berry, (s) => [...s.tint, 0]); berry.at = total; total += berry.n;
  const bauble = placed('bauble', ballGeo(26), material(SH.BALL_VERT, SH.BALL_FRAG, { uKind: { value: 0 } }), R.inst.bauble, (s, i) => [...s.tint, i]); bauble.at = total; total += bauble.n;
  const bulb = placed('bulb', ballGeo(8), material(SH.BALL_VERT, SH.BALL_FRAG, { uKind: { value: 2 } }), R.inst.bulb, (s) => [1, 1, 1, s.group]);
  bulb.g.setAttribute('iA', inst(new Uint8Array(bulb.n * 4), 4, true));
  for (const o of [needle, berry, bauble]) lit.push({ ...o, inst: true });

  let ready = false;
  const setLight = (v, n) => {
    for (const o of lit) {
      const A = new Uint8Array(o.n * 4), Bb = new Uint8Array(o.n);
      for (let i = 0; i < o.n; i++) { const k = o.at + i; if (v) { for (let e = 0; e < 4; e++) A[i * 4 + e] = v[e * n + k]; Bb[i] = v[4 * n + k]; } else { A.set([215, 215, 120, 90], i * 4); Bb[i] = 60; } }
      if (o.inst) { o.g.setAttribute('iA', inst(A, 4, true)); for (let i = 0; i < o.n; i++) o.X[i * 2] = Bb[i] / 255; o.g.attributes.iB.needsUpdate = true; }
      else { o.g.setAttribute('aA', new THREE.BufferAttribute(A, 4, true)); o.g.setAttribute('aB', new THREE.BufferAttribute(Bb, 1, true)); }
    }
  };
  const scales = [0.1, 0.7, 12];
  const light = async () => {
    try {
      const head = new Float32Array(LIGHTS.buffer.slice(LIGHTS.byteOffset, LIGHTS.byteOffset + 16)), n = head[0];
      if (n !== total) throw new Error(`light is for ${n} points, the room has ${total}: run fireside-bake.mjs`);
      const raw = new Uint8Array(await new Response(new Blob([LIGHTS.subarray(16)]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
      for (let e = 0; e < 5; e++) { let p = 0; for (let i = 0; i < n; i++) raw[e * n + i] = p = (p + raw[e * n + i]) & 255; }
      scales.splice(0, 3, head[1], head[2], head[3]); setLight(raw, n);
    } catch (e) { console.warn('Fireside light:', e.message); setLight(null, 0); }
  };

  /* ---- candle flames, sparks, steam ---- */
  const billboard = (vert, frag, list, extra = {}) => {
    const s = new THREE.PlaneGeometry(2, 2), g = new THREE.InstancedBufferGeometry(); g.setIndex(s.index); g.setAttribute('position', s.attributes.position);
    g.setAttribute('iP', inst(new Float32Array(list.flatMap((c) => [...c.pos, c.s ?? 1])), 4)); g.instanceCount = list.length;
    const m = new THREE.Mesh(g, material(vert, frag, extra, premul)); m.frustumCulled = false; m.renderOrder = 6; scene.add(m); return m;
  };
  billboard(SH.CANDLE_VERT, SH.CANDLE_FRAG, R.inst.candle);
  billboard(SH.STEAM_VERT, SH.STEAM_FRAG, R.inst.steam, { tN: { value: tN } });
  const points = (n, vert, frag, seed) => { const rs = seeded(seed), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aF', new THREE.Float32BufferAttribute(Float32Array.from({ length: n * 4 }, () => rs()), 4)); const m = new THREE.Points(g, material(vert, frag, {}, premul)); m.frustumCulled = false; scene.add(m); return m; };
  points(46, SH.SPARK_VERT, SH.SPARK_FRAG, 5).renderOrder = 5;
  const flakes = points(7000, SH.FLAKE_VERT, SH.FLAKE_FRAG, 9); flakes.renderOrder = 1;

  outside(scene, material, U);

  /* ---- window panes ---- */
  {
    const { x0, x1, y0, y1 } = PLAN.window, w = x1 - x0, h = y1 - y0, p = [], uv = [], x = [];
    for (let s = 0; s < 2; s++) for (let c = 0; c < 2; c++) for (let r = 0; r < 3; r++) {
      const a = x0 + (s * w) / 2 + 0.05 + (c * (w / 2 - 0.1)) / 2, b = a + (w / 2 - 0.1) / 2, e = y0 + 0.06 + (r * (h - 0.11)) / 3, f = e + (h - 0.11) / 3, k = p.length / 3;
      p.push(a, e, -0.07, b, e, -0.07, b, f, -0.07, a, f, -0.07); uv.push(0, 0, 1, 0, 1, 1, 0, 1); x.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
    const g = new THREE.BufferGeometry(), n = p.length / 3; g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: n * 3 }, (_, i) => +(i % 3 === 2)), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(x);
    g.setAttribute('aCol', new THREE.Float32BufferAttribute(new Float32Array(n * 4).fill(1), 4)); g.setAttribute('aA', new THREE.Float32BufferAttribute(new Float32Array(n * 4).fill(0.3), 4)); g.setAttribute('aB', new THREE.Float32BufferAttribute(new Float32Array(n).fill(0.3), 1));
    const m = new THREE.Mesh(g, material(SH.ROOM_VERT, SH.GLASS_FRAG, {}, premul)); m.renderOrder = 3; m.frustumCulled = false; scene.add(m);
  }

  /* ---- the long-case clock tells the scene's hour and its pendulum swings ---- */
  const clock = (() => {
    const group = new THREE.Group(); group.applyMatrix4(clockAt()); scene.add(group);
    const piece = (parts, pos) => { const p = [], n = [], x = []; let k = 0; for (const [g, m] of parts) { const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(g.p.flat(), 3)); o.setIndex(g.x); if (m) o.applyMatrix4(m); o.computeVertexNormals(); p.push(...o.attributes.position.array); n.push(...o.attributes.normal.array); x.push(...g.x.map((i) => i + k)); k += g.p.length; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(x); return [g, pos]; };
    const add = ([g, pos], tint) => { const m = new THREE.Mesh(g, material(SH.CLOCK_VERT, SH.CLOCK_FRAG, { uTint: { value: new THREE.Vector3(...tint) } })); m.position.set(...pos); m.frustumCulled = false; group.add(m); return m; };
    const hand = (l, w) => piece([[tube([[0, -0.02, 0], [0, l * 0.6, 0], [0, l, 0]], (t) => w * (1.1 - 0.8 * t), 6)], [ball(w * 1.7, 8, [1, 1, 0.5])]], [0, 1.73, 0.127]);
    return { hour: add(hand(0.075, 0.0055), [0.03, 0.022, 0.018]), minute: add(hand(0.12, 0.004), [0.03, 0.022, 0.018]), swing: add(piece([[tube([[0, 0, 0], [0, -0.3, 0], [0, -0.62, 0]], 0.004, 6)], [ball(0.055, 18, [1, 1, 0.22]), place([0, -0.64, 0])]], [0, 1.4, 0.0]), [0.85, 0.58, 0.22]) };
  })();

  /* ---- the fire: a small volume of light, drawn after the room so logs hide it ---- */
  const FS = new THREE.Vector3(0.4, 0.4, 0.17), FC = new THREE.Vector3(PLAN.fire.x, PLAN.fire.floor + 0.085 + FS.y, 0.285);
  const fire = new THREE.Mesh(new THREE.BoxGeometry(FS.x * 2, FS.y * 2, FS.z * 2).translate(FC.x, FC.y, FC.z), material(SH.FIRE_VERT, SH.FIRE_FRAG, { tN: { value: tN }, tD: { value: null }, uRes: { value: new THREE.Vector2() }, uNF: { value: new THREE.Vector2() }, uC: { value: FC }, uS: { value: FS }, uGain: { value: 1 }, uSteps: { value: 30 }, uView: { value: new THREE.Matrix4() } }, { ...premul, depthTest: false, side: THREE.FrontSide }));
  fire.frustumCulled = false; const hot = new THREE.Scene(); hot.add(fire);

  /* ---- lens ---- */
  const cam = new THREE.PerspectiveCamera(34, 16 / 9, 0.25, 120);
  const fsm = (frag, uniforms) => new THREE.ShaderMaterial({ glslVersion: gl3, vertexShader: SH.FS_VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });
  const NF = { value: new THREE.Vector2(cam.near, cam.far) }, FOC = { value: 4.2 }, APER = { value: 0 }, TD = { value: null };
  const copy = fsm(SH.COPY, { tS: { value: null } }), down = fsm(SH.DOWN, { tS: { value: null }, uT: { value: new THREE.Vector2() }, uFirst: { value: 0 } });
  const up = fsm(SH.UP, { tS: { value: null }, uT: { value: new THREE.Vector2() }, uW: { value: 1 } }); Object.assign(up, { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation });
  const bokeh = fsm(SH.BOKEH, { tS: { value: null }, tD: TD, uNF: NF, uFocus: FOC, uAper: APER, uR: { value: new THREE.Vector2() }, uTaps: { value: 32 } });
  const final = fsm(SH.FINAL, { tS: { value: null }, tBl: { value: null }, tDf: { value: null }, uBloom: { value: 0.1 }, uExp: { value: 1 }, uCon: { value: 1 }, uTime: U.uTime, uBlurPx: { value: 0 }, uAsp: { value: 1.7 } });
  const relief = fsm(SH.RELIEF, { tC: { value: null }, tH: { value: null } });
  let W = 0, H = 0, lv = -1, main, comp, soft, chain = [];
  function resize(w, h, level) {
    const L = LEVEL[level];
    if (w === W && h === H && level === lv) return;
    W = w; H = h; lv = level;
    for (const t of [main, comp, soft, ...chain]) t?.dispose();
    const hf = { type: THREE.HalfFloatType, depthBuffer: false };
    main = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: L.samples, depthBuffer: true, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) });
    comp = new THREE.WebGLRenderTarget(w, h, hf); soft = new THREE.WebGLRenderTarget(Math.ceil(w / L.dofDiv), Math.ceil(h / L.dofDiv), hf);
    chain = Array.from({ length: L.bloom }, (_, i) => new THREE.WebGLRenderTarget(max(2, w >> (i + 1)), max(2, h >> (i + 1)), hf));
    needle.g.instanceCount = level ? needle.n : Math.ceil(needle.n * 0.6);
    cam.aspect = w / h; U.uH.value = h;
  }

  /* ---- state that answers clicks ---- */
  const fx = { stoke: 0, lights: true, candles: true, party: 0, lamp: 1 };
  const nap = { lean: 0, level: 1 };
  const spots = [
    ['fire', [PLAN.fire.x, 0.68, 0.45], 0.36, 'Log fire · Click to stoke it'], ['tree', [PLAN.tree.x, 1.0, PLAN.tree.z], 0.62, 'Christmas tree · Click to switch the lights'], ['tree', [PLAN.tree.x, 1.8, PLAN.tree.z], 0.34, 'Christmas tree · Click to switch the lights'],
    ['stockings', [PLAN.fire.x - 0.7, 1.24, 0.9], 0.27, 'Christmas stockings · Click to peek inside'], ['stockings', [PLAN.fire.x + 0.7, 1.24, 0.9], 0.27, 'Christmas stockings · Click to peek inside'], ['cookies', [-0.6, 0.52, 1.95], 0.27, 'Cocoa and cookies for Santa · Click to taste'],
    ['window', [-1.64, 1.65, 0], 0.72, 'Snowy window · Click for a flurry'], ['chair', [-1.6, 0.6, 1.62], 0.5, 'Armchair by the fire'], ['gifts', [2.2, 0.2, 1.3], 0.5, 'Presents · No peeking'], ['wreath', [PLAN.fire.x, 2.1, 0.47], 0.32, 'Fir wreath · Click to switch the lights'],
  ];
  spots.push(['clock', [PLAN.right - 0.2, 1.7, 1.75], 0.3, 'Grandfather clock'], ['nutcracker', [4.08, 0.5, 0.72], 0.4, 'Nutcracker on guard'], ['train', [2.72, 0.12, 2.04], 0.3, 'Wooden train'], ['sweets', [PLAN.left + 0.3, 1.05, 2.2], 0.32, 'Gingerbread house'], ['rocker', [2.95, 0.65, 3.2], 0.42, 'Rocking chair'], ['door', [3.63, 1.4, 0.1], 0.36, 'Cabin door']);
  const ray = new THREE.Raycaster(), hit = new THREE.Vector3(), sphere = new THREE.Sphere();
  function pick(nx, ny) {
    ray.setFromCamera(new THREE.Vector2(nx, ny), cam); let best = null, d = 1e9;
    for (const s of spots) { sphere.set(hit.set(...s[1]).clone(), s[2]); const h = ray.ray.intersectSphere(sphere, new THREE.Vector3()); if (h) { const e = h.distanceTo(cam.position); if (e < d) { d = e; best = s; } } }
    return best && { name: best[0], label: best[3] };
  }

  const V = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
  function camera(S, t, amp) {
    S.yawU = clamp(S.yawU, -0.52, 0.42); S.elevU = clamp(S.elevU, -0.09, 0.3);
    const rad = PI / 180, spd = S.autoSpeed / 100, asp = cam.aspect, tall = smooth(1.25, 0.6, asp), out = mix(ZOOM_OUT, 1.68, tall); S.zoom = clamp(S.zoom, 0.42, out);
    const yaw = clamp(S.yawU + S.rotation * rad, -0.56, 0.46) + amp * 0.045 * sin(t * 0.075 * spd), el = clamp(0.072 + S.elevU + S.tilt * rad, -0.06, 0.46) + amp * 0.008 * sin(t * 0.055 * spd + 1);
    const m = S.magnification / 100, z = clamp(S.zoom * m ** (m > 1 ? -1.56 : -0.19), 0.36, out), dist = 4.45 * z;
    // wide screens see the whole hearth; tall ones keep the window's edge and the fire
    const need = max(mix(5.95, 2.8, tall), min(8, 3.2 * asp) * (1 - tall)), fovH = 2 * Math.atan(need / 2 / 4.75), fov = clamp((2 * Math.atan(Math.tan(fovH / 2) / asp)) / rad, 24, 64); cam.fov = fov;
    const near = smooth(1, 0.5, z), far = smooth(1, ZOOM_OUT, z), tx = mix(mix(0.0, -0.1, tall), PLAN.fire.x, near * 0.8) + S.horizontal * 0.006, ty = mix(mix(mix(1.1, 1.3, tall), 0.95, near), 1.4, far) + S.vertical * 0.005;
    cam.position.set(tx + sin(yaw) * cos(el) * dist, ty + sin(el + 0.05 * far) * dist, 0.3 + cos(yaw) * cos(el) * dist);
    cam.position.x = clamp(cam.position.x, PLAN.left + 0.7, PLAN.right - 0.7);
    cam.position.y = clamp(cam.position.y, mix(0.5, 1.2, smooth(2.6, 3.8, cam.position.z)), 2.62); cam.lookAt(tx, ty, 0.3); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
    FOC.value = max(0.9, cam.position.distanceTo(hit.set(PLAN.fire.x * 0.6, 0.95, 0.75)));
  }

  function draw(S, t, dt, sky, amp) {
    if (!ready) return false;
    const { day, dusk, dawn } = sky, tw = max(dusk, dawn), L = LEVEL[lv];
    U.uTime.value = t % 3600;
    // the fire breathes: slow swells, a soft flutter
    fx.stoke = max(0, fx.stoke - dt * 0.32); fx.party = max(0, fx.party - dt); fx.lamp += ((fx.lights ? 1 : 0) - fx.lamp) * min(1, dt * 5);
    const k = 1 + 0.08 * sin(t * 0.8) * sin(t * 0.31 + 1) + 0.05 * sin(t * 1.9 + sin(t * 0.8) * 2) + 0.022 * sin(t * 4.3 + sin(t * 1.3));
    nap.level += (k - nap.level) * min(1, dt * 7); nap.lean += (sin(t * 0.95) * 0.5 + sin(t * 2.1 + 1.3) * 0.28 + sin(t * 3.7) * 0.12 - nap.lean) * min(1, dt * 5);
    const f = nap.level * (1 + fx.stoke * 0.4) * (S.winLight / 100), spill = S.poolLight / 95, amb = S.ambLight / 82, warm = S.lampLight / 100;
    U.uFireC.value.set(1, 0.43, 0.13).multiplyScalar(2.3 * f * spill); U.uGlowC.value.set(1, 0.41, 0.125).multiplyScalar(2.5 * f * spill); U.uAmb.value = amb; U.uLean.value = clamp(nap.lean, -1, 1); U.uShadow.value = clamp(S.shadows / 105, 0, 1);
    U.uFire.value.set(PLAN.fire.x + nap.lean * 0.03, PLAN.fire.floor + 0.3 + 0.03 * (nap.level - 1) * 4, 0.33);
    const tk = fx.party > 0 ? 1 + 0.6 * sin(t * 9) * min(1, fx.party) : 1; U.uLampC.value.set(1, 0.57, 0.24).multiplyScalar(warm * mix(0.06, 1, fx.lamp) * tk);
    U.uScale.value.set(scales[0], scales[1], scales[2] * 0.115 * spill, 1);
    // outside
    const gain = S.skyLight / 88, key = S.keyLight / 88, set = (u, c, g = 1) => u.value.set(...c).multiplyScalar(g), gold = tw * (1 - 0.35 * day);
    let zen = V([0.013, 0.03, 0.085], [0.2, 0.36, 0.68], day), hor = V([0.045, 0.085, 0.19], [0.78, 0.87, 1.0], day), gnd = V([0.02, 0.035, 0.08], [0.5, 0.58, 0.72], day), mc = V([0.3, 0.4, 0.62], [1.0, 0.93, 0.8], day);
    zen = V(zen, [0.16, 0.16, 0.38], gold * 0.85); hor = V(hor, [1.1, 0.5, 0.27], gold * 0.95); gnd = V(gnd, [0.2, 0.14, 0.24], gold * 0.6); mc = V(mc, [1.0, 0.45, 0.25], gold * 0.6);
    set(U.uZen, zen, gain); set(U.uHorz, hor, gain); set(U.uGround, gnd, gain); set(U.uMoonC, mc, key * mix(1, 0.75, day));
    set(U.uSkyC, V(V([0.13, 0.21, 0.43], [0.95, 1.05, 1.25], day), [0.62, 0.34, 0.4], gold * 0.7), (0.6 * gain + 0.4 * key) * mix(1.5, 2.1, day)); set(U.uWarm, [1, 0.5, 0.18], warm * mix(1, 0.35, day));
    U.uStars.value = 1 - smooth(0.05, 0.4, max(day, tw * 0.6)); U.uAurora.value = S.aurora ? U.uStars.value * 0.7 : 0; U.uMoonOn.value = 1 - smooth(0.3, 0.75, day); U.uWind.value = S.wind / 100;
    fx.gust = max(0, (fx.gust ?? 0) - dt); const g = sin(min(1, fx.gust / 3.5) * PI) * 2.4; U.uDrift.value.x += dt * (0.1 + 0.3 * sin(t * 0.13) + g) * (S.wind / 100); U.uDraft.value = (0.5 * sin(t * 0.31) + g * 0.5) * (S.wind / 100);
    flakes.geometry.setDrawRange(0, round(min(7000, (S.snow + fx.gust * 120) * 14)));
    const every = S.events > 0 ? 240 / S.events : 1e9, ph = t % every; U.uShoot.value.set(-0.2 - ph * 0.32, 0.235 - ph * 0.13 + 0.03 * sin(Math.floor(t / every) * 3), 0, ph < 0.9 ? sin((ph / 0.9) * PI) * U.uStars.value : 0); U.uStoke.value = fx.stoke;

    camera(S, t, amp);
    const hh = S.hour % 12; clock.hour.rotation.z = (-hh / 12) * PI * 2; clock.minute.rotation.z = -(hh % 1) * PI * 2; clock.swing.rotation.z = 0.075 * sin(t * PI);
    renderer.setRenderTarget(main); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, cam);
    copy.uniforms.tS.value = main.texture; pass(copy, comp);
    const u = fire.material.uniforms; u.tD.value = main.depthTexture; u.uRes.value.set(W, H); u.uNF.value.set(cam.near, cam.far); u.uSteps.value = L.steps; u.uGain.value = f * 0.62; u.uView.value.copy(cam.matrixWorldInverse);
    renderer.setRenderTarget(comp); renderer.render(hot, cam);
    // bloom
    if (S.glow > 0) {
      let src = comp; chain.forEach((c, i) => { down.uniforms.tS.value = src.texture; down.uniforms.uT.value.set(1 / src.width, 1 / src.height); down.uniforms.uFirst.value = i ? 0 : 1; pass(down, c); src = c; });
      for (let i = chain.length - 1; i > 0; i--) { up.uniforms.tS.value = chain[i].texture; up.uniforms.uT.value.set(1 / chain[i].width, 1 / chain[i].height); up.uniforms.uW.value = 0.92; pass(up, chain[i - 1]); }
    }
    const dof = S.dof / 100, rpx = 0.0145 * H; TD.value = main.depthTexture; APER.value = 4.4 * dof;
    if (dof > 0) { bokeh.uniforms.tS.value = comp.texture; bokeh.uniforms.uR.value.set(rpx / W, rpx / H); bokeh.uniforms.uTaps.value = L.taps; pass(bokeh, soft); }
    const q = final.uniforms; q.tS.value = comp.texture; q.tBl.value = chain[0].texture; q.tDf.value = soft.texture; q.uBloom.value = (S.glow / 82) * 0.075; q.uExp.value = S.exposure / 92; q.uCon.value = 1 + (S.contrast - 108) / 160; q.uBlurPx.value = dof > 0 ? rpx : 0; q.uAsp.value = W / H;
    pass(final, null);
    return true;
  }

  function react(name) {
    if (name === 'fire') { fx.stoke = 1; return 'The logs crackle and a shower of sparks goes up.'; }
    if (name === 'tree' || name === 'wreath') { fx.lights = !fx.lights; return fx.lights ? 'The fairy lights and candles glow again.' : 'Lights low, just the fire tonight.'; }
    if (name === 'stockings') { fx.party = 2; return 'Candy canes! Santa has already been here.'; }
    if (name === 'cookies') return 'Warm cocoa, and cookies saved for Santa.';
    if (name === 'gifts') { fx.party = 2; return 'Not before Christmas morning!'; }
    if (name === 'clock') return 'Tick, tock. Christmas is nearly here.';
    if (name === 'nutcracker') return 'Standing guard over the presents.';
    if (name === 'train') return 'All aboard for the North Pole!';
    if (name === 'sweets') return 'Freshly iced, and far too pretty to eat.';
    if (name === 'rocker') return 'A warm blanket and a good book.';
    if (name === 'door') return 'Shut tight against the cold.';
    if (name === 'chair') return 'The best seat in the house.';
    fx.gust = 3.5; return 'The wind whirls the snow past the window.';
  }
  // The driver compiles every shader side by side while the page stays responsive
  (async () => {
    const compile = (list, target) => { const s = new THREE.Scene(); for (const m of list) s.add(new THREE.Mesh(quad.geometry, m)); renderer.setRenderTarget(target); const done = renderer.compileAsync(s, eye); renderer.setRenderTarget(null); return done; };
    const hdr = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
    renderer.setRenderTarget(hdr); const jobs = [renderer.compileAsync(scene, cam), renderer.compileAsync(hot, cam)];
    jobs.push(compile([copy, down, up, bokeh], hdr), compile([relief, ...toPaint.map((q) => q[0])], hdr), compile([final], null), light());
    await Promise.all(jobs); hdr.dispose();
    let sheet; const pause = () => new Promise((r) => setTimeout(r, 12));
    for (const [m, t] of toPaint.sort((a, b) => a[1].width - b[1].width)) {
      if (sheet?.width !== t.width) { sheet?.dispose(); sheet = new THREE.WebGLRenderTarget(t.width, t.width, { count: 2, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); Object.assign(sheet.textures[1], { type: THREE.FloatType, format: THREE.RedFormat }); relief.uniforms.tC.value = sheet.textures[0]; relief.uniforms.tH.value = sheet.textures[1]; }
      pass(m, sheet); pass(relief, t); m.dispose(); renderer.setRenderTarget(null); await pause();
    }
    sheet.dispose(); relief.dispose();
    renderer.setRenderTarget(null); ready = true; onReady?.();
  })();
  return { isRoom: true, root, cam, resize, draw, pick, react, fx, scene, get ready() { return ready; } };
}

/* ---------------- the garden under snow ---------------- */
function outside(scene, material, U) {
  /* A fir under fresh snow, unit height: drooping boughs, sprays of needles, a pillow of snow on each */
  const tree = (seed, boughs, sprays, needles) => {
    const rs = seeded(seed), p = [], n = [], m = [], sh = [], x = [], v = (P, N, k, q) => { p.push(...P); n.push(...N); m.push(k); sh.push(q); return m.length - 1; }, unit = (q) => { const l = hypot(...q) || 1; return q.map((c) => c / l); };
    for (let i = 0; i < 5; i++) { const a = (i / 5) * PI * 2, b = ((i + 1) / 5) * PI * 2, k = m.length; for (const [e, y, r] of [[a, -0.03, 0.02], [b, -0.03, 0.02], [a, 0.97, 0.002], [b, 0.97, 0.002]]) v([cos(e) * r, y, sin(e) * r], [cos(e), 0, sin(e)], 1, 0.5); x.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    for (let i = 0; i < boughs; i++) {
      const t = ((i + 0.5) / boughs) ** 1.25, y = 0.07 + t * 0.9, a = i * 2.39996 + (rs() - 0.5) * 0.5, L = (0.255 * (1 - t) ** 0.82 + 0.012) * (0.78 + rs() * 0.4), droop = mix(0.62, 0.05, t) * (0.8 + rs() * 0.4), d = [cos(a), sin(a)], w0 = L * mix(0.3, 0.42, t);
      const at = (u, w = 0, h = 0) => [d[0] * L * u - d[1] * w, y + L * (0.12 * u - droop * u * u + 0.16 * u ** 4) + h - abs(w) * 0.35, d[1] * L * u + d[0] * w];
      const c = max(3, round(sprays * (0.5 + 0.5 * (1 - t))));
      for (let j = 0; j < c; j++) {
        const u = mix(0.18, 0.98, (j + rs() * 0.6) / c), s = j % 2 ? 1 : -1, spread = mix(1.1, 0.2, u * u), o = at(u), l = L * mix(0.4, 0.26, u) + 0.012, g = [cos(a + s * spread), -0.25 - rs() * 0.4 - droop * u, sin(a + s * spread)], q = unit([-g[2], 0, g[0]]);
        for (let e = 0; e < needles; e++) { const f = (e + 0.5) / needles, r = e % 2 ? 1 : -1, nl = l * 0.34 * (1.1 - 0.6 * f), b0 = o.map((c0, z) => c0 + g[z] * l * f), tip = b0.map((c0, z) => c0 + (g[z] * 0.75 + q[z] * r * 0.75) * nl - (z === 1 ? nl * 0.3 * rs() : 0)), w = l * 0.03, N = unit([q[0] * r * 0.5, 0.8, q[2] * r * 0.5]), tone = mix(0.25, 1, u) * (0.6 + 0.4 * f); const k = v(b0.map((c0, z) => c0 - g[z] * w), N, 0, tone * 0.5); v(b0.map((c0, z) => c0 + g[z] * w), N, 0, tone * 0.5); v(tip, N, 0, tone); x.push(k, k + 1, k + 2); }
      }
      const A = 6, Bn = 4, k = m.length, off = rs() * 40, load = 0.75 + rs() * 0.5; // snow
      for (let j = 0; j <= A; j++) for (let e = 0; e <= Bn; e++) { const u = mix(0.12, 1.02, j / A), z = e / Bn * 2 - 1, wid = w0 * sin(min(1, u * 1.5) * PI * 0.5) * sqrt(max(0, 1.03 - u)) * (0.85 + 0.9 * (noise(u * 6 + off, z * 2, 1) + 0.1)), hh = L * 0.085 * load * (1 - z * z) * sqrt(max(0.05, 1.03 - u)) * (1 + 1.3 * noise(u * 8 + off, z * 3, 7)); v(at(u, z * wid, hh + 0.002), unit([d[0] * 0.2 - d[1] * z * 0.7, 1, d[1] * 0.2 + d[0] * z * 0.7]), 2, 0.55 + 0.6 * (1 - z * z)); }
      for (let j = 0; j < A; j++) for (let e = 0; e < Bn; e++) { const q = k + j * (Bn + 1) + e; x.push(q, q + 1, q + Bn + 1, q + 1, q + Bn + 2, q + Bn + 1); }
    }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aMat', new THREE.Float32BufferAttribute(m, 1)); g.setAttribute('aShade', new THREE.Float32BufferAttribute(sh, 1)); g.setIndex(x); return g;
  };
  const rs = seeded(808), lie = (x, z) => 0.2 + 0.05 * -z + 0.5 * noise(x * 0.22, z * 0.22, 3) + 0.14 * noise(x * 0.9, z * 0.9, 5) + 0.6 * smooth(-8, -26, z);
  const grow = (geo, list) => {
    geo.setAttribute('iT', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((q) => [q[0], lie(q[0], q[1]) - 0.05, q[1], q[2]])), 4)); geo.setAttribute('iR', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(() => [rs() * 6.3, 0.9 + rs() * 0.3])), 2)); geo.instanceCount = list.length;
    const m = new THREE.Mesh(geo, material(SH.OUT_VERT, SH.OUT_FRAG, {}, { defines: { INST: 1 }, side: THREE.DoubleSide })); m.frustumCulled = false; scene.add(m);
  };
  grow(tree(31, 150, 13, 16), [[-3.0, -4.6, 1.75], [-10.7, -12.4, 6.6], [-3.2, -13.6, 6.4], [-12.4, -11.6, 7.4], [2.2, -11, 6.6], [-0.6, -16.5, 7.6], [6.5, -12, 7.4]]);
  grow(tree(57, 130, 12, 14), [[-13.4, -15.8, 8.6], [-4.4, -18, 8], [-16.6, -14, 8], [4.4, -16, 8.4], [-20, -13, 8], [10, -14, 8]]);
  const far = []; while (far.length < 150) { const z = -16 - rs() * 26, x = -4 + (rs() - 0.5) * 62; const a = x / (4.75 - z); if ((a > -0.47 && a < -0.235) && rs() < 0.93) continue; far.push([x, z, 5 + rs() * 5]); }
  grow(tree(83, 60, 5, 7), far);

  const p = [], n = [], mt = [], sh = [], x = [], quadAt = (P, m, s = 1) => { const k = p.length / 3, a = P[0], b = P[1], c = P[2], u = b.map((v, i) => v - a[i]), v = c.map((w, i) => w - a[i]), q = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = hypot(...q) || 1; for (const o of P) { p.push(...o); n.push(q[0] / l, q[1] / l, q[2] / l); mt.push(m); sh.push(s); } x.push(k, k + 1, k + 2); if (P.length > 3) x.push(k, k + 2, k + 3); };
  const nx = 90, nz = 70; // drifts
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const z = -0.35 - 46 * (j / nz) ** 1.7, X = -4 + (i / nx - 0.5) * (16 - z * 1.7), e = 0.15; p.push(X, lie(X, z), z); const a = (lie(X - e, z) - lie(X + e, z)) / (2 * e), b = (lie(X, z - e) - lie(X, z + e)) / (2 * e), l = hypot(a, 1, b); n.push(a / l, 1 / l, b / l); mt.push(2); sh.push(0.75 + 0.5 * noise(X * 0.8, z * 0.8, 9)); }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * (nx + 1) + i; x.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); }
  // fairy lights on the little fir
  const bulb = (c, r) => { const s = new THREE.IcosahedronGeometry(r, 1), a = s.attributes.position.array; for (let i = 0; i < a.length; i += 9) quadAt([0, 3, 6].map((e) => [a[i + e] + c[0], a[i + e + 1] + c[1], a[i + e + 2] + c[2]]), 9); };
  const ty = lie(-3.0, -4.6); for (let i = 0; i < 46; i++) { const t = i / 46, r = 0.5 * (1 - t) ** 0.9 + 0.03, a = i * 0.83; bulb([-3.0 + cos(a) * r, ty + 0.2 + t * 1.45, -4.6 + sin(a) * r], 0.016); }
  bulb([-3.0, ty + 1.76, -4.6], 0.028);
  // a cabin across the clearing, small enough that its roof shows below the top of the window
  const first = p.length, small = 0.45, cx = -3.4, cz = -11.5, cy = lie(cx, cz) - 0.1, w = 1.7, d = 1.4, h = 1.5, r = 1.25;
  quadAt([[cx - w, cy, cz + d], [cx + w, cy, cz + d], [cx + w, cy + h, cz + d], [cx - w, cy + h, cz + d]], 3); quadAt([[cx + w, cy, cz + d], [cx + w, cy, cz - d], [cx + w, cy + h, cz - d], [cx + w, cy + h, cz + d]], 3);
  quadAt([[cx + w, cy + h, cz + d], [cx + w, cy + h, cz - d], [cx + w, cy + h + r, cz]], 3); const o = 0.25; quadAt([[cx - w - o, cy + h - 0.12, cz + d + o], [cx + w + o, cy + h - 0.12, cz + d + o], [cx + w + o, cy + h + r + 0.14, cz], [cx - w - o, cy + h + r + 0.14, cz]], 2, 2.2); quadAt([[cx - w - o, cy + h - 0.3, cz + d + o], [cx + w + o, cy + h - 0.3, cz + d + o], [cx + w + o, cy + h - 0.12, cz + d + o], [cx - w - o, cy + h - 0.12, cz + d + o]], 2, 1);
  const flat = (a, b, e, t, m, z) => quadAt([[cx + a, cy + b, cz + d + z], [cx + a + e, cy + b, cz + d + z], [cx + a + e, cy + b + t, cz + d + z], [cx + a, cy + b + t, cz + d + z]], m);
  flat(0, 0.05, 0.42, 1.05, 3, 0.02);
  for (const a of [-1.15, 0.75]) { flat(a - 0.05, 0.5, 0.6, 0.65, 1, 0.02); for (let k = 0; k < 6; k++) flat(a + (k % 2) * 0.265, 0.55 + floor(k / 2) * 0.19, 0.235, 0.165, 9, 0.04); }
  for (let i = first; i < p.length; i += 3) { p[i] = cx + (p[i] - cx) * small; p[i + 1] = cy + (p[i + 1] - cy) * small; p[i + 2] = cz + (p[i + 2] - cz) * small; }
  // snow banked against the panes and on the sill outside
  const W = PLAN.window, ww = W.x1 - W.x0, sill = (x0, x1, y, hh, z0, z1, seed) => { const N = 26, k = p.length / 3, prof = [[z0, 0], [z0, 0.75], [mix(z0, z1, 0.35), 1], [mix(z0, z1, 0.8), 0.7], [z1, 0]]; for (let j = 0; j < 5; j++) for (let i = 0; i <= N; i++) { const u = i / N, c = 0.5 + 0.6 * (abs(u * 2 - 1) ** 2.2) + 0.55 * noise(u * 5 + seed, 1, seed); p.push(mix(x0, x1, u), y + hh * max(0.05, c) * prof[j][1], prof[j][0]); n.push(0, j ? 0.9 : 0.4, j ? 0.2 : 0.9); mt.push(2); sh.push(1.1); } for (let j = 0; j < 4; j++) for (let i = 0; i < N; i++) { const a = k + j * (N + 1) + i; x.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1); } };
  sill(W.x0, W.x1, W.y0 + 0.055, 0.075, -0.082, -0.3, 3);
  for (let s = 0; s < 2; s++) for (let c = 0; c < 2; c++) for (const f of [1 / 3, 2 / 3]) { const a = W.x0 + (s * ww) / 2 + 0.05 + (c * (ww / 2 - 0.1)) / 2; sill(a, a + (ww / 2 - 0.1) / 2, W.y0 + 0.04 + (W.y1 - W.y0 - 0.03) * f, 0.026, -0.083, -0.1, s * 7 + c * 3 + f * 9); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aMat', new THREE.Float32BufferAttribute(mt, 1)); g.setAttribute('aShade', new THREE.Float32BufferAttribute(sh, 1)); g.setIndex(x);
  const land = new THREE.Mesh(g, material(SH.OUT_VERT, SH.OUT_FRAG, {}, { side: THREE.DoubleSide })); land.frustumCulled = false; scene.add(land);
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(220, 90).translate(-4, 18, -58), material(SH.SKY_VERT, SH.SKY_FRAG, {}, { depthWrite: false })); sky.renderOrder = -5; sky.frustumCulled = false; scene.add(sky);
}
