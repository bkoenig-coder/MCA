import { MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn, plain } from '../lib/utils';
import { eventCategory, inLanguage } from '../lib/categories';
import { isPast, longDate, shortMonth, toDate } from '../lib/dates';
import PictureCard from './PictureCard';

/** Day and month in the corner of a picture, as on a calendar page. Past events also show the year. */
export function DateTile({ date, className }: { date: string; className?: string }) {
  const { t } = useTranslation();
  const d = toDate(date);
  if (!d) return null;
  return (
    <span className={cn('on-black absolute left-0 top-0 min-w-[5.4rem] px-4 pb-3.5 pt-3 text-center font-head', className)}>
      <span className="block text-[2.7rem] font-semibold leading-none">{d.getDate()}</span>
      <span className="mt-2 block text-lg leading-none">{shortMonth(d, t('common.locale'))}</span>
      {isPast(d) && <span className="mt-1.5 block text-sm leading-none">{d.getFullYear()}</span>}
    </span>
  );
}

/** One event as a card: picture, date, title and place. */
export default function EventCard({ event }: { event: any }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  return (
    <PictureCard
      bw
      to={`/events/${event.id}`}
      src={event.imageUrl}
      corner={<DateTile date={event.date} />}
      above={<><span className="sm:hidden">{longDate(event.date, t('common.locale'))}</span><span className="max-sm:hidden">{eventCategory(t, lang, event)}</span></>}
      title={plain(inLanguage(event, 'title', lang))}
    >
      <span className="flex items-start gap-2"><MapPin size={19} aria-hidden="true" className="mt-1 shrink-0" /> {inLanguage(event, 'location', lang) || t('events.vienna')}</span>
    </PictureCard>
  );
}
