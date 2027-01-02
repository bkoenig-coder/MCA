import { RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTranslation } from 'react-i18next';
import * as THREE from 'three';
import { STOPS, StopId } from './world';

const v = new THREE.Vector3();

/** Runs inside the scene and keeps every name sign above its island, always fully on the screen. */
export function SignTracker({ box }: { box: RefObject<HTMLDivElement | null> }) {
  const { camera, size } = useThree();
  useFrame(() => {
    if (!box.current || box.current.hidden) return;
    Array.from(box.current.children).forEach((el, i) => {
      const { pos, sign } = STOPS[i];
      v.set(pos[0], pos[1] + sign, pos[2]).project(camera);
      const node = el as HTMLElement;
      const w = node.offsetWidth / 2 + 6;
      const x = ((v.x + 1) / 2) * size.width;
      const y = ((1 - v.y) / 2) * size.height;
      // far outside the picture (after zooming in) the sign goes away instead of sticking to the edge
      const off = v.z > 1 || x < -60 || x > size.width + 60 || y < 20 || y > size.height + 40;
      node.style.visibility = off ? 'hidden' : 'visible';
      node.style.transform = `translate(${Math.min(size.width - w, Math.max(w, x)).toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
    });
  });
  return null;
}

/** The name signs themselves: real buttons, so they also work with a finger or the keyboard. Phones show the number only, the names stand in a list. */
export function Signs({ box, hidden, onSelect }: { box: RefObject<HTMLDivElement | null>; hidden: boolean; onSelect: (id: StopId) => void }) {
  const { t } = useTranslation();
  return (
    <div ref={box} hidden={hidden} className="absolute inset-0 overflow-hidden pointer-events-none">
      {STOPS.map(({ id }, i) => (
        <button
          key={id}
          type="button"
          onClick={() => onSelect(id)}
          style={{ visibility: 'hidden' }}
          aria-label={`${i + 1}. ${t(`diorama.${id}.label`)}`}
          className="group absolute left-0 top-0 flex flex-col items-center pointer-events-auto cursor-pointer select-none outline-none max-sm:px-2 max-sm:pt-1.5"
        >
          <span className="on-white flex items-center transition-colors group-hover:bg-black group-hover:text-white group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-white">
            <span className="on-black grid h-8 w-8 shrink-0 place-items-center text-base font-bold tabular-nums shadow-[inset_0_0_0_2px_#fff] sm:h-9 sm:w-8">{i + 1}</span>
            <span className="hidden whitespace-nowrap px-3 text-left text-base font-bold leading-tight sm:inline">{t(`diorama.${id}.label`)}</span>
          </span>
          <span className="h-2.5 w-0.5 bg-white sm:h-4" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
