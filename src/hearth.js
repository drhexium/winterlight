import * as THREE from 'three';
import { B, sph, G, mulberry } from './core.js';

export function fire(root, mat, fireY) {
  // Sample a rising noise field in world space, composited back to front.
  // The opaque depth buffer cuts the flame around individual logs.
  const seed = mulberry(815);
  const noise = new THREE.Data3DTexture(
    Uint8Array.from({ length: 32768 }, () => seed() * 256),
    32,
    32,
    32,
  );
  noise.format = THREE.RedFormat;
  noise.wrapS = noise.wrapT = noise.wrapR = THREE.RepeatWrapping;
  noise.minFilter = noise.magFilter = THREE.LinearFilter;
  noise.needsUpdate = true;
  const uniforms = {
    field: { value: noise },
    time: { value: 0 },
    gust: mat.uniforms.uWindSway,
    power: { value: 1 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `
 varying vec3 local;
 void main(){
 vec3 slice=vec3(position.xy,(float(gl_InstanceID)-10.5)*.8);
 local=transpose(mat3(viewMatrix))*slice+vec3(0.,0.,10.);
 gl_Position=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.)+vec4(slice,0.));
 }`,
    fragmentShader: `
 varying vec3 local;
 uniform highp sampler3D field;
 uniform float time, gust, power;
 void main(){
 vec3 p=local;
 if(p.z<.45||p.z>20.)discard;
 float h=p.z/17.;
 p.x-=gust*h*h*3.;
 vec3 uv=vec3(p.xy*.31,p.z*.165-time*2.)/32.;
 vec2 bend=vec2(texture(field,uv*.63).r,texture(field,uv*.63+.32).r)-.5;
 p.xy+=bend*(1.8+3.6*h);
 uv.xy=p.xy*.011;
 float n=texture(field,uv).r-.5;
 float detail=texture(field,uv*2.35+vec3(.17,0.,time*.027)).r-.5;

 // Separate jets emerge through gaps in the fuel and merge as they rise.
 vec2 q=p.xy+vec2(n,detail)*(1.4+2.*h);
 float core=length(q)*.23;
 vec2 side=abs(q)-vec2(3.35-h,1.15);
 float edge=length(side)*.31+.31*h;
 float front=length(vec2(q.x-.6,abs(q.y)-3.4))*.35+.48*h;
 float heat=1.1-min(core,min(front,edge))-.95*h/power+n*.82+detail*.48;
 float opacity=smoothstep(.19,.49,heat)*.68*(1.-smoothstep(15.,20.,p.z));
 vec3 c=mix(vec3(1.25,.04,.003),vec3(2.3,.57,.021),smoothstep(.2,.62,heat));
 c=mix(c,vec3(3.,2.05,.64),smoothstep(.45,.88,heat));
 float tone=smoothstep(.34,.40,heat)*.5+smoothstep(.64,.70,heat)*.5;
 c=mix(vec3(1.05,.16,.03),vec3(2.0,.62,.04),clamp(tone*2.,0.,1.));
 c=mix(c,vec3(2.7,1.85,.62),clamp(tone*2.-1.,0.,1.));
 opacity=smoothstep(.20,.30,heat)*.74*(1.-smoothstep(15.,20.,p.z));
 gl_FragColor=vec4(c,opacity);
 }`,
  });
  const flame = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(23, 26),
    material,
    22,
  );
  flame.position.set(0, fireY, 10);
  flame.layers.set(1);
  flame.frustumCulled = false;
  root.add(flame);
  const b = new B();
  b.add(sph([0, 0, 0], 0.15, 6, [1, 1, 2]), G('embers', '#ffad36', 15, 1.8), 1);
  const sparks = new THREE.InstancedMesh(b.geometry(), mat, 48),
    d = new THREE.Object3D();
  sparks.position.y = fireY;
  sparks.frustumCulled = false;
  root.add(sparks);
  return (t) => {
    const wind = uniforms.gust.value;
    uniforms.time.value = t;
    const pulse =
      1 +
      0.054 * Math.sin(10.3 * t) +
      0.039 * Math.sin(16.8 * t) +
      0.092 * Math.cos(4.5 * t);
    uniforms.power.value = mat.uniforms.uFlick.value[15] = pulse;
    for (let i = 0; i < sparks.count; i++) {
      const life = (i * 0.618 + t * (0.24 + 0.09 * Math.sin(i * 31))) % 1;
      const a = i * 53 + t * 1.2;
      d.position.set(
        (2 + life * 6) * Math.cos(a) + life * life * 12 * wind,
        (3 + life * 4) * Math.sin(a),
        4 + life * (24 + 11 * Math.sin(i)),
      );
      d.scale.setScalar(
        Math.sin(life * Math.PI) * (0.92 + 0.4 * Math.sin(i * 7 + t * 8)),
      );
      d.rotation.y = 0.3 * wind;
      d.updateMatrix();
      sparks.setMatrixAt(i, d.matrix);
    }
    sparks.instanceMatrix.needsUpdate = true;
  };
}
