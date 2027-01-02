import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { clay, useTick, V3 } from './sculpt';
import { fireBowl, hearth } from './places';
import { MOODS } from '../atmosphere/moods';
import { useMood } from '../atmosphere/MoodContext';
import { makePuffTexture } from '../atmosphere/puff';

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  varying float vH;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vec3 p = position;
    vH = clamp(p.y, 0.0, 1.0);
    float t = uTime * 5.0 + uSeed;
    p.x += sin(t + p.y * 5.0) * 0.16 * vH * vH;
    p.z += cos(t * 0.83 + p.y * 4.2) * 0.14 * vH * vH;
    p.y *= 1.0 + 0.16 * sin(t * 1.7) + 0.08 * sin(t * 3.1);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;
const fragment = /* glsl */ `
  varying float vH;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    float core = pow(abs(dot(vN, vV)), 1.4);
    vec3 col = mix(vec3(1.0, 0.86, 0.42), vec3(1.0, 0.33, 0.05), smoothstep(0.05, 0.8, vH + (1.0 - core) * 0.35));
    float a = core * (1.0 - smoothstep(0.55, 1.0, vH)) * 0.95;
    gl_FragColor = vec4(col * 1.6, a);
  }
`;

function Flame({ size = 1, seed = 0 }: { size?: number; seed?: number }) {
  const uniforms = useMemo(() => ({ uTime: { value: seed * 1.3 }, uSeed: { value: seed * 7.1 } }), [seed]);
  const geo = useMemo(
    () => new THREE.LatheGeometry([[0, 0], [0.24, 0.06], [0.33, 0.2], [0.27, 0.42], [0.14, 0.7], [0.04, 0.92], [0, 1]].map(([x, y]) => new THREE.Vector2(x, y)), 16),
    []
  );
  useTick((t) => {
    uniforms.uTime.value = t + seed;
  });
  return (
    <mesh geometry={geo} scale={size} renderOrder={5}>
      <shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} transparent depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
    </mesh>
  );
}

/** A fire on the ground (`camp`) or in a standing bowl (`bowl`). It only lights its surroundings after dark. */
export function Fire({ position, kind = 'camp', light = false }: { position: V3; kind?: 'camp' | 'bowl'; light?: boolean }) {
  const mood = useMood();
  const lamp = useRef<THREE.PointLight>(null);
  const geo = useMemo(() => (kind === 'camp' ? hearth() : fireBowl()), [kind]);
  const y = kind === 'camp' ? 0.12 : 1.05;
  const strength = MOODS[mood].lamp;
  useTick((t) => {
    if (lamp.current) lamp.current.intensity = strength * (1 + Math.sin(t * 11 + position[0]) * 0.12);
  });
  return (
    <group position={position}>
      <mesh geometry={geo} material={clay} castShadow receiveShadow />
      <group position={[0, y, 0]}>
        <Flame size={kind === 'camp' ? 1.15 : 0.95} seed={position[0]} />
        <group position={[0.1, 0, 0.06]} rotation={[0.12, 1, -0.16]}><Flame size={0.72} seed={position[2] + 2} /></group>
      </group>
      {light && <pointLight ref={lamp} position={[0, y + 0.8, 0]} color="#ff9a4a" intensity={strength} distance={11} decay={1.6} />}
    </group>
  );
}

/** A thin thread of smoke from a chimney. */
export function Smoke({ position }: { position: V3 }) {
  const group = useRef<THREE.Group>(null);
  const tex = useMemo(() => makePuffTexture(), []);
  const n = 5;
  const place = (t: number) => {
    group.current?.children.forEach((child, i) => {
      const k = (t * 0.16 + i / n + position[0] * 0.13) % 1;
      child.position.set(Math.sin(k * 4 + i) * 0.16 + k * 0.55, k * 2.4, k * 0.15);
      child.scale.setScalar(0.28 + k * 0.95);
      ((child as THREE.Sprite).material as THREE.SpriteMaterial).opacity = 0.34 * Math.sin(Math.PI * Math.min(1, k * 1.05));
    });
  };
  useTick(place);
  return (
    <group ref={group} position={position}>
      {Array.from({ length: n }, (_, i) => (
        <sprite key={i} position={[0, (i / n) * 2, 0]} scale={0.3 + i * 0.15}>
          <spriteMaterial map={tex} transparent opacity={0.2} depthWrite={false} color="#e9e6e1" />
        </sprite>
      ))}
    </group>
  );
}

/** Warm light in the roof ring of a ger after dark. */
export function RoofGlow({ position, r = 0.46 }: { position: V3; r?: number }) {
  const mood = useMood();
  if (mood !== 'night' && mood !== 'sunset') return null;
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[r, 20]} />
      <meshBasicMaterial color={mood === 'night' ? '#ffb659' : '#ffcf8a'} toneMapped={false} />
    </mesh>
  );
}
