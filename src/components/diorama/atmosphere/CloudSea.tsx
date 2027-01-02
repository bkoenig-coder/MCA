import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { mulberry32 } from '../noise';
import { MOODS, Mood } from './moods';
import { makeCloudTexture } from './puff';

/** Thin clouds drifting between the islands and the steppe below. */
export function CloudSea({ mood, count = 46 }: { mood: Mood; count?: number }) {
  const group = useRef<THREE.Group>(null);
  const tex = useMemo(() => [0, 1, 2].map(makeCloudTexture), []);
  const coarse = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;
  const n = coarse ? Math.round(count * 0.6) : count;

  const puffs = useMemo(() => {
    const rnd = mulberry32(42);
    return Array.from({ length: n }, () => {
      const a = rnd() * Math.PI * 2;
      const r = 10 + rnd() * 125;
      const s = 26 + rnd() * 46;
      // near the islands the clouds stay well below the grass, so they never cut through it
      const near = Math.max(0, 1 - Math.max(0, r - 34) / 26);
      return {
        x: Math.cos(a) * r,
        z: Math.sin(a) * r,
        y: -26 + rnd() * 14 - near * (s * 0.28 + 1),
        s,
        o: 0.3 + rnd() * 0.4,
        shade: rnd() < 0.45,
        sp: 0.02 + rnd() * 0.04,
        ph: rnd() * 6.28,
      };
    });
  }, [n]);

  const color = useMemo(() => new THREE.Color(MOODS[mood].cloud), []);
  const shade = useMemo(() => new THREE.Color(MOODS[mood].cloudShade), []);
  const target = useMemo(() => new THREE.Color(), []);
  const gain = useRef(1);

  useFrame((state, delta) => {
    const k = 1 - Math.exp(-delta * 2);
    color.lerp(target.set(MOODS[mood].cloud), k);
    shade.lerp(target.set(MOODS[mood].cloudShade), k);
    gain.current += ((mood === 'day' ? 1.2 : 1) - gain.current) * k;
    const g = group.current;
    if (!g) return;
    g.children.forEach((child, i) => {
      const p = puffs[i];
      const mat = (child as THREE.Sprite).material as THREE.SpriteMaterial;
      // the film look darkens pure white, so daylight clouds get a little extra
      mat.color.copy(p.shade ? shade : color).multiplyScalar(gain.current);
      child.position.x = p.x + Math.sin(state.clock.elapsedTime * p.sp + p.ph) * 3;
      child.position.z = p.z + Math.cos(state.clock.elapsedTime * p.sp * 0.8 + p.ph) * 3;
    });
  });

  return (
    <group ref={group}>
      {puffs.map((p, i) => (
        <sprite key={i} position={[p.x, p.shade ? p.y - 4 : p.y, p.z]} scale={[p.s, p.s * 0.42, 1]}>
          <spriteMaterial map={tex[i % 3]} transparent opacity={p.o} depthWrite={false} fog={false} color={p.shade ? MOODS[mood].cloudShade : MOODS[mood].cloud} />
        </sprite>
      ))}
    </group>
  );
}
