import * as THREE from 'three';
import { ball, box, cone, cyl, lathe, limb, Part, ring, sculpt } from './sculpt';

const SKIN = '#d8a077';
const HAIR = '#1d1714';
const BOOT = '#3a2418';
const FUR = '#5a3d28';

export type Hat = 'pointed' | 'fur' | 'helmet' | 'scarf' | 'none';
export type Pose = 'stand' | 'sit' | 'ride' | 'bow' | 'play' | 'greet' | 'kneel';

export interface Look {
  deel: string;
  sash?: string;
  hat?: Hat;
  hatColor?: string;
  pose?: Pose;
}

const cache = new Map<string, THREE.BufferGeometry>();
const once = (key: string, make: () => THREE.BufferGeometry) => {
  let g = cache.get(key);
  if (!g) cache.set(key, (g = make()));
  return g;
};

function head(y: number, hat: Hat, hatColor: string, z = 0): Part[] {
  const parts: Part[] = [
    { g: ball(0.15, 12), c: SKIN, p: [0, y, z], s: [1, 1.12, 1] },
    { g: cyl(0.065, 0.08, 0.14, 8), c: SKIN, p: [0, y - 0.18, z] },
  ];
  if (hat !== 'helmet') parts.push({ g: ball(0.158, 12), c: HAIR, p: [0, y + 0.035, z - 0.03], s: [1, 1.02, 0.98] });
  if (hat === 'pointed') {
    parts.push(
      { g: cyl(0.2, 0.17, 0.09, 14), c: FUR, p: [0, y + 0.13, z] },
      { g: lathe([[0.17, 0], [0.13, 0.1], [0.05, 0.19], [0.015, 0.27], [0, 0.28]], 14), c: hatColor, p: [0, y + 0.15, z] },
      { g: ball(0.03, 8), c: '#c8281e', p: [0, y + 0.44, z] }
    );
  } else if (hat === 'fur') {
    parts.push(
      { g: ball(0.19, 12), c: FUR, p: [0, y + 0.09, z - 0.02], s: [1, 0.72, 1] },
      { g: ball(0.13, 10), c: hatColor, p: [0, y + 0.2, z - 0.02], s: [1, 0.7, 1] },
      { g: ball(0.07, 8), c: FUR, p: [0.15, y - 0.04, z - 0.02], s: [0.6, 1.5, 1] },
      { g: ball(0.07, 8), c: FUR, p: [-0.15, y - 0.04, z - 0.02], s: [0.6, 1.5, 1] }
    );
  } else if (hat === 'scarf') {
    parts.push({ g: ball(0.172, 12), c: hatColor, p: [0, y + 0.045, z - 0.035], s: [1, 1, 1] });
  } else if (hat === 'helmet') {
    parts.push(
      { g: lathe([[0.18, 0], [0.175, 0.08], [0.12, 0.17], [0.03, 0.25], [0.015, 0.36], [0, 0.37]], 14), c: '#9aa3ad', p: [0, y + 0.02, z] },
      { g: cyl(0.185, 0.2, 0.16, 14), c: '#6d2a22', p: [0, y - 0.08, z - 0.03] },
      { g: cone(0.045, 0.16, 6), c: hatColor, p: [0, y + 0.44, z] },
      { g: ball(0.13, 10), c: SKIN, p: [0, y - 0.02, z + 0.07] }
    );
  }
  return parts;
}

