// Alpine ranges: crest lines with spurs, weathered by noise, meshed finely where the camera looks.
import { packId, ridgeFbm, sstep, vnoise } from './core.js';

const hash = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/* crests: lists of [x, y, height]. Every summit sends spurs down toward the valley and one behind. */
export function range(crests) {
  const segs = [];
  const seg = (a, b, sag) => {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    segs.push([a[0], a[1], dx, dy, 1 / (dx * dx + dy * dy || 1), a[2], b[2] - a[2], sag, segs.length * 7.3]);
  };
  for (const crest of crests) {
    for (let i = 1; i < crest.length; i++) seg(crest[i - 1], crest[i], 0.05 * (crest[i - 1][2] + crest[i][2]) / 2);
    crest.forEach(([x, y, h], i) => {
      const before = crest[i - 1]?.[2] ?? 0, after = crest[i + 1]?.[2] ?? 0;
      if (h < before || h < after) return; // saddles stay open
      const inward = Math.atan2(-y, -x);
      [-0.74, 0.02, 0.8, Math.PI + 0.3].forEach((turn, k) => {
        const r = hash(x * 0.13 + y * 0.07 + k * 3.1), a = inward + turn + (r - 0.5) * 0.5;
        const long = h * (0.62 + 0.4 * hash(r * 91 + k)), bend = a + (hash(r * 57) - 0.5) * 1.1;
        const mid = [x + Math.cos(a) * long * 0.72, y + Math.sin(a) * long * 0.72, h * (0.56 + 0.1 * r)];
        seg([x, y, h], mid, h * 0.05);
        seg(mid, [mid[0] + Math.cos(bend) * long, mid[1] + Math.sin(bend) * long, h * 0.16], 0);
      });
    });
  }
  // each patch of ground only looks at the crests that can reach it
  const REACH = 620, CELL = 160, HALF = 2560, SIDE = (HALF * 2) / CELL;
  const near = Array.from({ length: SIDE * SIDE }, (_, k) => {
    const cx = (k % SIDE + 0.5) * CELL - HALF, cy = (Math.floor(k / SIDE) + 0.5) * CELL - HALF, far = REACH + CELL * 0.71;
    return segs.filter((s) => {
      const px = cx - s[0], py = cy - s[1], t = Math.min(1, Math.max(0, (px * s[2] + py * s[3]) * s[4]));
      return (px - s[2] * t) ** 2 + (py - s[3] * t) ** 2 < far * far;
    });
  });
  const cellOf = (v) => Math.min(SIDE - 1, Math.max(0, Math.floor((v + HALF) / CELL)));
  return (x, y) => {
    const wx = x + (vnoise(x * 0.0046 + 3.1, y * 0.0046 + 9.2) - 0.5) * 92 + (vnoise(x * 0.0135 + 7.7, y * 0.0135 + 1.4) - 0.5) * 34;
    const wy = y + (vnoise(x * 0.0046 + 21.4, y * 0.0046 + 5.3) - 0.5) * 92 + (vnoise(x * 0.0135 + 2.2, y * 0.0135 + 13.6) - 0.5) * 34;
    let top = 0, next = 0;
    for (const s of near[cellOf(wy) * SIDE + cellOf(wx)]) {
      const px = wx - s[0], py = wy - s[1];
      const t = Math.min(1, Math.max(0, (px * s[2] + py * s[3]) * s[4]));
      const ox = px - s[2] * t, oy = py - s[3] * t, dd = ox * ox + oy * oy;
      if (dd > REACH * REACH) continue;
      const crest = s[5] + s[6] * t - s[7] * 4 * t * (1 - t);
      // too far below its own crest to matter here
      if (next > 0 && dd > (1.6 * crest + 50) ** 2 && crest * 0.2 < next) continue;
      const d = Math.sqrt(dd);
      // steep at the crest, easing out into snowfields
      const z = crest * (1.08 * Math.exp(-d / (crest * 0.98 + 30)) - 0.08);
      if (z > top) { next = top; top = z; } else if (z > next) next = z;
    }
    if (top < 1) return 0;
    const gully = Math.max(0, 1 - (top - next) / 16); // snow fills the couloirs between two spurs
    const wear = ridgeFbm(x * 0.0125 + 4.4, y * 0.0125 + 8.1, 4) - 0.42;
    return Math.max(0, top + gully * gully * 5 + wear * 36 * sstep(24, 150, top));
  };
}

