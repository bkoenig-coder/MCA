import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/** Space for the fixed menu. Every page below the home page starts with it, so nothing hides behind the menu. */
export const PAGE_TOP = 'pt-[82px] sm:pt-[132px] short:pt-[88px] xl:pt-[160px]';

/** The site's buttons: gold for the main step, deep blue on white and cream, an outline on photos and dark ground. */
const BUTTON = 'inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-lg px-7 py-2 text-center text-[17px] font-semibold transition-colors';
export const BUTTON_GOLD = `btn-shimmer ${BUTTON} bg-brand-gold text-brand-ink hover:bg-[#F3C95F]`;
export const BUTTON_BLUE = `${BUTTON} bg-brand-indigo text-white hover:bg-brand-blue`;
export const BUTTON_OUTLINE = `${BUTTON} border-2 border-white/80 text-white hover:bg-white hover:text-brand-ink`;

/**
 * Cards beside each other. On phones they stand in one row to swipe through (the next card always peeks in from the edge),
 * on larger screens in a grid: add the columns with `className`, e.g. "sm:grid-cols-2 lg:grid-cols-3".
 */
export function SwipeRow({ children, className = '' }: { children: ReactNode[]; className?: string }) {
  return (
    <ul className={`hide-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-8 ${className}`}>
      {children.map((child, i) => (
        <li key={i} className="w-[80vw] max-w-[21rem] shrink-0 snap-start sm:w-auto sm:max-w-none">{child}</li>
      ))}
    </ul>
  );
}

/** Round buttons to choose a category or jump to a section. On phones they stand in one row to swipe, so they don't push the content down. */
export const PILLS = 'hide-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0';

/** Entries of a list with thin lines between them on phones; from tablets on, the grid in `className` takes over. */
export const PHONE_LIST = 'max-sm:divide-y max-sm:divide-brand-ink/15 max-sm:border-y max-sm:border-brand-ink/15 sm:grid';

/** "All news", "Learn more": a plain link with an arrow. */
export function MoreLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`group inline-flex min-h-11 shrink-0 items-center gap-2 text-[17px] font-semibold text-brand-blue transition-colors hover:text-brand-ink ${className}`}>
      {children} <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/** "Back to ..." at the top of a detail page. */
export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex min-h-11 items-center gap-2 mt-4 md:mt-10 mb-3 md:mb-8 text-base font-semibold text-brand-ink/80 hover:text-brand-blue transition-colors"
    >
      <ArrowLeft size={16} aria-hidden="true" className="group-hover:-translate-x-1 transition-transform" /> {children}
    </Link>
  );
}

const LEGAL_PAGES = [
  { to: '/governance', key: 'siteUi.about.govGovernance' },
  { to: '/imprint', key: 'siteUi.about.govImprint' },
  { to: '/privacy', key: 'siteUi.about.govPrivacy' },
  { to: '/terms', key: 'siteUi.pages.terms' },
];

/** On phones the row of links is wider than the screen: open it at the current page, with the one before it peeking in. */
const showCurrent = (link: HTMLAnchorElement | null) => {
  const row = link?.parentElement;
  if (link && row) row.scrollLeft = link.offsetLeft - row.offsetLeft - 60;
};

/** Small menu between the governance and legal pages. */
export function LegalNav() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  return (
    <nav aria-label={t('siteUi.pages.legalNav')} className={PILLS}>
      {LEGAL_PAGES.map((page) => {
        const current = pathname === page.to;
        return (
          <Link
            key={page.to}
            to={page.to}
            ref={current ? showCurrent : undefined}
            aria-current={current ? 'page' : undefined}
            className={`inline-flex min-h-11 shrink-0 items-center rounded-lg border px-4 text-base sm:px-5 font-semibold transition-colors ${
              current ? 'border-brand-gold bg-brand-gold text-brand-ink' : 'border-white/45 bg-brand-indigo/60 text-white hover:border-white hover:bg-brand-indigo'
            }`}
          >
            {t(page.key)}
          </Link>
        );
      })}
    </nav>
  );
}

/** Plain link cards side by side, for example "Other ways to get involved". On phones they are a short list. */
export function LinkCards({ items }: { items: { to: string; title: string; text: string; icon?: ReactNode }[] }) {
  return (
    <div className={`${PHONE_LIST} sm:gap-5 ${items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
      {items.map((item) => (
        <Link
          key={item.to + item.title}
          to={item.to}
          className="group grid grid-cols-[minmax(0,1fr)_auto] content-start items-center gap-x-5 py-4 sm:gap-x-3 sm:rounded-2xl sm:border sm:border-slate-200 sm:bg-white sm:p-6 sm:transition-all sm:duration-300 sm:hover:border-brand-blue/40 sm:hover:shadow-lg"
        >
          <span className="long-words min-w-0 font-serif text-2xl font-semibold leading-tight text-brand-ink group-hover:text-brand-blue transition-colors">{item.title}</span>
          <ArrowRight size={20} aria-hidden="true" className="max-sm:row-span-2 shrink-0 text-brand-blue group-hover:translate-x-1 transition-transform" />
          <span className="mt-1 text-base text-slate-700 leading-relaxed sm:col-span-2 sm:mt-2">{item.text}</span>
        </Link>
      ))}
    </div>
  );
}
