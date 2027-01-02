import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import { BUTTON_GOLD, LinkCards, PAGE_TOP } from '../components/PageParts';
import SectionHeading from '../components/heritage/SectionHeading';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className={`bg-white ${PAGE_TOP}`}>
      <PageHeader photo="altai" align="center" tag="404" title={t('pagesMisc.notFound.titleStart')} italic={t('pagesMisc.notFound.titleItalic')} subtitle={t('pagesMisc.notFound.desc')}>
        <Link
          to="/"
          className={`${BUTTON_GOLD} group w-full sm:w-auto`}
        >
          <ArrowLeft size={16} aria-hidden="true" className="group-hover:-translate-x-1 transition-transform" />
          {t('siteUi.pages.home')}
        </Link>
      </PageHeader>

      <section className="py-10 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={t('siteUi.pages.maybe')} className="mb-5 md:mb-10" />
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
