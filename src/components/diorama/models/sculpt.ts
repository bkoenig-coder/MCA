import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { useFrame } from '@react-three/fiber';

/**
 * Small toolbox for the models in the 3D tour. Every figure, animal and building is made of simple
 * shapes that are melted into ONE geometry with the colours stored in it. That keeps the number of
 * things the graphics card has to draw very low, so the scene stays smooth on phones.
 */
export type V3 = [number, number, number];

export interface Part {
  g: THREE.BufferGeometry;
  /** colour; leave out when the geometry already carries its own colours */
  c?: string;
  p?: V3;
  r?: V3;
  s?: V3 | number;
}

const vec = (v: V3 | number | undefined, fallback: number) =>
  Array.isArray(v) ? new THREE.Vector3(...v) : new THREE.Vector3().setScalar(v ?? fallback);

export function sculpt(parts: Part[]): THREE.BufferGeometry {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const col = new THREE.Color();
  const list = parts.map(({ g, c, p, r, s }) => {
    const geo = g.index ? g.toNonIndexed() : g.clone();
    geo.deleteAttribute('uv');
    m.compose(vec(p, 0), q.setFromEuler(e.set(...(r ?? [0, 0, 0]))), vec(s, 1));
    geo.applyMatrix4(m);
    if (c) {
      col.set(c);
      const n = geo.attributes.position.count;
      const arr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) arr.set([col.r, col.g, col.b], i * 3);
      geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    }
    return geo;
  });
  const out = mergeGeometries(list, false);
  list.forEach((g) => g.dispose());
  return out;
}

// ---------- basic shapes ----------
export const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
export const ball = (r = 1, seg = 12) => new THREE.SphereGeometry(r, seg, Math.max(6, Math.round(seg * 0.7)));
export const cyl = (top: number, bottom: number, h: number, seg = 12) => new THREE.CylinderGeometry(top, bottom, h, seg);
export const cone = (r: number, h: number, seg = 10) => new THREE.ConeGeometry(r, h, seg);
export const ring = (r: number, tube: number, seg = 32, arc = Math.PI * 2) => new THREE.TorusGeometry(r, tube, 6, seg, arc);
export const rock = (r = 1) => new THREE.DodecahedronGeometry(r, 0);
export const lathe = (pts: [number, number][], seg = 20) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);

/** A tapered limb between two points. */
export function limb(a: V3, b: V3, ra: number, rb: number, c: string, seg = 8): Part {
  const A = new THREE.Vector3(...a);
  const B = new THREE.Vector3(...b);
  const dir = B.clone().sub(A);
  const g = new THREE.CylinderGeometry(rb, ra, dir.length(), seg);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  const mid = A.add(B).multiplyScalar(0.5);
  g.applyMatrix4(new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1)));
  return { g, c };
}

// ---------- moving cloth ----------
const wind = { value: 0 };

/** One strip of cloth: fixed at its left edge, free at the other. Merge many with `mergeCloth`. */
export function cloth(w: number, h: number, c: string, p: V3, r: V3 = [0, 0, 0]): THREE.BufferGeometry {
  const plane = new THREE.PlaneGeometry(w, h, 8, 2);
  plane.translate(w / 2, 0, 0);
  const geo = plane.toNonIndexed();
  const n = geo.attributes.position.count;
  const flap = new Float32Array(n);
  const arr = new Float32Array(n * 3);
  const col = new THREE.Color(c);
  for (let i = 0; i < n; i++) {
    flap[i] = geo.attributes.position.getX(i) / w;
    arr.set([col.r, col.g, col.b], i * 3);
  }
  geo.setAttribute('aFlap', new THREE.BufferAttribute(flap, 1));
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  geo.deleteAttribute('uv');
  geo.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(1, 1, 1)));
  return geo;
}
export const mergeCloth = (list: THREE.BufferGeometry[]) => mergeGeometries(list, false);

// ---------- shared materials ----------
export const clay = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 });
export const metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28, metalness: 0.75 });
export const clothMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide });
clothMat.onBeforeCompile = (shader) => {
  shader.uniforms.uWind = wind;
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nuniform float uWind;\nattribute float aFlap;')
    .replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float wv = sin(uWind * 4.0 - aFlap * 5.0 + position.x * 1.7 + position.z * 1.3);
      transformed.z += wv * aFlap * 0.13;
      transformed.y += cos(uWind * 3.1 - aFlap * 4.0 + position.z) * aFlap * 0.05;`
    );
};

/** People who ask their device for less movement get a still scene. */
export const wantsCalm = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Runs every frame, except for visitors who prefer less movement. `t` is the time in seconds. */
export function useTick(fn: (t: number, delta: number) => void) {
  const calm = wantsCalm();
  useFrame((state, delta) => {
    if (!calm) fn(state.clock.elapsedTime, delta);
  });
}

/** Keeps the wind blowing for all flags and scarves. Mount once per scene. */
export function Wind() {
  useTick((t) => {
    wind.value = t;
  });
  return null;
}
