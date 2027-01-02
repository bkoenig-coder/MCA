import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { plain } from '../lib/utils';
import { eventCategory, inLanguage } from '../lib/categories';
import { isPast, shortMonth, toDate } from '../lib/dates';
import Photo from './Photo';

/** Day and month on a small white tile, as on a calendar page. Past events also show the year. */
export function DateTile({ date }: { date: string }) {
  const { t } = useTranslation();
  const d = toDate(date);
  if (!d) return null;
  return (
    <span className="absolute left-4 top-4 rounded-lg bg-white px-4 py-2.5 text-center shadow-md">
      <span className="block font-serif text-3xl font-semibold leading-none text-brand-ink">{d.getDate()}</span>
      <span className="mt-1 block text-sm font-semibold leading-none text-brand-gold-deep">{shortMonth(d, t('common.locale'))}</span>
      {isPast(d) && <span className="mt-1 block text-sm leading-none text-slate-600">{d.getFullYear()}</span>}
    </span>
  );
}

/** One event as a card: picture, date, title and place. The whole card opens the event. */
export default function EventCard({ event }: { event: any }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const title = plain(inLanguage(event, 'title', lang));
  return (
    <Link
      to={`/events/${event.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white hover:border-brand-blue/40 hover:shadow-lg transition-all duration-300"
    >
      <span className="relative block aspect-[3/2] overflow-hidden sm:aspect-[4/3]">
        <Photo src={event.imageUrl} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <DateTile date={event.date} />
      </span>
      <span className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="text-[15px] font-semibold text-brand-gold-deep">{eventCategory(t, lang, event)}</span>
        <span className="mt-1.5 line-clamp-3 font-serif sm:line-clamp-none text-[1.45rem] font-semibold leading-[1.18] md:text-[1.7rem] text-brand-ink group-hover:text-brand-blue transition-colors">{title}</span>
        <span className="mt-3 space-y-1 text-slate-700 sm:mt-4 sm:space-y-1.5">
          <span className="flex items-start gap-2.5">
            <MapPin size={17} aria-hidden="true" className="mt-1 shrink-0 text-brand-gold-deep" /> {inLanguage(event, 'location', lang) || t('events.vienna')}
          </span>
          {event.time && (
            <span className="flex items-start gap-2.5">
              <Clock size={17} aria-hidden="true" className="mt-1 shrink-0 text-brand-gold-deep" /> {event.time}
            </span>
          )}
        </span>
        {!isPast(event.date) && typeof event.price === 'number' && (
          <span className="mt-auto pt-4 font-semibold text-brand-ink">{event.price === 0 ? t('membershipPage.tiers.free') : `€${(event.price / 100).toFixed(2)}`}</span>
        )}
      </span>
    </Link>
  );
}
