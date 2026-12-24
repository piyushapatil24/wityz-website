// src/worldDots.js se gold world map ke shapes banata hai (src/worldMap.js).
// Sirf tab chalana hai jab map ka shape badalna ho: node scripts/make-map.mjs
import { writeFileSync } from 'node:fs';
import { WORLD_DOTS } from '../src/worldDots.js';
import { project } from '../src/mapProject.js';

const X0 = -173, X1 = 181, Y0 = -58, Y1 = 81; // map ka area (degree)
const rows = new Map(WORLD_DOTS.map((r) => [Math.floor(r[0]), r]));
const land = (lon, lat) => {
  const r = rows.get(lat);
  // Kinaare khaali rakho, warna shape band nahi hota
  if (!r || lon < -171 || lon > 178 || lat > 78) return false;
  const i = Math.floor((lon + 180.5) / r[1]);
  for (let k = 0; k < r[2].length; k += 2) if (i >= r[2][k] && i < r[2][k] + r[2][k + 1]) return true;
  return false;
};
const inside = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [[a, b], [d, e]] = [poly[i], poly[j]];
    if (b > y !== e > y && x < ((d - a) * (y - b)) / (e - b) + a) c = !c;
  }
  return c;
};
const MIDDLE_EAST = [[34.3, 31.3], [34.9, 29.4], [37, 25], [39.5, 20], [42.5, 15], [43.3, 12.4], [53, 11], [60.8, 22], [61.8, 25], [62.2, 31], [60.8, 34], [61.2, 36.8], [54, 37.6], [49, 38.6], [45, 39.6], [44.6, 37.2], [42.4, 37.2], [36.6, 36.9], [35, 36], [34, 33]];

// Europe aur Asia ki border (Ural pahaad) [latitude, longitude]
const URAL = [[35, 46], [42, 49], [47, 49], [51, 57], [60, 59.5], [66, 64], [70, 68], [80, 70]];
const ural = (y) => {
  const n = Math.max(1, URAL.findIndex((p) => p[0] >= y));
  const [[a, b], [c, d]] = [URAL[n - 1], URAL[n]];
  return b + ((d - b) * (y - a)) / (c - a);
};

function region(x, y) {
  if (inside(MIDDLE_EAST, x, y)) return 'Middle East';
  const iceland = x > -26 && x < -12 && y > 62 && y < 67.5;
  if (x < -30 || (y > 59 && x < -11 && !iceland)) return 'Americas';
  if (x < 52 && y < (x < -1 ? 36 : x < 11.5 ? 37.6 : 33.4)) return 'Africa';
  if (y > 35 && x < ural(y)) return 'Europe';
  if (y < -10.5 || (x > 130 && y < 0) || (x > 141 && y < 12)) return 'Oceania';
  return 'Asia';
}

const W = X1 - X0 + 1, H = Y1 - Y0 + 1;
const near = [[0, 0, 0.5], [1, 0, 0.09], [-1, 0, 0.09], [0, 1, 0.09], [0, -1, 0.09], [1, 1, 0.035], [-1, 1, 0.035], [1, -1, 0.035], [-1, -1, 0.035]];
const LEVEL = 0.42;

function shape(name) {
  const mask = new Uint8Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const [x, y] = [X0 + i, Y0 + j];
    if (land(x, y) && region(x + 0.5, y + 0.5) === name) mask[j * W + i] = 1;
  }
  const v = (i, j) => near.reduce((s, [a, b, w]) => {
    const [p, q] = [i + a, j + b];
    return s + (p < 0 || q < 0 || p >= W || q >= H ? 0 : mask[q * W + p] * w);
  }, 0);
  // Marching squares: kinaare ki line dhoondho
  const next = new Map(), pts = new Map();
  const edge = (i, j, k, l) => {
    const flip = i > k || j > l;
    const [a, b, c, d] = flip ? [k, l, i, j] : [i, j, k, l];
    const key = `${a},${b},${c},${d}`;
    if (!pts.has(key)) {
      const t = (LEVEL - v(a, b)) / (v(c, d) - v(a, b));
      pts.set(key, [X0 + a + (c - a) * t + 0.5, Y0 + b + (d - b) * t + 0.5]);
    }
    return key;
  };
  for (let j = 0; j < H - 1; j++) for (let i = 0; i < W - 1; i++) {
    const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
    const on = c.map(([p, q]) => v(p, q) >= LEVEL);
    const ins = [], outs = [];
    for (let k = 0; k < 4; k++) {
      const n = (k + 1) % 4;
      if (on[k] !== on[n]) (on[k] ? outs : ins).push(edge(...c[k], ...c[n]));
    }
    outs.forEach((o, k) => next.set(o, ins[k]));
  }
  let d = '';
  while (next.size) {
    const first = next.keys().next().value;
    let ring = [], k = first;
    while (next.has(k)) { ring.push(pts.get(k)); const n = next.get(k); next.delete(k); k = n; }
    if (ring.length < 4) continue;
    ring = ring.map(([x, y]) => project(x, y));
    // Kone gol karo
    ring = ring.flatMap((p, n) => {
      const q = ring[(n + 1) % ring.length];
      return [[p[0] * 0.75 + q[0] * 0.25, p[1] * 0.75 + q[1] * 0.25], [p[0] * 0.25 + q[0] * 0.75, p[1] * 0.25 + q[1] * 0.75]];
    });
    d += 'M' + ring.map((p) => p.map((n) => +n.toFixed(1)).join(' ')).join('L') + 'Z';
  }
  return d;
}

const out = Object.fromEntries(['Americas', 'Europe', 'Africa', 'Asia', 'Oceania', 'Middle East'].map((n) => [n, shape(n)]));
writeFileSync(new URL('../src/worldMap.js', import.meta.url),
  '// scripts/make-map.mjs se bana hai. Haath se edit mat karo.\nexport const shapes = ' + JSON.stringify(out) + ';\n');
console.log(Object.entries(out).map(([n, d]) => n + ' ' + d.length).join(', '));
