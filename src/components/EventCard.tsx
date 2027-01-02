import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { plain } from '../lib/utils';
import { eventCategory, inLanguage } from '../lib/categories';
import { isPast, longDate, shortMonth, toDate } from '../lib/dates';
import Photo from './Photo';

/** Day and month on a small white tile, as on a calendar page. Past events also show the year. */
export function DateTile({ date, className = '' }: { date: string; className?: string }) {
  const { t } = useTranslation();
  const d = toDate(date);
  if (!d) return null;
  return (
    <span className={`absolute left-4 top-4 rounded-lg bg-white px-4 py-2.5 text-center shadow-md ${className}`}>
      <span className="block font-serif text-3xl font-semibold leading-none text-brand-ink">{d.getDate()}</span>
      <span className="mt-1 block text-sm font-semibold leading-none text-brand-gold-deep">{shortMonth(d, t('common.locale'))}</span>
      {isPast(d) && <span className="mt-1 block text-sm leading-none text-slate-600">{d.getFullYear()}</span>}
    </span>
  );
}

/**
 * One event as a card: picture, date, title and place. The whole card opens the event.
 * With `row` it is a short row with a small picture on phones, for longer lists.
 */
export default function EventCard({ event, row }: { event: any; row?: boolean }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const title = plain(inLanguage(event, 'title', lang));
  return (
    <Link
      to={`/events/${event.id}`}
      className={`group h-full ${
        row ? 'max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_6.25rem] max-sm:items-start max-sm:gap-4 max-sm:py-4 sm:flex sm:flex-col sm:overflow-hidden sm:rounded-xl sm:border' : 'flex flex-col overflow-hidden rounded-xl border'
      } border-slate-200 bg-white hover:border-brand-blue/40 sm:hover:shadow-lg transition-all duration-300`}
    >
      <span className={`relative block overflow-hidden sm:aspect-[4/3] ${row ? 'max-sm:order-2 max-sm:aspect-square max-sm:rounded-lg' : 'aspect-[3/2]'}`}>
        <Photo src={event.imageUrl} sizes={`(max-width: 639px) ${row ? '100px' : '60vw'}, (max-width: 1023px) 50vw, 400px`} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <DateTile date={event.date} className={row ? 'max-sm:hidden' : ''} />
      </span>
      <span className={`flex min-w-0 flex-1 flex-col ${row ? 'sm:p-6' : 'p-5 sm:p-6'}`}>
        {row && <span className="text-[15px] text-slate-600 sm:hidden">{longDate(event.date, t('common.locale'))}</span>}
        <span className={`text-[15px] font-semibold text-brand-gold-deep ${row ? 'max-sm:hidden' : ''}`}>{eventCategory(t, lang, event)}</span>
        <span className={`long-words line-clamp-3 font-serif font-semibold text-brand-ink group-hover:text-brand-blue transition-colors sm:mt-1.5 sm:line-clamp-none sm:text-[1.45rem] sm:leading-[1.18] md:text-[1.7rem] ${row ? 'mt-1 text-[1.25rem] leading-[1.2]' : 'mt-1.5 text-[1.45rem] leading-[1.18]'}`}>{title}</span>
        <span className={`space-y-1 text-slate-700 sm:mt-4 sm:block sm:space-y-1.5 ${row ? 'hidden' : 'mt-3'}`}>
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
