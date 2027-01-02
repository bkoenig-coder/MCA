import * as THREE from 'three';
import { fbm, mulberry32, smoothstep } from '../noise';
import { ball, box, cloth, cone, cyl, lathe, limb, Part, ring, rock, sculpt, V3 } from './sculpt';

const FELT = '#f4efe2';
const FELT_SHADE = '#e6dfcd';
const ROPE = '#a8824c';
const WOOD = '#7a4a26';
const DOOR = '#c9531c';
const BLUE = '#1f5fa8';
const GOLD = '#d9a520';
const KHADAG = '#2f7fd6';

const around = (n: number, fn: (a: number, i: number) => Part | Part[]) =>
  Array.from({ length: n }, (_, i) => fn((i / n) * Math.PI * 2, i)).flat();

/** A round felt ger with ropes, a painted door to the south (+z) and an open roof ring. */
export function ger({ trim = BLUE, r = 2.3 }: { trim?: string; r?: number } = {}): THREE.BufferGeometry {
  const wall = 1.65;
  const top = wall + r * 0.4;
  return sculpt([
    { g: cyl(r + 0.12, r + 0.2, 0.14, 40), c: WOOD, p: [0, 0.07, 0] },
    { g: lathe([[r, 0.1], [r + 0.03, 0.8], [r, wall]], 44), c: FELT },
    { g: cyl(r + 0.035, r + 0.035, 0.2, 44), c: FELT_SHADE, p: [0, 0.2, 0] },
    { g: lathe([[r + 0.13, wall - 0.08], [r + 0.1, wall + 0.06], [r * 0.62, wall + r * 0.23], [0.5, top]], 44), c: FELT },
    { g: cyl(r + 0.1, r + 0.125, 0.13, 44), c: trim, p: [0, wall - 0.02, 0] },
    ...[0.55, 1.0, 1.38].map((y): Part => ({ g: ring(r + 0.035, 0.018, 44), c: ROPE, p: [0, y, 0], r: [Math.PI / 2, 0, 0] })),
    ...around(10, (a) => limb([Math.cos(a) * (r + 0.12), wall + 0.05, Math.sin(a) * (r + 0.12)], [Math.cos(a) * 0.52, top + 0.03, Math.sin(a) * 0.52], 0.02, 0.016, ROPE, 5)),
    // toono: the roof ring that lets in light and lets out smoke
    { g: cyl(0.46, 0.5, 0.05, 20), c: '#1c130d', p: [0, top, 0] },
    { g: ring(0.5, 0.065, 24), c: DOOR, p: [0, top + 0.05, 0], r: [Math.PI / 2, 0, 0] },
    { g: box(0.96, 0.05, 0.06), c: GOLD, p: [0, top + 0.09, 0] }, { g: box(0.06, 0.05, 0.96), c: GOLD, p: [0, top + 0.09, 0] },
    { g: cyl(0.055, 0.055, 0.7, 8), c: '#3d3a38', p: [0.16, top + 0.35, 0.12] }, { g: cone(0.1, 0.08, 8), c: '#3d3a38', p: [0.16, top + 0.72, 0.12] },
    // door
    { g: box(1.06, 1.5, 0.3), c: WOOD, p: [0, 0.82, r - 0.06] },
    { g: box(0.86, 1.34, 0.06), c: DOOR, p: [0, 0.8, r + 0.1] },
    { g: box(0.6, 0.34, 0.03), c: BLUE, p: [0, 1.18, r + 0.14] }, { g: box(0.6, 0.34, 0.03), c: '#2f8f5b', p: [0, 0.42, r + 0.14] },
    { g: box(0.24, 0.24, 0.035), c: GOLD, p: [0, 1.18, r + 0.155], r: [0, 0, Math.PI / 4] }, { g: box(0.24, 0.24, 0.035), c: GOLD, p: [0, 0.42, r + 0.155], r: [0, 0, Math.PI / 4] },
    { g: box(0.62, 0.1, 0.035), c: GOLD, p: [0, 0.8, r + 0.145] },
  ]);
}
export const GER_TOP = (r = 2.3) => 1.65 + r * 0.4;

