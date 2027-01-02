import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import { BUTTON, LinkList, PAGE_TOP } from '../components/PageParts';

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <div className={`bg-white ${PAGE_TOP}`}>
      <PageHeader title={t('siteUi.plain.notFound')} subtitle={t('siteUi.plain.notFoundText')}>
        <Link to="/" className={BUTTON}>{t('siteUi.pages.home')}</Link>
      </PageHeader>
      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16 lg:px-8">
        <h2 className="mb-7 text-2xl">{t('siteUi.pages.maybe')}</h2>
        <LinkList
          items={[
            { to: '/events', title: t('nav.events'), text: t('siteUi.pages.eventsText') },
            { to: '/news', title: t('nav.news'), text: t('siteUi.pages.newsText') },
            { to: '/heritage', title: t('nav.heritage'), text: t('siteUi.pages.heritageText') },
            { to: '/contact', title: t('nav.contact'), text: t('siteUi.pages.contactText') },
          ]}
        />
      </section>
    </div>
  );
}
