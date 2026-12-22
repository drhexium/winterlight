import { box, cyl, conebt, sph, prismX, G, M } from './core.js';
import { MA, cm } from './models.js';
import { conifer } from './trees.js';

// All vehicles share the same scale as the campers. Local -Y is the nose.
// Each body is cut from its real side profile, wheel arches included.
const SPEC = {
  // Land Rover Defender 110: slab sides, upright screen, squared arches, steel wheels
  defender: { W: 10, L: 26, h: 23.4, belt: 15, cowl: -12.6, wind: -11.2, end: 25.4, R: 4.7, axF: -18.4, axR: 16.4, paint: '#3f7564' },
  // Toyota Land Cruiser: rounded shoulders, raked screen, chrome grille with upright bars
  cruiser: { W: 10.2, L: 25, h: 22.4, belt: 14.6, cowl: -11.8, wind: -6.4, end: 23.6, R: 4.6, axF: -16.6, axR: 15.4, paint: '#b9c0cb' },
  // Ford F-150 Raptor: crew cab and short bed, wide black arches, tall nose
  raptor: { W: 11.4, L: 31, h: 22.2, belt: 15.2, cowl: -13.6, wind: -8.4, end: 9.6, R: 5.5, axF: -21.4, axR: 20.4, paint: '#c1551f' },
};

