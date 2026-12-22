/* Contact shade and lamplight hanging in the cold air, both worked out from the depth buffer at reduced size. */
import * as THREE from 'three';

const VERT = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const DEPTH = `
uniform sampler2D tDepth;
uniform float uNear, uFar;
uniform int uDiv;
float viewZ(ivec2 p) {
  float d = texelFetch(tDepth, min(p * uDiv, textureSize(tDepth, 0) - 1), 0).r;
  return uNear * uFar / (uFar - d * (uFar - uNear));
}`;

// rgb: light scattered toward the eye by each lamp (closed-form integral along the ray). a: how open the spot is.
const AIR = `
${DEPTH}
uniform vec2 uSize, uTan;
uniform vec4 uLamp[65]; // view-space place, strength
uniform int uLamps, uTaps;
varying vec2 vUv;

vec3 place(ivec2 p) {
  float z = viewZ(clamp(p, ivec2(0), ivec2(uSize) - 1));
  return vec3(((vec2(p) + 0.5) / uSize * 2.0 - 1.0) * uTan * z, -z);
}

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec3 P = place(p);
  float z = -P.z;

  float open = 1.0;
  if (uTaps > 0 && z < uFar * 0.9) {
    vec3 l = P - place(p - ivec2(1, 0)), r = place(p + ivec2(1, 0)) - P;
    vec3 d = P - place(p - ivec2(0, 1)), u = place(p + ivec2(0, 1)) - P;
    vec3 n = normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(d.z) < abs(u.z) ? d : u));
    float R = mix(8.5, 46.0, smoothstep(620.0, 1500.0, z)); // valley folds need a wider reach than doorsteps
    float reach = clamp(R / (uTan.y * z) * uSize.y * 0.5, 3.0, uSize.y * 0.12);
    float turn = 6.28318 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float sum = 0.0, R2 = R * R;
    for (int i = 0; i < uTaps; i++) {
      float k = (float(i) + 0.5) / float(uTaps);
      float a = turn + float(i) * 2.399963;
      vec3 v = place(p + ivec2(round(vec2(cos(a), sin(a)) * sqrt(k) * reach))) - P;
      float vv = dot(v, v);
      float near = max(0.0, 1.0 - vv / R2);
      sum += near * near * max(0.0, (dot(v, n) - 0.0007 * z) / sqrt(vv + 0.6));
    }
    open = clamp(1.0 - sum * 5.2 / float(uTaps), 0.0, 1.0);
  }

  vec3 D = vec3((vUv * 2.0 - 1.0) * uTan, -1.0);
  float len = length(D), T = min(z, 2600.0) * len;
  D /= len;
  float glow = 0.0;
  for (int i = 0; i < uLamps; i++) {
    vec3 q = uLamp[i].xyz;
    float b = -dot(D, q);
    float h2 = dot(q, q) - b * b;
    if (h2 > 4900.0) continue;
    float s = inversesqrt(max(h2, 0.0) + 9.0);
    float along = s * (atan((T + b) * s) - atan(b * s));
    float fade = 1.0 - h2 / 4900.0;
    glow += uLamp[i].w * along * fade * fade;
  }
  gl_FragColor = vec4(vec3(1.0, 0.56, 0.20) * glow, open);
}`;

// Depth-aware smoothing: grain melts away on a surface but never crosses to the one behind it.
const SMOOTH = `
${DEPTH}
uniform sampler2D tSrc;
uniform ivec2 uStep;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy), top = textureSize(tSrc, 0) - 1;
  float z = viewZ(p);
  vec4 sum = texelFetch(tSrc, p, 0);
  float w = 1.0;
  for (int i = -3; i <= 3; i++) {
    if (i == 0) continue;
    ivec2 q = clamp(p + uStep * i, ivec2(0), top);
    float k = exp(-float(i * i) * 0.13) * exp(-abs(viewZ(q) - z) / (0.0035 * z) * 0.5);
    sum += texelFetch(tSrc, q, 0) * k;
    w += k;
  }
  gl_FragColor = sum / w;
}`;

export function airLight(renderer) {
  const shared = {
    tDepth: { value: null },
    uNear: { value: 10 },
    uFar: { value: 5400 },
    uDiv: { value: 2 },
  };
  const make = (fragmentShader, uniforms) =>
    new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader,
      uniforms: { ...shared, ...uniforms },
      depthTest: false,
      depthWrite: false,
    });
  const lamps = Array.from({ length: 65 }, () => new THREE.Vector4());
  const air = make(AIR, {
    uSize: { value: new THREE.Vector2() },
    uTan: { value: new THREE.Vector2() },
    uLamp: { value: lamps },
    uLamps: { value: 0 },
    uTaps: { value: 0 },
  });
  const smooth = make(SMOOTH, {
    tSrc: { value: null },
    uStep: { value: new THREE.Vector2() },
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), air);
  quad.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(quad);
  const eye = new THREE.Camera();
  const target = () =>
    new THREE.WebGLRenderTarget(4, 4, {
      depthBuffer: false,
      type: THREE.HalfFloatType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
    });
  const a = target(),
    b = target();
  const v = new THREE.Vector3();
  const draw = (material, dst) => {
    quad.material = material;
    renderer.setRenderTarget(dst);
    renderer.render(scene, eye);
  };
  return {
    texture: a.texture,
    get divisor() {
      return shared.uDiv.value;
    },
    resize(w, h, divisor) {
      shared.uDiv.value = divisor;
      a.setSize(Math.max(4, Math.ceil(w / divisor)), Math.max(4, Math.ceil(h / divisor)));
      b.setSize(a.width, a.height);
      air.uniforms.uSize.value.set(a.width, a.height);
    },
    // list: Vector4 place + pool radius; weight(i) gives the present strength of lamp i
    run(depth, cam, list, count, weight, fire, taps) {
      shared.tDepth.value = depth;
      shared.uNear.value = cam.near;
      shared.uFar.value = cam.far;
      const t = Math.tan((cam.fov * Math.PI) / 360);
      air.uniforms.uTan.value.set(t * cam.aspect, t);
      air.uniforms.uTaps.value = taps;
      let n = 0;
      const put = (x, y, z, w) => {
        if (w < 0.004) return;
        v.set(x, y, z).applyMatrix4(cam.matrixWorldInverse);
        lamps[n++].set(v.x, v.y, v.z, w);
      };
      for (let i = 0; i < count; i++) put(list[i].x, list[i].y, list[i].z, weight(i));
      if (fire > 0) put(0, -24, 9, fire);
      air.uniforms.uLamps.value = n;
      draw(air, a);
      if (!taps) return;
      smooth.uniforms.tSrc.value = a.texture;
      smooth.uniforms.uStep.value.set(1, 0);
      draw(smooth, b);
      smooth.uniforms.tSrc.value = b.texture;
      smooth.uniforms.uStep.value.set(0, 1);
      draw(smooth, a);
    },
  };
}
