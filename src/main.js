import './fonts.js';
import { MA } from './models.js';
import { airLight } from './air.js';
import { depthBlur } from './dof.js';
import { createRoom, roomView } from './fireside.js';
import { buildCamp, campView, campHeight, campPrintBox } from './camp.js';
import { levels, levelIndex, Governor, lightGrid } from './quality.js';
import { HALO } from './render.js';
import { carols } from './carols.js';
import { counts, countFor } from './street.js';
import * as THREE from 'three';
import { rampTexture, ID2INFO, unpackObj, DEG, sstep } from './core.js';
import {
  sceneMaterial,
  idMaterial,
  shadowMaterial,
  POST_FRAG,
  POST_VERT,
} from './render.js';
import { buildWorld, terrainZ } from './world.js';

const qs = new URLSearchParams(location.search);
// Lively can forward keyboard and mouse events from unrelated desktop work.
const desktop = document.body.hasAttribute('data-wallpaper');
const governor = new Governor();
const SCENES = ['village', 'camp', 'fireside'];
function sceneIndex(v) {
  const i = SCENES.indexOf(v);
  return i >= 0 ? i : Math.min(2, Math.max(0, Math.round(Number(v)) || 0));
}
let battery = false;
const S = {
  scene: sceneIndex(qs.get('scene')),
  campDog: (qs.get('campDog') ?? qs.get('dogs')) === '0' ? 0 : 1,
  squirrels: Math.min(
    3,
    Math.max(0, Math.round(Number(qs.get('squirrels') ?? 3) || 0)),
  ),
  campers: Math.min(
    9,
    Math.max(0, Math.round(Number(qs.get('campers') ?? 6) || 0)),
  ),
  quality: levelIndex(qs.get('quality') ?? 2),
  adaptive: qs.get('adaptive') === '1',
  batterySaver: qs.get('batterySaver') !== '0',
  ...Object.fromEntries(
    Object.keys(counts).map((key) => [key, countFor(key, qs.get(key))]),
  ),
  events: Math.max(0, Math.min(8, Number(qs.get('events') ?? 2))),
  px: Math.max(0, Math.min(6, Math.round(Number(qs.get('px') ?? 1) || 0))),
  rotation: 0,
  tilt: 0,
  magnification: 100,
  horizontal: 0,
  vertical: 0, // 0 = Auto pixel scale, 1 = Crisp 1x, 2..6 = Retro Pixel scale
  snow: +(qs.get('snow') ?? 220),
  hour: +(qs.get('hour') ?? 22),
  realTime: qs.get('realtime') === '1',
  cycle: qs.get('cycle') === '1',
  aurora: qs.get('aurora') !== '0',
  auto: qs.get('auto') !== '0',
  autoSpeed: 100,
  music: qs.get('music') === '1',
  volume: +(qs.get('volume') ?? 32),
  sound: qs.get('sound') === '1',
  wind: +(qs.get('wind') ?? 100),
  zoom: +(qs.get('zoom') ?? 1),
  fps: Math.max(15, Math.min(60, Number(qs.get('fps')) || 60)),
  exposure: +(qs.get('exposure') ?? 92),
  contrast: +(qs.get('contrast') ?? 108),
  keyLight: +(qs.get('key') ?? 88),
  ambLight: +(qs.get('amb') ?? 82),
  shadows: +(qs.get('shadows') ?? 105),
  winLight: +(qs.get('windows') ?? 100),
  lampLight: +(qs.get('lamps') ?? 100),
  poolLight: +(qs.get('pools') ?? 95),
  glow: +(qs.get('glow') ?? 82),
  dof: Math.min(100, Math.max(0, +(qs.get('dof') ?? 40) || 0)),
  snowCover: Math.min(200, Math.max(0, +(qs.get('cover') ?? 100) || 0)),
  skyLight: +(qs.get('sky') ?? 88),
  ui: !desktop && qs.get('ui') !== '0',
  uiOpen: !desktop && qs.get('ui') !== '0' && qs.get('panel') !== '0',
  yawU: +(qs.get('yaw') ?? 0),
  elevU: +(qs.get('elev') ?? 0),
  panX: +(qs.get('panx') ?? 0),
  panY: +(qs.get('pany') ?? 0),
  lastInt: -100,
};

const camTarget = {
  yaw: S.yawU,
  elev: S.elevU,
  zoom: S.zoom,
  panX: S.panX,
  panY: S.panY,
  active: false,
};
const VIEWS = {
  village: {
    label: 'Town Vista',
    yaw: 0.085,
    elev: -0.07,
    zoom: 0.54,
    panX: 26,
    panY: 6,
  },
  market: {
    label: 'Market & Pond',
    yaw: 0.36,
    elev: -0.06,
    zoom: 0.385,
    panX: 36,
    panY: -4,
  },
  rink: {
    label: 'Pond & Mill',
    yaw: 0.41,
    elev: -0.021,
    zoom: 0.31,
    panX: -50,
    panY: 20,
  },
  alley: {
    label: 'Rathaus & Tree',
    yaw: -0.38,
    elev: 0.03,
    zoom: 0.42,
    panX: 112,
    panY: 16,
  },
  gate: {
    label: 'Bridge & Tower',
    yaw: 0.16,
    elev: -0.11,
    zoom: 0.38,
    panX: 18,
    panY: -186,
  },
  church: {
    label: 'Church Terrace',
    yaw: -0.26,
    elev: -0.1,
    zoom: 0.46,
    panX: 64,
    panY: 127,
  },
  shops: {
    label: 'Merchant Row',
    yaw: 0.1,
    elev: -0.1,
    zoom: 0.155,
    panX: -56,
    panY: 50,
  },
};
const homeView = () => [VIEWS.village, campView, roomView][S.scene];
if (!S.scene && qs.get('view') && Object.hasOwn(VIEWS, qs.get('view'))) {
  const iv = VIEWS[qs.get('view')];
  S.yawU = iv.yaw;
  S.elevU = iv.elev;
  S.zoom = iv.zoom;
  S.panX = iv.panX;
  S.panY = iv.panY;
} else if (
  !qs.has('yaw') &&
  !qs.has('zoom') &&
  !qs.has('panx') &&
  !qs.has('pany') &&
  !qs.has('elev')
) {
  const iv = homeView();
  S.yawU = iv.yaw;
  S.elevU = iv.elev;
  S.zoom = iv.zoom;
  S.panX = iv.panX;
  S.panY = iv.panY;
}

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: false,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.autoClear = false;

const scene = new THREE.Scene();
const initRamp = rampTexture();
const mat = sceneMaterial(initRamp);
const worlds = [];
/* The fireside draws itself; this stand-in only answers the calls the valley scenes need. */
function fireside() {
  const none = () => {};
  const room = createRoom(renderer, () => {
    governor.restart();
    if (!desktop && S.scene === 2) sceneHint();
  });
  return Object.assign(room, {
    root: new THREE.Group(),
    setPopulation: none,
    warmup: none,
    actorMap: new Map(),
  });
}
function loadScene(index) {
  if (index === 2) return (worlds[2] ??= { model: fireside(), ready: false }).model;
  const u = mat.uniforms;
  if (!worlds[index]) {
    u.uNLP.value = 0;
    u.uLP.value = Array.from({ length: 64 }, () => new THREE.Vector4());
    u.uLPGrp.value = new Float32Array(64);
    u.uPondC.value = new THREE.Vector2();
    u.uTrample.value = null;
    const model = index ? buildCamp(mat) : buildWorld(mat);
    worlds[index] = {
      model,
      lights: u.uLP.value,
      groups: u.uLPGrp.value,
      count: u.uNLP.value,
      grid: lightGrid(u),
      pond: u.uPondC.value,
      prints: u.uTrample.value,
      printBox: index ? campPrintBox : [-360, -300, 720, 552],
      ready: false,
    };
    u.uRamps.value.dispose();
    u.uRamps.value = rampTexture();
  }
  const record = worlds[index];
  u.uTreeSnow.value = MA.snowrim;
  u.uGround.value = MA.ground;
  u.uDrift.value = MA.drift;
  u.uTrample.value = record.prints;
  u.uPrintBox.value.set(...record.printBox);
  u.uCamp.value = index;
  u.uNLP.value = record.count;
  u.uLP.value = record.lights;
  u.uLPGrp.value = record.groups;
  u.uGrid.value = record.grid;
  u.uPondC.value = record.pond;
  return record.model;
}
let world = loadScene(S.scene);
function chooseScene(value) {
  const index = sceneIndex(value);
  if (index === S.scene) return;
  scene.remove(world.root);
  S.scene = index;
  world = loadScene(index);
  world.setPopulation(S);
  scene.add(world.root);
  if (!worlds[index].ready) {
    world.warmup(T, 13.5);
    worlds[index].ready = true;
  }
  const v = homeView();
  Object.assign(S, {
    yawU: v.yaw,
    elevU: v.elev,
    zoom: v.zoom,
    panX: v.panX,
    panY: v.panY,
  });
  camTarget.active = false;
  hoverObj = lastHoverObj = 0;
  lastShadowSunX = -999;
  if (index === 2) world.resize(W, H, active);
  updateParticleScale();
  governor.restart();
  if (!desktop) {
    if (world.isRoom && !world.ready) say('Lighting the fire…', 6000);
    else sceneHint();
    syncUI();
    const url = new URL(location.href);
    url.searchParams.set('scene', SCENES[index]);
    for (const key of ['view', 'yaw', 'zoom', 'panx', 'pany', 'elev'])
      url.searchParams.delete(key);
    history.replaceState(null, '', url);
  }
}
let active = S.quality,
  profile = levels[active];
