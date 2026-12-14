/* Reduced-resolution separable Gaussian copy of the frame, blended in by depth for a soft lens look. */
import * as THREE from 'three';

const VERT = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

// 9-tap Gaussian as 5 bilinear fetches; uStep is the blur direction in uv units
const BLUR = `
uniform sampler2D tSrc;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tSrc, vUv) * 0.227027;
  vec2 a = uStep * 1.384615, b = uStep * 3.230769;
  c += (texture2D(tSrc, vUv + a) + texture2D(tSrc, vUv - a)) * 0.316216;
  c += (texture2D(tSrc, vUv + b) + texture2D(tSrc, vUv - b)) * 0.070270;
  gl_FragColor = c;
}`;

export function depthBlur(renderer) {
  const material = new THREE.ShaderMaterial({
    uniforms: { tSrc: { value: null }, uStep: { value: new THREE.Vector2() } },
    vertexShader: VERT,
    fragmentShader: BLUR,
    depthTest: false,
    depthWrite: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(quad);
  const cam = new THREE.Camera();
  const target = () => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false, type: THREE.HalfFloatType });
  const a = target(), b = target();

  const pass = (src, dst, x, y) => {
    material.uniforms.tSrc.value = src;
    material.uniforms.uStep.value.set(x, y);
    renderer.setRenderTarget(dst);
    renderer.render(scene, cam);
  };

  return {
    texture: a.texture,
    resize(w, h, divisor) {
      a.setSize(Math.max(4, Math.ceil(w / divisor)), Math.max(4, Math.ceil(h / divisor)));
      b.setSize(a.width, a.height);
    },
    run(source) {
      // blur radius follows the frame height so 1080p and 4K look alike
      const r = Math.max(0.6, a.height / 540);
      pass(source, b, r / a.width, 0);
      pass(b.texture, a, 0, r / a.height);
    },
  };
}
