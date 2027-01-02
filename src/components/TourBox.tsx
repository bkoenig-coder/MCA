import { lazy, Suspense, useState } from 'react';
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
 */
export default function TourBox({ id, title, text }: { id?: string; title: string; text: string }) {
  const { t } = useTranslation();
  const [focus, setFocus] = useState<StopId | null>(null);
  return (
    <section id={id} className="on-black relative scroll-mt-16 overflow-hidden lg:h-[50rem]">
      <div className="relative h-[29.4rem] sm:h-[38rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[82%]">
        <picture>
          <source media="(min-width: 640px)" srcSet="/media/photos/tour-wide.webp?v=2" />
          <img src="/media/photos/tour-tall.webp?v=2" alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
        <LazyMount className="absolute inset-0" rootMargin="0px">
          <KeepGoing>
            <Suspense fallback={null}>
              <DioramaCanvas focus={focus} onFocus={setFocus} />
            </Suspense>
          </KeepGoing>
        </LazyMount>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[29.5rem] bg-[linear-gradient(#0000_74%,#000)] sm:h-[38.1rem] lg:h-full lg:bg-[linear-gradient(90deg,#000_18%,#000b_32%,#0000_56%),linear-gradient(#0000_72%,#0009)]" />
      <div className={cn(WRAP, 'pointer-events-none relative pb-12 pt-5 lg:flex lg:h-full lg:flex-col lg:justify-end lg:pb-16')}>
        <TourGuide
          focus={focus}
          onFocus={setFocus}
          className="min-h-[29rem] sm:min-h-[22rem] lg:min-h-0 lg:max-w-[33rem]"
          more={<Link to="/diorama" className={BUTTON_LINE}><Maximize2 size={19} aria-hidden="true" /> {t('siteUi.home.tour3d.full')}</Link>}
        >
          <h2 className="title-2 max-w-[9em] text-balance max-sm:long-words">{title}</h2>
          <p className="mt-4 max-w-[30em] text-pretty lg:mt-6">{text}</p>
        </TourGuide>
      </div>
    </section>
  );
}