if (navigator.getBattery)
  navigator
    .getBattery()
    .then((b) => {
      const update = () => {
        battery = !b.charging;
        governor.reset();
      };
      b.addEventListener('chargingchange', update);
      update();
    })
    .catch(() => {});
world.setPopulation(S);
function population(key, val) {
  S[key] = countFor(key, val);
  world.setPopulation(S);
  if (desktop) return;
  document.getElementById('u_' + key).value = S[key];
  document.getElementById('v_' + key).textContent = S[key];
}

scene.add(world.root);

const idMat = idMaterial();
const shMat = shadowMaterial();

/* Soft directional shadow map pass (moonlight at night, sunlight by day) */
const SHADOW_RES = profile.shadow;
function shadowDepth(size) {
  const t = new THREE.DepthTexture(size, size);
  t.compareFunction = THREE.LessEqualCompare; // the GPU blends four comparisons per read
  t.minFilter = t.magFilter = THREE.LinearFilter;
  return t;
}
const rtShadow = new THREE.WebGLRenderTarget(SHADOW_RES, SHADOW_RES, {
  minFilter: THREE.NearestFilter,
  magFilter: THREE.NearestFilter,
  depthBuffer: true,
  type: THREE.UnsignedByteType,
  depthTexture: shadowDepth(SHADOW_RES),
});
const moving = rtShadow.clone();
moving.setSize(Math.min(1024, profile.shadow), Math.min(1024, profile.shadow));
mat.uniforms.uMovingMap.value = moving.depthTexture;
mat.uniforms.uTaps.value = profile.taps;
const shadowCam = new THREE.OrthographicCamera(-410, 410, 410, -410, 40, 1280);
shadowCam.up.set(0, 0, 1);
const _shTarget = new THREE.Vector3(-10, 10, 14);
function updateShadowCamera() {
  const L = mat.uniforms.uL1.value;
  shadowCam.position.set(
    _shTarget.x + L.x * 620,
    _shTarget.y + L.y * 620,
    _shTarget.z + L.z * 620,
  );
  shadowCam.lookAt(_shTarget);
  shadowCam.updateMatrixWorld(true);
  shadowCam.updateProjectionMatrix();
  mat.uniforms.uShadowVP.value.multiplyMatrices(
    shadowCam.projectionMatrix,
    shadowCam.matrixWorldInverse,
  );
  mat.uniforms.uShadowTex.value = rtShadow.texture;
  mat.uniforms.uShadowMap.value = rtShadow.depthTexture;
}
updateShadowCamera();

const cam = new THREE.PerspectiveCamera(40, 16 / 9, 10, 5400);
cam.up.set(0, 0, 1);
cam.layers.enable(1);

let W = 2,
  H = 2,
  rtC,
  rtI;

// Only bright emitters enter the mip chain. The original geometry stays on the native grid.
const lightMask = new THREE.WebGLRenderTarget(1, 1, {
  type: THREE.HalfFloatType,
  depthBuffer: false,
  generateMipmaps: true,
  minFilter: THREE.LinearMipmapLinearFilter,
});
const isolateLights = new THREE.ShaderMaterial({
  uniforms: { source: { value: null } },
  vertexShader: POST_VERT,
  depthTest: false,
  depthWrite: false,
  fragmentShader: `
    uniform sampler2D source;
    void main(){
      ivec2 origin=2*ivec2(gl_FragCoord.xy);
      vec3 sum=vec3(0.);
      for(int y=0;y<2;y++) for(int x=0;x<2;x++){
        ivec2 p=min(origin+ivec2(x,y),textureSize(source,0)-1);
        vec3 c=texelFetch(source,p,0).rgb;
        sum+=c*smoothstep(.72,1.18,c.r)*smoothstep(.0,.32,c.r-c.b);
      }
      gl_FragColor=vec4(sum*.25,1.);
    }`,
});
const haloBuffer = new THREE.WebGLRenderTarget(1, 1, {
  depthBuffer: false,
  type: THREE.HalfFloatType,
});
const postMat = new THREE.ShaderMaterial({
  uniforms: {
    uBlur: { value: profile.blur },
    tC: { value: null },
    tLights: { value: lightMask.texture },
    tI: { value: null },
    res: { value: new THREE.Vector2() },
    uTime: { value: 0 },
    uDay: { value: 0 },
    uDusk: { value: 0 },
    uDawn: { value: 0 },
    uHoverObj: { value: 0 },
    uGlow: { value: 1 },
    uPan: { value: 0 },
    uHor: { value: 0.56 },
    uMoonAt: { value: new THREE.Vector2(0.22, 0.94) },
    uForest: { value: 0 },
    uAurora: { value: 1 },
    uEvents: { value: 1 },
    uOutline: { value: 0.55 },
    uExposure: { value: 0.92 },
    uContrast: { value: 1.08 },
    uSkyGain: { value: 0.88 },
    tDepth: { value: null },
    tSoft: { value: null },
    tAir: { value: null },
    uAirDiv: { value: 2 },
    uShade: { value: 1 },
    uNear: { value: 10 },
    uFar: { value: 5400 },
    uFocus: { value: 700 },
    uDof: { value: 0 },
  },
  vertexShader: POST_VERT,
  fragmentShader: POST_FRAG,
  depthTest: false,
  depthWrite: false,
});

const diffuse = new THREE.ShaderMaterial({
  uniforms: {
    res: postMat.uniforms.res,
    uBlur: postMat.uniforms.uBlur,
    tLights: { value: lightMask.texture },
  },
  depthTest: false,
  depthWrite: false,
  vertexShader: POST_VERT,
  fragmentShader: `
    uniform sampler2D tLights;
    uniform vec2 res;
    uniform int uBlur;
    varying vec2 vUv;
    ${HALO}
    void main(){gl_FragColor=vec4(halo(vUv,1./res),1.);}
  `,
});
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat);
quad.frustumCulled = false;
const postScene = new THREE.Scene();
postScene.add(quad);
const postCam = new THREE.Camera();
const lens = depthBlur(renderer);
const air = airLight(renderer);

function resize() {
  const ih = window.innerHeight;
  const iw = window.innerWidth;
  const dpr = window.devicePixelRatio || 1;
  const dw = Math.round(iw * dpr),
    dh = Math.round(ih * dpr);
  const autoScale = Math.max(1, Math.floor(Math.min(dw / 960, dh / 540)));
  const scale =
    S.px ||
    (active === 0 && dh >= 720
      ? Math.max(autoScale, Math.ceil(dh / 480))
      : autoScale);
  const retro = scale > 1;
  W = Math.max(16, Math.ceil(dw / scale));
  H = Math.max(16, Math.ceil(dh / scale));
  canvas.classList.toggle('pixelated', retro);
  renderer.setSize(W, H, false);
  canvas.style.width = (W * scale) / dpr + 'px';
  canvas.style.height = (H * scale) / dpr + 'px';
  lightMask.setSize(Math.ceil(W / 2), Math.ceil(H / 2));
  const divisor = active === 2 ? 2 : 4;
  haloBuffer.setSize(Math.ceil(W / divisor), Math.ceil(H / divisor));
  if (world.isRoom) world.resize(W, H, active);
  lens.resize(W, H, active < 2 ? 4 : 2);
  air.resize(W, H, active < 1 ? 4 : 2);
  if (rtC?.width === W && rtC.height === H) return;
  rtC?.dispose();
  rtI?.dispose();
  // True 16-bit HalfFloat HDR color target eliminates 8-bit clipping & Mach banding!
  const cFilter = retro ? THREE.NearestFilter : THREE.LinearFilter;
  rtC = new THREE.WebGLRenderTarget(W, H, {
    minFilter: cFilter,
    magFilter: cFilter,
    depthBuffer: true,
    depthTexture: new THREE.DepthTexture(W, H),
    type: THREE.HalfFloatType,
  });
  rtI = desktop
    ? null
    : new THREE.WebGLRenderTarget(W, H, {
        minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter,
        depthBuffer: true,
        type: THREE.UnsignedByteType,
      });

  postMat.uniforms.res.value.set(W, H);
  // Zero cartoon outline in Smooth 24-bit HD mode for pure realistic scenery; crisp outlines in retro pixel modes
  postMat.uniforms.uOutline.value = 0;

  updateParticleScale();
}
function updateParticleScale() {
  if (world.isRoom) return;
  const ptScale = Math.max(0.85, H / 480);
  for (const p of [world.snow, world.smoke, world.bursts.points]) {
    if (p.material.uniforms.uSz) p.material.uniforms.uSz.value = ptScale;
  }
}
window.addEventListener('resize', resize);
resize();

