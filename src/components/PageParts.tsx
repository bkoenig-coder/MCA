import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';

/** Room for the menu bar on pages that don't begin with a photo from edge to edge. --strip is the line about the next event above the bar. */
export const PAGE_TOP = 'pt-[calc(5.75rem+var(--strip,0px))] lg:pt-[calc(7.75rem+var(--strip,0px))]';

/** Width of the page's content, with the same margins everywhere. */
export const WRAP = 'mx-auto w-full max-w-[90rem] px-[1.15rem] sm:px-8 lg:px-12';

/** Space above and below the parts of a page. */
export const PART = 'py-[3.75rem] md:py-[6.25rem]';

/** The site's buttons. They take the colours of the ground they stand on: black on white, white on black. */
const BUTTON = 'inline-flex min-h-[3.6rem] items-center justify-center gap-2.5 px-6 py-3 text-center text-lg font-bold leading-tight shadow-[inset_0_0_0_2px_var(--fg)] transition-colors disabled:opacity-50';
export const BUTTON_MAIN = `${BUTTON} bg-fg text-bg hover:bg-bg hover:text-fg`;
export const BUTTON_LINE = `${BUTTON} text-fg hover:bg-fg hover:text-bg`;

/** Links inside a text. */
export const TEXT_LINK = 'font-semibold underline decoration-2 underline-offset-4 hover:no-underline';

/** Fields of a form. */
export const FIELD = 'block min-h-[3.4rem] w-full border-2 border-fg bg-bg px-4 py-3 text-base text-fg placeholder:text-fg/60 focus:outline-3 focus:outline-offset-2 focus:outline-fg';
export const LABEL = 'mb-2 block font-semibold';
/** What went wrong in a form: a thick bar in front of the words makes it stand out without a colour. */
export const ALERT = 'border-l-8 border-fg bg-fg/10 px-4 py-3 font-semibold';

/** One part of a page on white or black ground. */
export function Part({ black, id, className, children }: { black?: boolean; id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn(black ? 'on-black' : 'on-white', PART, id && 'scroll-mt-16', className)}>
      <div className={WRAP}>{children}</div>
    </section>
  );
}

/** "All news", "Learn more": a plain link with an arrow. */
export function MoreLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={cn('group inline-flex min-h-11 shrink-0 items-center gap-2.5 text-lg font-bold underline-offset-[6px] hover:underline', className)}>
      {children} <ArrowRight size={21} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/** "Back to ..." at the top of a detail page. */
export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="group inline-flex min-h-11 items-center gap-2.5 font-semibold underline-offset-4 hover:underline">
      <ArrowLeft size={19} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" /> {children}
    </Link>
  );
}

/** Row of choices, for example the kinds of events. On phones they stand in one line to swipe, so they don't push the content down. */
export const TABS = 'hide-scrollbar -mx-[1.15rem] flex gap-x-7 overflow-x-auto px-[1.15rem] sm:mx-0 sm:flex-wrap sm:px-0';
export const tab = (current: boolean) =>
  cn('min-h-12 shrink-0 whitespace-nowrap border-b-4 py-2 text-lg font-semibold transition-colors', current ? 'border-fg' : 'border-transparent text-fg/70 hover:border-fg/40 hover:text-fg');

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
    <nav aria-label={t('siteUi.pages.legalNav')} className={TABS}>
      {LEGAL_PAGES.map((page) => {
        const current = pathname === page.to;
        return (
          <Link key={page.to} to={page.to} ref={current ? showCurrent : undefined} aria-current={current ? 'page' : undefined} className={cn(tab(current), 'inline-flex items-center')}>
            {t(page.key)}
          </Link>
        );
      })}
    </nav>
  );
}

/** While the content of a page is loading. */
export function Waiting({ className }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <div role="status" className={cn('flex justify-center py-28', className)}>
      <Loader2 size={46} aria-hidden="true" className="animate-spin" />
      <span className="sr-only">{t('common.loading')}</span>
    </div>
  );
}

/** Short texts beside each other, each below a thick line. For example the principles or the steps to membership. */
export const COLUMNS = 'grid gap-x-8 md:grid-cols-3 lg:gap-x-12';
export function Column({ title, text, number, icon }: { title: string; text: string; number?: number; icon?: ReactNode }) {
  return (
    <div className="border-t-2 border-fg pb-7 pt-5 md:pb-10 md:pt-6">
      {number !== undefined && <span aria-hidden="true" className="mb-3 block font-head text-[3.4rem] font-light leading-none md:mb-5 md:text-[5rem]">{number}</span>}
      {icon && <span aria-hidden="true" className="mb-3 block md:mb-5">{icon}</span>}
      <h3 className="long-words text-[1.6rem] leading-tight md:text-[1.9rem]">{title}</h3>
      <p className="mt-2 text-pretty text-fg/85">{text}</p>
    </div>
  );
}

/** Links as rows between thick lines: title, a short text and an arrow. For example "Other ways to get involved". */
export function LinkRows({ items, className }: { items: { to: string; title: string; text?: string }[]; className?: string }) {
  return (
    <div className={cn('border-b-2 border-fg', className)}>
      {items.map((item) => (
        <Link key={item.to + item.title} to={item.to} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 border-t-2 border-fg py-5 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] md:gap-x-10 md:py-6">
          <h3 className="long-words text-[1.6rem] leading-tight underline-offset-[6px] group-hover:underline md:text-[1.9rem]">{item.title}</h3>
          <ArrowRight size={28} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1.5 max-md:row-span-2 md:order-3" />
          {item.text && <p className="text-pretty text-fg/80 max-md:col-start-1">{item.text}</p>}
        </Link>
      ))}
    </div>
  );
}
