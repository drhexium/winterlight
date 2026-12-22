import * as THREE from 'three';
import { mulberry } from './core.js';

const VERT_COMMON = `
attribute float aMat;
attribute float aId;
attribute float aSnow; // lying-snow depth; absent (0) on everything but the snow surface
uniform float uSnowDepth;
uniform float uTime;
uniform float uWindSway;
varying vec3 vN;
varying vec3 vW;
varying float vClipZ;
varying vec2 vInstVar;
varying float vShade; // depth inside a tree's foliage, 0 when the surface has none
flat varying float vM;
flat varying float vId;
void main() {
  vec3 pos = position;
  vec3 nrm = normal;
  float idv = aId;
  vInstVar = vec2(0.5, 0.5);
  vShade = fract(aId);
  #ifdef USE_INSTANCING
    vec3 iOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
    pos = (instanceMatrix * vec4(pos, 1.0)).xyz;
    nrm = mat3(instanceMatrix) * nrm;
    // Gentle realistic wind sway on instanced forest trees, increasing toward the crown
    float hNorm = clamp((pos.z - iOrigin.z) / 28.0, 0.0, 1.5);
    float sway = hNorm * hNorm * uWindSway;
    float ph = iOrigin.x * 0.037 + iOrigin.y * 0.029;
    pos.x += sin(uTime * 1.35 + ph) * 0.65 * sway + sin(uTime * 2.7 + ph * 1.7) * 0.20 * sway;
    pos.y += cos(uTime * 1.15 + ph * 1.3) * 0.35 * sway;
  #endif
  #ifdef USE_INSTANCING_COLOR
    idv += instanceColor.r;
    if (instanceColor.g + instanceColor.b > 0.001) {
      vInstVar = instanceColor.gb;
    }
  #endif
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  float lie = aSnow * uSnowDepth;
  wp.z += min(lie, 4.5 + lie * 0.3); // very deep drifts settle instead of spiking
  vW = wp.xyz;
  vN = normalize(mat3(modelMatrix) * nrm);
  vM = aMat;
  vId = idv;
  gl_Position = projectionMatrix * viewMatrix * wp;
  vClipZ = gl_Position.z / gl_Position.w * 0.5 + 0.5;
}`;

/* 16-bit RG-packed orthographic shadow depth shader */
const FRAG_SHADOW = `
varying float vClipZ;
void main() {
  float d = clamp(vClipZ, 0.0, 1.0);
  float hi = floor(d * 255.0) / 255.0;
  float lo = fract(d * 255.0);
  gl_FragColor = vec4(hi, lo, 0.0, 1.0);
}`;

