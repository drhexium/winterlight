import * as THREE from 'three';
import { box, sph, mulberry, sstep } from './core.js';
import { MA } from './models.js';

// The level reach holds the skating pond. Two uphill ramps give the church
// a flat terrace and carry the upper hamlet toward the forest.
export function grade(y) {
  return (
    29 * sstep(23, 111, y) +
    48 * sstep(235, 445, y) -
    19 * (1 - sstep(-230, -65, y))
  );
}

export function buildEisbach(root, banks, reaches, height) {
  const rand = mulberry(351);
  const position = [],
    uv = [],
    indices = [];
  // Hide both termini beneath overlapping snowy rock outcrops.
  for (const p of [reaches[0][0], reaches[1].at(-1)]) {
    for (let i = 0; i < 13; i++) {
      const x = p.x + (rand() - 0.5) * 53,
        y = p.y + (rand() - 0.5) * 30;
      const z = height(x, y),
        r = 9 + rand() * 12;
      banks.add(sph([x, y, z - 3], r, 8, [1.15, 0.88, 1.3]), MA.stone, 'cliff');
      banks.add(
        sph([x, y, z + r * 0.86], r, 8, [1, 0.83, 0.4]),
        MA.snow,
        'cap',
      );
    }
  }
  for (const points of reaches) {
    let distance = 0;
    for (let i = 0; i < points.length; i++) {
      const p = points[i],
        a = points[Math.max(0, i - 1)],
        b = points[Math.min(points.length - 1, i + 1)];
      if (i) distance += p.distanceTo(a);
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const nx = -Math.sin(angle),
        ny = Math.cos(angle);
      const bridge = Math.min(
        Math.abs(p.y + 96),
        Math.abs(p.y - 96),
        Math.abs(p.y + 238),
      );
      const radius =
        8.6 +
        1.65 * Math.sin(distance * 0.098) +
        0.48 * Math.sin(distance * 0.21);
      const z = height(p.x, p.y) - 0.78;
      const flare = 1 + 0.38 * sstep(240, 370, Math.abs(p.y));
      const start = position.length / 3;
      for (const sign of [-1, 1]) {
        const x = p.x + sign * nx * radius,
          y = p.y + sign * ny * radius;
        // Extend the edge below the snowbank to avoid seams at tight bends.
        position.push(
          p.x + sign * nx * (radius + 2.6) * flare,
          p.y + sign * ny * (radius + 2.6) * flare,
          z,
        );
        uv.push(sign, distance);
        if (rand() < 0.21 || bridge < 9 || i < 2 || i > points.length - 3)
          continue;
        const edge = Math.min(height(x, y), z + 1.6);
        const rock = 1.2 + rand() * 2.45;
        banks.add(
          sph([x, y, edge - 0.64], rock, 7, [1.15, 0.85, 0.66], [0, 0, angle]),
          i % 3 ? MA.stone : MA.stonel,
          'boulder',
        );
        banks.add(
          sph(
            [x, y, edge + rock * 0.39],
            rock,
            7,
            [1.18, 0.92, 0.35],
            [0, 0, angle],
          ),
          MA.snowrim,
          'bank',
        );
        if (i % 11 === 2) {
          banks.add(
            sph(
              [x - sign * nx * 2, y - sign * ny * 2, z],
              1.6,
              6,
              [1.25, 0.78, 0.5],
              [0, 0, angle],
            ),
            MA.stone,
            'rock',
          );
        }
      }
      if (i)
        indices.push(start - 2, start - 1, start, start, start - 1, start + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  const material = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { time: { value: 0 }, day: { value: 0 }, lamps: { value: 1 } },
    vertexShader: `
      varying vec2 flow;
      varying vec3 world;
      void main(){
        flow=uv;
        world=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 flow;
      varying vec3 world;
      uniform float time,day,lamps;
      float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        float x=flow.x,s=flow.y;
        float edge=abs(x);
        float speed=4.2;
        float ripple=noise(vec2(x*4.3,s*.54-time*2.7));
        float rolls=noise(vec2(x*2.+ripple*.33,s*.155-time*.86));
        float glint=noise(vec2(x*6.+rolls,s*.91-time*3.1));
        vec3 col=mix(vec3(.015,.056,.146),vec3(.135,.29,.43),rolls*.76+ripple*.24);
        float shallows=smoothstep(.15,.83,edge+.22*(rolls-.5));
        col+=vec3(.01,.079,.049)*shallows;
        col+=vec3(.075,.2,.205)*day;
        float sky=noise(vec2(7.*x+ripple,s*.064-time*.33));
        col+=vec3(.14,.21,.31)*smoothstep(.38,.93,sky)*(.2+.8*glint);
        col+=vec3(.25,.39,.5)*smoothstep(.71,.95,glint)*(.5+.5*rolls);
        float ledge=edge+.22*noise(vec2(x*6.,s*.28));
        float foam=noise(vec2(x*14.+rolls,(s-speed*time)*.39+edge*1.7));
        col=mix(col,vec3(.37,.54,.67),smoothstep(.66,.98,ledge)*smoothstep(.28,.82,foam));
        float bridge=min(length(world.xy-vec2(-46.,-96.)),length(world.xy-vec2(-114.,96.)));
        bridge=min(bridge,length(world.xy-vec2(-12.,-238.)));
        float sparkle=exp(-abs(x-.52*(ripple-.5))*3.2);
        col+=vec3(1.,.52,.185)*exp(-abs(bridge-14.)*.075)*(.28+glint)*sparkle*lamps*(1.-day*.82);
        col*=.52+.48*smoothstep(7.,13.,bridge);
        float sluice=min(length(world.xy-vec2(-48.,-65.)),length(world.xy-vec2(-104.,16.)));
        col*=.32+.68*smoothstep(2.,11.,sluice);
        gl_FragColor=vec4(col,1.);
      }`,
  });
  const river = new THREE.Mesh(geo, material);
  river.layers.set(1);
  root.add(river);
  return (time, day, lamps) => {
    material.uniforms.time.value = time;
    material.uniforms.day.value = day;
    material.uniforms.lamps.value = lamps;
  };
}