/* ---------------- time of day ---------------- */
const lerp3 = (a, b, t) => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

function dayState(h) {
  // the winter sun sets at five: gold at 17:00, rose and violet by 18:00
  const day = Math.min(
    1,
    Math.max(0, sstep(5.8, 8.2, h) - sstep(15.7, 18.4, h)),
  );
  const dusk = sstep(15.4, 16.9, h) * (1 - sstep(17.4, 19.6, h));
  const dawn = Math.max(0, 1 - Math.abs(h - 6.7) / 1.35);
  return { day, dusk: Math.min(1, dusk), dawn: Math.min(1, dawn) };
}

function fmtHour(h) {
  const hh = ((Math.floor(h) % 24) + 24) % 24;
  const mm = Math.floor((h - Math.floor(h)) * 60);
  return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
}

/* ---------------- Carols and interactive sounds ---------------- */
const soundtrack = carols(!desktop);
soundtrack.pause(document.hidden);
soundtrack.set(S.music, S.volume);
function musicSetting(key, val) {
  S[key] = key === 'volume' ? Number(val) : !!val;
  if (!desktop) {
    document.getElementById('u_music').checked = S.music;
    document.getElementById('u_volume').value = S.volume;
    document.getElementById('v_volume').textContent = S.volume + '%';
  }
  soundtrack.set(S.music, S.volume);
}
let AC = null;
const ensureAudio = () => {
  if (!AC && S.sound) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      /* ignore */
    }
  }
  return AC;
};

function tone(f, d = 1, type = 'sine', vol = 0.12, when = 0, slide = 0) {
  const a = ensureAudio();
  if (!a || !S.sound) return;
  const o = a.createOscillator();
  const g = a.createGain();
  const t0 = a.currentTime + when;
  o.type = type;
  o.frequency.setValueAtTime(f, t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t0 + d);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
  o.connect(g).connect(a.destination);
  o.start(t0);
  o.stop(t0 + d + 0.05);
}

const sfx = {
  // short snaps of filtered noise; loud = 1 for a stoked log
  crackle(loud = 0.3) {
    const a = ensureAudio();
    if (!a || !S.sound) return;
    const pops = loud > 0.6 ? 14 : 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < pops; i++) {
      const n = Math.floor(a.sampleRate * (0.008 + Math.random() * 0.03));
      const buf = a.createBuffer(1, n, a.sampleRate);
      const d = buf.getChannelData(0);
      for (let k = 0; k < n; k++) d[k] = (Math.random() * 2 - 1) * Math.exp((-7 * k) / n);
      const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
      s.buffer = buf;
      f.type = 'bandpass';
      f.frequency.value = 900 + Math.random() * 3200;
      f.Q.value = 0.8;
      g.gain.value = (0.1 + Math.random() * 0.25) * (0.5 + loud * 0.6);
      s.connect(f).connect(g).connect(a.destination);
      s.start(a.currentTime + Math.random() * (loud > 0.6 ? 0.9 : 0.35));
    }
  },
  bell() {
    [
      [196, 1.0],
      [196 * 2.4, 0.55],
      [196 * 3.1, 0.32],
      [196 * 4.3, 0.18],
      [98, 0.62],
    ].forEach(([f, v]) => tone(f, 3.6, 'sine', 0.14 * v));
  },
  chime() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, k) =>
      tone(f, 1.0, 'triangle', 0.085, k * 0.075),
    );
  },
  boing() {
    tone(210, 0.36, 'sine', 0.16, 0, 3.1);
    tone(420, 0.25, 'triangle', 0.08, 0.06, 1.6);
  },
  bark() {
    tone(430, 0.09, 'square', 0.06, 0, 0.54);
    tone(390, 0.11, 'square', 0.06, 0.13, 0.48);
  },
  hello() {
    tone(660, 0.12, 'triangle', 0.09);
    tone(880, 0.18, 'triangle', 0.09, 0.1);
  },
  skate() {
    [1046.5, 1318.5, 1567.98].forEach((f, k) =>
      tone(f, 0.45, 'sine', 0.07, k * 0.06),
    );
  },
  click() {
    tone(920, 0.05, 'triangle', 0.06);
  },
  ding() {
    tone(1568, 0.72, 'sine', 0.09);
    tone(2093, 0.52, 'sine', 0.055, 0.04);
  },
  wind() {
    const a = ensureAudio();
    if (!a || !S.sound) return;
    const n = Math.floor(a.sampleRate * 1.7);
    const buf = a.createBuffer(1, n, a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++)
      d[i] = (Math.random() * 2 - 1) * Math.sin((i / n) * Math.PI);
    const s = a.createBufferSource();
    s.buffer = buf;
    const f = a.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 480;
    const g = a.createGain();
    g.gain.value = 0.15;
    s.connect(f).connect(g).connect(a.destination);
    s.start();
  },
};

/* ---------------- interaction & picking ---------------- */
const mouse = {
  x: 0,
  y: 0,
  down: false,
  moved: 0,
  inside: false,
  dirty: false,
};
let hoverObj = 0;
let lastHoverObj = 0;
let lastPickMs = 0;
const px1 = new Uint8Array(4);
const KINDS = new Set([
  'church',
  'snowman',
  'tree',
  'house',
  'stall',
  'person',
  'skater',
  'dog',
  'cat',
  'lamp',
  'gifts',
  'pine',
  'bench',
  'barrel',
  'festoon',
  'pond',
]);

function drawSelection() {
  const previous = renderer.getRenderTarget();
  // 3. Object + Sub-part ID Pass (layer 0)
  cam.layers.set(0);
  scene.overrideMaterial = idMat;
  renderer.setRenderTarget(rtI);
  renderer.setClearColor(0x000000, 1);
  renderer.clear();
  renderer.render(scene, cam);
  scene.overrideMaterial = null;
  cam.layers.enable(1);

  renderer.setRenderTarget(previous);
}

function pickRoom(cx, cy) {
  const r = canvas.getBoundingClientRect();
  return world.pick((cx / r.width) * 2 - 1, 1 - (cy / r.height) * 2);
}
function pickObjAt(cx, cy) {
  if (!hoverObj) drawSelection();
  const x = Math.floor((cx / canvas.getBoundingClientRect().width) * W);
  const y =
    H - 1 - Math.floor((cy / canvas.getBoundingClientRect().height) * H);
  if (x < 0 || y < 0 || x >= W || y >= H) return 0;
  renderer.readRenderTargetPixels(rtI, x, y, 1, 1, px1);
  const raw = px1[0] * 65536 + px1[1] * 256 + px1[2];
  return unpackObj(raw);
}

const hs = {
  off: new Set(),
  party: 0,
  stallFlash: 0,
  bell: 0,
  lampOff: false,
  gust: 0,
};
const hint = document.getElementById('hint');
const villageHint = hint.textContent;
function sceneHint() {
  hint.textContent = [
    villageHint,
    'Drag to orbit · Scroll to zoom · Click a camper to say hello',
    'Drag to look around · Scroll to zoom · Click the fire to stoke it',
  ][S.scene];
}
sceneHint();
let toastLockedUntil = 0;

function say(text, duration = 2600) {
  hint.textContent = text;
  hint.classList.add('active');
  toastLockedUntil = performance.now() + duration;
  clearTimeout(say.t);
  say.t = setTimeout(() => {
    hint.classList.remove('active');
  }, duration);
}

function hoverLabel(info) {
  if (!info || !KINDS.has(info.kind)) return null;
  const k = info.kind;
  if (k === 'church') return 'St. Nicholas Church · Click to ring bell';
  if (k === 'snowman') return 'Festive Snowman · Click to hop';
  if (k === 'tree' || k === 'gifts')
    return 'Grand Christmas Tree · Click for holiday sparkle';
  if (k === 'house')
    return `${info.label || 'Village House'} · Click to toggle lights`;
  if (k === 'stall') return `${info.label || 'Market Stall'} · Click to visit`;
  if (k === 'lamp' || k === 'festoon')
    return `${info.label || 'Lanterns'} · Click to toggle glow`;
  if (k === 'skater') return 'Ice Skater · Click for a spin';
  if (k === 'person')
    return (S.scene ? 'Camper' : 'Villager') + ' · Click to say hello';
  if (k === 'cat' || k === 'dog') return info.label + ' · Click to play';
  return `${info.label || 'Winter Village'} · Click to stir the snow`;
}