const FRAG_SCENE = `
uniform sampler2D uRamps;
uniform sampler2D uShadowTex, uGrid;
uniform highp sampler2DShadow uShadowMap, uMovingMap;
uniform int uTaps, uCamp;
uniform mat4 uShadowVP;
uniform vec3 uL1, uL2, uC1, uC2, uAmb, uCamPos, uMoon;
uniform float uDay, uDusk, uDawn, uTime;
uniform float uShadowStr, uPoolGain, uWinEmis, uLampEmis, uSkyGain;
uniform float uFlick[16];
uniform vec4 uLP[64];
uniform float uLPGrp[64];
uniform float uNLP;
uniform vec2 uPondC;
uniform sampler2D uTrample;
uniform vec4 uPrintBox; // world x, y, width, height covered by the footprint map
uniform float uSnowDepth;
uniform int uTreeSnow, uGround, uDrift;
varying vec3 vN;
varying vec3 vW;
varying vec2 vInstVar;
varying float vShade;
flat varying float vM;
flat varying float vId;

float h3(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
}

/* Smooth trilinearly-interpolated 3D value noise */
float snoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = h3(i + vec3(0.0, 0.0, 0.0));
  float n100 = h3(i + vec3(1.0, 0.0, 0.0));
  float n010 = h3(i + vec3(0.0, 1.0, 0.0));
  float n110 = h3(i + vec3(1.0, 1.0, 0.0));
  float n001 = h3(i + vec3(0.0, 0.0, 1.0));
  float n101 = h3(i + vec3(1.0, 0.0, 1.0));
  float n011 = h3(i + vec3(0.0, 1.0, 1.0));
  float n111 = h3(i + vec3(1.0, 1.0, 1.0));
  float nx00 = mix(n000, n100, u.x);
  float nx10 = mix(n010, n110, u.x);
  float nx01 = mix(n001, n101, u.x);
  float nx11 = mix(n011, n111, u.x);
  return mix(mix(nx00, nx10, u.y), mix(nx01, nx11, u.y), u.z);
}

/* Smooth 2D noise as (value, d/dx, d/dy) for relief without extra samples */
vec3 reliefNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f), du = 6.0 * f * (1.0 - f);
  float a = h3(vec3(i, 5.0)), b = h3(vec3(i + vec2(1.0, 0.0), 5.0));
  float c = h3(vec3(i + vec2(0.0, 1.0), 5.0)), d = h3(vec3(i + vec2(1.0, 1.0), 5.0));
  float k = a - b - c + d;
  return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, du * (vec2(b - a, c - a) + k * u.yx));
}

/* Height of trodden snow: a pressed hollow with a little rim pushed up around it */
float dent(vec2 uv) {
  float p = texture2D(uTrample, uv).r;
  return 0.34 * smoothstep(0.02, 0.24, p) * (1.0 - smoothstep(0.24, 0.55, p)) - smoothstep(0.35, 0.95, p);
}

float unpackShadow(vec2 uv) {
  vec4 c = textureLod(uShadowTex, uv, 0.0);
  return c.r + c.g / 255.0;
}

/* Directional shadow that is crisp where an object touches and softens with distance from it */
float sampleShadow(vec3 wp, vec3 n) {
  vec4 sc = uShadowVP * vec4(wp + n * 0.95 + uL1 * 0.45, 1.0);
  vec3 sp = sc.xyz / sc.w * 0.5 + 0.5;
  vec2 edge = smoothstep(0.0, 0.08, sp.xy) * (1.0 - smoothstep(0.92, 1.0, sp.xy));
  float fade = edge.x * edge.y * (1.0 - smoothstep(0.95, 0.998, sp.z));
  if (fade <= 0.001) return 1.0;

  float texel = 1.0 / float(textureSize(uShadowMap, 0).x);
  float z = sp.z - 0.0009;
  float wide = 0.0016;
  if (uTaps >= 8) {
    // how far away is whatever blocks the light?
    float gap = 0.0, hits = 0.0;
    for (int i = 0; i < 5; i++) {
      float a = float(i) * 2.399963;
      float d = unpackShadow(sp.xy + vec2(cos(a), sin(a)) * sqrt((float(i) + 0.5) * 0.2) * 0.0026);
      if (d < z) { gap += z - d; hits += 1.0; }
    }
    wide = hits > 0.0 ? clamp(gap / hits * 1240.0 * 0.055 / 820.0, 0.0006, 0.0024) : 0.0016;
  }
  float rad = max(texel * 1.1, wide), lit = 0.0;
  for (int i = 0; i < uTaps; i++) {
    float a = float(i) * 2.399963;
    float r = sqrt((float(i) + 0.5) / float(uTaps)) * rad;
    lit += textureGrad(uShadowMap, vec3(sp.xy + vec2(cos(a), sin(a)) * r, z - r * 0.35), vec2(0.0), vec2(0.0));
  }
  float actor = 0.0;
  float mt = 0.75 / float(textureSize(uMovingMap, 0).x);
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(float(i & 1) * 2.0 - 1.0, float(i >> 1) * 2.0 - 1.0) * mt;
    actor += textureGrad(uMovingMap, vec3(sp.xy + o, z - 0.0004), vec2(0.0), vec2(0.0));
  }
  return mix(1.0, min(lit / float(uTaps), actor * 0.25), fade);
}

vec3 sampleRamp(int mi, float lum) {
  float rf = clamp(lum, 0.0, 1.0) * 61.0;
  int i0 = int(floor(rf));
  int i1 = min(i0 + 1, 61);
  vec3 c0 = texelFetch(uRamps, ivec2(i0, mi), 0).rgb;
  vec3 c1 = texelFetch(uRamps, ivec2(i1, mi), 0).rgb;
  return mix(c0, c1, fract(rf));
}

/* The high range: snowfields, wind-cut ribs and bare rock, with its own low light and baked cast shadows */
vec3 alpine(vec3 n, float dist) {
  vec2 p = vW.xy;
  vec3 a = reliefNoise(p * 0.021 + 3.0), b = reliefNoise(mat2(0.8, 0.6, -0.6, 0.8) * p * 0.047);
  vec3 c = reliefNoise(mat2(0.6, -0.8, 0.8, 0.6) * p * 0.105), e = reliefNoise(p * 0.23 + 9.0);
  float near = 1.0 - smoothstep(0.35, 1.0, length(fwidth(p)) * 0.17); // no detail finer than a pixel
  // ribs run down the fall line, so relief grows with the slope
  float steep = 1.0 - n.z;
  vec2 g = a.yz + (mat2(0.8, -0.6, 0.6, 0.8) * b.yz) * 0.85 + (mat2(0.6, 0.8, -0.8, 0.6) * c.yz) * 0.62 * near + e.yz * 0.34 * near;
  vec3 m = normalize(n - vec3(g * (0.09 + 0.85 * steep), 0.0));

  // rock shows where snow cannot hold: steep ground, broken by ledges
  float ledge = snoise3(vec3(p * 0.012, vW.z * 0.115)) - 0.5;
  float grit = (b.x - 0.5) * 0.4 + (c.x - 0.5) * 0.5 * (0.4 + 0.6 * near) + (e.x - 0.5) * 0.5 * near;
  // streaks of snow lie in the gullies that run down the face
  vec2 fall = normalize(n.xy + vec2(1e-4));
  float gully = snoise3(vec3(dot(p, vec2(-fall.y, fall.x)) * 0.085, dot(p, fall) * 0.016, 6.0)) - 0.5;
  float rock = 1.0 - smoothstep(0.670, 0.715, m.z + ledge * 0.13 + grit * 0.24 + gully * 0.20);

  float open = clamp((vShade - 0.02) / 0.45, 0.0, 1.0);
  if (vShade < 0.01) open = 1.0; // valley floor mesh carries no baked shadow
  float ndl = dot(m, normalize(vec3(-0.80, -0.30, 0.42)));
  float lit = smoothstep(0.10, 0.62, ndl) * open;
  float sky = 0.72 + 0.28 * m.z;

  float gold = clamp(uDusk + uDawn * 0.4, 0.0, 1.0);
  // the shadow of the horizon climbs the peaks as the sun goes down
  float line = mix(40.0, 178.0, smoothstep(0.62, 0.04, uDay));
  float glow = smoothstep(line - 34.0, line + 46.0, vW.z + (a.x - 0.5) * 26.0);

  vec3 snowSun = mix(vec3(0.255, 0.350, 0.545), vec3(1.30, 1.27, 1.21), uDay);
  vec3 snowSky = mix(vec3(0.092, 0.142, 0.285), vec3(0.60, 0.755, 1.08), uDay);
  vec3 rockSun = mix(vec3(0.125, 0.160, 0.255), vec3(0.70, 0.645, 0.62), uDay);
  vec3 rockSky = mix(vec3(0.052, 0.078, 0.165), vec3(0.30, 0.355, 0.49), uDay);
  snowSun = mix(snowSun, mix(vec3(0.52, 0.47, 0.72), mix(vec3(1.32, 0.60, 0.46), vec3(1.42, 0.80, 0.47), uDay), glow), gold);
  snowSky = mix(snowSky, vec3(0.36, 0.38, 0.70), gold * 0.85);
  rockSun = mix(rockSun, mix(vec3(0.26, 0.24, 0.40), vec3(0.80, 0.40, 0.30), glow), gold);
  rockSky = mix(rockSky, vec3(0.185, 0.185, 0.36), gold * 0.85);

  vec3 snow = mix(snowSky * sky, snowSun, lit);
  vec3 stone = mix(rockSky * sky, rockSun, lit) * (0.80 + 0.40 * grit + 0.42 * (ledge + 0.5));
  vec3 col = mix(snow, stone, rock * 0.93);

  // cold air: each range further back is paler, and mist lies in the valleys
  vec3 air = mix(vec3(0.150, 0.225, 0.375), vec3(0.80, 0.93, 1.12), uDay);
  air = mix(air, mix(vec3(0.62, 0.40, 0.56), vec3(1.02, 0.66, 0.52), uDay), gold * 0.85);
  float depth = 1.0 - exp(-max(0.0, dist - 900.0) * 0.00036);
  float mist = 0.34 * exp(-max(0.0, vW.z - 30.0) / 46.0) * smoothstep(900.0, 1500.0, dist);
  return mix(col, air * uSkyGain, clamp(depth + mist, 0.0, 0.82));
}

void main() {
  int mi = int(vM + 0.5);
  vec4 prm = texelFetch(uRamps, ivec2(62, mi), 0);

  // HDR Emissive surfaces (windows, fairy lights, lanterns, topper star, stained glass)
  if (prm.y > 0.5) {
    vec3 c = texelFetch(uRamps, ivec2(30, mi), 0).rgb;
    int fg = int(prm.z + 0.5);
    float s = fg > 0 ? uFlick[fg] : 1.0;
    float isWin = ((fg >= 1 && fg <= 5) || fg == 13) ? 1.0 : 0.0;
    float eGain = mix(uLampEmis, uWinEmis, isWin);
    float warmth = 0.92 + 0.14 * snoise3(vW * 0.32 + vec3(0.0, 0.0, uTime * 0.45));
    if(uCamp==1 && fg>0&&fg<5){
      float fold=.90+.08*sin(vW.x*1.35+sin(vW.z*.38));
      s*=fold*(.98-.48*smoothstep(3.,16.,vW.z));
    }
    float boost = mix(prm.y * 1.12, 0.72, uDay) * eGain;
    if(fg==9 || fg==10) {
      float cluster=floor(vW.z*0.25)+floor(vW.x*0.14);
      s*=0.86+0.34*pow(0.5+0.5*cos(cluster*4.85+uTime*2.7),3.0);
    }
    vec3 glass = c;
    if (fg == 14) {
      float pick = fract(floor(vW.x * 0.23) * 0.37 + floor(vW.y * 0.23) * 0.61);
      glass = pick < 0.34 ? vec3(0.72, 0.10, 0.14) : (pick < 0.67 ? vec3(0.10, 0.42, 0.26) : vec3(0.95, 0.66, 0.16));
    }
    vec3 lit = c * s * warmth * boost * mix(vec3(1.48,0.82,0.54),vec3(1.0),uDay);
    gl_FragColor = vec4(mix(lit, glass * (0.90 + 0.14 * warmth), smoothstep(0.35, 1.0, uDay)), 1.0);
    return;
  }

  vec3 n = normalize(vN);
  vec3 V = normalize(uCamPos - vW);
  int mk = int(prm.w + 0.5);
  bool snowSurface = mk == 13 || mk == 9 || mk == 12;
  bool candlelit = mk == 14; // the great tree, lit by the candles on its own boughs
  if (candlelit) mk = 6;
  bool moulded = mk == 13; // rounded snow: the snowman, caps and loaves on the boughs
  if (mk == 13) mk = 0; // Smooth snow keeps the original wrap and crystal highlights.

  // Footprints: tilt the snow normal into each print so it catches light like a hollow
  float print = 0.0;
  vec2 tuv = (vW.xy - uPrintBox.xy) / uPrintBox.zw;
  bool lying = mk == 12 || (moulded && (mi == uGround || mi == uDrift));
  float far = length(uCamPos - vW);
  if ((mk == 12 || (uCamp == 1 && lying && vW.z < 0.15)) && all(lessThan(abs(tuv - 0.5), vec2(0.5)))) {
    float k = uCamp == 1 ? 1.0 : clamp(uSnowDepth * 1.6, 0.0, 1.0);
    print = smoothstep(0.3, 0.95, texture2D(uTrample, tuv).r) * k;
    vec2 e = 1.0 / vec2(textureSize(uTrample, 0));
    vec2 grad = vec2(dent(tuv + vec2(e.x, 0.0)) - dent(tuv - vec2(e.x, 0.0)), dent(tuv + vec2(0.0, e.y)) - dent(tuv - vec2(0.0, e.y)));
    n = normalize(n - vec3(grad * 1.15 * k, 0.0));
  }
  // Wind has left the lying snow gently rolling, with fine ripples across it
  if (lying) {
    vec2 roll = reliefNoise(vW.xy * 0.052 + 4.0).yz * 0.36;
    vec2 lane = vec2(vW.x * 0.10 + vW.y * 0.03, vW.y * 0.30 - vW.x * 0.05);
    vec2 rip = reliefNoise(lane).yz;
    vec2 crumb = reliefNoise(vW.xy * 0.85).yz * (1.0 - smoothstep(320.0, 620.0, far));
    n = normalize(n - vec3(roll * 0.58 + vec2(rip.x * 0.35, rip.y) * 0.19 + crumb * 0.055, 0.0));
  }

  // Soft PCF directional shadow with controllable shadow depth
  float sh = sampleShadow(vW, n);
  float shDepth = clamp(uShadowStr * mix(0.50, 0.58, uDay), 0.0, 0.92);
  float shadowFactor = mix(1.0 - shDepth, 1.0, sh);

  float ndl = dot(n, uL1);
  float d1 = max(ndl, 0.0) * sh;
  float d2 = max(dot(n, uL2), 0.0);
  float up = n.z * 0.5 + 0.5;

  // Subsurface wrap lighting on snow & evergreen foliage for realistic winter softness
  float wrap = (mk == 0 || mk == 6 || mk == 9 || mk == 12) ? max(0.0, (ndl + 0.26) / 1.26) * 0.14 * sh : 0.0;
  vec3 lt = uAmb * (0.38 + 0.62 * up) * mix(0.76, 1.0, sh) + uC1 * (d1 + wrap) + uC2 * d2;
  float lum = dot(lt, vec3(0.30, 0.52, 0.18)) * mix(0.72, 0.82, uDay) * mix(0.84, 1.0, shadowFactor);

  // Soft ground-contact ambient occlusion near z = 0 on vertical walls & tree trunks
  float wallContact = (1.0 - abs(n.z)) * (1.0 - smoothstep(0.0, 6.5, vW.z));
  lum -= wallContact * 0.12;

  float nSmooth = (snoise3(vW * 0.22) - 0.5) * prm.x;
  if (mk == 1) {
    // Coursed brickwork
    float row = floor(vW.z * 0.55);
    float u = (abs(n.x) > 0.5 ? vW.y : vW.x) * 0.28 + mod(row, 2.0) * 0.5;
    vec2 f = fract(vec2(u, vW.z * 0.55));
    float mortar = smoothstep(0.08, 0.16, f.x) * smoothstep(0.08, 0.16, 1.0 - f.x)
                 * smoothstep(0.10, 0.20, f.y) * smoothstep(0.10, 0.20, 1.0 - f.y);
    float brickVar = (h3(vec3(floor(u), row, floor((abs(n.x) > 0.5 ? vW.x : vW.y) * 0.2))) - 0.5) * 0.12;
    lum += mix(-0.12, brickVar, mortar);
  } else if (mk == 2) {
    // Natural stone ashlar masonry
    float row = floor(vW.z * 0.34);
    float u = (abs(n.x) > 0.5 ? vW.y : vW.x) * 0.20 + mod(row, 2.0) * 0.5;
    vec2 f = fract(vec2(u, vW.z * 0.34));
    float mortar = smoothstep(0.06, 0.14, f.x) * smoothstep(0.06, 0.14, 1.0 - f.x)
                 * smoothstep(0.08, 0.16, f.y) * smoothstep(0.08, 0.16, 1.0 - f.y);
    float stoneVar = (h3(vec3(floor(u), row, 3.0)) - 0.5) * 0.10;
    lum += mix(-0.10, stoneVar, mortar) + nSmooth * 0.4;
  } else if (mk == 3) {
    // Smooth wood plank grain
    float grain = sin((vW.x + vW.y) * 0.65 + snoise3(vW * 0.35) * 3.0) * 0.035;
    lum += grain + nSmooth * 0.35;
  } else if (mk == 5) {
    // Realistic Alpine Granite & Wind-Packed Snow Ridges
    float ridgeNoise = snoise3(vW * vec3(0.018, 0.018, 0.038)) * 0.14 + snoise3(vW * 0.08) * 0.06;
    float sunSlope = dot(n, uL1);
    lum = clamp(lum * mix(0.68, 1.12, smoothstep(-0.25, 0.60, sunSlope)) + ridgeNoise - 0.06, 0.03, 0.98);
  } else if (mk == 6) {
    // Boreal Spruce, Fir & Pine Needles: micro-needle texture + per-instance age/exposure variation
    float micro = (snoise3(vW * 0.85) - 0.5) * 0.11;
    float treeVar = (snoise3(vW * 0.035) - 0.5) * 0.14 + (vInstVar.x - 0.5) * 0.24;
    // dark heart, lit tips; the underside of a bough stays in shade
    float depth = vShade > 0.01 ? clamp((vShade - 0.02) / 0.45, 0.0, 1.0) : 0.65;
    lum = (lum + treeVar * 0.7) * mix(0.34, 1.16, depth) + micro * depth;
    if (!gl_FrontFacing) lum *= 0.62;
  } else if (mk == 7) {
    // 24-bit European Staggered Granite & Porphyry Cobblestone Street Paving with Snow-Dusted Seams
    float row = floor(vW.y * 0.42);
    float colU = vW.x * 0.34 + mod(row, 2.0) * 0.5 + sin(row * 0.7) * 0.15;
    vec2 f = fract(vec2(colU, vW.y * 0.42));
    float seam = smoothstep(0.07, 0.18, f.x) * smoothstep(0.07, 0.18, 1.0 - f.x)
               * smoothstep(0.08, 0.20, f.y) * smoothstep(0.08, 0.20, 1.0 - f.y);
    float cobHash = h3(vec3(floor(colU), row, 7.0));
    lum += mix(0.08, (cobHash - 0.5) * 0.16, seam) + nSmooth * 0.25;
  } else if (mk == 8) {
    // Horizontal Alpine Larch-Plank Chalet Siding
    float plank = fract(vW.z * 0.48);
    float groove = smoothstep(0.0, 0.12, plank) * smoothstep(0.0, 0.10, 1.0 - plank);
    float grain = sin((vW.x + vW.y) * 0.45 + snoise3(vW * 0.30) * 2.5) * 0.03;
    lum += mix(-0.11, grain, groove) + nSmooth * 0.30;
  } else if (mk == 9) {
    // roof snow: the shape does the work; add only a soft unevenness and fine grain
    float bHash = h3(vec3(floor(vId / 256.0), 17.3, 9.1));
    float drift = snoise3(vW * 0.19 + bHash * 19.0) - 0.5;
    float grain = snoise3(vW * 1.3) - 0.5;
    lum = lum * mix(0.84, 1.07, smoothstep(-0.35, 0.65, ndl)) + drift * 0.09 + grain * 0.06;
  } else if (mk == 10) {
    // Scalloped European Clay Barrel-Tiles, Slate Shingles & Wood Shakes
    float bHash = h3(vec3(floor(vId / 256.0), 13.7, 5.3));
    float cRow = floor(vW.z * 0.82);
    float along = (abs(n.x) > abs(n.y) ? vW.y : vW.x) * 0.54 + mod(cRow, 2.0) * 0.5;
    vec2 tf = fract(vec2(along, vW.z * 0.82));
    float arch = 0.16 * sin(tf.x * 3.14159);
    float overlap = smoothstep(0.04, 0.22, tf.y - arch);
    float sideSeam = smoothstep(0.05, 0.15, tf.x) * smoothstep(0.05, 0.15, 1.0 - tf.x);
    float tileVar = (h3(vec3(floor(along), cRow, bHash * 29.0)) - 0.5) * 0.16;
    lum += mix(-0.16, tileVar, overlap * sideSeam) + (1.0 - tf.y) * 0.05;
  } else if (mk == 12) {
    // wind ripples and grain so the lying snow is never a flat sheet
    float ripple = snoise3(vec3(vW.x * 0.10, vW.y * 0.24, 2.0)) - 0.5;
    float grain = snoise3(vec3(vW.xy * 1.25, 7.0)) - 0.5;
    lum += ripple * 0.15 + grain * 0.08 + (snoise3(vec3(vW.xy * 0.035, 1.0)) - 0.5) * 0.12 - print * 0.13;
  } else {
    lum += nSmooth * 0.50 + (snoise3(vW * 0.05) - 0.5) * prm.x * 0.45;
  }

  // Snow reflects more daylight than the diffuse materials around it.
  // Lift before tone mapping and keep blue skylight in sheltered areas.
  float noon = uDay * uDay * (1.0 - max(uDawn, uDusk));
  vec3 snowLight = vec3(1.0) + noon * mix(vec3(0.13, 0.19, 0.28),
    vec3(0.66, 0.76, 0.96), smoothstep(0.28, 0.91, lum));
  // a breath of unevenness, never a visible step
  vec3 strokeAt = (mk == 12 || n.z > 0.8) ? vec3(vW.x * 0.16, vW.y * 0.46, 2.0) : vec3(vW.x * 0.62, vW.y * 0.62, vW.z * 0.2);
  float brush = snoise3(strokeAt) - 0.5 + (snoise3(vW * 1.7) - 0.5) * 0.4;
  lum = clamp(lum + brush * 0.022, 0.0, 1.0);
  vec3 col = sampleRamp(mi, lum);
  if (snowSurface || mk == 5) col *= snowLight;
  col *= mix(vec3(1.0), vec3(0.80, 0.87, 0.98), print); // packed snow in a print is bluer
  if (snowSurface) {
    float shade = 1.0 - smoothstep(0.05, 0.75, ndl * sh);
    float wash = 0.6 * smoothstep(-0.25, 0.45, snoise3(vec3(vW.xy * 0.021, vW.z * 0.05)) - 0.5 + brush * 0.04);
    float turned = 1.0 - smoothstep(0.42, 0.90, ndl);
    vec3 noonSnow = col * mix(vec3(1.0, 0.978, 0.94), vec3(0.92, 0.98, 1.20), shade);
    noonSnow *= mix(vec3(1.0), vec3(0.80, 0.88, 1.0), turned * (1.0 - shade));
    noonSnow *= mix(vec3(1.0), vec3(0.86, 0.89, 1.0), wash);
    if (lying) { // sun-facing slopes stay white, the far side of every swell turns to sky blue
      float lean = ndl - uL1.z;
      noonSnow *= mix(vec3(1.0), vec3(0.955, 0.97, 0.99), 1.0 - smoothstep(0.0, 0.10, lean));
      noonSnow *= mix(vec3(1.0), vec3(0.66, 0.79, 1.0), smoothstep(0.01, 0.19, -lean) * (1.0 - 0.7 * shade));
    }
    col = mix(col, noonSnow, noon);
  }

  // Warm porphyry vs cool blue-granite per-cobblestone hue variation + snowy frost in seams
  if (mk == 7) {
    float row = floor(vW.y * 0.42);
    float colU = vW.x * 0.34 + mod(row, 2.0) * 0.5 + sin(row * 0.7) * 0.15;
    vec2 f = fract(vec2(colU, vW.y * 0.42));
    float seam = smoothstep(0.07, 0.18, f.x) * smoothstep(0.07, 0.18, 1.0 - f.x)
               * smoothstep(0.08, 0.20, f.y) * smoothstep(0.08, 0.20, 1.0 - f.y);
    float hueH = h3(vec3(floor(colU) + 11.0, row + 5.0, 13.0));
    vec3 stoneTint = mix(vec3(1.08, 0.95, 0.94), vec3(0.92, 0.97, 1.08), hueH);
    vec3 snowSeam = mix(vec3(0.46, 0.56, 0.88), vec3(0.86, 0.91, 0.99), uDay);
    float dust = snoise3(vec3(vW.xy*0.046,5.1))*0.6+snoise3(vec3(vW.xy*0.14,1.0))*0.4;
    float cover=smoothstep(0.24,0.7,dust);
    col=mix(col*stoneTint,snowSeam*snowLight,0.22+0.65*cover+0.12*(1.0-seam));
  }

  // frost caught along the tile courses that stay uncovered
  if (mk == 10) {
    float cRow = floor(vW.z * 0.82);
    float along = (abs(n.x) > abs(n.y) ? vW.y : vW.x) * 0.54 + mod(cRow, 2.0) * 0.5;
    vec2 tf = fract(vec2(along, vW.z * 0.82));
    float frostCrevice = (1.0 - smoothstep(0.04, 0.24, tf.y)) * smoothstep(0.25, 0.85, n.z) * 0.34;
    vec3 frostTint = mix(vec3(0.42, 0.54, 0.86), vec3(0.86, 0.91, 0.99), uDay);
    col = mix(col, frostTint, frostCrevice);
  }

  // Boreal forest organic hue richness (per-instance olive pine / dark hunter spruce / frosty blue fir + needle frost)
  if (mk == 6) {
    float hueMix = clamp(vInstVar.y * 0.72 + snoise3(vW * 0.026) * 0.28, 0.0, 1.0);
    vec3 warmOlive = vec3(1.10, 1.02, 0.80);
    vec3 deepSpruce = vec3(0.92, 1.02, 0.93);
    vec3 blueFir = vec3(0.84, 0.99, 1.15);
    vec3 specTint = hueMix < 0.5 ? mix(warmOlive, deepSpruce, hueMix * 2.0) : mix(deepSpruce, blueFir, (hueMix - 0.5) * 2.0);
    col *= specTint * mix(0.84, 1.14, vInstVar.x);

    // Snow lying on the upper side of every bough, broken into clumps with ragged edges
    float clump = snoise3(vW * 0.55) - 0.5;
    float crumbs = snoise3(vW * 1.7) - 0.5;
    float load = -0.16 + (vInstVar.y - 0.5) * 0.10; // the caps are modelled now: only a dusting here
    float lie = smoothstep(0.74, 0.82, n.z + clump * 0.62 + crumbs * 0.30 + load) * 0.5 * smoothstep(0.1, 0.24, vShade);
    vec3 snowCol = sampleRamp(uTreeSnow, lum + 0.17 + crumbs * 0.10);
    col = mix(col, snowCol * snowLight, lie * 0.94);

    if (candlelit) {
      float d = clamp((vShade - 0.02) / 0.45, 0.0, 1.0);
      float near = smoothstep(0.42, 0.86, snoise3(vW * 0.24 + 3.0)) * (0.92 + 0.08 * sin(uTime * 1.7 + vW.z * 0.6));
      float dark = clamp(1.0 - uDay * 1.05, 0.0, 1.0) * uLampEmis;
      col += (vec3(0.055, 0.095, 0.045) + vec3(0.30, 0.25, 0.085) * near) * (0.25 + 0.75 * d) * (0.55 + 0.45 * n.z) * dark;
    }

    float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0) * max(0.0, n.z) * 0.12;
    col += mix(vec3(0.11, 0.18, 0.32), vec3(0.24, 0.30, 0.26), uDay) * rim * sh;
  }

  // Subtle physical Blinn-Phong specular sheen on snow crystals, baubles, brass & timber
  vec3 H = normalize(uL1 + V);
  float specBase = max(dot(n, H), 0.0);
  if ((mk == 0 || mk == 9 || mk == 12) && n.z > 0.35) {
    // Delicate fresh-snow micro-sparkle sheen
    float snowSpec = pow(specBase, 28.0) * 0.10 * sh;
    col += uC1 * snowSpec;
  } else if (mk == 3 || mk == 7 || mk == 8) {
    col += uC1 * pow(specBase, 22.0) * 0.07 * sh;
  }

  // Realistic Frozen Pond & Canal Ice: Fresnel sky reflection, specular sun/moon glint & warm lantern streaks
  if (mk == 4) {
    vec2 pd = (vW.xy - uPondC) / vec2(52.0, 38.0);
    float pr = clamp(length(pd), 0.0, 1.0);
    float frostRim = smoothstep(0.55, 1.0, pr);
    float fresnel = pow(1.0 - max(dot(n, V), 0.0), 3.5);
    vec3 skyRefl = mix(vec3(0.18, 0.28, 0.62), vec3(0.68, 0.84, 0.98), uDay);
    skyRefl = mix(skyRefl, vec3(0.82, 0.48, 0.44), uDusk * 0.65);
    float iceSpec = pow(specBase, 64.0) * 0.35 * sh;
    float iceTex = 0.04 * (snoise3(vW * 0.18) - 0.5);
    col = mix(col * vec3(0.86, 0.95, 1.06), vec3(0.76, 0.88, 0.99), frostRim * 0.55);
    col = mix(col, skyRefl, clamp(fresnel * 0.48, 0.0, 0.45)) + uC1 * iceSpec + iceTex;
  }

  // The moon stands behind the hills: snow gleams toward it and edges catch a pale rim
  float moonUp = (1.0 - uDay) * (1.0 - 0.55 * max(uDusk, uDawn));
  if (moonUp > 0.02) {
    vec3 Hm = normalize(uMoon + V);
    float sheen = pow(max(dot(n, Hm), 0.0), snowSurface || mk == 5 ? 14.0 : 30.0);
    float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0) * max(dot(n, uMoon), 0.0);
    float gain = snowSurface || mk == 5 ? 1.0 : mk == 6 ? 0.55 : 0.35;
    col += vec3(0.30, 0.42, 0.62) * (sheen * 0.42 + rim * 0.55) * gain * moonUp * mix(0.35, 1.0, sh);
  }

  // Physically-inspired warm inverse-square light pools spilling onto snow, walls, trees & reflecting on ice
  // Separate blue hour values for the valley, snowy escarpments and pine silhouettes.
  float distant = smoothstep(218.0,625.0,length(vW.xy));
  float blueHour=(1.0-uDay)*(1.0-0.8*max(uDusk,uDawn));
  vec3 moonlight=col*vec3(0.50,0.63,0.76)+vec3(0.016,0.020,0.050);
  moonlight=mix(moonlight,vec3(0.082,0.135,0.235)+moonlight*0.30,distant);
  col=mix(col,moonlight,blueHour);
  float pool = 0.0;
  float iceRefl = 0.0;
  vec2 toC=mk==4?normalize(uCamPos.xy-vW.xy+vec2(.001)):vec2(0.);
  float nightW = clamp(1.0 - uDay * 0.95 + uDusk * 0.08, 0.0, 1.0); // lamp pools fade with daylight
  if (max(abs(vW.x), abs(vW.y)) < 435.0 && nightW > 0.02) {
    ivec2 tile=ivec2(floor(vW.xy/32.0))+16;
    ivec4 ids=ivec4(0);
    for (int slot=0;slot<64;slot++) {
      if((slot&3)==0)ids=ivec4(texelFetch(uGrid,ivec2(tile.x*16+(slot>>2),tile.y),0)*255.+.5);
      int i=ids[slot&3]-1;
      if(i<0)break;
      vec4 L = uLP[i];
      vec2 dxy = abs(vW.xy - L.xy);
      if (max(dxy.x, dxy.y) > L.w * 1.17) continue;
      int lg = int(uLPGrp[i] + 0.5);
      float isWinPool = ((lg >= 1 && lg <= 5) || lg == 13) ? 1.0 : 0.0;
      float srcScale = mix(uLampEmis, uWinEmis, isWinPool);
      float lf = (lg > 0 ? clamp((uFlick[lg] - 0.15) / 0.85, 0.0, 1.25) : 1.0) * srcScale;
      float d2L = dot(dxy, dxy) / (L.w * L.w);
      if (d2L < 1.35) {
        float atten = 1.0 / (1.0 + d2L * 3.2) - 1.0 / (1.0 + 1.35 * 3.2);
        atten = max(0.0, atten) * 1.25;
        float zFade = 1.0 - smoothstep(12.0, 48.0, abs(vW.z - L.z));
        float flk = 0.93 + 0.07 * sin(uTime * 2.1 + float(i) * 1.9);
        vec3 toLamp = normalize(vec3(L.xy - vW.xy + 0.001, max(L.z, 0.0) + 15.0 - vW.z));
        float face = clamp((dot(n, toLamp) + 0.4) / 1.4, 0.0, 1.0);
        pool += atten * lf * zFade * flk * (0.22 + 1.05 * face);
        if (mk == 4) {
          // Elongated specular reflection streak on pond ice toward camera
          vec2 toL = normalize(L.xy - vW.xy + vec2(0.001));

          float align = max(0.0, dot(-toL, toC));
          iceRefl += atten * lf * (0.5 + 1.2 * (uTaps==3?align*align*align*align:pow(align, 6.0)));
        }
      }
    }
  }
  float surfCatch = mk == 4 ? 0.85 : mix(moulded ? 0.92 : 0.32, 1.0, smoothstep(0.05, 0.85, n.z));
  if(uCamp==1)pool*=.65;
  float pAmt = (1.0 - exp(-pool * 1.25 * uPoolGain)) * surfCatch * nightW;
  // Lamplight is added to the moonlight, coloured by the surface it lands on
  vec3 own = sampleRamp(mi, clamp(0.62 + 0.25 * lum, 0.0, 1.0));
  if (snowSurface) own = mix(own, vec3(0.90), 0.6);
  vec3 lampLit = own * vec3(1.30, 0.70, 0.235) * (0.42 + 0.95 * pAmt);
  col = col * (1.0 - 0.45 * pAmt) + lampLit * pAmt;
  col /= 1.0 + max(col - 0.92, 0.0) * 0.6 * pAmt;
  // Ice crystals: each grain flashes only when the eye passes its own angle
  if (snowSurface && n.z > 0.3) {
    vec2 g = vW.xy * 1.25;
    float fine = 1.0 - smoothstep(0.35, 0.85, length(fwidth(g)));
    if (fine > 0.01) {
      vec2 cell = floor(g), at = fract(g) - 0.5;
      float r = h3(vec3(cell, 1.0)), q = h3(vec3(cell, 2.0));
      float turn = fract(r * 9.0 + dot(V, vec3(r - 0.5, q - 0.5, r - q)) * 14.0);
      float flash = smoothstep(0.955, 1.0, turn) * (1.0 - smoothstep(0.10, 0.42, length(at + (vec2(q, r) - 0.5) * 0.5)));
      vec3 lightIn = uC1 * d1 * mix(0.55, 0.9, uDay) + vec3(1.0, 0.72, 0.38) * pAmt * 0.75;
      col += lightIn * flash * fine * (1.0 - 0.8 * print);
    }
  }
  if (mk == 4) {
    col += vec3(1.0, 0.72, 0.28) * clamp(iceRefl * 0.40 * uPoolGain, 0.0, 0.65) * clamp(nightW, 0.0, 1.0);
  }

  // Light from the rink-side lanterns stretches toward the viewer on rough ice.
  if(mk==4 && length(vW.xy-uPondC)<60.0){
    vec2 sight=normalize(V.xy+vec2(0.0001));
    float grain=uTaps<=5?0.48:snoise3(vec3(vW.xy*vec2(0.23,1.9),3.0));
    vec2 lights[3]=vec2[3](vec2(-66.,26.),vec2(-12.,42.),vec2(-86.,-86.));
    float shine=0.;
    for(int j=0;j<3;j++){
      vec2 offset=vW.xy-lights[j];
      float reach=dot(offset,sight);
      float across=dot(offset,vec2(-sight.y,sight.x));
      float ribbon=across/(1.3+0.055*max(0.,reach));
      shine+=exp(-ribbon*ribbon)*smoothstep(0.,10.,reach)*(1.-smoothstep(15.,86.,reach));
    }
    col=mix(col,vec3(0.095,0.235,0.36),0.38*blueHour);
    col+=vec3(0.75,0.36,0.11)*shine*(0.2+grain)*uFlick[12]*blueHour;
  }

  // Realistic exponential atmospheric perspective (aerial mist matching horizon sky!)
  float camDist = length(vW - uCamPos);
  float rWorld = length(vW.xy);
  float fogAmt = 1.0 - exp(-max(0.0, rWorld - 430.0) * 0.00090);
  // Subtle low valley mist tucked at the base of distant foothills
  float valleyMist = smoothstep(420.0, 780.0, rWorld) * (1.0 - smoothstep(4.0, 62.0, vW.z)) * 0.24;
  vec3 hN = vec3(0.112, 0.24, 0.39);
  vec3 hD = vec3(1.02, 1.14, 1.30);
  vec3 hS = vec3(0.88, 0.46, 0.38);
  vec3 hR = vec3(0.88, 0.62, 0.56);
  vec3 hazeCol = mix(hN, hD, uDay);
  hazeCol = mix(hazeCol, hS, uDusk * 0.78);
  hazeCol = mix(hazeCol, hR, uDawn * 0.72);
  col = mix(col, hazeCol * uSkyGain, clamp(fogAmt * 0.68 + valleyMist, 0.0, 0.82));
  if(uCamp==1){
    float haze=smoothstep(90.,490.,rWorld);
    if(mk==11){
      vec3 R=reflect(-V,n);
      float ridge=snoise3(vec3(R.xy*48.,3.))*.19+snoise3(vec3(R.xy*11.,4.))*.27;
      float gleam=smoothstep(.02,.08,R.z-ridge+.12);
      col=col*(.66+.23*gleam)+vec3(.11,.20,.27)*gleam*(.4+.6*uDay);
      col+=vec3(.13,.21,.26)*pow(1.-abs(dot(V,n)),2.);
    }
    if(vW.z<.1&&rWorld<130.){
      float textureSnow=snoise3(vW*.26)*.12+snoise3(vW*.054)*.22;
      col*=mix(1.,mix(.80,.92,uDay)+textureSnow,1.-smoothstep(58.,126.,rWorld));
    }
    col=mix(col,hazeCol*uSkyGain,haze*(mk==5?.40:.68));
    vec3 ray=vec3(0.,-24.,6.)-vW;
    float d=length(ray);
    float facing=max(.0,dot(n,ray/max(.01,d)));
    float firelight=(.14+facing*.86)*uFlick[15]*(1.-smoothstep(8.,92.,d))/(1.+.0014*d*d);
    col+=vec3(1.,.40,.085)*firelight*(.62+col*1.5)*mix(2.3,1.35,smoothstep(3.,16.,vW.z))*(1.-.72*uDay);
  }

  if (mk == 5) {
    float high = max(smoothstep(26.0, 84.0, vW.z), smoothstep(570.0, 800.0, rWorld));
    if (high > 0.0) col = mix(col, alpine(n, camDist), high);
  }

  // Time-of-day atmospheric color balance
  vec3 tint = mix(vec3(0.93, 0.96, 1.05), vec3(1.01, 1.00, 0.97), uDay);
  // evening snow in shade is violet-blue, never grey
  tint = mix(tint, snowSurface ? vec3(0.96, 0.96, 1.16) : vec3(1.06, 0.93, 0.89), uDusk * (snowSurface ? 0.8 : 0.40));
  col = max(col * tint, vec3(0.0));

  gl_FragColor = vec4(col, 1.0);
}`;

