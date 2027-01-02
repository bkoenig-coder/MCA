import { useMemo } from 'react';
import { smoothstep } from '../noise';
import { person } from '../models/figures';
import { deerStone, larch, morinKhuur, ovoo, ovooScarves } from '../models/places';
import { Fire } from '../models/Fire';
import { clay, clothMat, cyl, mergeCloth, metal, ring, sculpt } from '../models/sculpt';

export const unescoGround = (x: number, z: number) => Math.max(1 - smoothstep(2.3, 3.0, Math.hypot(x, z - 0.6)), Math.abs(x) < 0.9 && z > 1 ? 1 - smoothstep(0.55, 0.9, Math.abs(x)) : 0);

/** Living heritage: a great horse-head fiddle, deer stones, an ovoo and musicians. */
export function UnescoShrine() {
  const { still, shiny, scarves } = useMemo(
    () => ({
      still: sculpt([
        { g: cyl(2.2, 2.35, 0.24, 36), c: '#a89f8e', p: [0, 0.12, 0.2] }, { g: cyl(1.7, 1.8, 0.24, 36), c: '#bdb4a2', p: [0, 0.36, 0.2] }, { g: cyl(1.15, 1.25, 0.3, 36), c: '#8c2f1b', p: [0, 0.62, 0.2] },
        { g: morinKhuur(), p: [0, 0.76, 0.2], s: 2.05 },
        { g: ovoo(2.5), p: [-4.2, 0.05, -2.3] },
        { g: deerStone(3.0, 3), p: [3.5, 0, -2.6], r: [0, -0.35, 0] },
        { g: deerStone(2.3, 5), p: [5.2, 0, -0.9], r: [0, -0.7, 0] },
        { g: deerStone(1.9, 8), p: [1.9, 0, -4.4], r: [0, -0.12, 0] },
        // a long-song singer with two fiddlers
        { g: cyl(1.35, 1.35, 0.04, 28), c: '#a8324a', p: [-3.1, 0.05, 2.6] }, { g: cyl(1.12, 1.12, 0.05, 28), c: '#e6d9bd', p: [-3.1, 0.055, 2.6] }, { g: cyl(0.6, 0.6, 0.06, 24), c: '#1f5fa8', p: [-3.1, 0.06, 2.6] },
        { g: person({ deel: '#1f5fa8', sash: '#e0a526', pose: 'greet', hatColor: '#c8281e' }), p: [-3.1, 0.08, 2.1], r: [0, 0.3, 0] },
        { g: person({ deel: '#2f8f5b', pose: 'play' }), p: [-3.9, 0.08, 2.8], r: [0, 0.5, 0] }, { g: morinKhuur(), p: [-3.74, 0.19, 3.06], r: [-0.12, 0.5, 0.1], s: 0.52 },
        { g: person({ deel: '#a8324a', pose: 'play', hatColor: '#a8324a' }), p: [-2.3, 0.08, 2.9], r: [0, 0.05, 0] }, { g: morinKhuur(), p: [-2.25, 0.19, 3.2], r: [-0.12, 0.05, 0.1], s: 0.52 },
        // visitors
        { g: person({ deel: '#6a4a8c', hat: 'scarf', hatColor: '#f1ece0' }), p: [1.9, 0.03, 3.9], r: [0, -2.6, 0] }, { g: person({ deel: '#d98a1f', hat: 'none' }), p: [2.6, 0.03, 3.6], r: [0, -2.4, 0], s: 0.66 },
        { g: person({ deel: '#27408b', pose: 'greet', hat: 'fur' }), p: [-2.5, 0.03, -1.2], r: [0, -2.1, 0] },
        { g: larch(3.2, '#7f8f34', 11), p: [-1.2, 0.1, -6.2] }, { g: larch(2.5, '#c29a2c', 12), p: [-2.5, 0.1, -5.8] }, { g: larch(2.8, '#a8932f', 13), p: [4.8, 0.1, -4.5] },
      ]),
      shiny: sculpt([
        { g: ring(1.2, 0.05, 48), c: '#d9a520', p: [0, 0.77, 0.2], r: [Math.PI / 2, 0, 0] }, { g: ring(1.74, 0.03, 48), c: '#d9a520', p: [0, 0.48, 0.2], r: [Math.PI / 2, 0, 0] },
      ]),
      scarves: mergeCloth(ovooScarves(2.5, 7, [-4.2, 0.05, -2.3])),
    }),
    []
  );
  return (
    <group>
      <mesh geometry={still} material={clay} castShadow receiveShadow />
      <mesh geometry={shiny} material={metal} />
      <mesh geometry={scarves} material={clothMat} castShadow />
      <Fire kind="bowl" position={[-1.75, 0.03, 2]} light />
      <Fire kind="bowl" position={[1.75, 0.03, 2]} />
    </group>
  );
}
