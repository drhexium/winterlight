import { box, cyl, conebt, sph, prismX, G, M } from './core.js';
import { MA, cm } from './models.js';

// All vehicles share the same scale as the campers. Local -Y is the nose.
export function expeditionTruck(c, model) {
  const land = model === 'cruiser',
    classic = model === 'defender',
    pickup = model === 'raptor';
  const paint = cm(classic ? '#438977' : land ? '#bac1ce' : '#bc5828');
  const black = MA.dark,
    trim = MA.iron,
    alloy = cm('#99a7bd'),
    bumper = land ? MA.stone : trim;
  const glass = M(
    'winter-glass',
    ['#051127', '#112c49', '#345574', '#6397ae', '#bedbe4'],
    { kind: 11 },
  );
  const marker = G('amber-marker', '#ff8a2c', 12, 1.14),
    head = G('parking-light', '#ffe9b7', 12, 1.22);
  const W = pickup ? 11.8 : 10,
    L = pickup ? 31 : classic ? 26 : 23,
    h = classic ? 23 : land ? 19.9 : 21.3;
  const belt = classic ? 15 : 14,
    end = pickup ? 10 : L - 0.5,
    wind = classic ? -11 : -8,
    cowl = classic ? -12.5 : -13;
  const add = (g, m) => c.add(g, m, 'body');
  const block = (p, s, m, r) => add(box(p, s, r), m);
  const rod = (a, b, r, m) => add(conebt(a, b, r, r, 8), m);
  const round = (p, r, d, m, side = false) =>
    add(
      cyl(p, r, r, d, 20, side ? [0, Math.PI / 2, 0] : [Math.PI / 2, 0, 0]),
      m,
    );
  // Chassis, skid plates and hood creases.
  block([0, 0, 5.6], [W * 1.48, L * 1.9, 2.4], black);
  block([0, 0, 9.3], [2 * W, 2 * L, 6.6], paint);
  block([0, (cowl - L) / 2, 13], [2 * W - 0.6, L + cowl, 1.4], paint);
  block(
    [0, (cowl - L) / 2, 13.85],
    [W * 1.4, L + cowl - 1, 0.55],
    classic ? paint : cm(pickup ? '#984426' : '#c3cad4'),
  );
  block([0, 0, 6.7], [2 * W + 0.1, 2 * L - 1, 1.4], bumper);
  block(
    [0, (cowl + end) / 2, 13.4],
    [2 * W - 0.16, end - cowl, belt - 12 + 0.7],
    paint,
  );
  const roof = W - (classic ? 0.5 : 1.55);
  const cabin = [
    [cowl, belt - 0.35],
    [wind, h],
    [end - 0.8, h],
    [end, belt - 0.35],
  ];
  add(prismX(cabin, -roof, roof), glass);
  block(
    [0, (wind + end) / 2, h + 0.2],
    [roof * 2 + 1, end - wind + 1, 1.15],
    classic ? MA.cream : paint,
  );
  block(
    [0, (wind + end) / 2, h + 0.99],
    [roof * 2 + 0.72, end - wind + 0.85, 0.65],
    MA.snow,
  );
  for (const side of [-1, 1]) {
    const x = side * roof;
    for (const [a, b] of [
      [cowl, wind],
      [end, end - 0.8],
      [classic ? 0 : 3, classic ? 0 : 3],
      ...(classic ? [[11, 11]] : []),
    ]) {
      rod(
        [x, a, belt - 0.35],
        [x, b, h],
        a === end ? 1.12 : 0.64,
        a === 3 ? trim : paint,
      );
    }
    block([x, (end + cowl) / 2, belt], [1, end - cowl, 0.6], trim);
    block([x, (wind + end) / 2, h - 0.5], [0.86, end - wind, 0.5], paint);
    const flank = side * (W + 0.09);
    if (pickup) {
      block([x, 0.4, (h + belt) / 2], [0.86, 1.26, h - belt], trim);
      block([flank, 17, 11.6], [0.26, 9, 1.1], MA.iron);
      block([flank, 17, 11.6], [0.42, 5, 0.44], MA.red);
    }
    block([flank, 0, 11.9], [0.26, 2 * L - 0.3, 0.36], classic ? alloy : trim);
    block([side * (W + 0.7), 0, 5.1], [2, land ? 17 : 22, 0.78], alloy);
    for (const y of classic ? [-12, 0, 11] : land ? [-12, 3] : [-12, 0, 10]) {
      block([flank, y, 10.3], [0.22, 0.15, 6.5], trim);
      if (y !== -12)
        block(
          [flank + side * 0.22, y - 1.6, 12.55],
          [0.55, 2, 0.48],
          classic ? black : alloy,
        );
      if (classic)
        for (const z of [8.8, 11])
          block([flank + side * 0.15, y + 0.5, z], [0.34, 1, 0.6], paint);
    }
    rod([flank, -10, 14], [flank + side * 2, -10, 15], 0.32, trim);
    block([flank + side * 2, -10, 15.4], [2.5, 1.35, classic ? 3 : 1.87], trim);
    block([flank + side * 2, -9.27, 15.4], [2, 0.14, 1.5], alloy);
    rod(
      [side * 1.2, cowl - 0.25, belt + 0.42],
      [side * 7, cowl + 0.06, belt + 0.88],
      0.13,
      black,
    );
    // Angular flares, chunky sidewalls, individual tread blocks and hub bolts.
    const radius = pickup ? 5.25 : land ? 4.34 : 4.85;
    for (const y of [5.9 - L, L - (pickup ? 10 : 7.3)]) {
      const xc = side * (W - 0.15),
        z = radius - 0.16;
      rod([0, y, z], [xc, y, z], 1.2, black);
      for (let j = 0; j < 8; j++) {
        const a = (Math.PI * (j + 0.5)) / 8,
          r = radius + 0.7;
        block(
          [side * (W + 0.52), y + r * Math.cos(a), z + r * Math.sin(a)],
          [2.65, 1.09, r * 0.42],
          classic ? trim : bumper,
          [a, 0, 0],
        );
      }
      round([xc, y, z], radius - 0.16, 4.35, black, true);
      for (let j = 0; j < 24; j++) {
        const a = (j * Math.PI) / 12;
        block(
          [xc, y + radius * Math.cos(a), z + radius * Math.sin(a)],
          [4.5, 0.4, radius * 0.19],
          trim,
          [a, 0, j % 2 ? 0.13 : -0.13],
        );
      }
      const face = xc + side * 2.22;
      round(
        [face, y, z],
        radius * 0.61,
        0.25,
        classic ? cm('#b19771') : alloy,
        true,
      );
      round([face + side * 0.16, y, z], radius * 0.5, 0.23, trim, true);
      for (let j = 0; j < 6; j++) {
        const a = (j * Math.PI) / 3;
        block(
          [
            face + side * 0.33,
            y + radius * 0.31 * Math.cos(a),
            z + radius * 0.31 * Math.sin(a),
          ],
          [0.25, radius * 0.48, 0.6],
          classic ? MA.ochre : alloy,
          [a, 0, 0],
        );
      }
      round([face + side * 0.42, y, z], 0.85, 0.4, black, true);
    }
    block([side * (W - 1.22), L + 0.1, 10], [1.75, 0.65, 4.36], MA.red);
    block([side * (W - 1.22), L + 0.5, 10.5], [1.62, 0.24, 0.68], marker);
  }
  block([0, -L - 0.45, 6.7], [W * 2 + 1.6, 2.72, 2.2], bumper);
  block([0, L + 0.6, 6.45], [W * 2 + 1.4, 2.2, 1.68], trim);
  block([0, -L - 1.9, 6.68], [4.75, 0.18, 1.32], MA.cream);
  block([0, -L - 0.2, 10.8], [W * 1.16, 0.65, 5.1], black);
  if (classic) {
    for (let j = 0; j < 5; j++)
      block([0, -L - 0.69, 9 + j * 0.88], [10, 0.25, 0.24], trim);
    for (const d of [-1, 1]) {
      round([d * 7.52, -L - 0.2, 10.9], 2.08, 0.7, trim);
      round([d * 7.52, -L - 0.68, 10.9], 1.52, 0.38, head);
      round([d * 8.95, -L - 0.76, 8.52], 0.49, 0.4, marker);
    }
    // Expedition rack, canvas awning, snorkel and spare wheel.
    for (const d of [-1, 1])
      for (const z of [h + 2, h + 4.4])
        rod([d * 9, wind - 1, z], [d * 9, end, z], 0.32, trim);
    for (let y = wind; y < end + 1; y += 5) {
      rod([-9, y, h + 2], [9, y, h + 2], 0.24, trim);
      for (const d of [-1, 1])
        rod([d * 9, y, h + 0.5], [d * 9, y, h + 4.4], 0.23, trim);
    }
    rod([10, wind, h + 2.7], [10, end, h + 2.7], 1.04, MA.ochre);
    rod([-10, -13, 13], [-10, -11, h + 2], 0.75, trim);
    block([-10, -11, h + 2], [1.84, 2.4, 1.62], black);
    block([0, 8, h + 3], [13, 16, 2.4], cm('#83704c'));
    for (const y of [3, 13]) block([0, y, h + 4.24], [13, 0.65, 0.22], black);
    for (const x of [-7, -2.5, 2.5, 7])
      round([x, wind - 0.5, h + 3.4], 1.14, 1.6, alloy);
  } else {
    if (land) {
      for (let x = -5; x <= 5; x += 1.25)
        block([x, -L - 0.65, 10.78], [0.48, 0.5, 4.7], alloy);
      round([0, -L - 0.96, 10.7], 1.28, 0.25, MA.stone);
      for (const d of [-1, 1])
        rod([d * 7, -5, h + 1.5], [d * 7, L - 3, h + 1.5], 0.33, trim);
    } else {
      // Open pickup bed with tie rails and three amber running lights.
      block([0, (end + L) / 2, 12.7], [2 * W - 2, L - end - 1, 0.5], black);
      for (const d of [-1, 1])
        block(
          [d * (W - 0.6), (end + L) / 2, 13.3],
          [1.35, L - end, 1.45],
          trim,
        );
      for (let i = 0; i < 5; i++)
        block([0, -L - 0.6, 9 + i * 0.9], [13, 0.18, 0.23], trim);
      for (const x of [-4, 0, 4])
        block([x, -L - 0.83, 12.77], [1.24, 0.42, 0.55], marker);
      const letters = [
        '111100110100100',
        '111101101101111',
        '110101110101101',
        '110101101101110',
      ];
      for (let i = 0; i < letters.length; i++) {
        for (let j = 0; j < 15; j++)
          if (letters[i][j] === '1')
            block(
              [
                (i - 1.5) * 3 + ((j % 3) - 1) * 0.71,
                -L - 0.84,
                11.86 - Math.floor(j / 3) * 0.51,
              ],
              [0.72, 0.42, 0.52],
              MA.stone,
            );
      }
      block([0, -L - 1.22, 5.24], [13, 1.7, 0.74], alloy);
    }
    for (const d of [-1, 1]) {
      const x = d * (W - 2);
      block([x, -L - 0.34, 11], [4.05, 0.8, 3.3], trim);
      block([x, -L - 0.8, 12.22], [4.1, 0.24, 0.66], head);
      block([x + d * 1.6, -L - 0.8, 11], [0.73, 0.26, 2.4], marker);
      block([x, -L - 0.84, 10.5], [2.7, 0.34, land ? 1.86 : 0.56], head);
      round([x, -L - 1.8, 6.72], 0.65, 0.23, MA.cream);
    }
  }
  if (!pickup) {
    round([0, L + 2.1, 13], 4.7, 3.6, black);
    round([0, L + 4, 13], 3.9, 0.45, classic ? cm('#646c50') : paint);
    round([0, L + 4.32, 13], 2.17, 0.23, trim);
  }
  for (let j = 0; j < 4; j++)
    add(
      sph([-5 + j * 3, -L + 3 + j * 0.7, 14.14], 1, 8, [2.8, 1.65, 0.37]),
      MA.snow,
    );
}
