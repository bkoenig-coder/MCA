import { useEffect, useRef, useState } from 'react';
import { Loader } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import DioramaStage from './DioramaStage';
import { MoodPicker } from './MoodPicker';
import { can3d } from './TourGuide';
import type { Mood } from './atmosphere/moods';
import type { StopId } from './world';

/** Is the screen so narrow that the words stand below the scene? */
function useWordsBelow() {
  const [below, setBelow] = useState(() => window.matchMedia('(max-width: 1023px)').matches);
  useEffect(() => {
    const q = window.matchMedia('(max-width: 1023px)');
    const onChange = () => setBelow(q.matches);
    q.addEventListener('change', onChange);
    return () => q.removeEventListener('change', onChange);
  }, []);
  return below;
}

/**
 * The moving scene of the 3D tour with its time of day. It fills the box around it and fades in over whatever lies
 * there, for example a still picture. `full` is the page of its own; without it, the tour is a part of another page.
 * Kept in its own file so the heavy 3D code loads only when needed.
 */
export default function DioramaCanvas({ focus, onFocus, full = false }: { focus: StopId | null; onFocus: (id: StopId | null) => void; full?: boolean }) {
  const { t } = useTranslation();
  const [mood, setMood] = useState<Mood>('day');
  const [ready, setReady] = useState(false);
  const [supported] = useState(can3d);
  const [seen, setSeen] = useState(true);
  const below = useWordsBelow() && !full;
  const box = useRef<HTMLDivElement>(null);

  // the page of its own is often opened from the site menu: let the menu roll up before the heavy drawing starts
  const [started, setStarted] = useState(!full);
  useEffect(() => {
    if (started) return;
    const timer = setTimeout(() => setStarted(true), 600);
    return () => clearTimeout(timer);
  }, [started]);

  // rest while the scene is scrolled away: saves battery and keeps the page smooth
  useEffect(() => {
    if (!box.current || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: '80px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  // without 3D the still picture stays; the texts of the five islands work all the same
  if (!supported) return <p className="absolute left-4 right-4 top-4 bg-black p-4 text-white sm:left-auto sm:max-w-sm">{t('siteUi.diorama.no3d')}</p>;

  return (
    <div ref={box} className="absolute inset-0">
      <div className={cn('absolute inset-0 transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')}>
        {started && <DioramaStage mood={mood} focus={focus} onFocus={onFocus} onReady={() => setReady(true)} embedded={!full} clear={below} paused={ready && !seen} />}
      </div>
      {ready ? (
        <MoodPicker mood={mood} onChange={setMood} className="absolute right-3 top-3 z-10 sm:right-8 sm:top-8 lg:right-12" />
      ) : (
        <p role="status" className="absolute right-3 top-3 inline-flex min-h-12 items-center gap-3 bg-black px-4 font-semibold text-white sm:right-8 sm:top-8 lg:right-12">
          <Loader size={19} className="animate-spin" aria-hidden="true" /> {t('diorama.loading')}
        </p>
      )}
    </div>
  );
}