/** The ruler's great white ger on its stone platform. Gold parts come separately, for the shiny material. */
export function palace(): { felt: THREE.BufferGeometry; gold: THREE.BufferGeometry } {
  const r = 4.3;
  const wall = 2.9;
  const base = 0.7;
  const top = base + wall + 2.0;
  const ornament = around(28, (a): Part[] => {
    const x = Math.cos(a) * (r + 0.06);
    const z = Math.sin(a) * (r + 0.06);
    return [{ g: box(0.34, 0.34, 0.06), c: BLUE, p: [x, base + wall - 0.52, z], r: [0, Math.PI / 2 - a, Math.PI / 4] }];
  });
  const felt = sculpt([
    { g: cyl(5.5, 5.7, 0.35, 48), c: '#9c9384', p: [0, 0.17, 0] },
    { g: cyl(5.0, 5.2, 0.35, 48), c: '#b4ab9a', p: [0, 0.52, 0] },
    ...[0, 1].map((i): Part => ({ g: box(3.2, 0.2 + i * 0.24, 0.5), c: '#c0b7a5', p: [0, 0.1 + i * 0.12, 6.15 - i * 0.5] })),
    { g: lathe([[r, base], [r + 0.05, base + 1.5], [r, base + wall]], 56), c: FELT },
    { g: cyl(r + 0.06, r + 0.06, 0.4, 56), c: BLUE, p: [0, base + 0.2, 0] },
    { g: cyl(r + 0.16, r + 0.2, 0.26, 56), c: BLUE, p: [0, base + wall - 0.05, 0] },
    { g: lathe([[r + 0.22, base + wall + 0.06], [r * 0.64, base + wall + 1.15], [0.75, top]], 56), c: FELT },
    ...around(16, (a) => limb([Math.cos(a) * (r + 0.2), base + wall + 0.12, Math.sin(a) * (r + 0.2)], [Math.cos(a) * 0.78, top + 0.03, Math.sin(a) * 0.78], 0.045, 0.03, BLUE, 5)),
    ...ornament,
    { g: cyl(0.72, 0.76, 0.06, 24), c: '#1c130d', p: [0, top, 0] },
    // entrance with a small porch
    { g: box(1.9, 2.3, 0.4), c: '#8c2f1b', p: [0, base + 1.15, r - 0.02] },
    { g: box(0.76, 2.0, 0.08), c: DOOR, p: [-0.4, base + 1.05, r + 0.2] }, { g: box(0.76, 2.0, 0.08), c: DOOR, p: [0.4, base + 1.05, r + 0.2] },
    { g: cyl(0.1, 0.12, 2.5, 10), c: '#8c2f1b', p: [-1.35, base + 1.25, r + 0.75] }, { g: cyl(0.1, 0.12, 2.5, 10), c: '#8c2f1b', p: [1.35, base + 1.25, r + 0.75] },
    { g: box(3.2, 0.12, 1.3), c: BLUE, p: [0, base + 2.56, r + 0.45], r: [0.12, 0, 0] },
  ]);
  const gold = sculpt([
    { g: ring(0.8, 0.1, 28), c: GOLD, p: [0, top + 0.06, 0], r: [Math.PI / 2, 0, 0] },
    { g: lathe([[0, 0], [0.34, 0.04], [0.42, 0.3], [0.2, 0.55], [0.1, 0.75], [0.16, 0.95], [0.03, 1.35], [0, 1.36]], 20), c: GOLD, p: [0, top + 0.06, 0] },
    { g: box(3.3, 0.1, 0.08), c: GOLD, p: [0, base + 2.5, r + 1.1] },
    { g: ring(r + 0.21, 0.04, 64), c: GOLD, p: [0, base + wall + 0.1, 0], r: [Math.PI / 2, 0, 0] },
    { g: ring(r + 0.07, 0.03, 64), c: GOLD, p: [0, base + 0.42, 0], r: [Math.PI / 2, 0, 0] },
    { g: ball(0.06, 8), c: GOLD, p: [-0.1, base + 1.05, r + 0.27] }, { g: ball(0.06, 8), c: GOLD, p: [0.1, base + 1.05, r + 0.27] },
    ...[-0.4, 0.4].map((x): Part => ({ g: ring(0.2, 0.025, 20), c: GOLD, p: [x, base + 1.5, r + 0.25] })),
  ]);
  return { felt, gold };
}

