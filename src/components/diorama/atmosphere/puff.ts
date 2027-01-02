import * as THREE from 'three';
import { mulberry32 } from '../noise';

let puff: THREE.CanvasTexture | null = null;
const clouds: THREE.CanvasTexture[] = [];

const finish = (c: HTMLCanvasElement) => {
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
};

const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, rgb: string, a: number) => {
  const grad = g.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, `rgba(${rgb},${a})`);
  grad.addColorStop(0.5, `rgba(${rgb},${a * 0.55})`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(x - r, y - r, r * 2, r * 2);
};

/** One soft, round puff drawn on a canvas: no image files needed. Used for smoke. */
export function makePuffTexture() {
  if (puff) return puff;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  blob(c.getContext('2d')!, 32, 32, 32, '255,255,255', 0.95);
  return (puff = finish(c));
}

/** A billowy cloud with a bright top and a shaded belly. There are three different ones. */
export function makeCloudTexture(variant: number) {
  const v = variant % 3;
  if (clouds[v]) return clouds[v];
  const W = 256;
  const H = 128;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;
  const rnd = mulberry32(91 + v * 13);
  const lumps = Array.from({ length: 34 }, () => {
    const k = rnd() * 2 - 1;
    const arch = Math.sqrt(1 - k * k);
    return { x: W / 2 + k * W * 0.34, y: H * 0.68 - arch * rnd() * H * 0.36, r: (0.1 + rnd() * 0.1) * W * (0.55 + arch * 0.5) };
  }).sort((a, b) => a.y - b.y);
  lumps.forEach(({ x, y, r }) => blob(g, x, Math.min(y + r * 0.3, H - r), r, '206,206,222', 0.42));
  lumps.forEach(({ x, y, r }) => blob(g, x, Math.max(r * 0.8, y - r * 0.14), r * 0.8, '255,255,255', 0.5));
  return (clouds[v] = finish(c));
}
