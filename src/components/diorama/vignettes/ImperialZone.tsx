import { useMemo } from 'react';
import { smoothstep } from '../noise';
import { person, horse } from '../models/figures';
import { Fire, RoofGlow } from '../models/Fire';
import { lance, RidersOnTrack } from '../models/Moving';
import { banner, palace, silverTree, stoneTurtle, throne } from '../models/places';
import { ball, box, clay, cloth, clothMat, limb, mergeCloth, metal, Part, sculpt, V3 } from '../models/sculpt';

const ROUND = 9.9;

/** The stone road to the throne and the guards' path around the court. */
export const imperialGround = (x: number, z: number) => {
  const road = z > 2 ? 1 - smoothstep(1.35, 1.75, Math.abs(x)) : 0;
  const round = 1 - smoothstep(0.35, 0.75, Math.abs(Math.hypot(x, z) - ROUND));
  return Math.max(road, round);
};

const guard = (coat: string, deel: string) => ({ coat: { coat, mane: '#1d120d', saddle: '#8c2f1b' }, rider: { deel, sash: '#8c2f1b', hat: 'helmet' as const, hatColor: '#c8281e' } });
const GUARDS = [
  { ...guard('#5a3220', '#3d4f6b'), at: 0.2 }, { ...guard('#2f2420', '#3d4f6b'), at: 0.52 },
  { ...guard('#8a5a34', '#5b2a26'), at: 3.3 }, { ...guard('#e9dcc0', '#5b2a26'), at: 3.62 },
];

/** The court of the Mongol Empire: the great ger, the throne and two wonders of Karakorum. */
export function ImperialZone() {
  const { still, shiny, flags } = useMemo(() => {
    const house = palace();
    const seat = throne();
    const black = banner(5.2, '#241c1a');
    const at: V3 = [0, 0, -4.6];
    const parts: Part[] = [
      { g: house.felt, p: at },
      // terrace in front of the door, with steps
      { g: box(5.6, 0.7, 3.2), c: '#b4ab9a', p: [0, 0.35, 2.1] }, { g: box(5.8, 0.08, 3.4), c: '#c9c0ae', p: [0, 0.71, 2.1] },
      ...[0, 1, 2].map((i): Part => ({ g: box(3, 0.18, 0.42), c: i % 2 ? '#a89f8e' : '#bdb4a2', p: [0, 0.58 - i * 0.2, 4.0 + i * 0.4] })),
      { g: box(1.2, 0.02, 3.2), c: '#a8281e', p: [0, 0.76, 2.2] },
      { g: seat.clay, p: [0, 0.75, 2.0] },
      // the khan
      { g: person({ deel: '#f4efe2', sash: '#d9a520', hat: 'pointed', hatColor: '#f4efe2', pose: 'sit' }), p: [0, 1.72, 2.0], s: 1.12 },
      // envoys
      { g: person({ deel: '#2f7f8c', pose: 'kneel', hat: 'fur', hatColor: '#2f7f8c' }), p: [-0.72, 0.03, 6.0], r: [0, Math.PI, 0] },
      { g: person({ deel: '#8c6a2f', pose: 'kneel', hat: 'scarf', hatColor: '#f1ece0' }), p: [0.72, 0.03, 6.0], r: [0, Math.PI, 0] },
      { g: person({ deel: '#6a4a8c', pose: 'greet', hatColor: '#d9a520' }), p: [2.1, 0.75, 2.9], r: [0, 0.2, 0] },
      { g: stoneTurtle(), p: [-6.4, 0.03, 4.3], r: [0, 0.5, 0] },
      { g: black.clay, p: [-3.7, 0, 3.6] }, { g: black.clay, p: [3.7, 0, 3.6] },
      // cup bearers at the fountain
      { g: person({ deel: '#a8324a', pose: 'greet', hat: 'scarf', hatColor: '#d9a520' }), p: [4.9, 0.03, 5.5], r: [0, 1.0, 0] },
      { g: person({ deel: '#1f5fa8', pose: 'greet' }), p: [7.9, 0.03, 3.2], r: [0, -0.9, 0] },
      { g: horse({ coat: '#f1ead9', mane: '#e4dac2', saddle: '#d9a520' }), p: [-7.6, 0.03, 0.6], r: [0, 0.9, 0] },
    ];
    for (const z of [5.5, 6.8, 8.1]) {
      for (const s of [-1, 1]) {
        parts.push(
          { g: person({ deel: '#3d4f6b', sash: '#8c2f1b', hat: 'helmet', hatColor: '#c8281e' }), p: [s * 2.15, 0.03, z], r: [0, -s * (Math.PI / 2), 0], s: 1.04 },
          limb([s * 2.0, 0, z + 0.33], [s * 2.0, 2.5, z + 0.33], 0.026, 0.02, '#6a3a1e', 6), limb([s * 2.0, 2.5, z + 0.33], [s * 2.0, 2.82, z + 0.33], 0.05, 0.004, '#cfd5dc', 6),
          { g: ball(0.3, 14), c: '#8c2f1b', p: [s * 1.84, 0.85, z - 0.24], s: [0.2, 1, 1] }, { g: ball(0.09, 8), c: '#d9a520', p: [s * 1.78, 0.85, z - 0.24] }
        );
      }
    }
    const shinyParts: Part[] = [
      { g: house.gold, p: at }, { g: seat.gold, p: [0, 0.75, 2.0] }, { g: silverTree(), p: [6.5, 0.03, 4.4], s: 1.12 },
      { g: black.metal, p: [-3.7, 0, 3.6] }, { g: black.metal, p: [3.7, 0, 3.6] },
    ];
    const cloths = [];
    for (const s of [-1, 1]) {
      for (const [x, z] of [[6.6, -5.2], [8.1, -2.2]]) {
        parts.push(limb([s * x, 0, z], [s * x, 4.2, z], 0.06, 0.045, '#8c2f1b', 7));
        shinyParts.push({ g: ball(0.11, 10), c: '#d9a520', p: [s * x, 4.26, z] });
        cloths.push(cloth(1.5, 0.95, '#2f7fd6', [s * x, 3.65, z], [0, 0.3, 0]), cloth(1.1, 0.2, '#e0a526', [s * x, 3.05, z], [0, 0.3, 0]));
      }
    }
    return { still: sculpt(parts), shiny: sculpt(shinyParts), flags: mergeCloth(cloths) };
  }, []);
  const spear = useMemo(() => lance('#1f5fa8'), []);
  const riders = useMemo(() => GUARDS.map((g) => ({ ...g, carry: spear })), [spear]);

  return (
    <group>
      <mesh geometry={still} material={clay} castShadow receiveShadow />
      <mesh geometry={shiny} material={metal} castShadow />
      <mesh geometry={flags} material={clothMat} castShadow />
      <RoofGlow position={[0, 5.64, -4.6]} r={0.72} />
      <Fire kind="bowl" position={[-2.3, 0.75, 3.2]} light />
      <Fire kind="bowl" position={[2.3, 0.75, 3.2]} />
      <RidersOnTrack riders={riders} radius={ROUND} speed={0.07} pace={0.4} />
    </group>
  );
}