/** A white summer tent with blue ornaments, as seen at every Naadam. */
export function tent(c = BLUE): THREE.BufferGeometry {
  const roof = (side: number): Part => ({ g: box(0.06, 1.9, 3.2), c: FELT, p: [side * 0.62, 1.66, 0], r: [0, 0, side * 0.72] });
  return sculpt([
    roof(1), roof(-1),
    { g: box(0.05, 1.0, 3.0), c: FELT_SHADE, p: [1.2, 0.5, 0] }, { g: box(0.05, 1.0, 3.0), c: FELT_SHADE, p: [-1.2, 0.5, 0] }, { g: box(2.4, 1.0, 0.05), c: FELT_SHADE, p: [0, 0.5, -1.5] },
    { g: new THREE.CylinderGeometry(0.02, 1.2, 1.05, 4, 1), c: FELT_SHADE, p: [0, 1.5, -1.5], r: [0, Math.PI / 4, 0], s: [1, 1, 0.03] },
    { g: box(0.08, 0.14, 3.24), c, p: [1.24, 1.02, 0] }, { g: box(0.08, 0.14, 3.24), c, p: [-1.24, 1.02, 0] }, { g: box(0.12, 0.08, 3.3), c, p: [0, 2.38, 0] },
    ...[-1, 0, 1].flatMap((z): Part[] => [1, -1].map((s) => ({ g: box(0.09, 0.42, 0.42), c, p: [s * 0.66, 1.66, z], r: [0, 0, s * 0.72] }))),
    { g: cyl(0.05, 0.05, 2.4, 8), c: WOOD, p: [0, 1.2, 1.55] },
  ]);
}

const wheel = (x: number, z: number, r = 0.5): Part[] => [
  { g: ring(r, 0.05, 22), c: WOOD, p: [x, r + 0.04, z], r: [0, Math.PI / 2, 0] },
  { g: cyl(0.09, 0.09, 0.16, 10), c: WOOD, p: [x, r + 0.04, z], r: [0, 0, Math.PI / 2] },
  ...[0, 1, 2, 3].map((i): Part => ({ g: box(0.04, r * 2, 0.05), c: WOOD, p: [x, r + 0.04, z], r: [(i * Math.PI) / 4, 0, 0] })),
];

/** A wooden ox cart packed for moving camp: chests, rolled felt and the roof ring on top. */
export function cart(): THREE.BufferGeometry {
  return sculpt([
    ...wheel(0.72, -0.1), ...wheel(-0.72, -0.1),
    { g: box(1.15, 0.1, 1.9), c: '#8a5a30', p: [0, 0.74, 0] },
    limb([0.45, 0.72, 0.9], [0.3, 0.3, 2.3], 0.045, 0.035, WOOD, 6), limb([-0.45, 0.72, 0.9], [-0.3, 0.3, 2.3], 0.045, 0.035, WOOD, 6),
    { g: box(0.95, 0.46, 0.62), c: DOOR, p: [0, 1.03, 0.5] }, { g: box(0.7, 0.3, 0.02), c: GOLD, p: [0, 1.03, 0.82] },
    { g: cyl(0.27, 0.27, 1.1, 16), c: FELT_SHADE, p: [0, 1.06, -0.2], r: [0, 0, Math.PI / 2] }, { g: cyl(0.25, 0.25, 1.1, 16), c: FELT, p: [0, 1.05, -0.68], r: [0, 0, Math.PI / 2] },
    { g: ring(0.42, 0.05, 20), c: DOOR, p: [0, 1.42, -0.3], r: [Math.PI / 2, 0, 0] },
  ]);
}