/** A person in a deel (the Mongolian robe). Faces +z, stands on y = 0, about 1.65 tall. */
export function person(look: Look): THREE.BufferGeometry {
  const { deel, sash = '#e0a526', hat = 'pointed', hatColor = '#27408b', pose = 'stand' } = look;
  return once(JSON.stringify([deel, sash, hat, hatColor, pose]), () => {
    const parts: Part[] = [];
    const collar = (y: number, z: number): Part[] => [
      { g: box(0.035, 0.34, 0.03), c: sash, p: [0.06, y, z], r: [0, 0, 0.55] },
    ];
    if (pose === 'sit' || pose === 'play') {
      parts.push(
        { g: ball(0.42, 14), c: deel, p: [0, 0.17, 0.08], s: [1.05, 0.42, 0.95] },
        { g: lathe([[0.3, 0], [0.24, 0.18], [0.23, 0.3], [0.25, 0.5], [0.2, 0.68], [0.08, 0.76], [0, 0.77]]), c: deel, p: [0, 0.18, 0] },
        { g: cyl(0.245, 0.25, 0.1, 16), c: sash, p: [0, 0.44, 0] },
        { g: ball(0.09, 8), c: BOOT, p: [0.28, 0.1, 0.34], s: [1, 0.8, 1.5] },
        { g: ball(0.09, 8), c: BOOT, p: [-0.28, 0.1, 0.34], s: [1, 0.8, 1.5] },
        ...collar(0.72, 0.22),
        ...head(1.14, hat, hatColor)
      );
      if (pose === 'play') {
        parts.push(
          limb([0.24, 0.82, 0], [0.34, 0.66, 0.28], 0.08, 0.06, deel), limb([0.34, 0.66, 0.28], [0.1, 0.5, 0.42], 0.06, 0.045, deel),
          limb([-0.24, 0.82, 0], [-0.3, 0.86, 0.26], 0.08, 0.06, deel), limb([-0.3, 0.86, 0.26], [-0.06, 1.0, 0.36], 0.06, 0.045, deel),
          { g: ball(0.05, 8), c: SKIN, p: [0.08, 0.49, 0.44] }, { g: ball(0.05, 8), c: SKIN, p: [-0.04, 1.02, 0.37] }
        );
      } else {
        parts.push(
          limb([0.24, 0.82, 0], [0.33, 0.55, 0.14], 0.08, 0.07, deel), limb([0.33, 0.55, 0.14], [0.16, 0.42, 0.34], 0.07, 0.05, deel),
          limb([-0.24, 0.82, 0], [-0.33, 0.55, 0.14], 0.08, 0.07, deel), limb([-0.33, 0.55, 0.14], [-0.16, 0.42, 0.34], 0.07, 0.05, deel),
          { g: ball(0.05, 8), c: SKIN, p: [0.13, 0.41, 0.37] }, { g: ball(0.05, 8), c: SKIN, p: [-0.13, 0.41, 0.37] }
        );
      }
      return sculpt(parts);
    }
    if (pose === 'ride') {
      // sits astride; y = 0 is the seat of the saddle
      parts.push(
        { g: lathe([[0.3, -0.05], [0.24, 0.12], [0.22, 0.25], [0.24, 0.45], [0.19, 0.62], [0.08, 0.7], [0, 0.71]]), c: deel },
        { g: cyl(0.235, 0.24, 0.1, 16), c: sash, p: [0, 0.2, 0] },
        limb([0.16, 0.06, 0.04], [0.38, -0.22, 0.2], 0.14, 0.11, deel), limb([-0.16, 0.06, 0.04], [-0.38, -0.22, 0.2], 0.14, 0.11, deel),
        limb([0.38, -0.22, 0.2], [0.37, -0.55, 0.12], 0.09, 0.07, BOOT), limb([-0.38, -0.22, 0.2], [-0.37, -0.55, 0.12], 0.09, 0.07, BOOT),
        { g: ball(0.08, 8), c: BOOT, p: [0.37, -0.57, 0.18], s: [0.8, 0.7, 1.6] }, { g: ball(0.08, 8), c: BOOT, p: [-0.37, -0.57, 0.18], s: [0.8, 0.7, 1.6] },
        limb([0.22, 0.56, 0], [0.26, 0.34, 0.2], 0.08, 0.06, deel), limb([0.26, 0.34, 0.2], [0.07, 0.3, 0.42], 0.06, 0.045, deel),
        limb([-0.22, 0.56, 0], [-0.26, 0.34, 0.2], 0.08, 0.06, deel), limb([-0.26, 0.34, 0.2], [-0.07, 0.3, 0.42], 0.06, 0.045, deel),
        ...collar(0.5, 0.2),
        ...head(0.92, hat, hatColor)
      );
      return sculpt(parts);
    }
    if (pose === 'kneel') {
      parts.push(
        { g: ball(0.36, 14), c: deel, p: [0, 0.2, -0.05], s: [0.95, 0.58, 1.15] },
        { g: lathe([[0.27, 0], [0.22, 0.2], [0.23, 0.42], [0.17, 0.58], [0.07, 0.66], [0, 0.67]]), c: deel, p: [0, 0.24, 0], r: [0.42, 0, 0] },
        { g: cyl(0.23, 0.24, 0.1, 16), c: sash, p: [0, 0.45, 0.08], r: [0.42, 0, 0] },
        limb([0.2, 0.74, 0.2], [0.14, 0.5, 0.48], 0.075, 0.05, deel), limb([-0.2, 0.74, 0.2], [-0.14, 0.5, 0.48], 0.075, 0.05, deel),
        ...head(1.0, hat, hatColor, 0.4)
      );
      return sculpt(parts);
    }
    // standing
    parts.push(
      { g: lathe([[0.02, 0.16], [0.33, 0.17], [0.31, 0.26], [0.25, 0.6], [0.22, 0.82], [0.25, 1.04], [0.21, 1.22], [0.09, 1.3], [0, 1.31]]), c: deel },
      { g: cyl(0.235, 0.24, 0.12, 16), c: sash, p: [0, 0.8, 0] },
      { g: cyl(0.312, 0.332, 0.05, 20), c: sash, p: [0, 0.2, 0] },
      { g: box(0.13, 0.2, 0.26), c: BOOT, p: [0.11, 0.1, 0.05] }, { g: box(0.13, 0.2, 0.26), c: BOOT, p: [-0.11, 0.1, 0.05] },
      { g: ball(0.065, 8), c: BOOT, p: [0.11, 0.09, 0.2], s: [1, 0.9, 1.3] }, { g: ball(0.065, 8), c: BOOT, p: [-0.11, 0.09, 0.2], s: [1, 0.9, 1.3] },
      ...collar(1.1, 0.215),
      ...head(1.5, hat, hatColor)
    );
    const arm = (sx: number, elbow: [number, number, number], hand: [number, number, number]) => {
      parts.push(
        limb([0.2 * sx, 1.16, 0], [elbow[0] * sx, elbow[1], elbow[2]], 0.085, 0.07, deel),
        limb([elbow[0] * sx, elbow[1], elbow[2]], [hand[0] * sx, hand[1], hand[2]], 0.07, 0.05, deel),
        { g: ball(0.05, 8), c: SKIN, p: [hand[0] * sx, hand[1], hand[2]] }
      );
    };
    if (pose === 'bow') {
      // left arm holds the bow, right arm draws the string
      arm(-1, [0.34, 1.2, 0.3], [0.22, 1.24, 0.66]);
      arm(1, [0.5, 1.2, -0.02], [0.14, 1.26, 0.14]);
      // the bow: an arc turned so that it stands upright and curves away from the archer
      const arc = ring(0.55, 0.022, 20, Math.PI);
      arc.applyQuaternion(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 1, 1).normalize(), (2 * Math.PI) / 3));
      parts.push(
        { g: arc, c: '#7a4a1e', p: [-0.22, 1.24, 0.4], s: [1, 1, 0.5] },
        limb([-0.22, 1.79, 0.4], [0.06, 1.25, 0.14], 0.007, 0.007, '#efe6d2', 4),
        limb([-0.22, 0.69, 0.4], [0.06, 1.25, 0.14], 0.007, 0.007, '#efe6d2', 4),
        limb([0.06, 1.25, 0.14], [-0.3, 1.25, 0.98], 0.011, 0.011, '#c9a36a', 4)
      );
    } else if (pose === 'greet') {
      arm(1, [0.32, 0.98, 0.22], [0.16, 1.0, 0.46]);
      arm(-1, [0.32, 0.98, 0.22], [0.16, 1.0, 0.46]);
    } else {
      arm(1, [0.33, 0.95, 0.03], [0.29, 0.72, 0.16]);
      arm(-1, [0.33, 0.95, 0.03], [0.29, 0.72, 0.16]);
    }
    return sculpt(parts);
  });
}

