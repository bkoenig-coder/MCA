import { Moon, Sun, Sunrise, Sunset } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import { MOOD_LIST, type Mood } from './atmosphere/moods';

const ICONS = { dawn: Sunrise, day: Sun, sunset: Sunset, night: Moon };

/** Time-of-day switch shown on top of the 3D scene. */
export function MoodPicker({ mood, onChange, className = '' }: { mood: Mood; onChange: (m: Mood) => void; className?: string }) {
  const { t } = useTranslation();
  return (
    <div className={cn('on-black flex', className)} role="radiogroup" aria-label={t('siteUi.diorama.timeOfDay')}>
      {MOOD_LIST.map((m) => {
        const Icon = ICONS[m];
        const active = m === mood;
        return (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(m)}
            aria-label={t(`siteUi.diorama.mood.${m}`)}
            title={t(`siteUi.diorama.mood.${m}`)}
            className={cn('flex h-12 min-w-12 items-center justify-center gap-2 px-3 text-base font-semibold', active ? 'bg-fg text-bg shadow-[inset_0_0_0_2px_#000]' : 'hover:bg-fg/20')}
          >
            <Icon size={19} aria-hidden="true" />
            <span className="hidden xl:inline">{t(`siteUi.diorama.mood.${m}`)}</span>
          </button>
        );
      })}
    </div>
  );
}
