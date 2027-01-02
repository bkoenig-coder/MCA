import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import { BUTTON_MAIN, LinkRows, Part } from '../components/PageParts';
import SectionHeading from '../components/SectionHeading';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <>
      <PageHeader photo="migration" focus="66% 78%" tag="404" title={`${t('pagesMisc.notFound.titleStart')} ${t('pagesMisc.notFound.titleItalic')}`} subtitle={t('pagesMisc.notFound.desc')}>
        <Link to="/" className={BUTTON_MAIN}>{t('siteUi.pages.home')}</Link>
      </PageHeader>

      <Part>
        <SectionHeading title={t('siteUi.pages.maybe')} className="mb-7 md:mb-12" />
        <LinkRows
          items={[
            { to: '/events', title: t('nav.events'), text: t('siteUi.pages.eventsText') },
            { to: '/news', title: t('nav.news'), text: t('siteUi.pages.newsText') },
            { to: '/heritage', title: t('nav.heritage'), text: t('siteUi.pages.heritageText') },
            { to: '/contact', title: t('nav.contact'), text: t('siteUi.pages.contactText') },
          ]}
        />
      </Part>
    </>
  );
}