function activate(info, objId) {
  if (!info) {
    hs.gust = 3.5;
    sfx.wind();
    say('A crisp winter gust sweeps across the snow…');
    return;
  }
  const k = info.kind;
  const p = info.pos;
  if (k === 'church') {
    hs.bell = 3.8;
    sfx.bell();
    world.bursts.spawn(...world.landmarks.church, 32);
    say('The church bell rings out across the valley.');
  } else if (k === 'snowman') {
    world.reactions.snowHop = 1.1;
    sfx.boing();
    world.bursts.spawn(...world.landmarks.snowman, 24, [
      [0.85, 0.95, 1.0],
      [1.0, 0.92, 0.55],
    ]);
    say('Boing! The snowman hops with joy.');
  } else if (k === 'tree' || k === 'gifts') {
    hs.party = 5.5;
    sfx.chime();
    world.bursts.spawn(...world.landmarks.tree, 44, [
      [1.0, 0.88, 0.32],
      [1.0, 0.45, 0.35],
      [0.62, 0.88, 1.0],
    ]);
    say('The Christmas tree shimmers in festive magic!');
  } else if (k === 'house') {
    const g = info.gi;
    if (hs.off.has(g)) hs.off.delete(g);
    else hs.off.add(g);
    sfx.click();
    say(
      `${info.label || 'House'}: ${hs.off.has(g) ? 'lights dimmed.' : 'warm lights glowing.'}`,
    );
  } else if (k === 'stall') {
    hs.stallFlash = 1.8;
    sfx.ding();
    if (p) world.bursts.spawn(p[0], p[1], p[2] + 8, 22);
    say(info.msg || 'Fresh gingerbread & hot spiced cocoa!');
  } else if (k === 'lamp' || k === 'festoon') {
    hs.lampOff = !hs.lampOff;
    sfx.click();
    say(
      hs.lampOff ? 'Village lanterns dimmed.' : 'Village lanterns illuminated.',
    );
  } else if (k === 'person' || k === 'skater') {
    const actor = world.actorMap.get(objId);
    if (actor) {
      actor.react();
      world.bursts.spawn(...actor.pos(), 18, [
        [1.0, 0.92, 0.52],
        [0.85, 0.96, 1.0],
      ]);
    }
    if (k === 'skater') {
      sfx.skate();
      say('A graceful spin on the ice!');
    } else {
      sfx.hello();
      say('Merry Christmas!');
    }
  } else if (k === 'dog' || k === 'cat') {
    world.actorMap.get(objId)?.react();
    if (k === 'dog') sfx.bark();
    say(k === 'dog' ? 'Woof!' : 'A playful pounce!');
  } else {
    hs.gust = 3.5;
    sfx.wind();
    say('A flurry of snowflakes dances in the breeze…');
  }
}

if (!desktop) {
  canvas.addEventListener('pointerdown', (e) => {
    mouse.down = true;
    mouse.moved = 0;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    camTarget.active = false;
    canvas.style.cursor = 'grabbing';
    canvas.setPointerCapture(e.pointerId);
    ensureAudio();
    AC?.resume?.();
  });

  canvas.addEventListener('pointermove', (e) => {
    if (mouse.down) {
      const dx = e.clientX - mouse.x;
      const dy = e.clientY - mouse.y;
      mouse.moved += Math.abs(dx) + Math.abs(dy);
      S.yawU -= dx * 0.0045;
      S.elevU = Math.min(30 * DEG, Math.max(-7 * DEG, S.elevU + dy * 0.0035));
      S.lastInt = performance.now() / 1000;
    }
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.inside = true;
    mouse.dirty = true;
  });

  canvas.addEventListener('pointerup', (e) => {
    mouse.down = false;
    canvas.style.cursor = hoverObj ? 'pointer' : 'grab';
    if (mouse.moved < 5 && world.isRoom) {
      const spot = pickRoom(e.clientX, e.clientY)?.name;
      if (!spot) return;
      say(world.react(spot));
      ({ fire: () => sfx.crackle(1), window: sfx.wind, tree: sfx.click, wreath: sfx.click, stockings: sfx.chime, gifts: sfx.chime, cookies: sfx.ding }[spot] ?? sfx.click)();
    } else if (mouse.moved < 5) {
      const objId = pickObjAt(e.clientX, e.clientY);
      const info = ID2INFO.get(objId);
      activate(info && KINDS.has(info.kind) ? info : null, objId);
    }
  });

  canvas.addEventListener('pointerleave', () => {
    mouse.inside = false;
    mouse.dirty = false;
    hoverObj = 0;
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      camTarget.active = false;
      S.zoom = Math.min(
        2.1,
        Math.max(0.14, S.zoom * Math.exp(e.deltaY * 0.0011)),
      );
      S.lastInt = performance.now() / 1000;
    },
    { passive: false },
  );

  canvas.addEventListener('dblclick', resetCamera);
}
const cameraControls = [
  ['rotation', 'Rotation', -180, 180, '°', 0],
  ['tilt', 'Tilt', -10, 30, '°', 0],
  ['magnification', 'Zoom', 50, 250, '%', 100],
  ['horizontal', 'Pan across', -140, 140, '', 0],
  ['vertical', 'Pan along', -140, 140, '', 0],
];
function resetCamera() {
  for (const [key, , , , , initial] of cameraControls) S[key] = initial;
  S.autoSpeed = 100;
  document.getElementById('u_speed').value = 100;
  document.getElementById('v_speed').textContent = '100%';
  goView('village');
}
function renderStyle(value) {
  const before = S.px;
  S.px = Math.min(6, Math.max(0, Math.round(Number(value) || 0)));
  if (!desktop) {
    document.getElementById('u_px').value = S.px;
    document.getElementById('v_px').textContent = S.px ? S.px + '×' : 'Auto';
  }
  if (before !== S.px) resize();
}
function goView(key) {
  const v = S.scene ? homeView() : VIEWS[key];
  if (!v) return;
  camTarget.yaw = v.yaw;
  camTarget.elev = v.elev;
  camTarget.zoom = v.zoom;
  camTarget.panX = v.panX;
  camTarget.panY = v.panY;
  camTarget.active = true;
  S.lastInt = performance.now() / 1000;
  syncUI();
}

/* ---------------- Glassmorphic UI ---------------- */
const hudWrap = document.getElementById('hud-wrap');
const ui = document.getElementById('ui');
const uiToggle = document.getElementById('ui-toggle');
const uiClock = document.getElementById('ui-clock');

function setPanelOpen(open) {
  S.uiOpen = open;
  uiToggle.setAttribute('aria-expanded', String(open));
  ui.classList.toggle('collapsed', !open);
}

const LIGHT_DEFAULTS = {
  exposure: 92,
  contrast: 108,
  keyLight: 88,
  ambLight: 82,
  shadows: 105,
  winLight: 100,
  lampLight: 100,
  poolLight: 95,
  glow: 82,
  skyLight: 88,
};

const LIGHT_SLIDERS = [
  ['exposure', 'Exposure', 30, 180, 2],
  ['contrast', 'Contrast', 50, 160, 2],
  ['keyLight', 'Sun / Moon', 0, 200, 1],
  ['ambLight', 'Ambient Fill', 0, 200, 1],
  ['shadows', 'Shadow Depth', 0, 150, 5],
  ['winLight', 'Windows / tents', 0, 200, 1],
  ['lampLight', 'Lamps & bulbs', 0, 200, 1],
  ['poolLight', 'Light Spill', 0, 200, 5],
  ['glow', 'Bloom Halo', 0, 200, 1],
  ['skyLight', 'Sky & Haze', 20, 200, 1],
];

function dofLabel() {
  return S.dof ? S.dof + '%' : 'Off';
}

