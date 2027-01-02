import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Island } from './Island';
import { Motes } from './atmosphere/Motes';
import { Mood } from './atmosphere/moods';
import { SoaringEagle } from './models/Moving';
import { bridge, mountain } from './models/places';
import { clay, clothMat, mergeCloth, sculpt, useTick, V3, Wind } from './models/sculpt';
import { ImperialZone, imperialGround } from './vignettes/ImperialZone';
import { NaadamZone, naadamGround } from './vignettes/NaadamZone';
import { NomadicZone, nomadicGround } from './vignettes/NomadicZone';
import { StateBanners } from './vignettes/StateBanners';
import { UnescoShrine, unescoGround } from './vignettes/UnescoShrine';
import { STOPS, StopId } from './world';

const SCENES: Record<StopId, { Scene: () => React.JSX.Element; ground?: (x: number, z: number) => number; grass: number; tip: number }> = {
  center: { Scene: StateBanners, grass: 380, tip: 0.5 },
  nomadic: { Scene: NomadicZone, ground: nomadicGround, grass: 1900, tip: 0.66 },
  imperial: { Scene: ImperialZone, ground: imperialGround, grass: 1700, tip: 0.66 },
  naadam: { Scene: NaadamZone, ground: naadamGround, grass: 1800, tip: 0.64 },
  unesco: { Scene: UnescoShrine, ground: unescoGround, grass: 1200, tip: 0.6 },
};

/** The whole floating steppe world: five islands, the bridges between them and the peaks around. */
export function DioramaScene({ onFocus, mood }: { onFocus: (id: StopId) => void; mood: Mood }) {
  const world = useRef<THREE.Group>(null);

  useTick((time) => {
    if (world.current) world.current.position.y = Math.sin(time * 0.5) * 0.22;
  });

  return (
    <>
      <Wind />
      <group ref={world}>
        {STOPS.map(({ id, pos, r }, i) => {
          const { Scene, ground, grass, tip } = SCENES[id];
          return (
            <group key={id} position={pos}>
              <Island radius={r} tip={tip} seed={10 + i * 7} grass={grass} ground={ground} depth={r > 6 ? 6 : 4} />
              <Scene />
              {/* one simple, invisible shape catches clicks for the whole island */}
              <mesh
                visible={false}
                position={[0, 0.5, 0]}
                onClick={(e) => {
                  // a drag across an island is not a click
                  if (e.delta > 6) return;
                  e.stopPropagation();
                  onFocus(id);
                }}
                onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
                onPointerOut={() => { document.body.style.cursor = ''; }}
              >
                <cylinderGeometry args={[r, r * 0.8, 4, 20]} />
              </mesh>
            </group>
          );
        })}
        <Bridges />
      </group>
      <SoaringEagle />
      <Peaks />
      <Motes mood={mood} />
    </>
  );
}

/** Rope bridges from the banners to each island. */
function Bridges() {
  const { wood, scarves } = useMemo(() => {
    const all = STOPS.slice(1).map(({ pos, r }) => {
      const flat = Math.hypot(pos[0], pos[2]);
      const dir = [pos[0] / flat, pos[2] / flat];
      const from: V3 = [dir[0] * 3.5, 0.22, dir[1] * 3.5];
      const to: V3 = [dir[0] * (flat - r + 0.7), pos[1] + 0.32, dir[1] * (flat - r + 0.7)];
      return bridge(from, to);
    });
    return { wood: sculpt(all.map((b) => ({ g: b.wood }))), scarves: mergeCloth(all.flatMap((b) => b.scarves)) };
  }, []);
  return (
    <>
      <mesh geometry={wood} material={clay} castShadow receiveShadow />
      <mesh geometry={scarves} material={clothMat} />
    </>
  );
}

/** Snowy mountains that rise from the sea of cloud, far enough away to stay hazy. */
function Peaks() {
  const geo = useMemo(
    () =>
      sculpt(
        [[-150, -120, 74, 74], [-78, -165, 92, 84], [8, -185, 78, 80], [92, -160, 98, 88], [165, -110, 76, 76], [-190, -30, 70, 70], [200, -20, 66, 66], [-165, 70, 48, 56], [175, 75, 50, 58]].map(([x, z, h, r], i) => ({ g: mountain(h, r, 20 + i), p: [x, -30, z] as V3 }))
      ),
    []
  );
  return <mesh geometry={geo} material={misty} renderOrder={-50} />;
}

/** Like the normal material, but it melts into the haze towards the foot of the mountains. */
const misty = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, transparent: true });
misty.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying float vUp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvUp = position.y;');
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vUp;').replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a *= smoothstep(-22.0, 6.0, vUp);');
};