/** A Bökh wrestler without arms (they move): open jacket, trunks and boots. Faces +z. */
export function wrestlerBody(c: string) {
  return once('wrestler' + c, () =>
    sculpt([
      limb([0.14, 0.72, 0], [0.24, 0.38, 0.06], 0.14, 0.1, SKIN), limb([-0.14, 0.72, 0], [-0.24, 0.38, 0.06], 0.14, 0.1, SKIN),
      limb([0.24, 0.42, 0.06], [0.25, 0.06, 0], 0.11, 0.1, BOOT), limb([-0.24, 0.42, 0.06], [-0.25, 0.06, 0], 0.11, 0.1, BOOT),
      { g: ball(0.1, 8), c: BOOT, p: [0.25, 0.07, 0.1], s: [0.9, 0.75, 1.7] }, { g: ball(0.1, 8), c: BOOT, p: [-0.25, 0.07, 0.1], s: [0.9, 0.75, 1.7] },
      { g: ball(0.24, 12), c, p: [0, 0.78, 0], s: [1.08, 0.7, 0.92] },
      { g: lathe([[0.2, 0], [0.23, 0.14], [0.29, 0.38], [0.22, 0.52], [0.09, 0.58], [0, 0.59]]), c: SKIN, p: [0, 0.82, 0], s: [1, 1, 0.82] },
      { g: ball(0.28, 12), c, p: [0, 1.17, -0.06], s: [1.06, 0.62, 0.8] },
      ...head(1.58, 'pointed', c),
    ])
  );
}
/** One wrestler's arm with its sleeve. Starts at the shoulder (0,0,0) and points to +x. */
export function wrestlerArm(c: string) {
  return once('arm' + c, () =>
    sculpt([limb([0, 0, 0], [0.36, 0.02, 0], 0.11, 0.09, c), limb([0.34, 0.02, 0], [0.66, 0.05, 0.04], 0.075, 0.055, SKIN), { g: ball(0.07, 8), c: SKIN, p: [0.7, 0.05, 0.05] }])
  );
}

