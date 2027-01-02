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
          <span className="flex items-center gap-2 rounded-full bg-brand-paper/95 border border-brand-gold/70 p-[3px] sm:pl-1 sm:pr-3 sm:py-1 shadow-lg transition-colors group-hover:bg-white group-focus-visible:ring-2 group-focus-visible:ring-brand-blue">
            <span className="grid place-items-center shrink-0 w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-brand-ink text-white text-sm sm:text-xs font-bold tabular-nums">{i + 1}</span>
            <span className="hidden sm:inline text-brand-ink text-sm font-semibold leading-tight text-left whitespace-nowrap">{t(`diorama.${id}.label`)}</span>
          </span>
          <span className="w-px h-2.5 sm:h-4 bg-white/80" aria-hidden="true" />
          <span className="w-1.5 h-1.5 rounded-full bg-white shadow" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
