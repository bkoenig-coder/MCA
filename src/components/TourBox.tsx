import { lazy, Suspense, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Maximize2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { TourGuide } from './diorama/TourGuide';
import type { StopId } from './diorama/world';
import KeepGoing from './KeepGoing';
import LazyMount from './LazyMount';
import { BUTTON_LINE, WRAP } from './PageParts';

// The 3D code is large, so it is not part of the first download
const DioramaCanvas = lazy(() => import('./diorama/DioramaCanvas'));

/**
 * The 3D tour as a part of a page: a still picture first, the heavy 3D part loads once the visitor scrolls to it.
 * On large screens the words lie in the dark on the left of the scene, on phones and tablets they stand below it.
 * On phones scene and words share one screen (--scene is the height of the scene), and choosing an island brings both into view.
 */
export default function TourBox({ id, title, text }: { id?: string; title: string; text: string }) {
  const { t } = useTranslation();
  const [focus, setFocus] = useState<StopId | null>(null);
  const box = useRef<HTMLElement>(null);
  const choose = (next: StopId | null) => {
    setFocus(next);
    if (window.matchMedia('(min-width: 1024px)').matches) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.current?.scrollIntoView({ block: 'start', behavior: calm ? 'instant' : 'smooth' });
  };
  return (
    <section
      ref={box}
      id={id}
      data-no-help
      className="on-black relative scroll-mt-16 overflow-hidden [--scene:clamp(16rem,calc(100svh-26rem),29.4rem)] max-sm:min-h-[calc(100svh-4rem)] sm:[--scene:38rem] lg:h-[50rem]"
    >
      <div className="relative h-(--scene) lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[82%]">
        <picture>
          <source media="(min-width: 640px)" srcSet="/media/photos/tour-wide.webp?v=2" />
          <img src="/media/photos/tour-tall.webp?v=3" alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
        <LazyMount className="absolute inset-0" rootMargin="0px">
          <KeepGoing>
            <Suspense fallback={null}>
              <DioramaCanvas focus={focus} onFocus={choose} />
            </Suspense>
          </KeepGoing>
        </LazyMount>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[calc(var(--scene)+1px)] bg-[linear-gradient(#0000_74%,#000)] lg:h-full lg:bg-[linear-gradient(90deg,#000_18%,#000b_32%,#0000_56%),linear-gradient(#0000_72%,#0009)]" />
      <div className={cn(WRAP, 'pointer-events-none relative pb-6 pt-4 sm:pb-12 sm:pt-5 lg:flex lg:h-full lg:flex-col lg:justify-end lg:pb-16')}>
        <TourGuide
          focus={focus}
          onFocus={choose}
          className="sm:min-h-[22rem] lg:min-h-0 lg:max-w-[33rem]"
          more={<Link to="/diorama" aria-label={t('siteUi.home.tour3d.full')} className={cn(BUTTON_LINE, 'max-sm:px-[1.2rem]')}><Maximize2 size={19} aria-hidden="true" /> <span className="max-sm:hidden">{t('siteUi.home.tour3d.full')}</span></Link>}
        >
          <h2 className="title-2 text-balance max-sm:long-words max-sm:text-[clamp(1.9rem,8.9vw,2.4rem)] sm:max-w-[9em]">{title}</h2>
          <p className="mt-2 max-w-[30em] sm:mt-4 text-pretty lg:mt-6">{text}</p>
        </TourGuide>
      </div>
    </section>
  );
}
