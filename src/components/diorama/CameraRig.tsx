import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { stopById, StopId } from './world';
import { wantsCalm } from './models/sculpt';

const HALF = Math.tan(THREE.MathUtils.degToRad(21));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

interface View { eye: THREE.Vector3; look: THREE.Vector3 }

/**
 * Where the camera stands for the whole scene or for one island, fitted to the shape of the screen.
 * `clear`: no text lies over the scene, so the islands stand in the middle and fill it.
 */
export function viewFor(focus: StopId | null, aspect: number, clear = false): View {
  const tall = aspect < 0.9;
  let look: THREE.Vector3;
  let dist: number;
  let lift: number;
  let yaw: number;
  if (!focus) {
    look = new THREE.Vector3(2.2, 0, clear ? -3.5 : tall ? 5 : -0.5);
    dist = THREE.MathUtils.clamp((clear ? 33 : 30) / (HALF * aspect), 61, 172);
    lift = clear ? 0.9 : tall ? 0.98 : 0.68;
    yaw = 0;
  } else {
    const s = stopById(focus);
    const r = Math.max(s.r, 6.4);
    // leave room for the text: below on a phone, on the left on a computer
    if (clear) look = new THREE.Vector3(s.pos[0], s.pos[1] + (focus === 'center' ? 1.7 : r * 0.06), s.pos[2]);
    else look = new THREE.Vector3(s.pos[0] - (tall ? 0 : r * 0.26), s.pos[1] + (focus === 'center' ? 1.7 : 0) + (tall ? -r * 0.85 : r * 0.1), s.pos[2] + (tall ? r * 0.3 : 0));
    dist = Math.max(r * 2.35, (r * (tall ? 0.98 : 1.1)) / (HALF * aspect));
    lift = clear ? 0.5 : tall ? 0.62 : 0.44;
    yaw = s.yaw;
  }
  const eye = new THREE.Vector3(Math.sin(yaw) * Math.cos(lift), Math.sin(lift), Math.cos(yaw) * Math.cos(lift)).multiplyScalar(dist).add(look);
  return { eye, look };
}

/** Flies the camera from stop to stop. Touching the scene hands the camera over to the visitor at once. */
export function CameraRig({ focus, intro = true, clear = false }: { focus: StopId | null; intro?: boolean; clear?: boolean }) {
  const { camera, size, gl } = useThree();
  const controls = useThree((s) => s.controls) as unknown as { target: THREE.Vector3; enabled: boolean; update: () => void } | null;
  const flight = useRef<{ from: View; to: View; t: number; dur: number } | null>(null);
  const look = useRef(new THREE.Vector3());
  const first = useRef(true);
  const aspect = size.width / Math.max(1, size.height);
  // only re-aim when the screen really changes shape, not for every pixel (phone address bars)
  const shape = Math.round(aspect * 6);

  useEffect(() => {
    const to = viewFor(focus, aspect, clear);
    const start = first.current;
    first.current = false;
    if (start) {
      camera.position.copy(to.eye);
      if (intro && !wantsCalm()) camera.position.sub(to.look).multiplyScalar(1.9).add(to.look).add(new THREE.Vector3(26, 12, 0));
      look.current.copy(to.look);
    } else if (controls) {
      look.current.copy(controls.target);
    }
    if (wantsCalm()) {
      camera.position.copy(to.eye);
      look.current.copy(to.look);
      camera.lookAt(to.look);
      controls?.target.copy(to.look);
      controls?.update();
      flight.current = null;
      return;
    }
    flight.current = { from: { eye: camera.position.clone(), look: look.current.clone() }, to, t: 0, dur: start ? 3.2 : 1.9 };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus, shape, clear, !!controls]);

  useEffect(() => {
    const el = gl.domElement.parentElement ?? gl.domElement;
    const stop = () => {
      if (!flight.current) return;
      flight.current = null;
      if (controls) {
        controls.target.copy(look.current);
        controls.enabled = true;
      }
    };
    el.addEventListener('pointerdown', stop, { capture: true });
    el.addEventListener('wheel', stop, { capture: true, passive: true });
    return () => {
      el.removeEventListener('pointerdown', stop, { capture: true });
      el.removeEventListener('wheel', stop, { capture: true });
    };
  }, [controls, gl]);

  useFrame((_, delta) => {
    const f = flight.current;
    if (!f) {
      // keep wandering visitors near the islands
      if (controls) {
        const t = controls.target;
        const far = Math.hypot(t.x, t.z);
        if (far > 34) t.multiplyScalar(34 / far);
        t.y = THREE.MathUtils.clamp(t.y, -6, 8);
      }
      return;
    }
    if (controls) controls.enabled = false;
    f.t = Math.min(1, f.t + Math.min(delta, 0.1) / f.dur);
    const k = ease(f.t);
    camera.position.lerpVectors(f.from.eye, f.to.eye, k);
    camera.position.y += Math.sin(k * Math.PI) * f.from.eye.distanceTo(f.to.eye) * 0.08;
    look.current.lerpVectors(f.from.look, f.to.look, k);
    camera.lookAt(look.current);
    if (f.t >= 1) {
      flight.current = null;
      if (controls) {
        controls.target.copy(f.to.look);
        controls.enabled = true;
        controls.update();
      }
    }
  });
  return null;
}