const FRAG_ID = `
varying vec3 vN;
varying vec3 vW;
flat varying float vM;
flat varying float vId;
void main() {
  float v = vId + 0.5;
  float r = floor(v / 65536.0);
  float g = floor(mod(v / 256.0, 256.0));
  float b = mod(floor(v), 256.0);
  gl_FragColor = vec4(r, g, b, 255.0) / 255.0;
}`;

export function sceneMaterial(rampTex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uRamps: { value: rampTex },
      uGrid:{value:null},
      uTaps:{value:12},
      uCamp:{value:0},
      uShadowMap: { value: null },
      uMovingMap: { value: null },
      uMoon: { value: new THREE.Vector3(-0.30, 0.86, 0.42).normalize() },
      uShadowTex: { value: null },
      uShadowVP: { value: new THREE.Matrix4() },
      uL1: { value: new THREE.Vector3(-0.52, -0.44, 0.73).normalize() },
      uL2: { value: new THREE.Vector3(0.68, 0.32, 0.52).normalize() },
      uC1: { value: new THREE.Vector3(0.78, 0.84, 0.96) },
      uC2: { value: new THREE.Vector3(0.32, 0.24, 0.18) },
      uAmb: { value: new THREE.Vector3(0.32, 0.36, 0.52) },
      uCamPos: { value: new THREE.Vector3(0, -680, 260) },
      uDay: { value: 0 },
      uDusk: { value: 0 },
      uDawn: { value: 0 },
      uTime: { value: 0 },
      uWindSway: { value: 1 },
      uShadowStr: { value: 1.0 },
      uPoolGain: { value: 1.0 },
      uWinEmis: { value: 1.0 },
      uLampEmis: { value: 1.0 },
      uSkyGain: { value: 0.92 },
      uFlick: { value: new Float32Array(16).fill(1) },
      uLP: { value: Array.from({ length: 64 }, () => new THREE.Vector4()) },
      uLPGrp: { value: new Float32Array(64) },
      uNLP: { value: 0 },
      uPondC: { value: new THREE.Vector2(-66, -20) },
      uTrample: { value: null },
      uPrintBox: { value: new THREE.Vector4(-360, -300, 720, 552) },
      uGround: { value: 0 },
      uDrift: { value: 0 },
      uSnowDepth: { value: 1 },
      uTreeSnow: { value: 0 },
    },
    vertexShader: VERT_COMMON,
    fragmentShader: FRAG_SCENE,
    side: THREE.DoubleSide,
  });
}