export function expeditionTruck(c, model) {
  const S = SPEC[model] ?? SPEC.defender;
  const classic = model === 'defender', land = model === 'cruiser', pickup = model === 'raptor';
  const { W, L, h, belt, cowl, wind, end, R, axF, axR } = S;
  const paint = cm(S.paint);
  const black = MA.dark, trim = MA.iron, chrome = cm('#c3cbd8'), steel = cm('#d8d6c8'), rubber = M('tyre', ['#0b0c16', '#161826', '#252838', '#3a3e52'], { noise: 0.04 });
  const glass = M('winter-glass', ['#051127', '#112c49', '#345574', '#6397ae', '#bedbe4'], { kind: 11 });
  const marker = G('amber-marker', '#ff8a2c', 12, 1.1), head = G('parking-light', '#ffe9b7', 12, 1.16);
  const add = (g, m) => c.add(g, m, 'body');
  const block = (p, s, m, r) => add(box(p, s, r), m);
  const rod = (a, b, r, m, seg = 8) => add(conebt(a, b, r, r, seg), m);
  const taper = (a, b, r0, r1, m, seg = 24) => add(conebt(a, b, r0, r1, seg), m);
  const profile = (pts, x, m) => add(prismX(pts, -x, x), m);
  // a flat strip running between two points of a side profile
  const strip = (p0, p1, x0, x1, t, m) => {
    const dy = p1[0] - p0[0], dz = p1[1] - p0[1];
    block([(x0 + x1) / 2, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2], [Math.abs(x1 - x0), Math.hypot(dy, dz) + t * 0.55, t], m, [Math.atan2(dz, dy), 0, 0]);
  };

  // wheel-arch outlines, front to back
  const hub = R - 0.1;
  const arch = (y) => {
    if (land) return Array.from({ length: 11 }, (_, i) => {
      const a = Math.PI - (i / 10) * Math.PI;
      return [y + Math.cos(a) * (R + 1.15), hub + Math.sin(a) * (R + 1.2)];
    });
    const w = R + (pickup ? 1.7 : 1.15), t = R + (pickup ? 1.45 : 0.95), k = pickup ? 0.52 : 0.68;
    return [[y - w, hub - 0.6], [y - w * (pickup ? 0.93 : 0.97), hub + t * 0.55], [y - w * k, hub + t], [y + w * k, hub + t], [y + w * (pickup ? 0.93 : 0.97), hub + t * 0.55], [y + w, hub - 0.6]];
  };
  const sill = 5.6;
  const lower = (top) => [
    [-L, 7.6], ...[[arch(axF)[0][0], 7.0]], ...arch(axF), [arch(axF).at(-1)[0], sill],
    [arch(axR)[0][0], sill], ...arch(axR), [L - 0.4, 7.0], [L, 8.2], ...top,
  ];
  if (classic) profile(lower([[L, belt], [cowl, belt], [-L + 0.5, 14.5], [-L, 14]]), W, paint);
  else if (land) profile(lower([[L - 0.3, 13.2], [L - 1.6, belt], [cowl, belt], [-L + 5, 14.0], [-L + 1.2, 13.1], [-L, 11.6]]), W, paint);
  else profile(lower([[L, 12.6], [end, 12.6], [end, belt], [cowl, belt], [-L + 2, 14.9], [-L, 14.0]]), W, paint);
  // dark chassis and wheel wells behind the arches
  block([0, 0, 5.4], [2 * W - 8.6, 2 * L - 3, 2.6], black);
  for (const y of [axF, axR]) {
    block([0, y, hub + 2.4], [2 * W - 8.4, 2 * R + 3, R + 1.6], black);
    rod([-W + 1.6, y, hub], [W - 1.6, y, hub], 0.9, black);
  }

  // glasshouse, pillars and roof
  const tuck = classic ? 0.55 : land ? 1.35 : 1.1;
  const gw = W - tuck;
  const rearTop = land ? end - 3.2 : end - 0.5;
  profile([[cowl, belt - 0.2], [wind, h - 0.3], [rearTop, h - 0.3], [end, belt - 0.2]], gw, glass);
  const roofPaint = classic ? MA.cream : paint;
  const roof = land
    ? [[wind - 0.4, h - 0.45], [wind + 2, h + 0.85], [rearTop - 2.4, h + 0.95], [rearTop + 0.7, h - 0.45]]
    : [[wind - 0.5, h - 0.4], [wind + 0.5, h + 0.75], [rearTop - 0.4, h + 0.75], [rearTop + 0.5, h - 0.4]];
  profile(roof, gw + 0.3, roofPaint);
  const snowTop = land ? h + 1.25 : h + 1.05;
  block([0, (wind + rearTop) / 2 + 0.6, snowTop], [gw * 1.75, rearTop - wind - 4.4, 0.55], MA.snow);
  for (const side of [-1, 1]) {
    const x = side * gw;
    const post = (a, b, w, m) => rod([x, a, belt - 0.2], [x, b, h - 0.2], w, m);
    post(cowl, wind, 0.6, paint); // A
    if (classic) { post(-0.8, -0.8, 0.75, paint); post(11.6, 11.6, 0.75, paint); post(end - 0.3, rearTop, 0.9, paint); }
    else if (land) { post(0.2, 1.0, 0.6, black); post(11.4, 11.8, 0.6, black); post(end - 0.6, rearTop, 1.5, paint); }
    else { post(-0.4, -0.2, 0.62, black); post(end - 0.5, rearTop - 0.1, 1.35, paint); }
    block([x, (cowl + end) / 2, belt + 0.1], [0.75, end - cowl, 0.55], classic ? paint : black);
    block([x, (wind + rearTop) / 2, h - 0.45], [0.75, rearTop - wind, 0.55], roofPaint);
    // Defender alpine lights in the roof corners
    if (classic) for (const y of [3, 17]) block([x * 0.94, y, h + 0.5], [1.2, 5.4, 0.55], glass, [0, side * 0.55, 0]);
  }
  // Defender's two flat windscreen panes and wipers
  if (classic) rod([0, cowl - 0.15, belt], [0, wind - 0.15, h - 0.4], 0.36, paint);
  for (const side of [-1, 1]) rod([side * 1.2, cowl - 0.35, belt + 0.45], [side * 6.6, cowl - 0.05, belt + 1.2], 0.12, black);

  for (const side of [-1, 1]) {
    const flank = side * (W + 0.08);
    // shut lines, handles, rubbing strip
    const doors = classic ? [-11.6, -0.8, 11.6] : land ? [-10.8, 0.6, 11.2] : [-12.6, -0.3, 9.4];
    for (const y of doors) block([flank, y, (belt + sill + 1.4) / 2], [0.2, 0.22, belt - sill - 2], black);
    for (const y of doors.slice(1)) block([flank + side * 0.22, y - 1.9, belt - 1.7], [0.5, 2.1, 0.52], classic ? black : chrome);
    if (classic) {
      for (const y of doors) for (const z of [9.4, 12.8]) block([flank + side * 0.22, y + 0.6, z], [0.4, 1.3, 0.55], black);
      block([flank, 0, 13.9], [0.3, 2 * L - 0.6, 0.34], cm('#2f5a4c'));
    } else strip([axF + R + 2, land ? 9.4 : 10.2], [axR - R - 2, land ? 9.4 : 10.2], flank - 0.2, flank + side * 0.25, 0.75, land ? chrome : black);

    // arch flares following the cut
    const fw = pickup ? 1.75 : classic ? 1.15 : 0.6;
    for (const y of [axF, axR]) {
      const a = arch(y);
      for (let i = 0; i < a.length - 1; i++) strip(a[i], a[i + 1], side * (W - 0.6), side * (W + fw), pickup ? 1.55 : classic ? 1.05 : 0.85, land ? paint : black);
    }

    // side step between the arches
    const s0 = axF + R + 2.1, s1 = axR - R - 2.1;
    if (classic) block([side * (W + 0.5), (s0 + s1) / 2, 5.0], [1.9, s1 - s0, 0.75], trim);
    else {
      rod([side * (W + 0.75), s0, 4.9], [side * (W + 0.75), s1, 4.9], 0.75, land ? chrome : black, 12);
      for (const y of [s0 + 2, s1 - 2]) rod([side * (W - 2), y, 5.6], [side * (W + 0.75), y, 4.9], 0.35, black);
    }

    // door mirrors
    const mz = classic ? 16.2 : belt + 1.2, my = cowl + 1.4, out = pickup ? 3.2 : 2.3;
    rod([side * gw, my, belt + 0.3], [side * (W + out), my - 0.3, mz], 0.34, black);
    block([side * (W + out + 0.2), my - 0.3, mz + 0.4], [pickup ? 2.3 : 1.7, 1.25, pickup ? 3.4 : classic ? 2.9 : 2.2], classic || pickup ? black : paint);
    block([side * (W + out + 0.2), my + 0.38, mz + 0.4], [pickup ? 1.8 : 1.3, 0.15, pickup ? 2.7 : 1.7], chrome);

    // wheels
    for (const y of [axF, axR]) {
      const inner = side * (W - 3.0), outer = side * (W + 0.85), at = (x) => [x, y, hub];
      const mid0 = inner + side * 0.6, mid1 = outer - side * 0.6;
      taper(at(inner), at(mid0), R - 0.75, R, rubber);
      taper(at(mid0), at(mid1), R, R, rubber);
      taper(at(mid1), at(outer), R, R - 0.75, rubber);
      const lugs = pickup ? 18 : 22;
      for (let j = 0; j < lugs; j++) {
        const a = (j / lugs) * Math.PI * 2;
        block([(mid0 + mid1) / 2, y + (R - 0.02) * Math.cos(a), hub + (R - 0.02) * Math.sin(a)], [Math.abs(mid1 - mid0) - 0.1, pickup ? 0.9 : 0.55, 0.34], rubber, [a + Math.PI / 2, 0, 0]);
      }
      const face = outer + side * 0.02;
      const rim = R * (pickup ? 0.66 : 0.62);
      const disc = (dx, r, t, m) => taper(at(face + side * dx), at(face + side * (dx + t)), r, r, m);
      const spoke = (n, dx, len, wid, m, turn = 0) => {
        for (let j = 0; j < n; j++) {
          const a = (j / n) * Math.PI * 2 + turn;
          block([face + side * dx, y + len * 0.5 * Math.cos(a), hub + len * 0.5 * Math.sin(a)], [0.3, len, wid], m, [a, 0, 0]);
        }
      };
      const ring = (n, dx, r, size, m) => {
        for (let j = 0; j < n; j++) {
          const a = (j / n) * Math.PI * 2;
          add(sph([face + side * dx, y + r * Math.cos(a), hub + r * Math.sin(a)], size, 7, [0.5, 1, 1]), m);
        }
      };
      if (classic) {
        // pressed steel wheel with round cut-outs and a domed hub
        disc(0, rim, 0.3, steel);
        disc(0.3, rim * 0.78, 0.18, steel);
        ring(8, 0.5, rim * 0.55, rim * 0.14, black);
        add(sph(at(face + side * 0.55), rim * 0.3, 12, [0.65, 1, 1]), steel);
        ring(5, 0.85, rim * 0.19, 0.22, trim);
      } else if (land) {
        // six twin spokes in bright alloy
        disc(-0.05, rim, 0.25, black);
        disc(0.2, rim, 0.02, black);
        taper(at(face), at(face + side * 0.4), rim, rim - 0.15, chrome);
        disc(0.42, rim * 0.82, 0.04, trim);
        spoke(6, 0.55, rim * 0.92, 0.55, chrome, 0.2);
        spoke(6, 0.55, rim * 0.92, 0.55, chrome, 0.48);
        disc(0.5, rim * 0.3, 0.45, chrome);
      } else {
        // black beadlock wheel: bolted outer ring, six heavy spokes
        disc(0, rim, 0.35, black);
        ring(18, 0.45, rim * 0.89, 0.27, chrome);
        disc(0.36, rim * 0.72, 0.06, trim);
        spoke(6, 0.55, rim * 0.76, 1.15, black, 0.5);
        disc(0.5, rim * 0.3, 0.6, black);
        ring(6, 1.15, rim * 0.19, 0.22, chrome);
        disc(1.1, rim * 0.09, 0.2, MA.red);
      }
    }

    // tail lamps
    const tx = side * (W - (classic ? 1.0 : 0.8));
    if (classic) { for (const [z, m] of [[9.6, MA.red], [11.4, marker]]) rod([tx, L - 0.2, z], [tx, L + 0.45, z], 0.75, m, 12); }
    else block([tx, L - 0.1, land ? 11.8 : 12.4], [1.4, 0.7, land ? 3.4 : 4.2], MA.red);
  }

  /* ---------- front ends ---------- */
  const nose = -L;
  const lamp = (x, z, r) => {
    rod([x, nose + 0.2, z], [x, nose - 0.35, z], r + 0.35, chrome, 20);
    rod([x, nose - 0.3, z], [x, nose - 0.55, z], r, head, 20);
  };
  if (classic) {
    // flat panel: black slatted grille between two round headlamps, wings proud of it
    block([0, nose - 0.15, 11.2], [9.6, 0.5, 5.4], black);
    for (let j = 0; j < 6; j++) block([0, nose - 0.45, 9.2 + j * 0.8], [8.8, 0.2, 0.26], trim);
    block([0, nose - 0.62, 13.2], [3.0, 0.2, 0.9], cm('#2c5c3c'));
    for (const d of [-1, 1]) {
      block([d * 6.55, nose - 0.1, 11.2], [3.4, 0.45, 4.8], black);
      lamp(d * 6.55, 11.5, 1.35);
      rod([d * 8.9, nose - 0.1, 12.3], [d * 8.9, nose - 0.5, 12.3], 0.55, marker, 12);
      rod([d * 8.9, nose - 0.1, 10.5], [d * 8.9, nose - 0.5, 10.5], 0.55, head, 12);
      // wing tops and the chequer plate on them
      block([d * 7.9, (nose + cowl) / 2, 14.45], [4.0, cowl - nose - 0.6, 0.7], paint);
      block([d * 7.9, nose + 5.6, 14.9], [3.0, 7.0, 0.14], chrome);
    }
    block([0, (nose + cowl) / 2, 14.6], [11.4, cowl - nose - 1.4, 1.0], paint); // clamshell bonnet
    block([0, nose - 1.0, 6.9], [2 * W + 1.6, 2.0, 2.4], black);
    for (const d of [-1, 1]) rod([d * 6, nose - 2.0, 6.8], [d * 6, nose - 2.6, 6.8], 0.55, MA.red);
  } else if (land) {
    // chrome trapezoid grille with upright bars, swept headlamps, body-colour bumper
    const grille = (z, w, t, m, y) => block([0, nose - y, z], [w, 0.4, t], m);
    grille(10.6, 10.4, 4.6, black, 0.2);
    for (let k = -4; k <= 4; k++) block([k * 1.08, nose - 0.55, 10.6], [0.46, 0.34, 4.3], chrome);
    grille(13.05, 11.4, 0.55, chrome, 0.5);
    grille(8.25, 9.0, 0.45, chrome, 0.5);
    for (const d of [-1, 1]) {
      rod([d * 5.75, nose - 0.55, 13.0], [d * 4.6, nose - 0.55, 8.3], 0.32, chrome);
      block([d * 7.95, nose - 0.2, 11.9], [3.9, 0.55, 2.0], chrome, [0, -d * 0.16, 0]);
      block([d * 7.95, nose - 0.45, 11.9], [3.4, 0.3, 1.45], head, [0, -d * 0.16, 0]);
      block([d * 9.45, nose - 0.55, 11.95], [0.75, 0.2, 1.25], marker, [0, -d * 0.16, 0]);
      rod([d * 7.8, nose - 1.5, 7.2], [d * 7.8, nose - 1.95, 7.2], 0.72, head, 14);
    }
    rod([0, nose - 0.7, 10.7], [0, nose - 0.95, 10.7], 1.15, chrome, 24);
    rod([0, nose - 0.9, 10.7], [0, nose - 1.0, 10.7], 0.75, trim, 24);
    block([0, nose - 0.55, 7.2], [2 * W - 0.2, 1.9, 2.6], paint);
    block([0, nose - 1.55, 6.6], [8.6, 0.3, 1.2], black);
    block([0, nose - 1.4, 5.5], [9.6, 1.4, 0.7], chrome, [0.35, 0, 0]);
  } else {
    // tall black grille with a heavy bar, C-shaped headlamps and three amber markers
    block([0, nose - 0.2, 11.4], [13.4, 0.55, 5.8], black);
    for (const z of [9.4, 13.4]) for (let k = -5; k <= 5; k++) block([k * 1.2, nose - 0.55, z], [0.55, 0.2, 0.8], trim);
    block([0, nose - 0.7, 11.4], [13.2, 0.45, 1.75], trim);
    for (const [x, w] of [[-3.9, 1.7], [-1.3, 1.7], [1.3, 1.7], [3.9, 1.7]]) block([x, nose - 0.98, 11.4], [w, 0.14, 1.0], chrome);
    for (const x of [-1.6, 0, 1.6]) block([x, nose - 0.75, 14.15], [0.75, 0.3, 0.42], marker);
    for (const d of [-1, 1]) {
      block([d * 8.95, nose - 0.15, 11.7], [4.1, 0.55, 4.6], black);
      for (const [x, z, sx, sz] of [[9.0, 13.5, 3.5, 0.55], [10.5, 11.7, 0.6, 4.0], [9.0, 9.9, 3.5, 0.55]]) block([d * x, nose - 0.55, z], [sx, 0.3, sz], head);
      block([d * 8.6, nose - 0.5, 11.7], [1.7, 0.3, 1.5], chrome);
      // bonnet vents
      block([d * 3.0, nose + 9, 15.55], [1.5, 5.0, 0.3], black);
    }
    profile([[nose + 1.6, 15.0], [nose + 4, 15.6], [cowl - 2.4, 15.7], [cowl - 0.6, 15.1]], 5.6, paint); // power dome
    // steel bumper, corner hooks and silver skid plate
    block([0, nose - 1.1, 7.0], [2 * W + 1.0, 2.6, 2.6], black);
    for (const d of [-1, 1]) {
      block([d * 6.6, nose - 2.45, 7.0], [2.6, 0.2, 1.1], trim);
      block([d * 6.6, nose - 2.6, 7.0], [1.6, 0.2, 0.55], head);
      rod([d * 3.6, nose - 2.4, 6.7], [d * 3.6, nose - 3.0, 6.7], 0.5, MA.red);
    }
    block([0, nose - 1.5, 5.0], [9.4, 2.6, 0.55], chrome, [0.5, 0, 0]);
  }

  /* ---------- tails and cargo ---------- */
  block([0, L + 0.5, 6.4], [2 * W + (classic ? 0.4 : 1.0), 1.8, classic ? 1.4 : 2.2], land ? paint : black);
  block([0, L + 1.45, 8.3], [4.6, 0.16, 1.5], MA.cream);
  if (pickup) {
    block([0, (end + L) / 2, 12.75], [2 * W - 2.2, L - end - 1, 0.3], black);
    for (const d of [-1, 1]) {
      block([d * (W - 0.6), (end + L) / 2, 13.9], [1.2, L - end, 2.7], paint);
      block([d * (W - 0.6), (end + L) / 2, 15.4], [1.35, L - end, 0.4], black);
    }
    block([0, L - 0.55, 13.9], [2 * W - 2.2, 1.1, 2.7], paint);
    block([0, end + 0.5, 13.9], [2 * W - 2.2, 1.0, 2.7], paint);
    // presents riding in the bed
    for (const [x, y, s, m] of [[-4.6, 14.2, 5.6, MA.redS], [2.8, 16.4, 6.8, MA.green], [4.6, 24.8, 4.6, MA.gblue], [-3.8, 23.6, 5.4, MA.cream]]) {
      block([x, y, 12.9 + s / 2], [s, s, s], m);
      block([x, y, 12.9 + s / 2], [s + 0.3, 0.9, s + 0.3], MA.gold);
      block([x, y, 12.9 + s / 2], [0.9, s + 0.3, s + 0.3], MA.gold);
      for (const d of [-1, 1]) add(sph([x + d * 1.1, y, 13.5 + s], 1.1, 8, [1.1, 0.6, 0.7]), MA.gold);
    }
  } else {
    // spare wheel on the back door
    const z = classic ? 13.2 : 12.6, y = L + 0.2;
    rod([0, y, z], [0, y + 2.6, z], R - 0.35, rubber, 24);
    rod([0, y + 2.6, z], [0, y + 3.0, z], R - 1.1, rubber, 24);
    rod([0, y + 3.0, z], [0, y + 3.2, z], R * 0.58, classic ? steel : paint, 24);
    rod([0, y + 3.2, z], [0, y + 3.5, z], R * 0.2, classic ? trim : chrome, 16);
  }
  if (land) {
    for (const d of [-1, 1]) rod([d * (gw - 1.4), wind + 3, h + 1.9], [d * (gw - 1.4), rearTop - 2, h + 1.9], 0.34, chrome);
    for (const [y, s, m] of [[3, 4.6, MA.redS], [10, 3.8, MA.gblue]]) {
      block([0, y, h + 1.6 + s / 2], [s * 1.3, s, s], m);
      block([0, y, h + 1.6 + s / 2], [0.8, s + 0.2, s + 0.2], MA.gold);
      block([0, y, h + 1.6 + s / 2], [s * 1.3 + 0.2, 0.8, s + 0.2], MA.gold);
    }
  }
  if (classic) {
    // expedition rack, snorkel, rolled awning and a fir strapped on top
    const z = h + 2.2;
    for (const d of [-1, 1]) {
      for (const dz of [0, 1.8]) rod([d * 8.8, -8, z + dz], [d * 8.8, end - 1, z + dz], 0.3, black);
      for (let y = -8; y <= 24; y += 8) rod([d * 8.8, y, h + 0.6], [d * 8.8, y, z + 1.8], 0.28, black);
    }
    for (let y = -8; y <= 24; y += 5.3) rod([-8.8, y, z], [8.8, y, z], 0.22, black);
    rod([9.9, -6, z + 0.2], [9.9, end - 3, z + 0.2], 0.85, MA.ochre);
    rod([-10.6, -13.4, 13.4], [-10.4, -11.4, h - 0.4], 0.75, black);
    block([-10.4, -11.4, h + 0.3], [1.5, 2.1, 1.6], black);
    // the family's tree, boughs bound up for the drive
    const fir = conifer({ H: 25, R: 6.6, base: 0.04, boughs: 58, teeth: 3, seed: 5, wide: 0.3, snow: 0.35, bare: 0.5, rise: [0.95, 0.9], droop: [0.42, 0.3], hang: 0.2, plain: true, lumps: 3 });
    for (const [g, m] of [[fir.leaf, MA.spruceA], [fir.snow, MA.snowrim]]) add(g.rotateX(-Math.PI / 2).translate(0, -7.5, z + 3.4), m);
    rod([0, -9.2, z + 3.0], [0, -6.6, z + 3.0], 0.55, MA.wood);
    for (const y of [-4, 9]) rod([-8.8, y, z + 6.0 - (y > 0 ? 1.2 : 0)], [8.8, y, z + 6.0 - (y > 0 ? 1.2 : 0)], 0.2, MA.redS);
  }
}