const LIGHT = [-0.80, -0.30, 0.42]; // the same low light the shader uses

/* A ring of mountains around the valley, dense to the north where both scenes open. `b` is a core.js builder. */
export function addRange(b, height, mat, { inner = 700, outer = 2250 } = {}) {
  const angles = [], radii = [];
  for (let a = -Math.PI * 1.5; a < Math.PI / 2 - 1e-6;) {
    angles.push(a);
    const off = Math.abs(a + Math.PI * 1.5 < Math.PI ? a + Math.PI * 1.5 : a - Math.PI / 2);
    a += off < 0.86 ? 0.0036 : off < 1.2 ? 0.0062 : 0.0125;
  }
  const rows = 100;
  for (let j = 0; j <= rows; j++) {
    const u = j / rows;
    radii.push(inner + (outer - inner) * (0.72 * u + 0.28 * u ** 2.4));
  }
  const cols = angles.length, Z = new Float32Array(cols * (rows + 1));
  angles.forEach((a, i) => {
    const c = Math.cos(a), s = Math.sin(a);
    radii.forEach((r, j) => (Z[j * cols + i] = height(c * r, s * r)));
  });
  const wrap = (i) => (i + cols) % cols;
  const colAt = new Uint16Array(4096);
  for (let k = 0, i = 0; k < 4096; k++) {
    const a = -Math.PI * 1.5 + (k / 4096) * Math.PI * 2;
    while (i < cols - 1 && angles[i + 1] <= a) i++;
    colAt[k] = i;
  }
  const rowOf = (r) => {
    let lo = 0, hi = rows;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (radii[m] <= r) lo = m; else hi = m; }
    return lo + Math.min(1, Math.max(0, (r - radii[lo]) / (radii[hi] - radii[lo])));
  };
  const ground = (x, y) => {
    const r = Math.hypot(x, y);
    if (r < inner || r > outer) return -1e3;
    let a = Math.atan2(y, x);
    if (a > Math.PI / 2) a -= Math.PI * 2;
    const i = colAt[Math.min(4095, Math.floor(((a + Math.PI * 1.5) / (Math.PI * 2)) * 4096))], j = rowOf(r), j0 = Math.floor(j), f = j - j0;
    return Z[j0 * cols + i] * (1 - f) + Z[Math.min(rows, j0 + 1) * cols + i] * f;
  };
  const base = b.m.length, id = packId(2, 1), flat = Math.hypot(LIGHT[0], LIGHT[1]);
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i < cols; i++) {
      const c = Math.cos(angles[i]), s = Math.sin(angles[i]), r = radii[j], z = Z[j * cols + i], x = c * r, y = s * r;
      const j0 = Math.max(0, j - 1), j1 = Math.min(rows, j + 1), i0 = wrap(i - 1), i1 = wrap(i + 1);
      const dr = (Z[j1 * cols + i] - Z[j0 * cols + i]) / (radii[j1] - radii[j0]);
      const da = (Z[j * cols + i1] - Z[j * cols + i0]) / (r * ((angles[i1] - angles[i0] + Math.PI * 4) % (Math.PI * 2)));
      const nx = -(dr * c - da * s), ny = -(dr * s + da * c), l = Math.hypot(nx, ny, 1);
      // walk toward the light: higher ground on the way throws its shadow here
      let open = 1;
      if (z > 30)
        for (let k = 1; k <= 22; k++) {
          const d = 7 * k + 0.9 * k * k, over = ground(x + (LIGHT[0] / flat) * d, y + (LIGHT[1] / flat) * d) - (z + 3 + (d * LIGHT[2]) / flat);
          if (over > 0) { open = Math.min(open, 1 - Math.min(1, over / (5 + d * 0.05))); if (open <= 0) break; }
        }
      b.p.push(x, y, j ? z : z - 5);
      b.n.push(nx / l, ny / l, 1 / l);
      b.m.push(mat);
      b.i.push(id + 0.02 + open * 0.45);
    }
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const a = base + j * cols + i, d = base + j * cols + wrap(i + 1), e = a + cols, f = d + cols;
      b.indices.push(a, e, d, d, e, f);
    }
}
