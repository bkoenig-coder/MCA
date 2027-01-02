import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import { LinkCards, PAGE_TOP } from '../components/PageParts';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className={`bg-white ${PAGE_TOP}`}>
      <PageHeader photo="altai" align="center" tag="404" title={t('pagesMisc.notFound.titleStart')} italic={t('pagesMisc.notFound.titleItalic')} subtitle={t('pagesMisc.notFound.desc')}>
        <Link
          to="/"
          className="group inline-flex min-h-12 items-center gap-3 rounded-lg bg-brand-gold px-8 font-semibold text-brand-ink hover:bg-white transition-colors"
        >
          <ArrowLeft size={16} aria-hidden="true" className="group-hover:-translate-x-1 transition-transform" />
          {t('siteUi.pages.home')}
        </Link>
      </PageHeader>

      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="mb-8 font-serif text-2xl md:text-3xl text-brand-ink">{t('siteUi.pages.maybe')}</h2>
          <LinkCards
            items={[
              { to: '/events', title: t('nav.events'), text: t('siteUi.pages.eventsText') },
              { to: '/news', title: t('nav.news'), text: t('siteUi.pages.newsText') },
              { to: '/heritage', title: t('nav.heritage'), text: t('siteUi.pages.heritageText') },
              { to: '/contact', title: t('nav.contact'), text: t('siteUi.pages.contactText') },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
