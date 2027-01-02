import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { smoothstep } from '../noise';
import { camel, horse, person, sheep, yak } from '../models/figures';
import { Fire, RoofGlow, Smoke } from '../models/Fire';
import { eagleOnArm, milkPail, RunningHorse, uurga } from '../models/Moving';
import { cart, ger, GER_TOP, hitchingLine, larch, morinKhuur } from '../models/places';
import { ball, clay, sculpt, useTick, V3 } from '../models/sculpt';

const GERS: { at: V3; trim: string; turn: number }[] = [
  { at: [-5.4, 0, -3.6], trim: '#1f5fa8', turn: 0.22 },
  { at: [0, 0, -5.9], trim: '#b3261e', turn: 0 },
  { at: [5.4, 0, -3.9], trim: '#2f8f5b', turn: -0.22 },
];

/** Trodden earth around the fire and on the way to the three doors. */
export const nomadicGround = (x: number, z: number) => {
  const fire = 1 - smoothstep(1.7, 2.9, Math.hypot(x, z - 0.9));
  const way = GERS.reduce((m, { at }) => {
    const ax = at[0] * 0.92;
    const az = at[2] + 2.4;
    const k = Math.min(1, Math.max(0, (x * ax + (z - 0.9) * (az - 0.9)) / (ax * ax + (az - 0.9) ** 2 || 1)));
    return Math.max(m, 1 - smoothstep(0.35, 0.95, Math.hypot(x - ax * k, z - 0.9 - (az - 0.9) * k)));
  }, 0);
  return Math.max(fire, way * 0.85);
};

/** A family camp on the steppe: gers in a row with their doors to the south, herds and daily work. */
export function NomadicZone() {
  const still = useMemo(() => {
    const pail = milkPail();
    return sculpt([
      ...GERS.map(({ at, trim, turn }) => ({ g: ger({ trim }), p: at, r: [0, turn, 0] as V3 })),
      { g: cart(), p: [8.5, 0.05, -0.6], r: [0, -0.5, 0] },
      { g: hitchingLine(4), p: [-7.6, 0, 2.6], r: [0, 1.1, 0] },
      { g: horse({ coat: '#b9823f', mane: '#2a1a12', saddle: '#1f5fa8' }), p: [-6.7, 0.03, 1.5], r: [0, -1.9, 0] },
      { g: horse({ coat: '#5a3220', mane: '#1d120d', saddle: '#b3261e' }), p: [-6.0, 0.03, 3.1], r: [0, -2.1, 0] },
      { g: horse({ coat: '#e9dcc0', mane: '#f0e6d0' }, { graze: true }), p: [-4.4, 0.03, 6.9], r: [0, 2.3, 0] },
      // the family around the fire
      { g: person({ deel: '#1f5fa8', pose: 'sit' }), p: [-1.55, 0.03, 0.3], r: [0, 1.2, 0] },
      { g: person({ deel: '#a8324a', sash: '#2f8f5b', hat: 'scarf', hatColor: '#efe6d2', pose: 'sit' }), p: [0.1, 0.03, -0.8], r: [0, 0, 0] },
      { g: person({ deel: '#6a4a8c', pose: 'sit', hat: 'fur', hatColor: '#6a4a8c' }), p: [-1.25, 0.03, 1.9], r: [0, 2.2, 0], s: 0.78 },
      // an elder plays the horse-head fiddle
      { g: person({ deel: '#7a4a1e', sash: '#e0a526', hatColor: '#7a4a1e', pose: 'play' }), p: [1.75, 0.03, 0.6], r: [0, -1.1, 0] },
      { g: morinKhuur(), p: [1.45, 0.14, 0.78], r: [-0.12, -1.1, 0.1], s: 0.52 },
      // a woman brings fresh milk
      { g: person({ deel: '#2f8f5b', sash: '#e0a526', hat: 'scarf', hatColor: '#c8281e' }), p: [3.5, 0.03, 0.7], r: [0, -1.5, 0] },
      { g: pail, p: [3.35, 0.45, 0.45] },
      // children play shagai (ankle bones)
      { g: person({ deel: '#d98a1f', pose: 'sit', hat: 'none' }), p: [-2.6, 0.03, 4.6], r: [0, 1.3, 0], s: 0.66 },
      { g: person({ deel: '#2f7fd6', sash: '#c8281e', pose: 'sit', hat: 'none' }), p: [-1.2, 0.03, 4.9], r: [0, -1.5, 0], s: 0.62 },
      { g: person({ deel: '#c8415a', pose: 'sit', hat: 'scarf', hatColor: '#f1ece0' }), p: [-1.9, 0.03, 5.6], r: [0, 3.0, 0], s: 0.64 },
      ...[[-1.95, 4.75], [-1.75, 4.9], [-2.05, 4.98], [-1.85, 5.1]].map(([x, z]) => ({ g: ball(0.055, 6), c: '#f6efdc', p: [x, 0.07, z] as V3, s: [1.3, 0.8, 0.8] as V3 })),
      // camels and yaks
      { g: camel(), p: [-8.6, 0.05, -1.8], r: [0, 0.5, 0] },
      { g: camel('#a57a48'), p: [-9.0, 0.05, 0.9], r: [0, 0.9, 0], s: 0.86 },
      { g: yak(), p: [8.5, 0.05, 2.6], r: [0, -0.7, 0] },
      { g: yak('#4a3a30'), p: [7.4, 0.05, 1.5], r: [0, -2.2, 0], s: 0.82 },
      // larches along the northern edge
      { g: larch(3.4, '#7f8f34', 1), p: [-3.2, 0.1, -8.9] }, { g: larch(2.7, '#a8932f', 2), p: [-4.6, 0.1, -8.3] }, { g: larch(3.1, '#6f8f3a', 3), p: [3.4, 0.1, -8.8] }, { g: larch(2.3, '#c29a2c', 4), p: [4.5, 0.1, -8.2] },
    ]);
  }, []);

  return (
    <group>
      <mesh geometry={still} material={clay} castShadow receiveShadow />
      {GERS.map(({ at }, i) => (
        <group key={i} position={at}>
          <RoofGlow position={[0, GER_TOP() + 0.04, 0]} />
          <Smoke position={[0.16, GER_TOP() + 0.75, 0.12]} />
        </group>
      ))}
      <Fire position={[0, 0.03, 0.9]} light />
      <Flock />
      <Herder />
      <EagleHunter />
    </group>
  );
}

