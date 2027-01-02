import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Maximize2 } from 'lucide-react';
import LazyMount from './LazyMount';
import KeepGoing from './KeepGoing';

// The 3D code is large, so it is not part of the first download
const DioramaCanvas = lazy(() => import('./diorama/DioramaCanvas'));

/**
 * The 3D tour inside a page: a still picture first, the heavy 3D part loads once the visitor scrolls to it.
 * On phones the texts stand below the scene, on larger screens they lie over it.
 */
export default function TourBox({ className = '' }: { className?: string }) {
  return (
    <div className={`relative min-h-[46.5rem] overflow-hidden bg-brand-indigo sm:min-h-0 sm:h-[560px] sm:bg-[#b4b99a] lg:h-[660px] ${className}`}>
      <picture>
        <source media="(min-width: 640px)" srcSet="/media/tour-poster-wide.webp" />
        <img src="/media/tour-poster-phone.webp" alt="" loading="lazy" className="absolute inset-x-0 top-0 h-[26rem] w-full object-cover sm:h-full" />
      </picture>
      <LazyMount className="sm:absolute sm:inset-0" rootMargin="0px">
        <KeepGoing>
          <Suspense fallback={null}>
            <DioramaCanvas overPicture />
          </Suspense>
        </KeepGoing>
      </LazyMount>
    </div>
  );
}

/** Opens the tour on a page of its own, over the whole screen. */
export function FullTourLink({ className = '' }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <Link to="/diorama" className={`inline-flex min-h-11 shrink-0 items-center gap-2 self-start text-[17px] font-semibold text-brand-blue transition-colors hover:text-brand-ink md:self-auto ${className}`}>
      <Maximize2 size={17} aria-hidden="true" /> {t('siteUi.home.tour3d.full')}
    </Link>
  );
}
