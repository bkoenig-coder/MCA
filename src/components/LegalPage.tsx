import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { PhotoId } from '../data/photos';
import legalPages from '../locales/legalPages';
import { registerTranslations } from '../locales/register';
import PageHeader from './PageHeader';
import { LegalNav, Part, TEXT_LINK } from './PageParts';

// The legal text is downloaded with these pages, not with the whole site
registerTranslations(legalPages);

type Key = 'governance' | 'imprint' | 'privacy' | 'terms';

/** Governance, imprint, privacy and terms: a photo with the menu between the four pages, a large first paragraph, then the points. */
export default function LegalPage({ name, photo = 'altai', children }: { name: Key; photo?: PhotoId; children: ReactNode }) {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader photo={photo} tag={t('legalPages.eyebrow')} title={`${t(`legalPages.${name}.title`)} ${t(`legalPages.${name}.titleAccent`)}`.trim()}>
        <LegalNav />
      </PageHeader>
      <Part>
        <p className="max-w-[42em] text-pretty text-lg leading-relaxed md:text-[1.75rem] md:leading-[1.5]">{t(`legalPages.${name}.intro`)}</p>
        <div className="mt-10 md:mt-20">{children}</div>
      </Part>
    </>
  );
}

/** One point: its title on the left, its text on the right. On phones one below the other. */
export function Point({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-14 gap-y-3 border-t-2 border-fg py-7 last:border-b-2 md:py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <h2 className="long-words text-[1.7rem] leading-[1.18] md:text-[2.2rem]">{title}</h2>
      <div className="space-y-4 leading-[1.65] [overflow-wrap:anywhere]">{children}</div>
    </section>
  );
}

export function MailLink() {
  return <a href="mailto:info@mongoliancenter.org" className={TEXT_LINK}>info@mongoliancenter.org</a>;
}

/** Name and e-mail address of the association, at the end of a page. */
export function Inquiries({ title, children }: { title: string; children?: ReactNode }) {
  const { t } = useTranslation();
  return (
    <Point title={title}>
      <p className="font-semibold">{t('legalPages.orgName')}</p>
      <p>{t('legalPages.emailLabel')}: <MailLink /></p>
      {children}
    </Point>
  );
}