const WOOL = ['#201a17', '#6b4a30', '#201a17', '#efe8da', '#3a2a20'];

/** Sheep that graze: each one wanders a few steps and lowers its head. */
function Flock() {
  const group = useRef<THREE.Group>(null);
  const flock = useMemo(
    () => Array.from({ length: 15 }, (_, i) => ({ x: 4.1 + ((i * 7) % 5) * 0.84 + (i % 3) * 0.2, z: 4.1 + Math.floor(i / 5) * 0.98 + ((i * 3) % 4) * 0.2, turn: i * 1.9, s: i % 5 === 3 ? 0.62 : 0.92 + (i % 3) * 0.07, face: WOOL[i % 5] })),
    []
  );
  useTick((t) => {
    group.current?.children.forEach((c, i) => {
      const f = flock[i];
      c.position.x = f.x + Math.sin(t * 0.17 + i) * 0.22;
      c.position.z = f.z + Math.cos(t * 0.13 + i * 2) * 0.22;
      c.rotation.y = f.turn + Math.sin(t * 0.2 + i) * 0.5;
      c.rotation.x = Math.max(0, Math.sin(t * 0.5 + i * 1.3)) * 0.13;
    });
  });
  return (
    <group ref={group}>
      {flock.map((f, i) => (
        <mesh key={i} geometry={sheep(f.face)} material={clay} position={[f.x, 0.03, f.z]} rotation={[0, f.turn, 0]} scale={f.s} castShadow />
      ))}
    </group>
  );
}

/** The herder rides slowly around the flock with the long catching pole. */
function Herder() {
  const ref = useRef<THREE.Group>(null);
  const pole = useMemo(() => uurga(), []);
  useTick((t) => {
    const a = t * 0.13;
    ref.current?.position.set(5.9 + Math.cos(a) * 2.9, 0.05, 5.0 + Math.sin(a) * 2.3);
    if (ref.current) ref.current.rotation.y = Math.atan2(-Math.sin(a) * 2.9, Math.cos(a) * 2.3);
  });
  return (
    <group ref={ref} position={[3.1, 0.05, 6.2]} rotation={[0, 1.2, 0]}>
      <RunningHorse coat={HERDER_HORSE} rider={HERDER} speed={0.4} carry={pole} />
    </group>
  );
}
const HERDER_HORSE = { coat: '#8a5a34', mane: '#1d120d', saddle: '#2f8f5b' };
const HERDER = { deel: '#27408b', sash: '#e0a526', hatColor: '#27408b' };

/** An eagle hunter from the western mountains, in a fur hat. */
function EagleHunter() {
  const geo = useMemo(
    () =>
      sculpt([
        { g: horse({ coat: '#2f2420', mane: '#120c0a', saddle: '#7a4a1e' }) },
        { g: person({ deel: '#3a2a22', sash: '#c9a36a', hat: 'fur', hatColor: '#a8324a', pose: 'ride' }), p: [0, 1.4, 0] },
        { g: eagleOnArm(), p: [0, 1.4, 0] },
      ]),
    []
  );
  return <mesh geometry={geo} material={clay} position={[9.1, 0.05, -3.9]} rotation={[0, -0.5, 0]} castShadow receiveShadow />;
}