export const idMaterial = () => new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uWindSway: { value: 1 } },
  vertexShader: VERT_COMMON,
  fragmentShader: FRAG_ID,
  side: THREE.DoubleSide,
});

export const shadowMaterial = () => new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uWindSway: { value: 1 } },
  vertexShader: VERT_COMMON,
  fragmentShader: FRAG_SHADOW,
  side: THREE.DoubleSide,
});

/* ---------------- Perspective Depth-Scaled 3D Bokeh Snowfall ---------------- */
export function snowPoints(count, boxMin, boxSize) {
  const g = new THREE.BufferGeometry();
  const a = new Float32Array(count * 4);
  const pos = new Float32Array(count * 3);
  const random=mulberry(12945);
  for (let i = 0; i < a.length; i++) a[i] = random();
  for (let i = 3; i < a.length; i += 4) a[i] = Math.pow(a[i], 1.8);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aS', new THREE.BufferAttribute(a, 4));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);

  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uWind: { value: new THREE.Vector2(6, 2) },
      uDrift: {value:new THREE.Vector3()},
      uBoxMin: { value: boxMin },
      uBoxSize: { value: boxSize },
      uDay: { value: 0 },
      uSz: { value: 1 },
    },
    vertexShader: `
      attribute vec4 aS;
      uniform float uTime, uSz;
      uniform vec2 uWind;
      uniform vec3 uBoxMin, uBoxSize, uDrift;
      varying float vA;
      varying float vS;
      varying float vKind, vAngle;
      void main() {
        float sz = aS.w;
        vKind=fract(aS.y*73.42+aS.z*12.98);
        vAngle=aS.z*6.28+uTime*(aS.x-.5)*1.5;
        vS=sz;
        // Reserve one in sixteen flakes for the space in front of nearby roofs.
        // Overscan keeps wrap points outside the frame, even for large crystals.
        if(gl_VertexID%16==0){
          float nearWeight=aS.z;
          float drift=.75+.65*nearWeight;
          float phase=6.28318*aS.x;
          vec2 offset=vec2(
            uWind.x*.00165*drift+.009*sin(uTime*(.58+sz)+phase),
            -uTime*(.057+.058*nearWeight+.035*sz)+.004*cos(uTime*.93+phase));
          offset+=uDrift.xy*drift+vec2(cos(vAngle),sin(vAngle))*uDrift.z*.026;
          float aspect=projectionMatrix[1][1]/projectionMatrix[0][0];
          offset.x*=1.77778/aspect;
          vec2 screen=fract(aS.xy+offset)*1.10-.05;
          float depth=mix(52.,14.,nearWeight);
          vec2 xy=(screen*2.-1.)*depth/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
          gl_Position=projectionMatrix*vec4(xy,-depth,1.);
          float lower=1.-smoothstep(.06,.57,screen.y);
          float diameter=1.55+1.6*nearWeight+1.3*sz+.46*lower;
          if(vKind>.978)diameter=7.+4.*nearWeight;
          gl_PointSize=diameter*uSz;
          vA=(.46+.33*sz+.14*nearWeight+.055*lower)*(1.-.58*smoothstep(.28,.92,screen.y));
          return;
        }
        float spd = (0.80 + sz * 1.35) * 14.5;
        vec3 p;
        p.z = uBoxSize.z - mod(aS.z * uBoxSize.z + uTime * spd, uBoxSize.z);
        float k = 0.55 + sz * 0.55;
        // Reject fully faded flakes before wind trigonometry and rasterization.
        if(p.z<.4||p.z>uBoxSize.z-.4){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;vA=0.;return;}
        p.x = mod(aS.x * uBoxSize.x + uWind.x * k + sin(uTime * (0.65 + sz) + aS.x * 40.0) * 3.6, uBoxSize.x);
        p.y = mod(aS.y * uBoxSize.y + uWind.y * k + cos(uTime * 0.72 + aS.y * 30.0) * 2.4, uBoxSize.y);
        vec4 mv = viewMatrix * vec4(uBoxMin + p, 1.0);
        gl_Position = projectionMatrix * mv;
        if(mv.z<=-515.||mv.z>=-8.||any(greaterThan(abs(gl_Position.xy),gl_Position.ww*1.08))){
          gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;vA=0.;return;
        }
        float vis=smoothstep(0.,13.,p.z)*(1.-smoothstep(uBoxSize.z-15.,uBoxSize.z,p.z))*smoothstep(8.,75.,-mv.z);
        float distScale = clamp(620.0 / max(150.0, -mv.z), 0.45, 2.6);
        gl_PointSize = clamp((0.94 + sz * 1.68) * uSz * distScale, 1.15, 4.5);
        if(vKind>.978)gl_PointSize*=1.+1.9*smoothstep(1.35,2.4,distScale);
        float distFade = 1.0 - smoothstep(165.0, 515.0, -mv.z);
        vA = (0.42 + 0.50 * sz) * vis * distFade;

      }`,
    fragmentShader: `
      varying float vA;
      varying float vS;
      varying float vKind, vAngle;
      uniform float uDay;
      void main() {
        if (vA < 0.01) discard;
        vec2 c = gl_PointCoord - 0.5;
        if(vKind>.978){
          float r=length(c);
          float theta=mod(atan(c.y,c.x+.00001)+vAngle+0.523599,1.047198)-.523599;
          vec2 q=r*vec2(cos(theta),abs(sin(theta)));
          float fork=abs(q.x-q.y-.235);
          float shape=min(q.y,max(fork,q.y-.112));
          if(r>.49||shape>.057)discard;
          gl_FragColor=vec4(.89,.95,1.,vA*.88);return;
        }
        if(vKind>.80)c=mat2(cos(vAngle),sin(vAngle),-sin(vAngle),cos(vAngle))*c*vec2(1.,1.43);
        float r2 = dot(c, c) * 4.0;
        if (r2 > 1.0) discard;
        float alpha = vA * exp(-r2 * 0.94) * (1.0 - r2 * 0.7);
        vec3 col = mix(vec3(0.82, 0.90, 1.0), vec3(1.0), smoothstep(0.15, 0.65, vS));
        gl_FragColor = vec4(col * mix(1.0, 0.97, uDay), alpha);
      }`,
  });
  const p = new THREE.Points(g, m);
  p.frustumCulled = false;
  return p;
}

