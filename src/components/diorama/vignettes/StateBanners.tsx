import { useMemo } from 'react';
import { banner } from '../models/places';
import { clay, clothMat, cloth, cyl, mergeCloth, metal, Part, sculpt } from '../models/sculpt';

/** The Nine White Banners of the Mongolian state: one in the middle, eight around it. */
export function StateBanners() {
  const { still, shiny, scarf } = useMemo(() => {
    const big = banner(4.3, '#fbf8f0');
    const small = banner(3.0, '#fbf8f0');
    const parts: Part[] = [
      { g: cyl(2.5, 2.7, 0.26, 40), c: '#a89f8e', p: [0, 0.13, 0] }, { g: cyl(2.1, 2.2, 0.24, 40), c: '#c3baa8', p: [0, 0.38, 0] },
      { g: cyl(0.55, 0.65, 0.3, 24), c: '#8c2f1b', p: [0, 0.64, 0] }, { g: big.clay, p: [0, 0.72, 0] },
    ];
    const gold: Part[] = [{ g: big.metal, p: [0, 0.72, 0] }];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      const p: [number, number, number] = [Math.cos(a) * 1.62, 0.48, Math.sin(a) * 1.62];
      parts.push({ g: small.clay, p }, { g: cyl(0.16, 0.2, 0.16, 14), c: '#8c2f1b', p: [p[0], 0.55, p[2]] });
      gold.push({ g: small.metal, p });
    }
    return { still: sculpt(parts), shiny: sculpt(gold), scarf: mergeCloth([cloth(0.95, 0.17, '#2f7fd6', [0.03, 2.6, 0.05], [0, 0.4, -0.9]), cloth(0.8, 0.17, '#4c9be8', [-0.03, 2.55, 0.05], [0, 2.4, -0.9])]) };
  }, []);
  return (
    <group>
      <mesh geometry={still} material={clay} castShadow receiveShadow />
      <mesh geometry={shiny} material={metal} castShadow />
      <mesh geometry={scarf} material={clothMat} />
    </group>
  );
}
