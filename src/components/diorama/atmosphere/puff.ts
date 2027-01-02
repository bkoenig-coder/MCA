import * as THREE from 'three';
import { fbm, smoothstep } from '../noise';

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

/** A thin, torn cloud, as seen from above. There are three different ones. */
export function makeCloudTexture(variant: number) {
  const v = variant % 3;
  if (clouds[v]) return clouds[v];
  const W = 256;
  const H = 128;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;
  const img = g.createImageData(W, H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const dx = (x / W) * 2 - 1;
      const dy = (y / H) * 2 - 1;
      const edge = 1 - smoothstep(0.15, 0.98, Math.hypot(dx, dy));
      const wisp = fbm(x * 0.022 + v * 40, y * 0.05 + v * 17, 31 + v, 6);
      const fine = fbm(x * 0.09 + v * 9, y * 0.13, 57 + v, 4);
      const a = smoothstep(0.34, 0.86, edge * 0.55 + wisp * 0.62 + (fine - 0.5) * 0.22) * edge;
      const light = 205 + 50 * smoothstep(0.7, -0.5, dy + (fine - 0.5) * 0.7);
      const i = (y * W + x) * 4;
      img.data[i] = img.data[i + 1] = light;
      img.data[i + 2] = Math.min(255, light + 5);
      img.data[i + 3] = Math.min(1, a * 1.25) * 255;
    }
  }
  g.putImageData(img, 0, 0);
  return (clouds[v] = finish(c));
}
