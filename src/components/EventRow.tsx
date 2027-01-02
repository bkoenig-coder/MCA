import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { plain } from '../lib/utils';
import { inLanguage } from '../lib/categories';
import { isPast, shortMonth, toDate } from '../lib/dates';
import Photo from './Photo';

/** One event as a line in a programme: date, title, place, and a small picture. The whole line opens the event. */
export default function EventRow({ event }: { event: any }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const d = toDate(event.date);
  const place = [event.time, inLanguage(event, 'location', lang) || t('events.vienna')].filter(Boolean).join(', ');
  return (
    <li className="border-b border-slate-300">
      <Link to={`/events/${event.id}`} className="group grid grid-cols-[4.25rem_1fr] items-start gap-x-4 py-5 sm:grid-cols-[6rem_1fr_9rem] sm:gap-x-8 md:py-6">
        <span className="text-brand-ink">
          {d && (
            <>
              <span className="block text-3xl leading-none font-bold sm:text-4xl">{d.getDate()}</span>
              <span className="mt-1.5 block text-sm leading-snug sm:text-base">
                {shortMonth(d, t('common.locale'))}{isPast(d) && ` ${d.getFullYear()}`}
              </span>
            </>
          )}
        </span>
        <span>
          <span className="block text-lg leading-snug font-semibold text-brand-ink group-hover:text-brand-blue group-hover:underline underline-offset-4 md:text-xl">{plain(inLanguage(event, 'title', lang))}</span>
          <span className="mt-1.5 block leading-relaxed text-slate-700">{place}</span>
        </span>
        <span className="hidden aspect-[3/2] overflow-hidden sm:block">
          <Photo src={event.imageUrl} alt="" className="h-full w-full object-cover" />
        </span>
      </Link>
    </li>
  );
}
