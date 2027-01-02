import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

/** Space for the fixed menu. Every page starts with it, so nothing hides behind the menu. */
export const PAGE_TOP = 'pt-[82px] sm:pt-[126px]';

/** The two buttons of the site. */
export const BUTTON = 'inline-flex min-h-12 items-center justify-center gap-2 rounded bg-brand-blue px-6 py-2.5 text-center font-semibold text-white hover:bg-brand-indigo transition-colors';
export const BUTTON_PLAIN = 'inline-flex min-h-12 items-center justify-center gap-2 rounded border border-brand-blue bg-white px-6 py-2.5 text-center font-semibold text-brand-blue hover:bg-brand-mist transition-colors';
/** A link in running text or under a section. */
export const TEXT_LINK = 'font-semibold text-brand-blue underline decoration-1 underline-offset-4 hover:decoration-2';

/** "Back to ..." at the top of a detail page. */
export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className={`mt-6 mb-6 inline-flex min-h-11 items-center md:mt-10 md:mb-8 ${TEXT_LINK}`}>
      {children}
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
    <nav aria-label={t('siteUi.pages.legalNav')} className="flex flex-wrap gap-x-6">
      {LEGAL_PAGES.map((page) => {
        const current = pathname === page.to;
        return (
          <Link
            key={page.to}
            to={page.to}
            aria-current={current ? 'page' : undefined}
            className={`inline-flex min-h-11 items-center font-semibold ${current ? 'text-brand-ink' : 'text-brand-blue underline decoration-1 underline-offset-4 hover:decoration-2'}`}
          >
            {t(page.key)}
          </Link>
        );
      })}
    </nav>
  );
}

/** A ruled list of links with one line of explanation each. */
export function LinkList({ items }: { items: { to: string; title: string; text?: string }[] }) {
  return (
    <ul className="border-t border-slate-300">
      {items.map((item) => (
        <li key={item.to + item.title} className="border-b border-slate-300">
          <Link to={item.to} className="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-12">
            <span className="text-lg font-semibold text-brand-blue underline decoration-1 underline-offset-4 group-hover:decoration-2 md:col-span-4">{item.title}</span>
            {item.text && <span className="leading-relaxed text-slate-700 md:col-span-8">{item.text}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Ruled list of short explanations: a term on the left, its text on the right. */
export function TextList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <dl className="border-t border-slate-300">
      {items.map((item) => (
        <div key={item.title} className="grid gap-x-8 gap-y-1 border-b border-slate-300 py-5 md:grid-cols-12">
          <dt className="text-lg font-semibold text-brand-ink md:col-span-4">{item.title}</dt>
          <dd className="leading-relaxed text-slate-700 md:col-span-8">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
