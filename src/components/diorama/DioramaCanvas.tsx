import { useEffect, useRef, useState } from 'react';
import { Loader } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import DioramaStage from './DioramaStage';
import { MoodPicker } from './MoodPicker';
import { can3d, TourAsText, TourGuide } from './TourGuide';
import { Mood } from './atmosphere/moods';
import type { StopId } from './world';

/**
 * The complete 3D tour: scene, time of day and texts. `full` is the page of its own; without it, the tour
 * sits inside another page (Home, Heritage); `overPicture` means that a still picture of the scene lies behind it
 * until the 3D is ready. Kept in its own file so the heavy 3D code loads only when needed.
 */
export default function DioramaCanvas({ full = false, overPicture = false }: { full?: boolean; overPicture?: boolean }) {
  const { t } = useTranslation();
  const [mood, setMood] = useState<Mood>('sunset');
  const [focus, setFocus] = useState<StopId | null>(null);
  const [ready, setReady] = useState(false);
  const [supported] = useState(can3d);
  const [seen, setSeen] = useState(true);
  const box = useRef<HTMLDivElement>(null);

  // rest while the scene is scrolled away: saves battery and keeps the page smooth
  useEffect(() => {
    if (!box.current || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: '80px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  if (!supported) return <div className={full ? 'h-full pt-[78px] sm:pt-[126px] xl:pt-[152px]' : 'h-full'}><TourAsText /></div>;

  return (
    // the page of its own starts right below the site menu
    <div ref={box} className={`absolute inset-x-0 bottom-0 ${overPicture ? '' : 'bg-[#2a2350]'} ${full ? 'top-[78px] sm:top-[126px] xl:top-[152px]' : 'top-0'}`}>
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
        <DioramaStage mood={mood} focus={focus} onFocus={setFocus} onReady={() => setReady(true)} embedded={!full} paused={ready && !seen} />
      </div>
      {ready ? (
        <>
          <TourGuide focus={focus} onFocus={setFocus} full={full} />
          <MoodPicker mood={mood} onChange={setMood} className={`absolute z-10 top-3 right-3 sm:top-4 sm:right-4 ${full ? 'lg:right-6' : ''}`} />
        </>
      ) : overPicture ? (
        <p className="absolute left-3 bottom-3 sm:left-5 sm:bottom-5 inline-flex items-center gap-2.5 min-h-12 px-5 rounded-full bg-slate-950/70 text-white text-sm" role="status">
          <Loader size={17} className="text-brand-gold animate-spin" aria-hidden="true" /> {t('diorama.loading')}
        </p>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white" role="status">
          <Loader className="w-10 h-10 text-brand-gold animate-spin" aria-hidden="true" />
          <p className="text-base">{t('diorama.loading')}</p>
        </div>
      )}
    </div>
  );
}