/* ---------------- Chimney Smoke + Hot Cocoa Steam (Perspective Gaussian Alpha Puffs) ---------------- */
export function smokePoints(origins) {
  const per = 20;
  const n = origins.length * per;
  const pos = new Float32Array(n * 3);
  const s = new Float32Array(n * 4);
  const o = new Float32Array(n * 4);
  origins.forEach((c, i) => {
    const sc = c[3] ?? 1.0;
    for (let k = 0; k < per; k++) {
      const j = i * per + k;
      s.set([k / per, Math.random(), Math.random(), Math.random()], j * 4);
      o.set([c[0], c[1], c[2], sc], j * 4);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aS', new THREE.BufferAttribute(s, 4));
  g.setAttribute('aO', new THREE.BufferAttribute(o, 4));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);

  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uWind: { value: new THREE.Vector2(6, 2) },
      uSz: { value: 1 },
      uDay: { value: 0 },
    },
    vertexShader: `
      attribute vec4 aS;
      attribute vec4 aO;
      uniform float uTime, uSz;
      uniform vec2 uWind;
      varying float vA;
      varying float vSc;
      void main() {
        float sc = aO.w;
        float life = mix(3.6, 8.8, sc);
        float t = mod(uTime + aS.x * life, life) / life;
        vec3 drift = vec3(
          uWind.x * t * t * (5.0 * sc) + sin(t * 6.5 + aS.y * 20.0) * (1.8 * sc),
          uWind.y * t * t * (5.0 * sc) + cos(t * 5.2 + aS.z * 20.0) * (1.2 * sc),
          1.5 + t * (40.0 * sc)
        );
        vec4 mv = viewMatrix * vec4(aO.xyz + drift, 1.0);
        gl_Position = projectionMatrix * mv;
        float distScale = clamp(620.0 / max(180.0, -mv.z), 0.5, 2.2);
        gl_PointSize = max(2.0, (2.8 + t * 12.0 * sc) * uSz * distScale);
        vA = (1.0 - t) * smoothstep(0.0, 0.14, t) * mix(0.21, 0.29, sc);
        vSc = sc;
      }`,
    fragmentShader: `
      varying float vA;
      varying float vSc;
      uniform float uDay;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float lobe = 1.0 + 0.16 * sin(atan(c.y, c.x + 0.0001) * 5.0 + vA * 46.0);
        float r = length(c) * 2.0 * lobe;
        if (r > 1.0) discard;
        float a = vA * 1.25 * exp(-r * r * 1.7) * (1.0 - r * r);
        vec3 col = mix(vec3(0.98, 0.95, 0.90), vec3(0.78, 0.86, 0.99), step(0.6, vSc));
        gl_FragColor = vec4(mix(col, vec3(0.94, 0.96, 0.99), uDay), a);
      }`,
  });
  const p = new THREE.Points(g, m);
  p.frustumCulled = false;
  return p;
}

