import { useMemo } from 'react';
import * as THREE from 'three';
import { fbm, smoothstep } from '../noise';
import { groundDetail } from './groundDetail';

const SIZE = 620;
const STEPS = 150;
const LEVEL = -58;
const detail = groundDetail(9, 1.05);

const river = (z: number) => Math.sin(z * 0.021 + 1.1) * 34 + Math.sin(z * 0.057) * 9 - 14;

/** The steppe far below the islands: rolling hills, bare ridges and a winding river. It stays dark, so the islands shine. */
export function Steppe() {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(SIZE, SIZE, STEPS, STEPS).rotateX(-Math.PI / 2);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const col = new Float32Array(pos.count * 3);
    const meadow = new THREE.Color('#7c8a58');
    const pasture = new THREE.Color('#a3a272');
    const dry = new THREE.Color('#b9a884');
    const ridge = new THREE.Color('#8d8073');
    const bank = new THREE.Color('#647a50');
    const water = new THREE.Color('#9db4bf');
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const off = Math.abs(x - river(z));
      const valley = smoothstep(6, 70, off);
      const hills = fbm(x * 0.013 + 30, z * 0.013 + 12, 5, 5);
      // folded ridges, higher towards the horizon
      const fold = 1 - Math.abs(fbm(x * 0.021 + 7, z * 0.021 + 90, 9, 5) * 2 - 1);
      const far = smoothstep(90, 290, Math.hypot(x, z));
      const h = valley * ((hills - 0.3) * 20 + Math.pow(fold, 3) * (13 + far * 48));
      pos.setY(i, LEVEL + h);
      const patch = fbm(x * 0.05, z * 0.05, 21, 4);
      c.copy(meadow).lerp(pasture, smoothstep(0.35, 0.62, patch)).lerp(dry, smoothstep(0.5, 0.8, hills) * 0.7);
      c.lerp(ridge, smoothstep(14, 34, h) * 0.85).lerp(bank, (1 - smoothstep(6, 20, off)) * 0.8).lerp(water, 1 - smoothstep(2.6, 4.6, off));
      c.multiplyScalar(0.86 + patch * 0.3);
      col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <mesh geometry={geo}>
      {/* fills the whole picture, so it uses the lightest material */}
      <meshLambertMaterial vertexColors color="#6f6f6f" {...detail} />
    </mesh>
  );
}