function buildUI() {
  ui.innerHTML = `
    <div class="switcher" role="group" aria-label="Settings level">
      <button class="chip" id="basicTab" aria-controls="basic" aria-pressed="true">Basic</button>
      <button class="chip" id="advancedTab" aria-controls="advanced" aria-pressed="false">Advanced</button>
    </div>
    <section id="basic">
    <label class="row scene-picker">Scene
      <select id="u_scene">
        <option value="0">Village</option>
        <option value="1">Forest camp</option>
        <option value="2">Fireside</option>
      </select>
    </label>
    <div class="sec-title">Display</div>
    <label class="row">Quality<span class="slider-wrap"><input id="u_quality" type="range" min="0" max="3" step="1"><span class="val" id="v_quality" style="min-width:55px"></span></span></label>
    <label class="row">Render style<span class="slider-wrap"><input id="u_px" type="range" min="0" max="6" step="1"><span class="val" id="v_px"></span></span></label>
    <label class="row">Soft focus<span class="slider-wrap"><input id="u_dof" type="range" min="0" max="100" step="5" value="${S.dof}"><span class="val" id="v_dof">${dofLabel()}</span></span></label>

    <div id="effective" aria-live="polite"></div>
    <div class="toggles">
      <label class="tog"><input id="u_auto" type="checkbox"> Slow sway</label>
      <label class="tog"><input id="u_aurora" type="checkbox"> Aurora</label>
    </div>
    <div id="lifeTitle" class="sec-title">Village life</div>
    <label class="row" id="campCount">Campers<span class="slider-wrap"><input id="u_campers" type="range" min="0" max="9"><span class="val" id="v_campers"></span></span></label>
    <label class="row">Camp dog<span class="slider-wrap"><input id="u_campDog" type="range" min="0" max="1"><span class="val" id="v_campDog"></span></span></label>
    <label class="row">Squirrels<span class="slider-wrap"><input id="u_squirrels" type="range" min="0" max="3"><span class="val" id="v_squirrels"></span></span></label>
    ${Object.entries(counts)
      .map(
        ([
          key,
          [, limit],
        ]) => `<label class="row"><span>${key[0].toUpperCase() + key.slice(1)}</span><span class="slider-wrap">
      <input id="u_${key}" type="range" min="0" max="${limit}" value="${S[key]}">
      <span class="val" id="v_${key}">${S[key]}</span></span></label>`,
      )
      .join('')}

    <div class="row">
      <span>Snow</span>
      <div class="slider-wrap">
        <input id="u_snow" type="range" min="0" max="1100" step="1" value="${S.snow}">
        <span class="val" id="v_snow">${S.snow}%</span>
      </div>
    </div>

    <label class="row">Snow on ground<span class="slider-wrap"><input id="u_cover" type="range" min="0" max="200" step="10" value="${S.snowCover}"><span class="val" id="v_cover">${S.snowCover}%</span></span></label>

    <div class="sec-title">Music</div>
    <div class="row"><label class="tog"><input id="u_music" type="checkbox"> Carols</label>
      <span class="slider-wrap"><input id="u_volume" aria-label="Christmas music volume" type="range" min="0" max="100">
      <span class="val" id="v_volume"></span></span></div>

    </section>
    <section id="advanced" hidden>
    <div class="sec-title">Performance</div>
    <label class="row">Max FPS<span class="slider-wrap"><input id="u_fps" type="range" min="15" max="60" step="5"><span class="val" id="v_fps"></span></span></label>
    <div class="toggles">
      <label class="tog"><input id="u_adaptive" type="checkbox"> Adaptive</label>
      <label class="tog"><input id="u_batterySaver" type="checkbox"> Battery saver</label>
    </div>

    <div class="sec-head"><span class="sec-title">Camera</span><button class="mini-btn" id="resetCam">Reset camera</button></div>
    ${cameraControls.map(([key, label, min, max]) => `<label class="row">${label}<span class="slider-wrap"><input id="u_${key}" type="range" min="${min}" max="${max}" step="1"><span class="val" id="v_${key}"></span></span></label>`).join('')}

    <label class="row">Sway speed<span class="slider-wrap"><input id="u_speed" type="range" min="10" max="300" step="10" value="100"><span class="val" id="v_speed">100%</span></span></label>
    <div class="sec-title">Time of Day</div>
    <div class="chips" id="u_tchips">
      <button class="chip" data-t="22">Night</button>
      <button class="chip" data-t="6.7">Dawn</button>
      <button class="chip" data-t="12">Day</button>
      <button class="chip" data-t="18">Dusk</button>
      <button class="chip" data-t="live">Live</button>
    </div>

    <div class="row">
      <span>Clock</span>
      <div class="slider-wrap">
        <input id="u_hour" type="range" min="0" max="24" step="0.1" value="${S.hour}">
        <span class="val" id="v_hour">${fmtHour(S.hour)}</span>
      </div>
    </div>

    <details><summary>Lighting &amp; tone</summary>
    <div class="sec-head">
      <button class="mini-btn" id="u_lreset" type="button" title="Reset lighting sliders">Reset</button>
    </div>
    ${LIGHT_SLIDERS.map(
      ([key, label, min, max, step]) => `
    <div class="row">
      <span>${label}</span>
      <div class="slider-wrap">
        <input id="u_${key}" type="range" min="${min}" max="${max}" step="${step}" value="${S[key]}">
        <span class="val" id="v_${key}">${S[key]}%</span>
      </div>
    </div>`,
    ).join('')}

    </details>

    <div class="sec-title">Atmosphere</div>
    <div class="row">
      <span>Wind</span>
      <div class="slider-wrap">
        <input id="u_wind" type="range" min="0" max="200" step="5" value="${S.wind}">
        <span class="val" id="v_wind">${S.wind}%</span>
      </div>
    </div>


    <div class="row"><label for="u_events">Stars / 4 min</label><div class="slider-wrap">
      <input id="u_events" type="range" min="0" max="8" value="${S.events}">
      <span class="val" id="v_events">${S.events}</span>
    </div></div>

    <div class="toggles">
      <label class="tog"><input id="u_cycle" type="checkbox"> Day/night</label>
      <label class="tog"><input id="u_snd" type="checkbox"> Effects</label>
    </div>
    </section>
    <div class="help">
      Drag to orbit · Scroll to zoom · Double-click to reset · Press <b>H</b> to toggle HUD
    </div>`;

  const $ = (id) => document.getElementById(id);
  $('u_scene').onchange = (e) => chooseScene(e.target.value);
  for (const key of ['campers', 'campDog', 'squirrels'])
    $('u_' + key).oninput = (e) => setCampCount(key, e.target.value);
  renderStyle(S.px);
  $('resetCam').onclick = resetCamera;
  for (const [key] of cameraControls)
    $('u_' + key).oninput = (e) => {
      S[key] = +e.target.value;
      syncUI();
    };
  for (const name of ['basic', 'advanced']) {
    $(name + 'Tab').onclick = () => {
      for (const id of ['basic', 'advanced']) {
        $(id).hidden = id !== name;
        $(id + 'Tab').setAttribute('aria-pressed', String(id === name));
      }
      ui.scrollTop = 0;
    };
  }
  $('u_speed').oninput = (e) => {
    S.autoSpeed = +e.target.value;
    $('v_speed').textContent = S.autoSpeed + '%';
  };
  $('u_cycle').checked = S.cycle;
  $('u_aurora').checked = S.aurora;
  $('u_auto').checked = S.auto;
  musicSetting('music', S.music);
  $('u_music').onchange = (e) => musicSetting('music', e.target.checked);
  $('u_volume').oninput = (e) => musicSetting('volume', e.target.value);
  $('u_snd').checked = S.sound;

  for (const key of ['quality', 'fps', 'adaptive', 'batterySaver']) {
    $('u_' + key).oninput = (e) => {
      performanceSetting(
        key,
        e.target.type === 'checkbox' ? e.target.checked : +e.target.value,
      );
      syncUI();
    };
  }
  $('u_px').oninput = (e) => renderStyle(e.target.value);
  $('u_dof').oninput = (e) => {
    S.dof = +e.target.value;
    $('v_dof').textContent = dofLabel();
  };
  $('u_events').oninput = (e) => {
    S.events = +e.target.value;
    $('v_events').textContent = S.events;
  };
  for (const key of Object.keys(counts))
    $('u_' + key).oninput = (e) => population(key, e.target.value);
  $('u_snow').oninput = (e) => {
    S.snow = +e.target.value;
    $('v_snow').textContent = S.snow + '%';
  };
  $('u_cover').oninput = (e) => {
    S.snowCover = +e.target.value;
    $('v_cover').textContent = S.snowCover + '%';
  };
  $('u_wind').oninput = (e) => {
    S.wind = +e.target.value;
    $('v_wind').textContent = S.wind + '%';
  };
  for (const [key] of LIGHT_SLIDERS) {
    $('u_' + key).oninput = (e) => {
      S[key] = +e.target.value;
      $('v_' + key).textContent = S[key] + '%';
    };
  }
  $('u_lreset').onclick = () => {
    Object.assign(S, LIGHT_DEFAULTS);
    for (const [key] of LIGHT_SLIDERS) {
      $('u_' + key).value = String(S[key]);
      $('v_' + key).textContent = S[key] + '%';
    }
  };
  $('u_hour').oninput = (e) => {
    S.hour = +e.target.value;
    S.cycle = false;
    S.realTime = false;
    syncUI();
  };
  $('u_cycle').onchange = (e) => {
    S.cycle = e.target.checked;
    if (S.cycle) S.realTime = false;
    syncUI();
  };
  $('u_aurora').onchange = (e) => {
    S.aurora = e.target.checked;
  };
  $('u_auto').onchange = (e) => {
    S.auto = e.target.checked;
  };
  $('u_snd').onchange = (e) => {
    S.sound = e.target.checked;
  };

  $('u_tchips').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-t]');
    if (!btn) return;
    const t = btn.dataset.t;
    if (t === 'live') {
      S.realTime = true;
      S.cycle = false;
    } else {
      S.realTime = false;
      S.cycle = false;
      S.hour = +t;
    }
    syncUI();
  });

  uiToggle.addEventListener('click', () => setPanelOpen(!S.uiOpen));
  setPanelOpen(S.uiOpen);
  syncUI();
}