/* ---------------- Low Mist: wide soft veils that drift among the trees and always face the viewer ---------------- */
export function mistVeils(spots) {
  const g = new THREE.BufferGeometry();
  const n = spots.length;
  const pos = new Float32Array(n * 18), place = new Float32Array(n * 24), size = new Float32Array(n * 24);
  const corner = [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]];
  spots.forEach(([x, y, z, w, h, k = 1], i) => {
    corner.forEach(([cx, cy], j) => {
      pos.set([cx, cy, 0], (i * 6 + j) * 3);
      place.set([x, y, z, i * 7.31], (i * 6 + j) * 4);
      size.set([w, h, k, 0], (i * 6 + j) * 4);
    });
  });
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aPlace', new THREE.BufferAttribute(place, 4));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 4));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uTint: { value: new THREE.Vector3(0.2, 0.3, 0.45) },
      uAmount: { value: 1 },
    },
    vertexShader: `
      attribute vec4 aPlace, aSize;
      varying vec2 vP;
      varying float vSeed, vK, vRatio;
      void main() {
        vec3 to = aPlace.xyz - cameraPosition;
        vec2 side = normalize(vec2(to.y, -to.x));
        vP = position.xy;
        vSeed = aPlace.w;
        vRatio = aSize.x / aSize.y;
        // veils close to the lens thin out instead of washing over the picture
        vK = aSize.z * smoothstep(150.0, 330.0, length(to));
        vec3 wp = aPlace.xyz + vec3(side * position.x * aSize.x, position.y * aSize.y);
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }`,
    fragmentShader: `
      uniform float uTime, uAmount;
      uniform vec3 uTint;
      varying vec2 vP;
      varying float vSeed, vK, vRatio;
      float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
        return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), u.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      void main() {
        vec2 p = vec2(vP.x * vRatio * 0.55 + vSeed + uTime * 0.018, vP.y * 1.3 - uTime * 0.006);
        float cloud = noise(p) * 0.55 + noise(p * 2.1 + 5.0) * 0.30 + noise(p * 4.3 + 11.0) * 0.15;
        float body = smoothstep(0.0, 0.34, vP.y) * pow(1.0 - vP.y, 1.6) * (1.0 - vP.x * vP.x) * (1.0 - vP.x * vP.x);
        float a = body * smoothstep(0.18, 0.70, cloud) * vK * uAmount;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uTint, min(a, 0.8));
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false;
  mesh.layers.set(1);
  mesh.renderOrder = -1;
  return mesh;
}

/* ---------------- Interactive Celebration Sparkle Bursts ---------------- */
export function burstPoints(maxCount = 180) {
  const pos = new Float32Array(maxCount * 3);
  const col = new Float32Array(maxCount * 3);
  const sz = new Float32Array(maxCount);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aSz', new THREE.BufferAttribute(sz, 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);

  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uSz: { value: 1 } },
    vertexShader: `
      attribute vec3 aCol;
      attribute float aSz;
      uniform float uSz;
      varying vec3 vCol;
      varying float vVis;
      void main() {
        vec4 mv = viewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float distScale = clamp(620.0 / max(180.0, -mv.z), 0.5, 2.2);
        gl_PointSize = max(0.0, aSz * 1.4 * uSz * distScale);
        vCol = aCol;
        vVis = step(0.15, aSz);
      }`,
    fragmentShader: `
      varying vec3 vCol;
      varying float vVis;
      void main() {
        if (vVis < 0.5) discard;
        vec2 c = gl_PointCoord - 0.5;
        float star = sqrt(abs(c.x)) + sqrt(abs(c.y));
        if (star > 0.86) discard;
        gl_FragColor = vec4(vCol * 1.25, 1.0 - smoothstep(0.55, 0.86, star));
      }`,
  });
  const pts = new THREE.Points(g, m);
  pts.frustumCulled = false;

  const pool = [];
  let cursor = 0;
  for (let i = 0; i < maxCount; i++) {
    pool.push({ x: 0, y: 0, z: -999, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 1, r: 1, g: 0.9, b: 0.4 });
  }

  function spawn(x, y, z, count = 26, palette = [[1.0, 0.88, 0.35], [1.0, 0.97, 0.78], [0.65, 0.88, 1.0]]) {
    for (let k = 0; k < count; k++) {
      const p = pool[cursor];
      cursor = (cursor + 1) % maxCount;
      const a = Math.random() * Math.PI * 2;
      const sp = 8 + Math.random() * 24;
      const c = palette[k % palette.length];
      p.x = x + (Math.random() - 0.5) * 6;
      p.y = y + (Math.random() - 0.5) * 6;
      p.z = z + (Math.random() - 0.5) * 6;
      p.vx = Math.cos(a) * sp;
      p.vy = Math.sin(a) * sp;
      p.vz = 14 + Math.random() * 26;
      p.life = 0.75 + Math.random() * 0.75;
      p.maxLife = p.life;
      p.r = c[0];
      p.g = c[1];
      p.b = c[2];
    }
  }

  function tick(dt) {
    let any = false;
    for (let i = 0; i < maxCount; i++) {
      const p = pool[i];
      if (p.life > 0) {
        any = true;
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        p.vz -= 28 * dt;
        const f = Math.max(0, p.life / p.maxLife);
        pos[i * 3] = p.x;
        pos[i * 3 + 1] = p.y;
        pos[i * 3 + 2] = p.z;
        col[i * 3] = p.r;
        col[i * 3 + 1] = p.g;
        col[i * 3 + 2] = p.b;
        sz[i] = f > 0.15 ? 1.5 + f * 2.2 : 0.0;
      } else if (sz[i] > 0) {
        any = true;
        sz[i] = 0;
      }
    }
    if (any) {
      g.attributes.position.needsUpdate = true;
      g.attributes.aCol.needsUpdate = true;
      g.attributes.aSz.needsUpdate = true;
    }
  }

  return { points: pts, spawn, tick };
}

/* ---------------- Dynamic Fading Ice-Skate Blade Trails ---------------- */
export function skateTrails({ cx = 0, cy = 0, ax = 54, ay = 36, z = 0.76, maxSegs = 4096, life = 15.5 } = {}) {
  const vertCount = maxSegs * 6;
  const pos = new Float32Array(vertCount * 3);
  const meta = new Float32Array(vertCount * 3); // (side in [-1..1], birthTime, pressure)
  for (let i = 0; i < vertCount; i++) meta[i * 3 + 1] = -1e5;

  const g = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(pos, 3);
  const metaAttr = new THREE.BufferAttribute(meta, 3);
  posAttr.setUsage(THREE.DynamicDrawUsage);
  metaAttr.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('position', posAttr);
  g.setAttribute('aMeta', metaAttr);
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx, cy, z), 1e5);

  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2,
    uniforms: {
      uTime: { value: 0 },
      uLife: { value: life },
      uDay: { value: 0 },
    },
    vertexShader: `
      attribute vec3 aMeta;
      varying float vSide;
      varying float vBirth;
      varying float vPress;
      void main() {
        vSide = aMeta.x;
        vBirth = aMeta.y;
        vPress = aMeta.z;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform float uTime, uLife, uDay;
      varying float vSide;
      varying float vBirth;
      varying float vPress;
      void main() {
        float age = uTime - vBirth;
        if (age < 0.0 || age > uLife || vPress <= 0.01) discard;
        float u = age / uLife;
        float fade = pow(1.0 - smoothstep(0.22, 1.0, u), 1.35);
        float d = abs(vSide);
        // Razor-crisp pulverized frost core + soft etched ice groove shoulder
        float core = smoothstep(0.68, 0.0, d);
        float halo = smoothstep(1.0, 0.18, d);
        float fresh = exp(-age * 0.85);
        vec3 grooveCol = mix(vec3(0.64, 0.82, 0.98), vec3(0.84, 0.93, 1.0), uDay);
        vec3 frostCol  = mix(vec3(0.88, 0.96, 1.05), vec3(0.99, 1.00, 1.02), uDay);
        vec3 col = mix(grooveCol, frostCol, clamp(core * 0.72 + fresh * 0.35, 0.0, 1.0));
        float alpha = (halo * 0.36 + core * 0.44 + fresh * core * 0.18) * fade * clamp(vPress, 0.25, 1.15);
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
      }`,
  });

  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false;

  let cursor = 0;
  let dirty = false;
  const rxLim = Math.max(4, ax - 1.4);
  const ryLim = Math.max(4, ay - 1.4);

  function writeQuad(ax0, ay0, bx0, by0, t0, p0, ax1, ay1, bx1, by1, t1, p1) {
    const base = cursor * 6;
    cursor = (cursor + 1) % maxSegs;
    const setV = (vi, vx, vy, side, bt, pr) => {
      const k = (base + vi) * 3;
      pos[k] = vx; pos[k + 1] = vy; pos[k + 2] = z;
      meta[k] = side; meta[k + 1] = bt; meta[k + 2] = pr;
    };
    setV(0, ax0, ay0, -1, t0, p0);
    setV(1, bx0, by0,  1, t0, p0);
    setV(2, ax1, ay1, -1, t1, p1);
    setV(3, bx0, by0,  1, t0, p0);
    setV(4, bx1, by1,  1, t1, p1);
    setV(5, ax1, ay1, -1, t1, p1);
    dirty = true;
  }

  function makeEmitter(halfWidth = 0.26) {
    let active = false;
    let hasEdge = false;
    let px = 0, py = 0, pt = 0, pp = 0;
    let plx = 0, ply = 0, prx = 0, pry = 0;
    let strokeDist = 0;

    return {
      breakStroke() {
        active = false;
        hasEdge = false;
        strokeDist = 0;
      },
      step(x, y, t, onIce, pressure = 1.0) {
        const inside = ((x - cx) / rxLim) ** 2 + ((y - cy) / ryLim) ** 2 <= 1.0;
        if (!onIce || !inside) {
          active = false;
          hasEdge = false;
          strokeDist = 0;
          return;
        }
        if (!active) {
          active = true;
          hasEdge = false;
          px = x; py = y; pt = t; pp = pressure * 0.45;
          strokeDist = 0;
          return;
        }
        const dx = x - px;
        const dy = y - py;
        const d = Math.hypot(dx, dy);
        if (d > 6.5) {
          px = x; py = y; pt = t; pp = pressure * 0.45;
          hasEdge = false;
          strokeDist = 0;
          return;
        }
        if (d < 0.34) return;

        strokeDist += d;
        const nx = -dy / d;
        const ny = dx / d;
        const taper = 0.48 + 0.52 * Math.min(1, strokeDist / 2.2);
        const w = halfWidth * taper * (0.78 + 0.24 * Math.min(1.3, pressure));
        const clx = x + nx * w, cly = y + ny * w;
        const crx = x - nx * w, cry = y - ny * w;
        if (!hasEdge) {
          const w0 = w * 0.45;
          plx = px + nx * w0; ply = py + ny * w0;
          prx = px - nx * w0; pry = py - ny * w0;
          hasEdge = true;
        }
        writeQuad(plx, ply, prx, pry, pt, pp, clx, cly, crx, cry, t, pressure);
        px = x; py = y; pt = t; pp = pressure;
        plx = clx; ply = cly; prx = crx; pry = cry;
      },
    };
  }

  function update(t, uDay = 0) {
    if (dirty) {
      posAttr.needsUpdate = true;
      metaAttr.needsUpdate = true;
      dirty = false;
    }
    m.uniforms.uTime.value = t;
    m.uniforms.uDay.value = uDay;
  }

  return { mesh, makeEmitter, update };
}

/* ---------------- Post-Processing: Smooth 24-Bit Sky, Aurora, Moon, HDR Bloom & ACES Grade ---------------- */
export const HALO = `
vec3 halo(vec2 vUv,vec2 px){
    vec3 scatter=vec3(0.);
    for(int i=0;i<3;i++){
      if(uBlur==1&&i==1)continue;
      float lod=float(i)+1.4+log2(max(0.65,res.y/540.0));
      vec2 r=exp2(lod)*px*1.1;
      vec3 light=textureLod(tLights,vUv+r,lod).rgb+textureLod(tLights,vUv-r,lod).rgb
                +textureLod(tLights,vUv+vec2(r.x,-r.y),lod).rgb
                +textureLod(tLights,vUv+vec2(-r.x,r.y),lod).rgb;
      scatter+=light*(0.175-0.032*float(i));
    }

    return scatter*(uBlur==1?1.5:1.);
}`;
export const POST_FRAG = `
uniform sampler2D tC, tI, tLights;
uniform int uBlur;
uniform float uForest;
uniform vec2 res;
${HALO}
uniform vec2 uMoonAt; // screen fraction
uniform float uTime, uDay, uDusk, uDawn, uHoverObj, uGlow, uPan, uHor, uAurora, uEvents, uOutline;
uniform float uExposure, uContrast, uSkyGain;
uniform sampler2D tDepth, tSoft, tAir;
uniform int uAirDiv;
uniform float uShade;
uniform float uNear, uFar, uFocus, uDof;
varying vec2 vUv;

float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

float snoise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), u.x),
             mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), u.x), u.y);
}