// ---------- animals (all face +z and stand on y = 0) ----------
export interface Coat { coat: string; mane: string; saddle?: string }

const horseLeg = (coat: string): Part[] => [
  limb([0, 0, 0], [0, -0.38, 0.02], 0.1, 0.062, coat),
  { g: ball(0.064, 8), c: coat, p: [0, -0.38, 0.02] },
  limb([0, -0.38, 0.02], [0, -0.72, 0], 0.055, 0.045, coat),
  { g: cyl(0.055, 0.07, 0.09, 8), c: '#231a15', p: [0, -0.755, 0.01] },
];
export const LEG_PIVOTS: [number, number, number][] = [[0.15, 0.8, 0.46], [-0.15, 0.8, 0.46], [0.16, 0.8, -0.5], [-0.16, 0.8, -0.5]];

export function horseLegGeo(coat: string) {
  return once('leg' + coat, () => sculpt(horseLeg(coat)));
}

export function horse({ coat, mane, saddle }: Coat, opts: { legs?: boolean; graze?: boolean } = {}) {
  const { legs = true, graze = false } = opts;
  return once(JSON.stringify(['horse', coat, mane, saddle, legs, graze]), () => {
    const parts: Part[] = [
      { g: ball(1, 16), c: coat, p: [0, 1.0, 0], s: [0.29, 0.31, 0.68] },
      { g: ball(1, 14), c: coat, p: [0, 1.02, 0.46], s: [0.27, 0.31, 0.29] },
      { g: ball(1, 14), c: coat, p: [0, 1.05, -0.48], s: [0.29, 0.32, 0.34] },
      limb([0, 1.16, -0.78], [0, 0.46, -0.93], 0.06, 0.1, mane),
      { g: ball(0.1, 8), c: mane, p: [0, 0.46, -0.93], s: [0.9, 1.6, 0.9] },
    ];
    // neck and head are built upright and tipped forward for a grazing horse
    const tip = graze ? 1.35 : 0;
    const o = new THREE.Vector3(0, 1.12, 0.58);
    const P = (x: number, y: number, z: number): [number, number, number] => {
      const v = new THREE.Vector3(x, y, z).sub(o).applyAxisAngle(new THREE.Vector3(1, 0, 0), tip).add(o);
      return [v.x, v.y, v.z];
    };
    const neckTop = P(0, 1.62, 0.96);
    const muzzle = graze ? P(0, 1.52, 1.42) : P(0, 1.36, 1.36);
    parts.push(
      limb(P(0, 1.02, 0.52), neckTop, 0.25, 0.125, coat, 12),
      { g: ball(0.145, 12), c: coat, p: neckTop },
      limb(neckTop, muzzle, 0.14, 0.085, coat, 10),
      { g: ball(0.09, 10), c: mane === '#f0e6d0' ? coat : '#3a2a22', p: muzzle },
      limb(P(0.07, 1.7, 0.94), P(0.09, 1.86, 0.95), 0.045, 0.008, coat, 6),
      limb(P(-0.07, 1.7, 0.94), P(-0.09, 1.86, 0.95), 0.045, 0.008, coat, 6),
      { g: ball(0.02, 6), c: '#120c0a', p: P(0.115, 1.6, 1.08) }, { g: ball(0.02, 6), c: '#120c0a', p: P(-0.115, 1.6, 1.08) }
    );
    for (let i = 0; i < 6; i++) {
      const k = i / 5;
      parts.push({ g: ball(0.1, 8), c: mane, p: P(0, 1.3 + k * 0.42, 0.5 + k * 0.38), s: [0.55, 1.15, 0.9] });
    }
    parts.push({ g: ball(0.06, 8), c: mane, p: P(0, 1.72, 1.05), s: [0.9, 1, 1.3] });
    if (legs) LEG_PIVOTS.forEach((p) => horseLeg(coat).forEach((l) => parts.push({ g: sculpt([l]), p })));
    if (saddle) {
      parts.push(
        { g: ball(1, 14), c: saddle, p: [0, 1.04, -0.02], s: [0.315, 0.315, 0.3] },
        { g: box(0.3, 0.05, 0.42), c: '#6b3a1a', p: [0, 1.35, -0.02] },
        { g: ball(0.15, 10), c: '#8c2f1b', p: [0, 1.42, 0.19], s: [1, 1, 0.3] },
        { g: ball(0.15, 10), c: '#8c2f1b', p: [0, 1.41, -0.23], s: [1.15, 0.9, 0.3] },
        limb([0, 1.34, 0.4], [0, 1.44, 0.98], 0.012, 0.012, '#4a2a16', 5)
      );
    }
    return sculpt(parts);
  });
}