/** A sacred cairn of stones. The blue scarves come from `ovooScarves`. */
export function ovoo(h = 2.2, seed = 7): THREE.BufferGeometry {
  const rnd = mulberry32(seed);
  const parts: Part[] = [];
  const shades = ['#8f887b', '#a39b8c', '#7b7468', '#b5ab99', '#6f6a60'];
  for (let i = 0; i < 130; i++) {
    const k = Math.pow(rnd(), 1.5);
    const a = rnd() * Math.PI * 2;
    const rad = (1 - k) * h * 0.72 * (0.82 + rnd() * 0.22);
    const s = 0.16 + rnd() * 0.17;
    parts.push({ g: rock(1), c: shades[i % 5], p: [Math.cos(a) * rad, k * h * 0.72 + s * 0.4, Math.sin(a) * rad], r: [rnd() * 3, rnd() * 3, rnd() * 3], s: [s * 1.2, s * 0.85, s] });
  }
  parts.push({ g: cone(h * 0.66, h * 0.74, 14), c: '#7d766a', p: [0, h * 0.35, 0] });
  for (let i = 0; i < 6; i++) parts.push(limb([0, h * 0.5, 0], [(rnd() - 0.5) * 0.9, h * (1.05 + rnd() * 0.35), (rnd() - 0.5) * 0.9], 0.035, 0.014, '#6a4a2c', 5));
  return sculpt(parts);
}
export function ovooScarves(h = 2.2, seed = 7, at: V3 = [0, 0, 0]): THREE.BufferGeometry[] {
  const rnd = mulberry32(seed + 50);
  return Array.from({ length: 9 }, (_, i) => {
    const a = rnd() * 6.28;
    return cloth(0.7 + rnd() * 0.5, 0.15, ['#2f7fd6', '#2f7fd6', '#4c9be8', '#2f7fd6', '#f1ece0'][i % 5], [at[0] + Math.cos(a) * 0.12, at[1] + h * (0.72 + rnd() * 0.45), at[2] + Math.sin(a) * 0.12], [0, a, -0.45 - rnd() * 0.4]);
  });
}

/** A Bronze Age deer stone: a tall slab with sun disc, flying deer and belt. */
export function deerStone(h = 2.6, seed = 3): THREE.BufferGeometry {
  const rnd = mulberry32(seed);
  const G = '#9b978d';
  const L = '#c8c3b5';
  const w = h * 0.24;
  const d = h * 0.15;
  const z = d / 2 + 0.012;
  const deer = (y: number, flip: number): Part[] => [
    { g: ball(0.1, 10), c: L, p: [0, y, z], s: [1.5 * (h / 2.6), 0.62, 0.16], r: [0, 0, 0.5 * flip] },
    limb([flip * 0.1, y + 0.06, z], [flip * 0.24, y + 0.2, z], 0.03, 0.018, L, 5),
    limb([flip * 0.16, y + 0.17, z], [-flip * 0.2, y + 0.25, z], 0.018, 0.008, L, 4),
    ...[0, 1, 2].map((i) => limb([flip * (0.1 - i * 0.11), y + 0.19 + i * 0.02, z], [flip * (0.05 - i * 0.11), y + 0.27 + i * 0.02, z], 0.012, 0.007, L, 4)),
  ];
  return sculpt([
    { g: box(w, h, d), c: G, p: [0, h / 2, 0], r: [0, 0, (rnd() - 0.5) * 0.05] },
    { g: new THREE.CylinderGeometry(w * 0.1, w * 0.707, h * 0.1, 4), c: G, p: [0, h * 1.045, 0], r: [0, Math.PI / 4, 0], s: [1, 1, d / w] },
    { g: ring(0.085, 0.015, 18), c: L, p: [0, h * 0.9, z] },
    ...[0, 1, 2].map((i): Part => ({ g: box(0.02, 0.13, 0.02), c: L, p: [-0.08 + i * 0.06, h * 0.81, z], r: [0, 0, 0.4] })),
    ...deer(h * 0.64, 1), ...deer(h * 0.46, -1), ...deer(h * 0.3, 1),
    { g: box(w + 0.02, 0.035, d + 0.02), c: L, p: [0, h * 0.2, 0] }, { g: box(w + 0.02, 0.035, d + 0.02), c: L, p: [0, h * 0.15, 0] },
    ...around(7, (a): Part => ({ g: rock(0.17 + rnd() * 0.09), c: '#857e72', p: [Math.cos(a) * w * 1.15, 0.05, Math.sin(a) * w * 1.15], r: [rnd() * 3, rnd() * 3, 0] })),
  ]);
}