float idAt(vec2 uv) {
  vec4 c = texture2D(tI, uv);
  return floor(c.r * 255.0 + 0.5) * 65536.0 + floor(c.g * 255.0 + 0.5) * 256.0 + floor(c.b * 255.0 + 0.5);
}

const mat2 TURN = mat2(0.80, 0.60, -0.60, 0.80);
float puff(vec2 p) {
  float v = 0.0, a = 0.52;
  for (int i = 0; i < 5; i++) { v += a * snoise2(p); p = TURN * p * 2.07 + 3.7; a *= 0.5; }
  return v;
}

/* The near side of the moon, seas in their real places */
float mare(vec2 d, vec2 at, vec2 size) { return smoothstep(1.75, 0.35, length((d - at) / size)); }
vec3 moonFace(vec2 d) { // d: disc coordinates, radius 1
  float rough = snoise2(d * 5.0 + 2.0) * 0.5 + snoise2(d * 11.0) * 0.3 + snoise2(d * 23.0) * 0.2;
  vec2 w = d + (vec2(snoise2(d * 4.0 + 7.0), snoise2(d * 4.0 + 31.0)) - 0.5) * 0.16;
  float sea = mare(w, vec2(-0.30, 0.50), vec2(0.30, 0.27));            // Imbrium
  sea = max(sea, mare(w, vec2(0.23, 0.44), vec2(0.18, 0.17)));         // Serenitatis
  sea = max(sea, mare(w, vec2(0.43, 0.14), vec2(0.23, 0.18)));         // Tranquillitatis
  sea = max(sea, mare(w, vec2(0.76, 0.28), vec2(0.10, 0.13)));         // Crisium
  sea = max(sea, mare(w, vec2(0.70, -0.08), vec2(0.13, 0.20)) * 0.9);  // Fecunditatis
  sea = max(sea, mare(w, vec2(0.48, -0.26), vec2(0.12, 0.12)) * 0.85); // Nectaris
  sea = max(sea, mare(w, vec2(-0.66, 0.18), vec2(0.22, 0.42)) * 0.9);  // Procellarum
  sea = max(sea, mare(w, vec2(-0.20, -0.34), vec2(0.25, 0.18)) * 0.85); // Nubium
  sea = max(sea, mare(w, vec2(-0.57, -0.40), vec2(0.13, 0.13)));       // Humorum
  sea = max(sea, mare(w, vec2(0.02, 0.80), vec2(0.46, 0.06)) * 0.6);   // Frigoris
  vec2 ty = d - vec2(-0.10, -0.70);                                    // Tycho and its rays
  float ray = pow(0.5 + 0.5 * cos(atan(ty.y, ty.x) * 9.0 + snoise2(d * 3.0) * 3.0), 2.0) * smoothstep(0.85, 0.05, length(ty)) * 0.035;
  ray += smoothstep(0.13, 0.02, length(ty)) * 0.08;
  float tone = 0.90 + (rough - 0.5) * 0.26 - sea * 0.25 + ray;
  vec3 c = mix(vec3(0.80, 0.83, 0.90), vec3(1.06, 1.01, 0.90), smoothstep(0.45, 0.98, tone)) * tone;
  return c * (1.0 - 0.24 * pow(length(d), 5.0));
}

vec3 skyColor(vec2 uv, vec2 fp) {
  // measured in screen heights: fixed to the hills when the view turns
  vec2 q = vec2(uv.x * res.x / res.y - uPan, uv.y - uHor);
  float t = clamp(q.y / max(0.10, 1.0 - uHor), 0.0, 1.0);
  float soft = t + (snoise2(q * vec2(2.2, 9.0)) - 0.5) * 0.05;

  vec3 hN = vec3(0.205, 0.300, 0.455), mN = vec3(0.105, 0.170, 0.335), tN = vec3(0.052, 0.078, 0.200);
  vec3 hD = vec3(0.90, 0.955, 1.00), mD = vec3(0.46, 0.68, 0.90), tD = vec3(0.175, 0.385, 0.68);
  // golden while the sun is still about, then rose and violet
  float late = 1.0 - smoothstep(0.05, 0.50, uDay);
  vec3 hS = mix(vec3(1.34, 0.86, 0.42), vec3(0.98, 0.47, 0.36), late);
  vec3 mS = mix(vec3(1.00, 0.53, 0.42), vec3(0.50, 0.27, 0.50), late);
  vec3 tS = mix(vec3(0.36, 0.38, 0.64), vec3(0.105, 0.125, 0.345), late);
  vec3 hR = vec3(1.06, 0.72, 0.58), mR = vec3(0.68, 0.50, 0.70), tR = vec3(0.20, 0.30, 0.60);

  vec3 hz = mix(mix(mix(hN, hD, uDay), hS, uDusk), hR, uDawn);
  vec3 md = mix(mix(mix(mN, mD, uDay), mS, uDusk), mR, uDawn);
  vec3 tp = mix(mix(mix(tN, tD, uDay), tS, uDusk), tR, uDawn);
  vec3 c = mix(mix(hz, md, smoothstep(0.02, 0.50, soft)), tp, smoothstep(0.34, 1.0, soft));

  float night = (1.0 - uDay) * (1.0 - uDusk * 0.62) * (1.0 - uDawn * 0.55);
  float gold = max(uDusk, uDawn);

  // the sun has just gone behind the western shoulder
  if (uDay + gold > 0.05) {
    float sd = length((q - vec2(0.10, mix(0.02, 0.22, uDay * (1.0 - gold)))) * vec2(0.80, 1.45));
    c += mix(vec3(0.60, 0.72, 0.84), mix(vec3(0.95, 0.36, 0.20), vec3(1.10, 0.60, 0.22), uDay), gold)
       * (exp(-sd * 3.1) * mix(0.18, 0.62, gold));
  }

  // Aurora curtains: folded ribbons with rays reaching up
  if (uAurora > 0.01 && night > 0.05) {
    float ax = q.x * 2.1;
    float fold = sin(ax * 2.1 + uTime * 0.09) * 0.35 + sin(ax * 4.7 - uTime * 0.06) * 0.16;
    float foot = 0.30 + fold * 0.24;
    float up = t - foot;
    float rays = 0.45 + 0.55 * snoise2(vec2(ax * 17.0 + fold * 6.0 + uTime * 0.16, t * 0.8));
    float aur = smoothstep(-0.05, 0.03, up) * exp(-max(up, 0.0) * 3.6) * rays * (0.45 + 0.55 * snoise2(vec2(ax * 1.6 - uTime * 0.03, 2.0)));
    c += mix(vec3(0.10, 0.80, 0.52), vec3(0.42, 0.26, 0.86), smoothstep(0.0, 0.55, up)) * aur * uAurora * night * 0.30;
  }

  // Stars, a few of them bright; shooting star
  if (night > 0.02) {
    vec2 sp = q * 292.0 + 700.0;
    vec2 cell = floor(sp), f = fract(sp) - 0.5;
    float rs = h2(cell);
    if (rs > 0.9925) {
      float twinkle = 0.62 + 0.38 * sin(uTime * (0.8 + rs * 7.0) + rs * 100.0);
      float size = 0.35 + 0.65 * fract(rs * 7919.0);
      vec3 sCol = mix(vec3(0.80, 0.90, 1.0), vec3(1.0, 0.94, 0.80), step(0.995, rs));
      c += sCol * smoothstep(0.46, 0.05, length(f)) * twinkle * size * night * smoothstep(0.08, 0.42, t);
    }
    vec2 sp2 = sp / 7.0;
    float r2 = h2(floor(sp2) + 19.3);
    if (r2 > 0.978) {
      vec2 lc = (fract(sp2) - 0.5) * 7.0;
      float ray = exp(-dot(lc, lc) * 2.2) + 0.55 * (exp(-abs(lc.x) * 3.4) * exp(-abs(lc.y) * 1.0) + exp(-abs(lc.y) * 3.4) * exp(-abs(lc.x) * 1.0));
      c += vec3(1.0, 0.93, 0.76) * min(ray, 1.0) * (0.68 + 0.32 * sin(uTime * 1.3 + r2 * 60.0)) * night * smoothstep(0.20, 0.55, t) * 0.8;
    }

    float interval = 240.0/max(1.0,uEvents);
    float cyc = floor((uTime+interval-8.0)/interval);
    float ct = mod(uTime+interval-8.0,interval);
    if(uEvents>0.0 && ct<1.6){
      float f=ct/1.6;
      vec2 head = vec2(0.25 + 0.55 * h2(vec2(cyc, 3.1)) + f * 0.18, 0.87 + 0.09 * h2(vec2(cyc, 7.7)) - f * 0.10);
      vec2 dir = normalize(vec2(0.18, -0.10));
      vec2 rel = uv - head;
      float along = dot(rel, -dir);
      float perp = abs(rel.x * dir.y - rel.y * dir.x);
      if (along > 0.0 && along < 0.075 && perp < 0.0032)
        c += vec3(0.95, 0.98, 1.0) * (1.0 - along / 0.075) * sin(f * 3.14159) * smoothstep(0.0032, 0.0, perp) * night;
    }
  }

  // The moon
  float mVis = clamp(1.0 - uDay * 3.2, 0.0, 1.0), nearMoon = 0.0, clear = 1.0;
  if (mVis > 0.01) {
    vec2 d = (uv - uMoonAt) * vec2(res.x / res.y, 1.0) / 0.040;
    float md = length(d), out1 = max(md - 1.0, 0.0);
    nearMoon = exp(-out1 * 0.42) * mVis;
    c += (vec3(0.62, 0.70, 0.84) * exp(-out1 * 2.6) * 0.42 + vec3(0.30, 0.42, 0.66) * exp(-out1 * 0.42) * 0.34) * mVis;
    clear = 1.0 - 0.75 * mVis * smoothstep(1.9, 0.9, md); // clouds thin out across its face
    float disc = smoothstep(1.0, 1.0 - 0.05 * min(1.0, 1080.0 / res.y), md);
    if (disc > 0.001) c = mix(c, moonFace(d) * 1.42, disc * mix(0.72, 1.0, night) * mVis);
  }

  // Two cloud layers: combed ice cloud high up, and a bank of cumulus resting behind the summits
  {
    float drift = uTime * 0.0016;
    vec2 hp = vec2(q.x * 1.25 + drift * 1.6, q.y * 9.0 - q.x * 0.9);
    hp += (snoise2(hp * 0.9 + 5.0) - 0.5) * vec2(1.1, 0.5);
    float veil = puff(hp * vec2(1.0, 1.35)) * 0.72 + puff(hp * vec2(3.4, 5.2) + 11.0) * 0.28;
    veil = smoothstep(0.47, 0.80, veil) * smoothstep(0.10, 0.45, t);
    vec3 veilCol = mix(vec3(0.17, 0.235, 0.37) + vec3(0.42, 0.46, 0.50) * nearMoon, vec3(1.04, 1.05, 1.06), uDay);
    veilCol = mix(veilCol, mix(vec3(0.92, 0.38, 0.40), vec3(1.42, 0.82, 0.52), uDay), gold);
    c = mix(c, veilCol, veil * clear * mix(0.40, mix(0.62, 0.78, gold), max(uDay, gold)));

    vec2 bp = vec2(q.x * 3.3 + drift * 3.0, q.y * 7.6 + 1.7);
    vec2 warp = vec2(snoise2(bp * 1.7 + 8.0), snoise2(bp * 1.7 + 19.0)) - 0.5;
    float d0 = puff(bp + warp * 0.55);
    float gate = 0.455 + 0.17 * smoothstep(0.30, 1.0, t) + 0.16 * (snoise2(vec2(q.x * 1.1 + drift, 3.0)) - 0.5);
    float body = smoothstep(gate, gate + 0.13, d0);
    if (body > 0.003) {
      vec2 toward = mix(vec2(-0.16, 0.22), vec2(-0.24, -0.10), gold); // lit from above, or from under at sunset
      float d1 = puff(bp + warp * 0.55 + toward);
      float lit = smoothstep(-0.10, 0.17, d0 - d1);
      vec3 cs = mix(vec3(0.080, 0.118, 0.225), vec3(0.62, 0.735, 0.90), uDay);
      vec3 cl = mix(vec3(0.200, 0.270, 0.410) + vec3(0.46, 0.48, 0.50) * nearMoon, vec3(1.12, 1.10, 1.06), uDay);
      cs = mix(cs, mix(vec3(0.27, 0.19, 0.38), vec3(0.62, 0.42, 0.56), uDay), gold);
      cl = mix(cl, mix(vec3(1.02, 0.42, 0.34), vec3(1.55, 0.92, 0.50), uDay), gold);
      vec3 cloud = mix(cs, cl, lit);
      c = mix(c, cloud, body * clear * mix(0.62, 0.90, max(uDay, gold)));
    }
  }
  return c;
}