export function sheep(face: string, wool = '#f1ece0') {
  return once('sheep' + face + wool, () =>
    sculpt([
      { g: ball(1, 12), c: wool, p: [0, 0.46, 0], s: [0.24, 0.23, 0.36] },
      { g: ball(0.17, 10), c: wool, p: [0.06, 0.55, 0.16] }, { g: ball(0.17, 10), c: wool, p: [-0.07, 0.55, -0.02] }, { g: ball(0.17, 10), c: wool, p: [0.05, 0.53, -0.2] },
      { g: ball(0.15, 10), c: wool, p: [0, 0.44, -0.38], s: [1.1, 0.9, 0.55] },
      { g: ball(0.1, 10), c: face, p: [0, 0.62, 0.42], s: [0.85, 0.95, 1.35] },
      { g: ball(0.11, 8), c: wool, p: [0, 0.68, 0.33] },
      { g: ball(0.05, 6), c: face, p: [0.12, 0.62, 0.36], s: [1.3, 0.5, 0.7] }, { g: ball(0.05, 6), c: face, p: [-0.12, 0.62, 0.36], s: [1.3, 0.5, 0.7] },
      ...[[0.12, 0.2], [-0.12, 0.2], [0.12, -0.2], [-0.12, -0.2]].map(([x, z]): Part => ({ g: cyl(0.035, 0.03, 0.3, 6), c: '#3b2f28', p: [x, 0.15, z] })),
    ])
  );
}