/** The horse-head fiddle. Front faces +z, about 2.2 tall at scale 1. */
export function morinKhuur(): THREE.BufferGeometry {
  const B = '#7b2f16';
  const D = '#3a1a0e';
  const body = new THREE.CylinderGeometry(0.34, 0.46, 0.72, 4);
  body.rotateY(Math.PI / 4);
  const face = new THREE.CylinderGeometry(0.3, 0.42, 0.66, 4);
  face.rotateY(Math.PI / 4);
  return sculpt([
    { g: body, c: B, p: [0, 0.42, 0], s: [1, 1, 0.36] },
    { g: face, c: '#c98a45', p: [0, 0.42, 0.022], s: [1, 1, 0.36] },
    { g: box(0.025, 0.24, 0.02), c: D, p: [0.15, 0.46, 0.13], r: [-0.05, 0, 0.12] }, { g: box(0.025, 0.24, 0.02), c: D, p: [-0.15, 0.46, 0.13], r: [-0.05, 0, -0.12] },
    { g: box(0.17, 0.035, 0.07), c: D, p: [0, 0.3, 0.16] }, { g: box(0.1, 0.1, 0.05), c: D, p: [0, 0.08, 0.16] },
    { g: cyl(0.038, 0.05, 1.05, 10), c: D, p: [0, 1.28, 0.02] },
    limb([0.022, 0.1, 0.19], [0.018, 1.72, 0.08], 0.005, 0.005, '#f0e8d4', 4), limb([-0.022, 0.1, 0.19], [-0.018, 1.72, 0.08], 0.005, 0.005, '#f0e8d4', 4),
    { g: cyl(0.02, 0.028, 0.3, 8), c: D, p: [0.16, 1.66, 0], r: [0, 0, Math.PI / 2] }, { g: cyl(0.02, 0.028, 0.3, 8), c: D, p: [-0.16, 1.56, 0], r: [0, 0, Math.PI / 2] },
    // carved horse head
    limb([0, 1.74, 0], [0, 2.0, 0.03], 0.085, 0.07, '#2f7a4a', 10), { g: ball(0.08, 10), c: '#2f7a4a', p: [0, 2.01, 0.04] },
    limb([0, 2.02, 0.04], [0, 1.9, 0.25], 0.075, 0.045, '#2f7a4a', 10),
    { g: cone(0.02, 0.08, 6), c: '#2f7a4a', p: [0.04, 2.11, 0.02] }, { g: cone(0.02, 0.08, 6), c: '#2f7a4a', p: [-0.04, 2.11, 0.02] },
    ...[0, 1, 2, 3].map((i): Part => ({ g: ball(0.04, 8), c: GOLD, p: [0, 1.8 + i * 0.08, -0.06 + i * 0.01], s: [0.6, 1, 0.9] })),
    // bow
    limb([0.42, 0.72, 0.16], [-0.36, 0.62, 0.3], 0.012, 0.012, '#c9a36a', 5), limb([0.42, 0.69, 0.18], [-0.36, 0.59, 0.32], 0.007, 0.007, '#f0e8d4', 4),
  ]);
}

/** A Siberian larch, the tree of the northern forests. */
export function larch(h = 3, c = '#6f8f3a', seed = 1): THREE.BufferGeometry {
  const rnd = mulberry32(seed * 31);
  const tint = new THREE.Color(c);
  const parts: Part[] = [{ g: cyl(h * 0.018, h * 0.04, h * 0.5, 7), c: '#5b4130', p: [0, h * 0.25, 0] }];
  for (let i = 0; i < 6; i++) {
    const k = i / 5;
    parts.push({
      g: cone(h * (0.25 - k * 0.19), h * 0.25, 9),
      c: '#' + tint.clone().multiplyScalar(0.8 + k * 0.35 + rnd() * 0.08).getHexString(),
      p: [(rnd() - 0.5) * 0.06 * h, h * (0.27 + k * 0.64), (rnd() - 0.5) * 0.06 * h], r: [(rnd() - 0.5) * 0.14, rnd() * 3, (rnd() - 0.5) * 0.14],
    });
  }
  return sculpt(parts);
}

/** The line between two posts where horses are tied. */
export function hitchingLine(w = 4): THREE.BufferGeometry {
  return sculpt([
    limb([-w / 2, 0, 0], [-w / 2, 1.9, 0], 0.06, 0.05, WOOD), limb([w / 2, 0, 0], [w / 2, 1.9, 0], 0.06, 0.05, WOOD),
    limb([-w / 2, 1.75, 0], [0, 1.6, 0], 0.018, 0.018, ROPE, 5), limb([0, 1.6, 0], [w / 2, 1.75, 0], 0.018, 0.018, ROPE, 5),
  ]);
}

