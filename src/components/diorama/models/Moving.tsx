import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Coat, horse, horseLegGeo, LEG_PIVOTS, Look, person, wrestlerArm, wrestlerBody } from './figures';
import { ball, box, clay, cyl, limb, ring, sculpt, useTick, V3 } from './sculpt';

/** A horse whose legs really move. `speed` 1 = gallop, about 0.4 = walk. */
export function RunningHorse({ coat, rider, speed = 1, phase = 0, carry }: { coat: Coat; rider?: Look; speed?: number; phase?: number; carry?: THREE.BufferGeometry }) {
  const body = useRef<THREE.Group>(null);
  const legs = useRef<(THREE.Mesh | null)[]>([]);
  const bodyGeo = useMemo(() => horse(coat, { legs: false }), [coat]);
  const legGeo = useMemo(() => horseLegGeo(coat.coat), [coat]);
  const riderGeo = useMemo(() => (rider ? person({ ...rider, pose: 'ride' }) : null), [rider]);
  // front and hind pairs are out of step, like in a real gallop
  const beat = speed > 0.7 ? [0, 0.6, 2.9, 3.5] : [0, Math.PI, Math.PI, 0];

  useTick((t) => {
    const w = t * (speed > 0.7 ? 11 : 4.2) + phase;
    legs.current.forEach((leg, i) => {
      if (leg) leg.rotation.x = Math.sin(w + beat[i]) * (speed > 0.7 ? 0.72 : 0.32);
    });
    if (body.current) {
      body.current.position.y = Math.abs(Math.sin(w * 0.5)) * 0.14 * speed;
      body.current.rotation.x = Math.sin(w) * 0.055 * speed;
    }
  });
  return (
    <group ref={body}>
      <mesh geometry={bodyGeo} material={clay} castShadow />
      {LEG_PIVOTS.map((p, i) => (
        <mesh key={i} ref={(m) => { legs.current[i] = m; }} geometry={legGeo} material={clay} position={p} rotation={[speed > 0.7 ? Math.sin(beat[i]) * 0.7 : 0, 0, 0]} castShadow />
      ))}
      {riderGeo && (
        <group position={[0, 1.4, 0]} rotation={[speed > 0.7 ? 0.28 : 0, 0, 0]}>
          <mesh geometry={riderGeo} material={clay} castShadow />
          {carry && <mesh geometry={carry} material={clay} castShadow />}
        </group>
      )}
    </group>
  );
}

/** Riders going round in a circle. */
export function RidersOnTrack({ riders, radius, speed, pace = 1 }: { riders: { coat: Coat; rider: Look; at: number; lane?: number; carry?: THREE.BufferGeometry }[]; radius: number; speed: number; pace?: number }) {
  const group = useRef<THREE.Group>(null);
  useTick((t) => {
    if (group.current) group.current.rotation.y = t * speed;
  });
  return (
    <group ref={group}>
      {riders.map(({ coat, rider, at, lane = 0, carry }, i) => (
        <group key={i} position={[Math.cos(at) * (radius + lane), 0.06, Math.sin(at) * (radius + lane)]} rotation={[0, Math.PI - at, 0]}>
          <RunningHorse coat={coat} rider={rider} phase={i * 1.7} speed={pace} carry={carry} />
        </group>
      ))}
    </group>
  );
}

/** Two wrestlers in a clinch who slowly circle each other. */
export function Clinch({ position }: { position: V3 }) {
  const pair = useRef<THREE.Group>(null);
  const red = useMemo(() => wrestlerBody('#b3261e'), []);
  const blue = useMemo(() => wrestlerBody('#1f5fa8'), []);
  const redArm = useMemo(() => wrestlerArm('#b3261e'), []);
  const blueArm = useMemo(() => wrestlerArm('#1f5fa8'), []);
  useTick((t) => {
    if (!pair.current) return;
    pair.current.rotation.y = 0.5 + t * 0.28 + Math.sin(t * 1.3) * 0.25;
    pair.current.position.x = position[0] + Math.sin(t * 0.7) * 0.12;
    pair.current.children.forEach((c, i) => {
      c.rotation.x = 0.44 + Math.sin(t * 2.1 + i * 2) * 0.05;
    });
  });
  const fighter = (body: THREE.BufferGeometry, arm: THREE.BufferGeometry, side: number) => (
    <group position={[0, 0, side * 0.74]} rotation={[0.44, 0, 0]}>
      <mesh geometry={body} material={clay} castShadow />
      <mesh geometry={arm} material={clay} position={[0.24, 1.24, 0]} rotation={[0, -1.25, 0.1]} castShadow />
      <mesh geometry={arm} material={clay} position={[-0.24, 1.24, 0]} rotation={[0, Math.PI + 1.25, -0.25]} castShadow />
    </group>
  );
  return (
    <group ref={pair} position={position} rotation={[0, 0.5, 0]}>
      {fighter(red, redArm, -1)}
      <group rotation={[0, Math.PI, 0]}>{fighter(blue, blueArm, -1)}</group>
    </group>
  );
}

