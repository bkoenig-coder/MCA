import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Bloom, BrightnessContrast, EffectComposer, HueSaturation, SMAA, ToneMapping, Vignette } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
import { MOODS, Mood } from './moods';

/**
 * Like a black-and-white film: glow on flames, smooth edges, a filmic curve and no colour. The set of effects never
 * changes while the scene runs: rebuilding it would leave the picture blank for a while on slow devices.
 */
export function Effects({ mood }: { mood: Mood }) {
  const bloomRef = useRef<any>(null);

  useFrame((_, delta) => {
    const b = bloomRef.current;
    if (!b) return;
    const target = MOODS[mood].bloom;
    b.intensity += (target - b.intensity) * (1 - Math.exp(-delta * 2.4));
  });

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom ref={bloomRef} intensity={MOODS[mood].bloom} luminanceThreshold={0.82} luminanceSmoothing={0.25} mipmapBlur radius={0.7} />
      <Vignette offset={0.3} darkness={0.36} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      <HueSaturation hue={0} saturation={-1} />
      <BrightnessContrast brightness={-0.06} contrast={0.24} />
      <SMAA />
    </EffectComposer>
  );
}