/** A spirit banner: pole, metal tip and a skirt of horse hair (white in peace, black in war). */
export function banner(h: number, hair: string, tuft = h * 0.32): { clay: THREE.BufferGeometry; metal: THREE.BufferGeometry } {
  const r = h * 0.085;
  const light = new THREE.Color(hair);
  return {
    clay: sculpt([
      { g: cyl(h * 0.01, h * 0.014, h, 8), c: '#6a3a1e', p: [0, h / 2, 0] },
      ...around(22, (a, i): Part => limb(
        [Math.cos(a) * r * 0.85, h * 0.93, Math.sin(a) * r * 0.85],
        [Math.cos(a) * r * (1.35 + (i % 3) * 0.12), h * 0.93 - tuft * (0.9 + (i % 4) * 0.06), Math.sin(a) * r * (1.35 + (i % 3) * 0.12)],
        r * 0.24, r * 0.07, '#' + light.clone().multiplyScalar(0.86 + (i % 3) * 0.07).getHexString(), 5)),
      { g: cyl(r * 0.95, r * 1.25, tuft * 0.8, 16), c: '#' + light.clone().multiplyScalar(0.8).getHexString(), p: [0, h * 0.93 - tuft * 0.42, 0] },
    ]),
    metal: sculpt([
      { g: cyl(r * 1.05, r * 1.05, h * 0.018, 20), c: GOLD, p: [0, h * 0.94, 0] },
      { g: ball(r * 0.4, 10), c: GOLD, p: [0, h * 0.97, 0] },
      { g: cone(r * 0.2, h * 0.14, 8), c: '#dfe4ea', p: [0, h * 1.06, 0] },
      limb([0, h * 0.99, 0], [r * 0.75, h * 1.07, 0], r * 0.1, r * 0.03, '#dfe4ea', 6), limb([0, h * 0.99, 0], [-r * 0.75, h * 1.07, 0], r * 0.1, r * 0.03, '#dfe4ea', 6),
    ]),
  };
}

/** The silver drinks fountain of Karakorum, described by the traveller William of Rubruck in the 1250s. */
export function silverTree(): THREE.BufferGeometry {
  const S = '#e4e8ee';
  const parts: Part[] = [
    { g: cyl(1.25, 1.4, 0.22, 28), c: '#b9c0c9', p: [0, 0.11, 0] },
    { g: lathe([[0.3, 0], [0.19, 0.5], [0.15, 1.6], [0.1, 2.5], [0, 2.52]], 14), c: S, p: [0, 0.2, 0] },
    // the angel with its trumpet
    { g: lathe([[0.16, 0], [0.08, 0.26], [0.1, 0.4], [0, 0.46]], 12), c: GOLD, p: [0, 2.72, 0] }, { g: ball(0.075, 10), c: GOLD, p: [0, 3.24, 0] },
    limb([0, 3.2, 0.06], [0, 3.34, 0.5], 0.018, 0.02, GOLD, 6), { g: cone(0.08, 0.14, 10), c: GOLD, p: [0, 3.37, 0.56], r: [-1.9, 0, 0] },
    { g: ball(0.16, 8), c: GOLD, p: [0.15, 3.05, -0.06], s: [1, 1.2, 0.2], r: [0, 0, -0.6] }, { g: ball(0.16, 8), c: GOLD, p: [-0.15, 3.05, -0.06], s: [1, 1.2, 0.2], r: [0, 0, 0.6] },
  ];
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4;
    const y = 1.5 + (i % 5) * 0.24;
    const R = 1.05 - (i % 5) * 0.12;
    const end: V3 = [Math.cos(a) * R, y + 0.5, Math.sin(a) * R];
    parts.push(limb([0, y, 0], end, 0.06, 0.02, S, 6));
    for (let j = 0; j < 4; j++) parts.push({ g: ball(0.11, 6), c: j === 3 ? GOLD : S, p: [end[0] * (0.62 + j * 0.13), end[1] - 0.18 + j * 0.07 + (j % 2) * 0.12, end[2] * (0.62 + j * 0.13)], s: j === 3 ? 0.7 : [1, 0.35, 0.7], r: [j, a, 0.4] });
  }
  // four pipes pour the drinks, four lions sit at the foot
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const at = (R: number, y: number): V3 => [Math.cos(a) * R, y, Math.sin(a) * R];
    parts.push(limb(at(0.1, 2.2), at(0.62, 2.05), 0.045, 0.045, GOLD, 7), limb(at(0.62, 2.05), at(0.86, 1.15), 0.045, 0.035, GOLD, 7), { g: cyl(0.26, 0.15, 0.16, 16), c: S, p: at(0.88, 0.42) }, { g: cyl(0.07, 0.11, 0.16, 10), c: S, p: at(0.88, 0.28) });
    const b = (i * Math.PI) / 2;
    const L = (R: number, y: number): V3 => [Math.cos(b) * R, y, Math.sin(b) * R];
    parts.push({ g: ball(0.2, 10), c: S, p: L(0.72, 0.38), s: [1, 1.1, 1] }, { g: ball(0.17, 10), c: S, p: L(0.92, 0.66) }, { g: ball(0.22, 8), c: '#c9ced6', p: L(0.84, 0.64) }, { g: ball(0.08, 8), c: S, p: L(1.08, 0.6) });
  }
  return sculpt(parts);
}

