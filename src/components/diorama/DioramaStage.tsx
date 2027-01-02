import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { AdaptiveEvents, MapControls, PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import { DioramaScene } from './DioramaScene';
import { CameraRig } from './CameraRig';
import { Signs, SignTracker } from './Signs';
import { Atmosphere } from './atmosphere/Atmosphere';
import { CloudSea } from './atmosphere/CloudSea';
import { Steppe } from './atmosphere/Steppe';
import { Effects } from './atmosphere/Effects';
import { MoodContext } from './atmosphere/MoodContext';
import { Mood } from './atmosphere/moods';
import type { StopId } from './world';

/** Tells the page when the first pictures are really on the screen. */
function FirstFrames({ onReady }: { onReady?: () => void }) {
  const n = useRef(0);
  useFrame(() => {
    if (++n.current === 3) onReady?.();
  });
  return null;
}

/**
 * The 3D steppe world: sky and light, the floating islands, the steppe and clouds below, film-style effects
 * and the camera. Used by the full-screen page and, with `embedded`, inside the Heritage page.
 */
export default function DioramaStage({
  mood,
  focus,
  onFocus,
  onReady,
  embedded = false,
  clear = false,
  paused = false,
}: {
  mood: Mood;
  focus: StopId | null;
  onFocus: (id: StopId | null) => void;
  onReady?: () => void;
  embedded?: boolean;
  /** no text lies over the scene, so the islands may fill all of it */
  clear?: boolean;
  /** stops drawing, for example while the scene is scrolled out of view */
  paused?: boolean;
}) {
  const coarse = window.matchMedia?.('(pointer: coarse)').matches;
  const sharp = Math.min(window.devicePixelRatio || 1, coarse ? 1.6 : 1.5);
  const [dpr, setDpr] = useState(Math.min(sharp, 1.25));

  const signs = useRef<HTMLDivElement>(null);

  return (
    <>
    <Canvas
      shadows
      dpr={dpr}
      frameloop={paused ? 'never' : 'always'}
      camera={{ position: [0, 60, 90], fov: 42, near: 0.5, far: 1600 }}
      gl={{ powerPreference: 'high-performance', antialias: false, toneMapping: THREE.NoToneMapping }}
      aria-hidden="true"
    >
      <PerformanceMonitor
        onIncline={() => setDpr(sharp)}
        onDecline={() => setDpr(0.9)}
      />
      <MoodContext.Provider value={mood}>
        <Suspense fallback={null}>
          <Atmosphere mood={mood} shadowSize={coarse || embedded ? 1024 : 2048} />
          <DioramaScene onFocus={onFocus} mood={mood} />
          <Steppe />
          <CloudSea mood={mood} />
          <Effects mood={mood} />
          <FirstFrames onReady={onReady} />
        </Suspense>
      </MoodContext.Provider>

      {/* Inside a page the scene must never catch the finger or wheel that scrolls the page */}
      {!(embedded && coarse) && (
        <MapControls makeDefault enableDamping dampingFactor={0.08} enableZoom={!embedded} minPolarAngle={0.2} maxPolarAngle={Math.PI / 2.25} minDistance={7} maxDistance={180} />
      )}
      <CameraRig focus={focus} intro={!embedded} clear={clear} />
      <SignTracker box={signs} />
      <AdaptiveEvents />
    </Canvas>
    <Signs box={signs} hidden={!!focus} onSelect={onFocus} />
    </>
  );
}