function performanceSetting(key, value) {
  if (key === 'quality') S.quality = levelIndex(value);
  else if (key === 'fps')
    S.fps = Math.min(60, Math.max(15, Number(value) || 60));
  else
    S[key] = value === true || value === 1 || value === '1' || value === 'true';
  governor.reset();
}
function setCampCount(key, value) {
  S[key] = Math.min(
    { campers: 9, campDog: 1, squirrels: 3 }[key],
    Math.max(0, Math.round(Number(value) || 0)),
  );
  world.setPopulation(S);
  syncUI();
}
function syncUI() {
  if (desktop) return;
  const byId = (id) => document.getElementById(id);
  byId('u_scene').value = String(S.scene);
  byId('u_cover').closest('label').style.display = S.scene ? 'none' : 'flex';
  byId('lifeTitle').textContent = ['Village life', 'Camp life', 'Outside the window'][S.scene];
  for (const key of ['people', 'cats', 'dogs'])
    byId('u_' + key).closest('label').style.display = S.scene ? 'none' : 'flex';
  for (const key of ['campers', 'campDog', 'squirrels']) {
    const input = byId('u_' + key);
    input.closest('label').style.display = S.scene === 1 ? 'flex' : 'none';
    input.value = S[key];
    byId('v_' + key).textContent = S[key];
  }
  for (const key of ['quality', 'fps']) {
    const el = document.getElementById('u_' + key);
    el.value = S[key];
    const label = key === 'quality' ? levels[S.quality].name : S.fps;
    el.setAttribute('aria-valuetext', label);
    document.getElementById('v_' + key).textContent = label;
  }
  for (const key of ['adaptive', 'batterySaver'])
    document.getElementById('u_' + key).checked = S[key];
  document.getElementById('effective').textContent =
    'Active · ' +
    profile.name +
    ' · up to ' +
    Math.min(S.fps, profile.fps) +
    ' FPS';
  for (const [key, , , , suffix] of cameraControls) {
    document.getElementById('u_' + key).value = S[key];
    document.getElementById('v_' + key).textContent = S[key] + suffix;
  }
  const txt = fmtHour(S.hour);
  if (uiClock) uiClock.textContent = txt;
  const vh = document.getElementById('v_hour');
  const uh = document.getElementById('u_hour');
  const uc = document.getElementById('u_cycle');
  if (vh) vh.textContent = txt;
  if (uh && document.activeElement !== uh) uh.value = String(S.hour.toFixed(1));
  if (uc) uc.checked = S.cycle;

  document.querySelectorAll('#u_tchips .chip').forEach((b) => {
    const t = b.dataset.t;
    const isAct =
      t === 'live'
        ? S.realTime
        : !S.realTime && !S.cycle && Math.abs(S.hour - +t) < 0.45;
    b.classList.toggle('active', isAct);
  });
}

if (!desktop) buildUI();
hudWrap.style.display = S.ui ? 'flex' : 'none';
if (!S.ui) hint.style.display = 'none';

if (!desktop)
  window.addEventListener('keydown', (e) => {
    if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
    const viewKey = Object.keys(VIEWS)[Number(e.key) - 1];
    if (viewKey) goView(viewKey);
    if (e.code === 'KeyH' || e.key === 'h' || e.key === 'H') {
      if (!S.uiOpen) {
        hudWrap.style.display = 'flex';
        setPanelOpen(true);
      } else {
        setPanelOpen(false);
        hudWrap.style.display = S.ui ? 'flex' : 'none';
      }
    }
  });

/* Lively Wallpaper property bridge */
window.livelyPropertyListener = function (name, val) {
  S.ui = false;
  setPanelOpen(false);
  hudWrap.style.display = 'none';
  hint.style.display = 'none';
  const ctl = cameraControls.find((row) => row[0] === name);
  if (ctl) {
    S[name] = Math.min(ctl[3], Math.max(ctl[2], Number(val)));
    syncUI();
    return;
  }

  const lightKey = name === 'windows' ? 'winLight' : name === 'lamps' ? 'lampLight' : name;
  const light = LIGHT_SLIDERS.find(([key]) => key === lightKey);
  if (light) {
    if (Number.isFinite(+val)) S[lightKey] = Math.min(light[3], Math.max(light[2], +val));
    return;
  }
  switch (name) {
    case 'scene':
      chooseScene(val);
      break;
    case 'campers':
    case 'campDog':
    case 'squirrels':
      setCampCount(name, val);
      break;
    case 'view':
      if (Object.hasOwn(VIEWS, val)) goView(val);
      break;
    case 'pixelSize':
      renderStyle(val);
      break;
    case 'events':
      S.events = Number(val);
      break;
    case 'people':
    case 'cats':
    case 'dogs':
      population(name, val);
      break;
    case 'snow':
      S.snow = Math.min(1100, Math.max(0, +val));
      if (desktop) break;
      document.getElementById('u_snow').value = S.snow;
      document.getElementById('v_snow').textContent = S.snow + '%';
      break;
    case 'wind':
      S.wind = +val;
      break;
    case 'hour':
      S.hour = +val;
      break;
    case 'realTime':
      S.realTime = !!val;
      break;
    case 'cycle':
      S.cycle = !!val;
      break;
    case 'aurora':
      S.aurora = !!val;
      break;
    case 'autoOrbit':
      S.auto = !!val;
      break;
    case 'orbitSpeed':
      S.autoSpeed = +val;
      break;
    case 'volume':
    case 'music':
      musicSetting(name, val);
      break;
    case 'sound':
      S.sound = !!val;
      break;
    case 'quality':
    case 'adaptive':
    case 'batterySaver':
    case 'fps':
      performanceSetting(name, val);
      break;
    case 'snowCover':
      S.snowCover = Math.min(200, Math.max(0, +val || 0));
      break;
    case 'softFocus':
      S.dof = Math.min(100, Math.max(0, +val || 0));
      break;
  }
};

/* ---------------- main render loop ---------------- */
let T = +(qs.get('t') ?? 0),
  frame = 0,
  lastDraw = 0,
  lastPerf = performance.now();
world.warmup(T, 13.5);
worlds[S.scene].ready = true;
const upv = new THREE.Vector3(0, 0, 1);
const _target = new THREE.Vector3();
const _off = new THREE.Vector3();