export function yak(coat = '#2c211c') {
  return once('yak' + coat, () =>
    sculpt([
      { g: ball(1, 16), c: coat, p: [0, 0.95, -0.05], s: [0.42, 0.42, 0.78] },
      { g: ball(1, 12), c: coat, p: [0, 1.15, 0.35], s: [0.33, 0.36, 0.36] },
      { g: lathe([[0.36, 0], [0.43, 0.2], [0.4, 0.5]], 18), c: '#3d2f27', p: [0, 0.28, -0.05], s: [1, 1, 1.75] },
      { g: ball(0.2, 12), c: coat, p: [0, 1.0, 0.86], s: [0.9, 1, 1.25] },
      { g: ball(0.11, 10), c: '#8b7766', p: [0, 0.9, 1.08] },
      limb([0.12, 1.14, 0.82], [0.36, 1.2, 0.84], 0.045, 0.035, '#d8cbb0', 7), limb([0.36, 1.2, 0.84], [0.42, 1.46, 0.9], 0.035, 0.008, '#d8cbb0', 7),
      limb([-0.12, 1.14, 0.82], [-0.36, 1.2, 0.84], 0.045, 0.035, '#d8cbb0', 7), limb([-0.36, 1.2, 0.84], [-0.42, 1.46, 0.9], 0.035, 0.008, '#d8cbb0', 7),
      limb([0, 1.1, -0.8], [0, 0.4, -0.95], 0.05, 0.13, '#4a3a30'),
      ...[[0.22, 0.4], [-0.22, 0.4], [0.22, -0.5], [-0.22, -0.5]].map(([x, z]): Part => ({ g: cyl(0.1, 0.08, 0.5, 8), c: coat, p: [x, 0.25, z] })),
    ])
  );
}

/** The two-humped (Bactrian) camel. */
export function camel(coat = '#b58a55') {
  const dark = '#7d5630';
  return once('camel' + coat, () =>
    sculpt([
      { g: ball(1, 16), c: coat, p: [0, 1.42, 0], s: [0.36, 0.38, 0.78] },
      { g: lathe([[0.27, 0], [0.24, 0.16], [0.14, 0.36], [0.04, 0.46], [0, 0.47]], 12), c: coat, p: [0, 1.66, 0.3] },
      { g: lathe([[0.27, 0], [0.24, 0.16], [0.14, 0.34], [0.04, 0.43], [0, 0.44]], 12), c: coat, p: [0, 1.66, -0.34] },
      { g: ball(0.09, 8), c: dark, p: [0, 2.1, 0.3] }, { g: ball(0.09, 8), c: dark, p: [0, 2.07, -0.34] },
      limb([0, 1.4, 0.66], [0, 1.25, 1.12], 0.2, 0.15, coat, 10), { g: ball(0.15, 10), c: coat, p: [0, 1.25, 1.12] },
      limb([0, 1.25, 1.12], [0, 2.0, 1.32], 0.145, 0.1, coat, 10),
      limb([0, 1.14, 1.16], [0, 1.72, 1.34], 0.09, 0.05, dark, 8),
      { g: ball(0.13, 10), c: coat, p: [0, 2.05, 1.38], s: [0.9, 0.9, 1.3] }, limb([0, 2.04, 1.42], [0, 1.95, 1.68], 0.1, 0.075, coat, 9),
      { g: ball(0.1, 8), c: dark, p: [0, 2.17, 1.33] },
      limb([0, 1.4, -0.76], [0, 0.85, -0.84], 0.035, 0.05, dark),
      ...[[0.2, 0.5], [-0.2, 0.5], [0.2, -0.52], [-0.2, -0.52]].flatMap(([x, z]): Part[] => [
        limb([x, 1.3, z], [x, 0.66, z], 0.14, 0.075, z > 0 ? dark : coat), limb([x, 0.66, z], [x, 0.08, z], 0.065, 0.055, coat), { g: ball(0.095, 8), c: '#6f4d2c', p: [x, 0.06, z + 0.03], s: [1, 0.6, 1.2] },
      ]),
    ])
  );
}
