import { useMemo } from 'react';
import { smoothstep } from '../noise';
import { person, Look } from '../models/figures';
import { Clinch, EagleDancer, RidersOnTrack } from '../models/Moving';
import { morinKhuur, tent } from '../models/places';
import { ball, clay, cloth, clothMat, cyl, limb, mergeCloth, Part, sculpt, V3 } from '../models/sculpt';

const TRACK = 8.9;

/** The race track around the field and the archers' lane. */
export const naadamGround = (x: number, z: number) => {
  const r = Math.hypot(x, z);
  const track = 1 - smoothstep(0.55, 0.95, Math.abs(r - TRACK));
  const lane = Math.abs(x) < 5.4 ? 1 - smoothstep(0.35, 0.8, Math.abs(z - 5.3)) : 0;
  return Math.max(track, lane * 0.8);
};

const FLAGS = ['#c8281e', '#2f7fd6', '#e0a526', '#2f8f5b', '#f1ece0'];
const DEELS = ['#1f5fa8', '#a8324a', '#2f8f5b', '#6a4a8c', '#d98a1f', '#27408b', '#8c2f1b', '#2f7f8c'];
const facing = (x: number, z: number): V3 => [0, Math.atan2(-x, -z), 0];

const RIDERS: { coat: { coat: string; mane: string; saddle: string }; rider: Look; at: number; lane: number }[] = [
  { coat: { coat: '#b9823f', mane: '#2a1a12', saddle: '#c8281e' }, rider: { deel: '#e0a526', sash: '#c8281e', hatColor: '#c8281e' }, at: 0, lane: -0.25 },
  { coat: { coat: '#2f2420', mane: '#120c0a', saddle: '#1f5fa8' }, rider: { deel: '#2f7fd6', sash: '#f1ece0', hatColor: '#2f7fd6' }, at: 0.3, lane: 0.3 },
  { coat: { coat: '#e9dcc0', mane: '#cdbb95', saddle: '#2f8f5b' }, rider: { deel: '#2f8f5b', sash: '#e0a526', hatColor: '#2f8f5b' }, at: 0.55, lane: -0.15 },
  { coat: { coat: '#7a3d1f', mane: '#1d120d', saddle: '#6a4a8c' }, rider: { deel: '#c8415a', sash: '#e0a526', hatColor: '#c8415a' }, at: 0.9, lane: 0.2 },
  { coat: { coat: '#8f8a84', mane: '#3a3632', saddle: '#c8281e' }, rider: { deel: '#6a4a8c', sash: '#e0a526', hatColor: '#6a4a8c' }, at: 1.3, lane: 0 },
];

/** Naadam, the summer festival: wrestling, horse racing and archery. */
export function NaadamZone() {
  const { still, flags } = useMemo(() => {
    const parts: Part[] = [];
    const cloths = [];
    // tents behind the field
    for (const [x, z, c] of [[-5.3, -3.6, '#1f5fa8'], [-1.9, -6.2, '#c8281e'], [2.3, -6.1, '#1f5fa8'], [5.5, -3.3, '#2f8f5b']] as [number, number, string][]) {
      parts.push({ g: tent(c), p: [x, 0.03, z], r: facing(x, z), s: 0.92 });
    }
    // spectators sit in a half circle
    for (let i = 0; i < 25; i++) {
      const a = Math.PI * (0.98 + (i / 24) * 1.04);
      const r = 4.15 + (i % 2) * 0.72;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r * 0.92;
      parts.push({ g: person({ deel: DEELS[i % 8], sash: i % 3 ? '#e0a526' : '#2f8f5b', pose: i % 4 === 1 ? 'stand' : 'sit', hat: (['pointed', 'scarf', 'fur', 'none'] as const)[i % 4], hatColor: DEELS[(i + 3) % 8] }), p: [x, 0.03, z], r: facing(x, z), s: i % 7 === 3 ? 0.68 : 0.95 });
    }
    // the wrestlers' seconds
    parts.push(
      { g: person({ deel: '#1f5fa8', pose: 'greet', hatColor: '#c8281e' }), p: [-1.9, 0.03, -0.6], r: [0, 1.3, 0] },
      { g: person({ deel: '#8c2f1b', pose: 'greet', hatColor: '#1f5fa8' }), p: [1.5, 0.03, -1.5], r: [0, -0.8, 0] }
    );
    // archers on the left, a wall of small leather targets on the right
    [['#a8324a', 4.7, 'scarf'], ['#27408b', 5.4, 'pointed'], ['#2f8f5b', 6.1, 'pointed']].forEach(([deel, z, hat]) => parts.push({ g: person({ deel: deel as string, hat: hat as 'scarf', hatColor: deel as string, pose: 'bow' }), p: [-5.2 + (Number(z) - 4.7) * 0.5, 0.03, Number(z)], r: [0, Math.PI / 2 - 0.02, 0] }));
    for (let i = 0; i < 24; i++) {
      const row = Math.floor(i / 12);
      parts.push({ g: cyl(0.085, 0.085, 0.16, 10), c: i % 12 > 3 && i % 12 < 8 ? '#c8281e' : '#c9a36a', p: [5.1, 0.12 + row * 0.165, 4.25 + (i % 12) * 0.185] });
    }
    parts.push({ g: person({ deel: '#6a4a8c', pose: 'greet' }), p: [5.5, 0.03, 3.4], r: [0, -1.4, 0] }, { g: person({ deel: '#d98a1f', pose: 'greet', hat: 'fur' }), p: [5.5, 0.03, 7.0], r: [0, -1.8, 0] });
    // music
    parts.push({ g: person({ deel: '#6a4a8c', pose: 'play' }), p: [3.6, 0.03, 1.7], r: [0, -1.9, 0] }, { g: morinKhuur(), p: [3.3, 0.14, 1.62], r: [-0.12, -1.9, 0.08], s: 0.52 });
    // flags around the field
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + 0.17;
      const x = Math.cos(a) * 7.7;
      const z = Math.sin(a) * 7.7;
      if (z > 4.2 && Math.abs(x) < 6) continue;
      parts.push(limb([x, 0, z], [x, 2.9, z], 0.04, 0.03, '#d9cdb8', 6), { g: ball(0.06, 8), c: '#d9a520', p: [x, 2.94, z] });
      cloths.push(cloth(0.95, 0.55, FLAGS[i % 5], [x, 2.58, z], [0, 0.5, 0]));
    }
    return { still: sculpt(parts), flags: mergeCloth(cloths) };
  }, []);

  return (
    <group>
      <mesh geometry={still} material={clay} castShadow receiveShadow />
      <mesh geometry={flags} material={clothMat} castShadow />
      <Clinch position={[-0.2, 0.03, 0.2]} />
      <EagleDancer position={[2.1, 0.03, -0.2]} />
      <RidersOnTrack riders={RIDERS} radius={TRACK} speed={0.3} />
    </group>
  );
}