function easeCamera(dt) {
  if (camTarget.active) {
    const k = Math.min(1, dt * 5.2);
    S.yawU += (camTarget.yaw - S.yawU) * k;
    S.elevU += (camTarget.elev - S.elevU) * k;
    S.zoom += (camTarget.zoom - S.zoom) * k;
    S.panX += (camTarget.panX - S.panX) * k;
    S.panY += (camTarget.panY - S.panY) * k;
    if (
      Math.abs(camTarget.yaw - S.yawU) < 0.001 &&
      Math.abs(camTarget.elev - S.elevU) < 0.001 &&
      Math.abs(camTarget.zoom - S.zoom) < 0.002 &&
      Math.abs(camTarget.panX - S.panX) < 0.2 &&
      Math.abs(camTarget.panY - S.panY) < 0.2
    ) {
      S.yawU = camTarget.yaw;
      S.elevU = camTarget.elev;
      S.zoom = camTarget.zoom;
      S.panX = camTarget.panX;
      S.panY = camTarget.panY;
      camTarget.active = false;
    }
  }
}
function setCamera(t, dt) {
  easeCamera(dt);
  const since = performance.now() / 1000 - S.lastInt;
  const calm = Math.min(1, Math.max(0, (since - 5) / 7));
  const amp = S.auto && S.autoSpeed > 0 ? calm : 0;
  const spd = S.autoSpeed / 100;
  const yaw =
    S.yawU + S.rotation * DEG + amp * 4.5 * DEG * Math.sin(t * 0.08 * spd);
  const el = THREE.MathUtils.clamp(
    (17.5 + S.tilt) * DEG +
      S.elevU +
      amp * 0.8 * DEG * Math.sin(t * 0.055 * spd + 1.0),
    7 * DEG,
    55 * DEG,
  );

  _target.set(
    -14 + S.panX + S.horizontal,
    10 + S.panY + S.vertical,
    S.scene ? 23 : 42 + 7 * Math.min(1, Math.max(0, (S.zoom - 0.2) / 0.3)),
  );
  const dist =
    695 * THREE.MathUtils.clamp((S.zoom * 100) / S.magnification, 0.13, 2.1);
  _off
    .set(0, -Math.cos(el), Math.sin(el))
    .applyAxisAngle(upv, yaw)
    .multiplyScalar(dist);
  cam.position.copy(_target).add(_off);
  postMat.uniforms.uFocus.value = dist;

  // Terrain clearance safeguard so low-angle orbits over mountain ridges never clip below ground
  const minCamZ =
    (S.scene ? campHeight : terrainZ)(cam.position.x, cam.position.y) + 18;
  if (cam.position.z < minCamZ) cam.position.z = minCamZ;

  cam.aspect = W / H;
  cam.fov = Math.max(
    40,
    (2 * Math.atan(Math.tan(20 * DEG) * Math.min(1.45, 16 / 9 / cam.aspect))) /
      DEG,
  );
  cam.updateProjectionMatrix();
  cam.lookAt(_target);
  cam.updateMatrixWorld(true);

  // Apparent motion of the near snow differs with depth during camera orbits.
  world.snow.material.uniforms.uDrift.value.set(
    -yaw * 0.64 - S.panX * 0.0035,
    (el - 0.3) * 0.95 - S.panY * 0.002,
    -Math.log(S.zoom),
  );
  mat.uniforms.uCamPos.value.copy(cam.position);
  const pitchDown = Math.atan2(
    cam.position.z - _target.z,
    Math.hypot(cam.position.x - _target.x, cam.position.y - _target.y),
  );
  // Everything in the sky is placed by its true angle, in screen heights, so it turns with the hills
  const lens = 2 * Math.tan((cam.fov * DEG) / 2);
  const heightOf = (up) => 0.5 + Math.tan(Math.max(-1.2, Math.min(1.2, up * DEG + pitchDown))) / lens;
  const pan = Math.tan(Math.max(-1.2, Math.min(1.2, yaw))) / lens;
  postMat.uniforms.uPan.value = pan;
  postMat.uniforms.uHor.value = Math.min(0.9, Math.max(0.3, heightOf(-4)));
  const tall = cam.aspect < 0.8; // on a phone the horn fills the middle, so the moon stands beside it
  postMat.uniforms.uMoonAt.value.set(
    (S.scene ? 0.485 : tall ? 0.66 : 0.135) + pan / cam.aspect,
    Math.min(tall ? 0.9 : 0.935, heightOf(S.scene ? 4.2 : tall ? 7.5 : 3.0)),
  );
}

const flick = mat.uniforms.uFlick.value;

function updateLights(t, dt) {
  if (S.realTime) {
    const now = new Date();
    S.hour = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
  } else if (S.cycle) {
    S.hour = (S.hour + dt * 0.35) % 24;
  }

  const { day, dusk, dawn } = dayState(S.hour);
  const u = mat.uniforms;
  const p = postMat.uniforms;

  u.uDay.value = day;
  u.uDusk.value = Math.max(dusk, dawn * 0.75);
  u.uDawn.value = dawn;
  p.uDay.value = day;
  p.uDusk.value = dusk;
  p.uDawn.value = dawn;
  p.uGlow.value = (S.glow / 100) * (1 - day * 0.62);
  p.uEvents.value = S.events;
  p.uAurora.value = S.aurora ? 1.0 : 0.0;
  p.uExposure.value = (S.exposure / 100) * (1 - 0.09 * dusk - 0.03 * day);
  p.uContrast.value = S.contrast / 100;

  const skyK = S.skyLight / 100;
  p.uSkyGain.value = skyK;
  u.uSkyGain.value = skyK;
  u.uShadowStr.value = S.shadows / 100;
  u.uPoolGain.value = S.poolLight / 100;
  u.uWinEmis.value = S.winLight / 100;
  u.uLampEmis.value = S.lampLight / 100;

  // Dynamic sun/moon key light angle shifts subtly between moonlight and daytime sun
  const sunAng = -0.65 + day * 0.35;
  u.uL1.value.set(sunAng, -0.45 + (1 - day) * 0.95, 0.7 + day * 0.12).normalize();

  // Calibrated natural winter ambient, moonlight & daylight curves (no blown-out midnight snow!)
  const ambK = S.ambLight / 100;
  const keyK = S.keyLight / 100;
  const A = lerp3([0.14, 0.18, 0.32], [0.29, 0.37, 0.57], day);
  const C1 = lerp3([0.42, 0.51, 0.74], [0.77, 0.69, 0.56], day);
  const C2 = lerp3([0.15, 0.11, 0.08], [0.18, 0.17, 0.18], day);
  const dk = 1 - dusk * 0.48; // golden hour: deep blue shade, warm low sun
  const ks = 1 - dusk * 0.12;
  u.uAmb.value.set(
    (A[0] * dk + dawn * 0.06) * ambK,
    (A[1] * dk + dawn * 0.03) * ambK,
    (A[2] * dk + dusk * 0.05) * ambK,
  );
  u.uC1.value.set(
    (C1[0] + dusk * 0.34) * ks * keyK,
    (C1[1] - dusk * 0.12) * ks * keyK,
    (C1[2] - dusk * 0.32) * ks * keyK,
  );
  u.uC2.value.set(
    (C2[0] + dusk * 0.24) * ambK,
    (C2[1] + dusk * 0.1) * ambK,
    C2[2] * ambK,
  );

  for (let g = 1; g < 16; g++) flick[g] = 1;
  const win = 0.94 + 0.06 * Math.sin(t * 2.1);
  for (let g = 1; g <= 5; g++) {
    const off = hs.off.has(g);
    flick[g] = off
      ? 0.16
      : win *
        (0.96 + 0.06 * Math.sin(t * (1.3 + g * 0.37) + g * 2.2)) *
        ((Math.floor(t * 3) * 7 + g * 13) % 97 === 0 ? 0.86 : 1);
  }
  flick[6] = 0.88 + 0.12 * Math.sin(t * 3.1);
  flick[7] =
    0.88 +
    0.12 * Math.sin(t * 2.6 + 1) +
    (hs.stallFlash > 0 ? 0.32 * Math.sin(t * 20) : 0);
  const party = hs.party > 0;
  const pf = party ? 14 : 2.3;
  flick[9] = 0.76 + 0.24 * (0.5 + 0.5 * Math.sin(t * pf));
  flick[10] = 0.76 + 0.24 * (0.5 + 0.5 * Math.sin(t * pf + Math.PI));
  flick[11] = 0.88 + 0.14 * Math.sin(t * (party ? 13 : 1.7));
  flick[12] = hs.lampOff ? 0.12 : 0.94 + 0.06 * Math.sin(t * 3.6);
  flick[13] = hs.bell > 0 ? 0.74 + 0.52 * Math.abs(Math.sin(t * 9.5)) : 1.0;
  flick[14] = hs.lampOff ? 0.15 : 0.88 + 0.12 * Math.sin(t * 2.9 + 0.7);

  hs.party = Math.max(0, hs.party - dt);
  hs.stallFlash = Math.max(0, hs.stallFlash - dt);
  hs.bell = Math.max(0, hs.bell - dt);
  hs.gust = Math.max(0, hs.gust - dt);

  if ((frame & 15) === 0 && (S.cycle || S.realTime)) syncUI();
}

let lastShadowSunX = -999;
function performanceState() {
  const target = Math.min(S.fps || 60, hostLimit, profile.fps);
  return {
    active,
    name: profile.name,
    target,
    battery,
    shadow: profile.shadow,
  };
}
function applyLevel(next) {
  active = next;
  profile = levels[next];
  const size = profile.shadow,
    small = Math.min(1024, size);
  rtShadow.setSize(size, size);
  moving.setSize(small, small);
  mat.uniforms.uTaps.value = profile.taps;
  postMat.uniforms.uBlur.value = profile.blur;
  lastShadowSunX = -999;
  resize();
  syncUI();
}

let hostLimit = 60,
  paused = false,
  animation;
function playState(value = paused) {
  paused = value;
  soundtrack.pause(paused || document.hidden);
  cancelAnimationFrame(animation);
  lastPerf = performance.now();
  lastDraw = 0;
  governor.restart();
  if (!paused && !document.hidden) animation = requestAnimationFrame(frame_);
}
document.addEventListener('visibilitychange', () => playState());
window.wallpaperPropertyListener = {
  applyUserProperties(changes) {
    for (const [key, item] of Object.entries(changes))
      window.livelyPropertyListener(key, item.value);
  },
  applyGeneralProperties(settings) {
    if (settings.fps > 0) hostLimit = settings.fps;
  },
  setPaused: playState,
};
window.livelyWallpaperPlaybackChanged = (data) =>
  playState((typeof data === 'string' ? JSON.parse(data) : data).IsPaused);