/** One of the granite turtles of Karakorum. Head to +z. */
export function stoneTurtle(): THREE.BufferGeometry {
  const G = '#a5a096';
  return sculpt([
    { g: box(1.7, 0.18, 2.3), c: '#8d877b', p: [0, 0.09, 0] },
    { g: ball(1, 18), c: G, p: [0, 0.5, -0.1], s: [0.78, 0.5, 0.98] }, { g: ring(0.8, 0.07, 28), c: '#8f897d', p: [0, 0.42, -0.1], r: [Math.PI / 2, 0, 0], s: [1, 1.24, 1] },
    limb([0, 0.42, 0.7], [0, 0.66, 1.15], 0.24, 0.2, G, 12), { g: ball(0.26, 12), c: G, p: [0, 0.72, 1.24], s: [0.95, 0.85, 1.2] },
    ...[[0.66, 0.62], [-0.66, 0.62], [0.64, -0.78], [-0.64, -0.78]].map(([x, z]): Part => ({ g: ball(0.24, 10), c: G, p: [x, 0.28, z], s: [1, 0.65, 1.3] })),
    { g: box(0.62, 0.24, 0.4), c: '#8f897d', p: [0, 1.02, -0.1] }, { g: box(0.4, 0.06, 0.2), c: '#5f5a51', p: [0, 1.13, -0.1] },
  ]);
}

/** Carved throne; the seat is at y = 0.95. */
export function throne(): { clay: THREE.BufferGeometry; gold: THREE.BufferGeometry } {
  return {
    clay: sculpt([
      { g: box(3, 0.3, 2.3), c: '#8c2f1b', p: [0, 0.15, 0] }, { g: box(2.2, 0.25, 1.7), c: BLUE, p: [0, 0.42, 0] },
      { g: box(1.5, 0.4, 1), c: '#8c2f1b', p: [0, 0.74, -0.15] }, { g: box(1.36, 0.1, 0.9), c: '#d9c38a', p: [0, 0.96, -0.13] }, { g: box(1.4, 1.5, 0.14), c: '#8c2f1b', p: [0, 1.65, -0.62] },
    ]),
    gold: sculpt([
      { g: ring(0.5, 0.06, 28), c: GOLD, p: [0, 1.75, -0.53] }, { g: box(1.56, 0.1, 0.2), c: GOLD, p: [0, 2.42, -0.62] },
      ...[1, -1].flatMap((s): Part[] => [{ g: cyl(0.07, 0.07, 1.75, 10), c: GOLD, p: [s * 0.74, 1.6, -0.62] }, { g: ball(0.12, 10), c: GOLD, p: [s * 0.74, 2.55, -0.62] }, { g: box(0.12, 0.1, 0.9), c: GOLD, p: [s * 0.72, 1.28, -0.15] }, { g: ball(0.11, 10), c: GOLD, p: [s * 0.72, 1.3, 0.32] }, { g: cyl(0.05, 0.05, 0.35, 8), c: GOLD, p: [s * 0.72, 1.1, 0.28] }]),
    ]),
  };
}