/** The winner's eagle dance: slow wing beats while he turns. */
export function EagleDancer({ position }: { position: V3 }) {
  const root = useRef<THREE.Group>(null);
  const left = useRef<THREE.Mesh>(null);
  const right = useRef<THREE.Mesh>(null);
  const body = useMemo(() => wrestlerBody('#1f5fa8'), []);
  const arm = useMemo(() => wrestlerArm('#1f5fa8'), []);
  useTick((t) => {
    if (root.current) {
      root.current.rotation.y = Math.sin(t * 0.45) * 1.1;
      root.current.position.y = position[1] + Math.max(0, Math.sin(t * 2.4)) * 0.07;
    }
    const beat = Math.sin(t * 2.4) * 0.38 + 0.22;
    if (left.current) left.current.rotation.z = beat;
    if (right.current) right.current.rotation.z = -beat;
  });
  return (
    <group ref={root} position={position}>
      <mesh geometry={body} material={clay} castShadow />
      <mesh ref={left} geometry={arm} material={clay} position={[0.24, 1.25, 0]} rotation={[0, 0, 0.3]} castShadow />
      <mesh ref={right} geometry={arm} material={clay} position={[-0.24, 1.25, 0]} rotation={[0, Math.PI, 0.3]} castShadow />
    </group>
  );
}

/** A golden eagle gliding in wide circles over the islands. */
export function SoaringEagle() {
  const root = useRef<THREE.Group>(null);
  const left = useRef<THREE.Mesh>(null);
  const right = useRef<THREE.Mesh>(null);
  const { body, wing } = useMemo(
    () => ({
      body: sculpt([
        { g: ball(1, 12), c: '#4a3222', s: [0.17, 0.15, 0.52] },
        { g: ball(0.14, 10), c: '#8a5f2e', p: [0, 0.06, 0.5] }, limb([0, 0.05, 0.58], [0, -0.03, 0.74], 0.05, 0.01, '#e0b030', 6),
        { g: box(0.42, 0.03, 0.44), c: '#35241a', p: [0, 0, -0.62] }, { g: box(0.42, 0.032, 0.12), c: '#d9cdb8', p: [0, 0, -0.45] },
      ]),
      wing: sculpt([
        { g: box(1.0, 0.04, 0.46), c: '#4a3222', p: [0.55, 0, 0.02] },
        { g: box(0.8, 0.03, 0.38), c: '#35241a', p: [1.35, 0.03, -0.05], r: [0, 0.16, 0.06] },
        ...[0, 1, 2, 3].map((i) => ({ g: box(0.5, 0.02, 0.075), c: '#241812', p: [1.9 - i * 0.03, 0.06, 0.1 - i * 0.12] as V3, r: [0, 0.1 + i * 0.13, 0.12] as V3 })),
      ]),
    }),
    []
  );
  useTick((t) => {
    const a = t * 0.16;
    if (root.current) {
      root.current.position.set(Math.cos(a) * 21, 13 + Math.sin(a * 2.3) * 2, Math.sin(a) * 19 - 2);
      root.current.rotation.set(0, -a, 0.3);
    }
    const flap = Math.max(0, Math.sin(t * 0.7)) * Math.sin(t * 6) * 0.3 + 0.1;
    if (left.current) left.current.rotation.z = flap;
    if (right.current) right.current.rotation.z = -flap;
  });
  return (
    <group ref={root} position={[21, 13, -2]} scale={1.15}>
      <mesh geometry={body} material={clay} castShadow />
      <mesh ref={left} geometry={wing} material={clay} position={[0.1, 0.05, 0.08]} castShadow />
      <group scale={[-1, 1, 1]}><mesh ref={right} geometry={wing} material={clay} position={[0.1, 0.05, 0.08]} castShadow /></group>
    </group>
  );
}

/** Small things people hold. All start at the rider's or walker's origin. */
export const lance = (flag = '#1f5fa8', x = -0.4) =>
  sculpt([limb([x, -0.5, 0.25], [x, 2.3, 0.1], 0.022, 0.016, '#6a3a1e', 6), limb([x, 2.3, 0.1], [x, 2.58, 0.08], 0.04, 0.004, '#cfd5dc', 6), { g: box(0.02, 0.26, 0.5), c: flag, p: [x, 2.05, -0.16] }]);
export const eagleOnArm = () =>
  sculpt([
    limb([0.24, 0.58, 0], [0.66, 0.62, 0.32], 0.08, 0.075, '#6a4a2c'),
    { g: ball(0.15, 10), c: '#4a3222', p: [0.68, 0.9, 0.34], s: [0.85, 1.5, 0.9] }, { g: ball(0.085, 10), c: '#8a5f2e', p: [0.68, 1.17, 0.38] },
    limb([0.68, 1.17, 0.45], [0.68, 1.12, 0.53], 0.03, 0.006, '#e0b030', 5), { g: box(0.16, 0.34, 0.05), c: '#35241a', p: [0.68, 0.64, 0.24] },
  ]);
/** The uurga, a long pole with a loop for catching horses. */
export const uurga = () => sculpt([limb([0.2, 0.25, 0.1], [0.55, 1.5, 3.1], 0.028, 0.014, '#a8824c', 6), { g: ring(0.24, 0.012, 16), c: '#efe6d2', p: [0.58, 1.42, 3.3], r: [0.5, 0.4, 0] }]);
export const milkPail = () => sculpt([{ g: cyl(0.19, 0.15, 0.3, 14), c: '#8a5a30', p: [0, 0.15, 0] }, { g: cyl(0.17, 0.17, 0.02, 14), c: '#fbf7ec', p: [0, 0.29, 0] }, { g: ring(0.18, 0.012, 16, Math.PI), c: '#5a3a22', p: [0, 0.3, 0] }]);
