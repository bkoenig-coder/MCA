import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/** Space for the fixed menu. Every page below the home page starts with it, so nothing hides behind the menu. */
export const PAGE_TOP = 'pt-[78px] sm:pt-[126px] xl:pt-[152px]';

/** "Back to ..." at the top of a detail page. */
export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex min-h-11 items-center gap-2 mt-6 md:mt-10 mb-6 md:mb-8 text-sm font-semibold text-brand-ink/75 hover:text-brand-blue transition-colors"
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

/** Small menu between the governance and legal pages. */
export function LegalNav() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  return (
    <nav aria-label={t('siteUi.pages.legalNav')} className="flex flex-wrap gap-2">
      {LEGAL_PAGES.map((page) => {
        const current = pathname === page.to;
        return (
          <Link
            key={page.to}
            to={page.to}
            aria-current={current ? 'page' : undefined}
            className={`inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-semibold transition-colors ${
              current ? 'border-brand-ink bg-brand-ink text-white' : 'border-brand-ink/20 bg-white/70 text-brand-ink/80 hover:border-brand-blue hover:text-brand-blue'
            }`}
          >
            {t(page.key)}
          </Link>
        );
      })}
    </nav>
  );
}

/** A row of plain link cards, for example "Other ways to get involved". */
export function LinkCards({ items }: { items: { to: string; title: string; text: string; icon?: ReactNode }[] }) {
  return (
    <div className={`grid gap-5 ${items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
      {items.map((item) => (
        <Link
          key={item.to + item.title}
          to={item.to}
          className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 hover:border-brand-blue/40 hover:shadow-lg transition-all duration-300"
        >
          {item.icon && <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">{item.icon}</span>}
          <span className="flex items-center justify-between gap-3 font-serif text-xl text-brand-ink group-hover:text-brand-blue transition-colors">
            {item.title}
            <ArrowRight size={16} aria-hidden="true" className="shrink-0 group-hover:translate-x-1 transition-transform" />
          </span>
          <span className="mt-2 text-sm md:text-base text-slate-600 leading-relaxed">{item.text}</span>
        </Link>
      ))}
    </div>
  );
}