function frame_(now) {
  animation = requestAnimationFrame(frame_);
  const ceiling = Math.min(S.quality, S.batterySaver && battery ? 1 : 3);
  const next = S.adaptive ? Math.min(ceiling, governor.limit) : ceiling;
  if (next !== active) {
    applyLevel(next);
    lastDraw = 0;
    governor.restart();
  }
  const targetFps = Math.max(1, Math.min(S.fps || 60, hostLimit, profile.fps));
  const min = 1000 / targetFps;
  if (now + 0.8 < lastDraw) return;
  lastDraw += min * Math.max(1, Math.floor((now + 0.8 - lastDraw) / min) + 1);

  if (S.adaptive) governor.sample(now, targetFps, active);
  const dt = Math.min(0.1, Math.max(0.001, (now - lastPerf) / 1000));
  lastPerf = now;
  T += dt;

  updateLights(T, dt);
  if (world.isRoom) return drawRoom(now, dt);

  const gust = hs.gust > 0 ? Math.sin(Math.min(1, hs.gust / 3.5) * Math.PI) : 0;
  const wnd = S.wind / 100;
  const sway = (0.45 + 0.55 * wnd) * (1 + gust * 2.2);
  const wsn = world.snow.material.uniforms;
  const wind = (4 + gust * 24 + Math.sin(T * 0.14) * 2) * wnd;
  world.smoke.material.uniforms.uWind.value.set(wind, 1.5 * wnd);
  wsn.uWind.value.x += dt * wind;
  wsn.uWind.value.y += dt * (1.5 + gust * 6) * wnd;
  world.smoke.material.uniforms.uDay.value = mat.uniforms.uDay.value;
  world.snow.geometry.setDrawRange(
    0,
    Math.round(Math.max(0, Math.min(1100, S.snow)) * 39.825),
  );
  wsn.uDay.value = mat.uniforms.uDay.value;

  {
    const m = world.mist.material.uniforms,
      u = mat.uniforms,
      day = u.uDay.value;
    m.uTime.value = T;
    const c = lerp3(
      lerp3([0.25, 0.36, 0.54], [1.12, 1.18, 1.27], day),
      [0.80, 0.52, 0.55],
      Math.max(u.uDusk.value, u.uDawn.value) * 0.6,
    );
    m.uTint.value.set(...c).multiplyScalar(S.skyLight / 88);
    m.uAmount.value = 1.15 - 0.55 * day;
  }
  world.setSnow?.(S.snowCover / 100, active);
  world.update(T, dt, S.hour, hs.bell);
  mat.uniforms.uTime.value = T;
  mat.uniforms.uWindSway.value = sway;
  idMat.uniforms.uTime.value = T;
  idMat.uniforms.uWindSway.value = sway;
  shMat.uniforms.uTime.value = T;
  shMat.uniforms.uWindSway.value = sway;
  setCamera(T, dt);

  world.detail(cam, profile);
  const sunX = mat.uniforms.uL1.value.x;
  const refresh = Math.abs(sunX - lastShadowSunX) > 0.004;
  if (refresh || frame % (active >= 2 ? 3 : 2) === 0) {
    scene.overrideMaterial = shMat;
    renderer.setClearColor(0xffffff, 1);
    if (refresh) {
      lastShadowSunX = sunX;
      updateShadowCamera();
      shadowCam.layers.set(2);
      shMat.uniforms.uWindSway.value = 0;
      renderer.setRenderTarget(rtShadow);
      renderer.clear();
      renderer.render(scene, shadowCam);
      shMat.uniforms.uWindSway.value = sway;
    }
    shadowCam.layers.set(3);
    renderer.setRenderTarget(moving);
    renderer.clear();
    renderer.render(scene, shadowCam);
  }

  // 2. HDR HalfFloat Color Pass (solid geometry + alpha-blended particles)
  scene.overrideMaterial = null;
  cam.layers.enable(0);
  cam.layers.enable(1);
  renderer.setRenderTarget(rtC);
  renderer.setClearColor(0x000000, 0);
  renderer.clear(true, true, false);
  renderer.render(scene, cam);

  if (hoverObj) drawSelection();

  // Hover picking: ONLY read pixels when the mouse actually moved (throttled to <= 9 Hz to prevent GPU-CPU stalls!)
  if (
    !desktop &&
    mouse.inside &&
    !mouse.down &&
    mouse.dirty &&
    now - lastPickMs > 110
  ) {
    mouse.dirty = false;
    lastPickMs = now;
    const objId = pickObjAt(mouse.x, mouse.y);
    const info = ID2INFO.get(objId);
    hoverObj = objId >= 16 && info && KINDS.has(info.kind) ? objId : 0;
    canvas.style.cursor = hoverObj ? 'pointer' : 'grab';
    if (hoverObj !== lastHoverObj) {
      lastHoverObj = hoverObj;
      if (hoverObj && performance.now() > toastLockedUntil) {
        const lbl = hoverLabel(info);
        if (lbl) {
          hint.textContent = lbl;
          hint.classList.add('active');
        }
      } else if (!hoverObj && performance.now() > toastLockedUntil) {
        hint.classList.remove('active');
      }
    }
  }

  if (S.glow > 0) {
    isolateLights.uniforms.source.value = rtC.texture;
    quad.material = isolateLights;
    renderer.setRenderTarget(lightMask);
    renderer.render(postScene, postCam);
    if (profile.blur < 3) {
      quad.material = diffuse;
      renderer.setRenderTarget(haloBuffer);
      renderer.render(postScene, postCam);
    }
    postMat.uniforms.tLights.value =
      profile.blur < 3 ? haloBuffer.texture : lightMask.texture;
    quad.material = postMat;
  }

  // Contact shade and glowing air, from the depth just drawn
  {
    const u = mat.uniforms;
    const dark = 1 - u.uDay.value * 0.94;
    const k = (S.glow / 100) * dark * 0.26;
    air.run(
      rtC.depthTexture,
      cam,
      world.airLamps ?? u.uLP.value,
      S.glow > 0 && dark > 0.08 ? u.uNLP.value : 0,
      (i) => {
        const g = u.uLPGrp.value[i];
        const lamp = g > 5 && g !== 13;
        return k * flick[g] * (lamp ? u.uLampEmis.value : 0.4 * u.uWinEmis.value);
      },
      S.scene ? k * 3.2 * flick[15] : 0,
      profile.air,
    );
    postMat.uniforms.tAir.value = air.texture;
    postMat.uniforms.uAirDiv.value = air.divisor;
    postMat.uniforms.tDepth.value = rtC.depthTexture;
  }

  // Soft focus: strength is the user's choice on every preset and render style
  const dof = S.dof / 100;
  if (dof > 0) {
    lens.run(rtC.texture);
    postMat.uniforms.tSoft.value = lens.texture;
    quad.material = postMat;
  }
  postMat.uniforms.uDof.value = dof;

  // 4. Final 24-bit Post-Processing & Tone-Mapping Pass
  postMat.uniforms.tC.value = rtC.texture;
  postMat.uniforms.tI.value = rtI?.texture ?? null;
  postMat.uniforms.uTime.value = T;
  postMat.uniforms.uHoverObj.value = hoverObj;
  renderer.setRenderTarget(null);
  renderer.setClearColor(0x000000, 1);
  renderer.clear();
  renderer.render(postScene, postCam);
  frame++;
}

function drawRoom(now, dt) {
  const u = mat.uniforms;
  const calm = Math.min(1, Math.max(0, (now / 1000 - S.lastInt - 5) / 7));
  easeCamera(dt);
  world.draw(
    S,
    T,
    dt,
    { day: u.uDay.value, dusk: u.uDusk.value, dawn: u.uDawn.value },
    S.auto && S.autoSpeed > 0 ? calm : 0,
  );
  if (S.sound && AC && Math.random() < dt * 1.6) sfx.crackle();
  if (!desktop && mouse.inside && !mouse.down && mouse.dirty && now - lastPickMs > 110) {
    mouse.dirty = false;
    lastPickMs = now;
    const spot = pickRoom(mouse.x, mouse.y);
    canvas.style.cursor = spot ? 'pointer' : 'grab';
    if (performance.now() > toastLockedUntil) {
      if (spot) hint.textContent = spot.label;
      hint.classList.toggle('active', !!spot);
    }
  }
  frame++;
}

playState(false);
window.__app = {
  performanceState,
  soundtrack,
  S,
  get world() {
    return world;
  },
  chooseScene,
  scene,
  cam,
  renderer,
  hs,
  goView,
  syncUI,
  setPanelOpen,
};