/** Ring of hearth stones with logs; the flames are in Fire.tsx. */
export function hearth(): THREE.BufferGeometry {
  return sculpt([
    ...around(10, (a, i): Part => ({ g: rock(0.17), c: i % 2 ? '#7d766a' : '#938b7d', p: [Math.cos(a) * 0.62, 0.08, Math.sin(a) * 0.62], r: [i, i * 2, 0] })),
    { g: cyl(0.55, 0.58, 0.05, 16), c: '#2a211b', p: [0, 0.03, 0] },
    ...[0, 1, 2, 3].map((i) => limb([Math.cos(i * 1.57) * 0.45, 0.08, Math.sin(i * 1.57) * 0.45], [-Math.cos(i * 1.57) * 0.06, 0.42, -Math.sin(i * 1.57) * 0.06], 0.06, 0.05, '#5a3a22', 6)),
  ]);
}

/** A standing fire bowl for the palace. */
export function fireBowl(): THREE.BufferGeometry {
  return sculpt([
    { g: lathe([[0.42, 0], [0.16, 0.14], [0.1, 0.7], [0.18, 0.86], [0.5, 1.02], [0.56, 1.22], [0.46, 1.22], [0.3, 1.08], [0, 1.06]], 18), c: '#6a4a24' },
    { g: ring(0.53, 0.035, 24), c: GOLD, p: [0, 1.21, 0], r: [Math.PI / 2, 0, 0] },
  ]);
}

/** A rope bridge of wooden planks between two islands, sagging a little in the middle. */
export function bridge(a: V3, b: V3): { wood: THREE.BufferGeometry; scarves: THREE.BufferGeometry[] } {
  const A = new THREE.Vector3(...a);
  const B = new THREE.Vector3(...b);
  const len = A.distanceTo(B);
  const n = Math.max(6, Math.round(len / 0.42));
  const yaw = Math.atan2(B.x - A.x, B.z - A.z);
  const side = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw)).multiplyScalar(0.62);
  const at = (k: number) => A.clone().lerp(B, k).setY(A.y + (B.y - A.y) * k - Math.sin(k * Math.PI) * len * 0.07);
  const parts: Part[] = [];
  const scarves: THREE.BufferGeometry[] = [];
  for (let i = 0; i <= n; i++) {
    const p = at(i / n);
    parts.push({ g: box(1.25, 0.07, 0.3), c: i % 2 ? '#9a6b3c' : '#855a31', p: [p.x, p.y, p.z], r: [0, yaw, 0] });
  }
  for (const s of [1, -1]) {
    const off = side.clone().multiplyScalar(s);
    const P = (k: number, up: number): V3 => {
      const v = at(k).add(off);
      return [v.x, v.y + up, v.z];
    };
    const m = Math.max(4, Math.round(len / 1.3));
    for (let i = 0; i < m; i++) {
      parts.push(limb(P(i / m, 0.85), P((i + 1) / m, 0.85), 0.028, 0.028, ROPE, 5), limb(P(i / m, 0), P(i / m, 0.85), 0.018, 0.018, ROPE, 4));
      if (i % 2) scarves.push(cloth(0.5, 0.11, KHADAG, P(i / m, 0.85), [0, yaw + (s > 0 ? 0 : Math.PI), -0.9]));
    }
    for (const k of [0, 1]) parts.push(limb(P(k, -0.3), P(k, 1.15), 0.08, 0.06, WOOD, 7), { g: ball(0.09, 8), c: DOOR, p: P(k, 1.2) });
  }
  return { wood: sculpt(parts), scarves };
}

/** Snow-capped peaks that rise out of the clouds around the islands. */
export function mountain(h: number, r: number, seed: number): THREE.BufferGeometry {
  const g = new THREE.PlaneGeometry(r * 2, r * 2, 46, 46);
  g.rotateX(-Math.PI / 2);
  g.deleteAttribute('uv');
  const pos = g.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const snow = new THREE.Color('#f6f8fc');
  const stone = new THREE.Color('#707894');
  const low = new THREE.Color('#5f7264');
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const d = Math.min(1, Math.hypot(x, z) / r);
    // sharp ridges: folded noise, strongest halfway up
    const ridge = 1 - Math.abs(fbm(x * 0.055 + 30, z * 0.055 + 30, seed, 5) * 2 - 1) * 1.5;
    const k = Math.pow(1 - d, 1.25) * (0.62 + ridge * 0.5);
    pos.setY(i, k * h);
    const line = k + (fbm(x * 0.16, z * 0.16, seed + 4, 3) - 0.5) * 0.3;
    c.copy(low).lerp(stone, smoothstep(0.12, 0.3, line)).lerp(snow, smoothstep(0.4, 0.5, line));
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}
