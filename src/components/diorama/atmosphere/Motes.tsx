import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mulberry32 } from '../noise';
import { useTick } from '../models/sculpt';
import { makePuffTexture } from './puff';
import { MOODS, Mood } from './moods';

/**
 * Specks of light drifting in the air; at night they look like fireflies.
 * Do not use `Sparkles` from drei here: it divides by zero in the middle of each speck, and the glow
 * effect then spreads that one broken pixel over the whole picture, which turns blank.
 */
export function Motes({ mood, count = 200 }: { mood: Mood; count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const tex = useMemo(() => makePuffTexture(), []);
  const geo = useMemo(() => {
    const rnd = mulberry32(5);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: count }, () => [(rnd() - 0.5) * 62, rnd() * 11 - 1, (rnd() - 0.5) * 54]).flat(), 3));
    return g;
  }, [count]);
  useTick((t) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(t * 0.05) * 0.12;
    ref.current.position.y = Math.sin(t * 0.31) * 0.5;
    (ref.current.material as THREE.PointsMaterial).opacity = (mood === 'night' ? 0.95 : 0.45) * (0.8 + Math.sin(t * 1.3) * 0.2);
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial map={tex} color={MOODS[mood].sparkle} size={mood === 'night' ? 0.34 : 0.22} transparent opacity={mood === 'night' ? 0.95 : 0.45} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}
