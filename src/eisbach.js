import * as THREE from 'three';
import { sph, mulberry, sstep, vnoise, loft, snowDome } from './core.js';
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
    flowDir = [],
    halfWidth = [],
    indices = [];
  const stones = []; // [x, y, radius] of the ones the water breaks around
  // A boulder with broken faces and, usually, its own cushion of snow
  const rock = (x, y, z, r, capped) => {
    const g = sph([0, 0, 0], 1, 8);
    const v = g.attributes.position;
    for (let k = 0; k < v.count; k++) {
      const px = v.getX(k), py = v.getY(k), pz = v.getZ(k);
      const bump = 0.72 + 0.6 * vnoise(px * 2.1 + x * 0.7, (py + pz * 1.3) * 2.1 + y * 0.7);
      v.setXYZ(k, x + px * r * 1.15 * bump, y + py * r * 0.9 * bump, z + pz * r * 0.7 * bump);
    }
    const faceted = g.toNonIndexed();
    faceted.computeVertexNormals();
    banks.add(faceted, rand() < 0.65 ? MA.stone : MA.stonel, 'boulder');
    if (capped) banks.add(snowDome(x, y, z + r * 0.6, z + r * 0.28, r * 0.86, r * 0.45), MA.roofSnow, 'bank');
  };
  // Hide both termini beneath overlapping snowy rock outcrops.
  for (const p of [reaches[0][0], reaches[1].at(-1)]) {
    for (let i = 0; i < 13; i++) {
      const x = p.x + (rand() - 0.5) * 53,
        y = p.y + (rand() - 0.5) * 30;
      rock(x, y, height(x, y) + 3, 9 + rand() * 12, true);
    }
  }
  const bridgeDist = (x, y) => Math.min(Math.hypot(x + 46, y + 96), Math.hypot(x + 114, y - 96), Math.hypot(x + 12, y + 238));
  for (const points of reaches) {
    let distance = 0;
    const rows = [[], []];
    for (let i = 0; i < points.length; i++) {
      const p = points[i],
        a = points[Math.max(0, i - 1)],
        b = points[Math.min(points.length - 1, i + 1)];
      if (i) distance += p.distanceTo(a);
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const nx = -Math.sin(angle),
        ny = Math.cos(angle);
      const radius =
        8.6 +
        1.65 * Math.sin(distance * 0.098) +
        0.48 * Math.sin(distance * 0.21);
      const z = height(p.x, p.y) - 0.78;
      const flare = 1 + 0.38 * sstep(240, 370, Math.abs(p.y));
      const half = (radius + 2.6) * flare;
      const start = position.length / 3;
      // the snow lips draw back where the channel passes under a bridge or ends
      const open = sstep(13, 22, bridgeDist(p.x, p.y)) * sstep(0, 6, Math.min(i, points.length - 1 - i));
      for (const sign of [-1, 1]) {
        position.push(p.x + sign * nx * half, p.y + sign * ny * half, z);
        uv.push(sign, distance);
        flowDir.push(Math.cos(angle), Math.sin(angle));
        halfWidth.push(half);

        // Snow bank: an overhanging, ragged lip that rolls back into the field
        const side = sign < 0 ? 0 : 1;
        const wander = (vnoise(distance * 0.11, side * 17.3 + points.length) - 0.5) * 3.4 +
          (vnoise(distance * 0.42, side * 31.7) - 0.5) * 1.3;
        const lip = half - 2.7 * flare + wander * 0.8;
        const lumps = vnoise(distance * 0.19, side * 5.1 + 40) - 0.5;
        const at = (off, zz) => [p.x + sign * nx * off, p.y + sign * ny * off, zz];
        const ground = (off) => height(p.x + sign * nx * off, p.y + sign * ny * off);
        const back = half + 0.4, far = half + 3.0;
        rows[side].push([
          at(far, ground(far) + 0.2),
          at(back, ground(back) + 0.2 + (1.3 + lumps * 1.6) * open),
          at(half - 1.6 + wander * 0.3, z + 0.8 + (1.35 + lumps) * open),
          at(lip + 0.7, z + 0.5 + (0.95 + lumps * 0.7) * open),
          at(lip, z + 0.3 + 0.6 * open),
          at(lip + 0.2, z + 0.1),
          at(lip + 1.3, z - 0.9),
        ].map((q, k) => (open > 0.02 ? q : [q[0], q[1], z - 0.9 - k * 0.01])));

        // stones half sunk along the edge
        if (open > 0.6 && rand() < 0.17) {
          const off = lip - rand() * 1.6 + 0.3, r = 0.8 + rand() * rand() * 2.3;
          const q = at(off, z + r * 0.2);
          rock(q[0], q[1], q[2], r, rand() < 0.7);
          if (r > 1.4) stones.push([q[0], q[1], r]);
        }
      }
      // and a few out in the current
      if (open > 0.9 && i % 9 === 4 && rand() < 0.75) {
        const off = (rand() - 0.5) * radius * 0.7, r = 1.1 + rand() * 1.1;
        const x = p.x + nx * off, y = p.y + ny * off;
        rock(x, y, z + r * 0.12, r, rand() < 0.8);
        stones.unshift([x, y, r]);
      }
      if (i)
        indices.push(start - 2, start - 1, start, start, start - 1, start + 1);
    }
    for (const r of rows) banks.add(loft(r), MA.roofSnow, 'bank');
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('aDir', new THREE.Float32BufferAttribute(flowDir, 2));
  geo.setAttribute('aHalf', new THREE.Float32BufferAttribute(halfWidth, 1));
  geo.setIndex(indices);
  // the shader takes the stones nearest the village
  const ROCKS = 48;
  stones.sort((p, q) => Math.hypot(p[0], p[1]) - Math.hypot(q[0], q[1]));
  const rocks = Array.from({ length: ROCKS }, (_, i) => new THREE.Vector3(...(stones[i] ?? [1e5, 1e5, 1])));
  const material = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { time: { value: 0 }, day: { value: 0 }, lamps: { value: 1 }, rocks: { value: rocks } },
    vertexShader: `
      attribute vec2 aDir;
      attribute float aHalf;
      varying vec2 flow;
      varying vec3 world;
      varying vec2 dir;
      varying float half_;
      void main(){
        flow=uv;
        world=position;
        dir=aDir;
        half_=aHalf;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 flow;
      varying vec3 world;
      varying vec2 dir;
      varying float half_;
      uniform float time,day,lamps;
      uniform vec3 rocks[${ROCKS}];
      float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      // ripples carried downstream: long swells, then shorter faster chop
      float waves(vec2 q){
        return noise(vec2(q.x*.34,(q.y-time*3.0)*.11))
             + noise(vec2(q.x*.8+3.7,(q.y-time*4.2)*.27))*.42
             + noise(vec2(q.x*1.6+time*.35,(q.y-time*5.0)*.6))*.12;
      }
      void main(){
        float edge=abs(flow.x);
        vec2 q=vec2(flow.x*half_,flow.y);
        vec2 ahead=normalize(dir), side=vec2(-ahead.y,ahead.x);

        float h0=waves(q);
        vec2 grad=vec2(waves(q+vec2(.3,0.))-h0, waves(q+vec2(0.,.3))-h0)/.3;
        vec3 n=normalize(vec3(-(grad.x*side+grad.y*ahead)*.34,1.));
        vec3 v=normalize(cameraPosition-world);
        vec3 r=reflect(-v,n);

        // clear water: a pebble bed in the shallows, dark in the middle
        vec2 bedAt=world.xy+n.xy*3.;
        float pebble=noise(bedAt*.62), grit=noise(bedAt*1.5+9.);
        vec3 bed=mix(vec3(.035,.05,.065),vec3(.15,.15,.13),smoothstep(.3,.72,pebble))*(.7+.6*grit);
        bed*=mix(.7,1.45,day);
        vec3 deep=mix(vec3(.006,.024,.066),vec3(.012,.098,.165),day);
        float shallow=smoothstep(.22,.74,edge+.2*(noise(world.xy*.16)-.5));
        vec3 col=mix(deep,bed,shallow*.8);

        // the sky on the surface, stronger at a grazing angle
        float fres=pow(1.-max(dot(n,v),0.),4.);
        vec3 sky=mix(mix(vec3(.17,.27,.52),vec3(.46,.66,.86),day), mix(vec3(.025,.05,.17),vec3(.10,.30,.60),day), smoothstep(.55,1.,r.z));
        float streak=noise(vec2(r.x*5.+r.y*2.,r.y*5.)+vec2(0.,time*.05));
        sky*=.82+.36*streak;
        col=mix(col,sky,clamp(.14+fres*1.6,0.,.62));
        // broad light and dark bands drifting with the current
        col*=.8+.4*smoothstep(.25,.75,noise(vec2(q.x*.3+noise(q*.11)*1.6,(q.y-time*3.4)*.055)));
        // the white banks mirrored along both sides, and the shade under their lips
        float mirror=smoothstep(.3,.66,edge+n.x*.35+n.y*.25)*(1.-smoothstep(.66,.74,edge));
        col=mix(col,mix(vec3(.16,.25,.47),vec3(.62,.71,.84),day),mirror*.38);
        col*=1.-.45*smoothstep(.6,.72,edge);

        // moon or sun glittering on the ripples
        vec3 light=normalize(mix(vec3(-.25,.62,.55),vec3(.35,-.45,.7),day));
        float spec=max(dot(r,light),0.);
        col+=mix(vec3(.45,.62,1.),vec3(1.,.93,.76),day)*(pow(spec,190.)*1.1+pow(spec,24.)*.045);

        // white water round the stones and trailing from them
        float foam=0.;
        for(int i=0;i<${ROCKS};i++){
          vec2 rel=world.xy-rocks[i].xy;
          float rr=rocks[i].z;
          if(dot(rel,rel)>rr*rr*60.) continue;
          float a=dot(rel,ahead), c=dot(rel,side);
          float ring=smoothstep(rr*1.75,rr*1.05,length(vec2(c,a*.85)));
          float wake=step(0.,a)*smoothstep(rr*.75,0.,abs(abs(c)-rr*.65-a*.13))*(1.-smoothstep(rr,rr*6.5,a));
          foam=max(foam,max(ring,wake*.85));
        }
        float froth=noise(vec2(q.x*2.1,(q.y-time*4.6)*1.25))*.65+noise(vec2(q.x*5.3,(q.y-time*5.2)*3.))*.35;
        float lines=smoothstep(.7,.86,noise(vec2(q.x*1.35+noise(q*.2)*2.,(q.y-time*4.2)*.16)))*smoothstep(.5,.8,froth);
        vec3 white=mix(vec3(.38,.5,.74),vec3(.9,.95,1.),day);
        col=mix(col,white,clamp(foam*smoothstep(.34,.7,froth)+lines*.16,0.,.82));

        // thin ice creeping out from the banks
        float ice=smoothstep(.57,.63,edge+(noise(world.xy*.3)-.5)*.34+(noise(world.xy*1.1)-.5)*.08);
        float crack=1.-smoothstep(.0,.035,abs(noise(world.xy*.55+21.)-.5));
        vec3 iceCol=mix(vec3(.17,.28,.52),vec3(.66,.79,.9),day)*(.82+.3*noise(world.xy*1.7))+crack*.09;
        col=mix(col,iceCol,ice*.68);

        float bridge=min(length(world.xy-vec2(-46.,-96.)),length(world.xy-vec2(-114.,96.)));
        bridge=min(bridge,length(world.xy-vec2(-12.,-238.)));
        float sparkle=exp(-abs(flow.x-.9*(noise(vec2(q.x,q.y*.6-time*2.))-.5))*3.2);
        col+=vec3(1.,.52,.185)*exp(-abs(bridge-14.)*.075)*(.15+1.1*smoothstep(.45,.9,froth))*sparkle*lamps*(1.-day*.82);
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