float viewDist(float d) { return uNear * uFar / (uFar - d * (uFar - uNear)); }

// Bring the reduced-size air pass back to full size without bleeding across silhouettes
vec4 airAt(vec2 fp) {
  float z = viewDist(texelFetch(tDepth, ivec2(fp), 0).r);
  vec2 p = fp / float(uAirDiv) - 0.5;
  ivec2 b = ivec2(floor(p)), top = textureSize(tAir, 0) - 1, dt = textureSize(tDepth, 0) - 1;
  vec2 f = fract(p);
  vec4 sum = vec4(0.0);
  float w = 0.0;
  for (int i = 0; i < 4; i++) {
    ivec2 o = ivec2(i & 1, i >> 1);
    ivec2 q = clamp(b + o, ivec2(0), top);
    float dz = abs(viewDist(texelFetch(tDepth, min(q * uAirDiv, dt), 0).r) - z);
    vec2 m = mix(1.0 - f, f, vec2(o));
    float k = (m.x * m.y + 0.001) / (0.004 + dz / z);
    sum += texelFetch(tAir, q, 0) * k;
    w += k;
  }
  return sum / w;
}

vec3 softToneMap(vec3 x) {
  return (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
}

void main() {
  vec2 px = 1.0 / res;
  vec2 fp = vUv * res;
  vec4 cc = texture2D(tC, vUv);
  float v = uHoverObj > 15.5 ? idAt(vUv) : 0.0;
  float obj = floor(v / 256.0);
  vec3 col = cc.rgb;

  // Soft lens: the far valley and the nearest roofs melt a little, the square stays sharp
  if (uDof > 0.01) {
    float d = texture2D(tDepth, vUv).r;
    if (d < 0.99999) {
      float dist = uNear * uFar / (uFar - d * (uFar - uNear));
      float rel = (dist - uFocus) / uFocus;
      float coc = max(0.92 * smoothstep(0.22, 1.0, rel), 0.85 * smoothstep(0.24, 0.52, -rel));
      vec4 soft = texture2D(tSoft, vUv); // divide by coverage so the empty sky never darkens a ridge
      col = mix(col, soft.rgb / max(soft.a, 0.05), coc * uDof);
    }
  }

  if (cc.a < 1.0) {
    col += skyColor(vUv, fp) * uSkyGain * (1.0 - cc.a);
  }

  // Contact shade gathers where things meet, then lamplight hangs in the cold air
  vec4 air = airAt(fp);
  if (cc.a > 0.5) {
    float bright = max(col.r, col.g);
    float shut = (1.0 - air.a) * uShade * (1.0 - smoothstep(0.75, 1.35, bright));
    col *= mix(vec3(1.0), mix(vec3(0.20, 0.21, 0.32), vec3(0.34, 0.40, 0.60), uDay), shut);
  }
  col += air.rgb * (1.0 - 0.45 * clamp(col, 0.0, 1.0));

  // Three spatial scales of warm diffusion. Bilinear samples soften only the halos.
  if(uGlow>0.0 && uBlur<3){
    col+=texture2D(tLights,vUv).rgb*vec3(1.,.64,.31)*uGlow;
  }else if(uGlow>0.0){
    vec3 scatter=halo(vUv,px);
    col+=scatter*vec3(1.0,0.64,0.31)*uGlow;
  }

  // Master exposure + natural winter color grading + soft-shoulder filmic HDR tone mapping
  col *= uExposure;
  float lum0 = dot(col, vec3(0.30, 0.55, 0.15));
  float shad = (1.0 - smoothstep(0.0, 0.42, lum0)) * (1.0 - uDay);
  col = mix(col, col * vec3(0.87, 0.94, 1.08) + vec3(0.0, 0.003, 0.011), shad * 0.46);

  vec3 mapped = softToneMap(col * mix(0.92, 0.86, uDay));
  col = mix(clamp(col, 0.0, 1.0), mapped, 0.68);
  col = pow(clamp(col, 0.0, 1.0), vec3(mix(1.06, 0.99, uDay)));

  // Smooth Hermite S-curve contrast control (preserves true black & highlight roll-off)
  if (uContrast >= 1.0) {
    vec3 sc = col * col * (3.0 - 2.0 * col);
    col = mix(col, sc, clamp((uContrast - 1.0) * 0.90, 0.0, 0.85));
  } else {
    col = mix(vec3(0.38), col, clamp(0.35 + 0.65 * uContrast, 0.25, 1.0));
  }

  // Optional subtle ambient crease / retro pixel outlines (disabled or whisper-light in realistic HD mode)
  if (uOutline > 0.01) {
    float vL = idAt(vUv - vec2(px.x, 0.0));
    float vR = idAt(vUv + vec2(px.x, 0.0));
    float vU = idAt(vUv + vec2(0.0, px.y));
    float vD = idAt(vUv - vec2(0.0, px.y));
    float oL = floor(vL / 256.0), oR = floor(vR / 256.0), oU = floor(vU / 256.0), oD = floor(vD / 256.0);

    bool bg = obj < 15.5;
    float fgCount = step(15.5, oL) + step(15.5, oR) + step(15.5, oU) + step(15.5, oD);
    vec3 edgeCol = mix(vec3(0.06, 0.09, 0.22), vec3(0.20, 0.27, 0.44), uDay);

    if (bg && fgCount > 0.5) {
      float cov = clamp(fgCount / 2.6, 0.0, 1.0) * 0.55 * uOutline;
      col = mix(col, edgeCol, cov);
    } else if (!bg) {
      bool diffObj = (oL >= 15.5 && oL != obj && obj > oL)
                  || (oR >= 15.5 && oR != obj && obj > oR)
                  || (oU >= 15.5 && oU != obj && obj > oU)
                  || (oD >= 15.5 && oD != obj && obj > oD);
      bool diffSub = (oL == obj && vL != v && v > vL)
                  || (oR == obj && vR != v && v > vR)
                  || (oU == obj && vU != v && v > vU)
                  || (oD == obj && vD != v && v > vD);
      if (diffObj) col = mix(col, edgeCol, 0.26 * uOutline);
      else if (diffSub) col *= mix(1.0, 0.90, uOutline);
    }
  }

  // Whole-object interactive hover highlight
  if (uHoverObj > 15.5) {
    float oL = floor(idAt(vUv - vec2(px.x, 0.0)) / 256.0);
    float oR = floor(idAt(vUv + vec2(px.x, 0.0)) / 256.0);
    float oU = floor(idAt(vUv + vec2(0.0, px.y)) / 256.0);
    float oD = floor(idAt(vUv - vec2(0.0, px.y)) / 256.0);
    bool isH = abs(obj - uHoverObj) < 0.5;
    bool nbH = abs(oL - uHoverObj) < 0.5 || abs(oR - uHoverObj) < 0.5
            || abs(oU - uHoverObj) < 0.5 || abs(oD - uHoverObj) < 0.5;
    if (isH) {
      col += vec3(0.07, 0.06, 0.03) * (0.7 + 0.3 * sin(uTime * 6.0));
    } else if (nbH) {
      col = mix(col, vec3(1.0, 0.92, 0.52), 0.88);
    }
  }

  // Finish: a trace of grain so gradients stay smooth, and a plum-brown vignette
  float lumP = dot(col, vec3(0.30, 0.55, 0.15));
  col = mix(col, col * mix(vec3(1.035, 1.0, 0.93), vec3(1.005, 1.0, 0.985), uDay), smoothstep(0.45, 0.95, lumP));
  float scalePx = max(1.0, res.y / 1080.0);
  float tooth = snoise2(fp * 0.62 / scalePx) * 0.6 + snoise2(fp * 1.37 / scalePx) * 0.4 - 0.5;
  col *= 1.0 + tooth * 0.018;
  vec2 q = vUv - 0.5;
  float edgeShade = smoothstep(0.08, 0.50, q.x * q.x * 1.15 + q.y * q.y * 0.95);
  col = mix(col, col * mix(vec3(0.62, 0.54, 0.66), vec3(0.62, 0.70, 0.84), uDay), edgeShade * (0.80 - 0.45 * uDay));

  // Imperceptible +/- 0.5/255 triangular 24-bit dither
  float d1 = h2(fp);
  float d2 = h2(fp + 7.13);
  col += (d1 + d2 - 1.0) / 255.0;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

export const POST_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;
