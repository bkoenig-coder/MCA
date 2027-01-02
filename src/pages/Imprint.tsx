import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import { LegalNav, PAGE_TOP } from '../components/PageParts';
import legalPages from '../locales/legalPages';
import { registerTranslations } from '../locales/register';

// The legal text is downloaded with this page, not with the whole site
registerTranslations(legalPages);

export default function Imprint() {
  const { t } = useTranslation();

  return (
    <div className={PAGE_TOP}>
      <PageHeader title={t('siteUi.about.govImprint')}>
        <LegalNav />
      </PageHeader>
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div>
            <div className="max-w-3xl space-y-10 text-lg leading-relaxed text-slate-800">
              <p className="text-lg text-brand-ink">
                {t('legalPages.imprint.intro')}
              </p>

              <div className="grid md:grid-cols-2 gap-12">
                <section>
                  <h2 className="text-xl mb-3">
                    {t('legalPages.imprint.operatorTitle')}
                  </h2>
                  <div className="space-y-2">
                    <p className="font-bold text-brand-ink">{t('legalPages.orgName')}</p>
                    <p>{t('legalPages.imprint.registry')}</p>
                    <p>{t('legalPages.imprint.nonprofit')}</p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl mb-3">
                    {t('legalPages.imprint.addressTitle')}
                  </h2>
                  <div className="space-y-2">
                    <p>{t('legalPages.imprint.address')}</p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl mb-3">
                    {t('legalPages.imprint.contactTitle')}
                  </h2>
                  <div className="space-y-2">
                    <p>{t('legalPages.imprint.phoneLabel')}: +4367761160389</p>
                    <p>{t('legalPages.emailLabel')}: info@mongoliancenter.org</p>
                    <p>{t('legalPages.imprint.webLabel')}: www.mongoliancenter.org</p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl mb-3">
                    {t('legalPages.imprint.authorityTitle')}
                  </h2>
                  <div className="space-y-2">
                    <p>{t('legalPages.imprint.authority1')}</p>
                    <p>{t('legalPages.imprint.authority2')}</p>
                  </div>
                </section>
              </div>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.imprint.liabilityContentTitle')}</h2>
                <p>
                  {t('legalPages.imprint.liabilityContent')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.imprint.liabilityLinksTitle')}</h2>
                <p>
                  {t('legalPages.imprint.liabilityLinks')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.imprint.copyrightTitle')}</h2>
                <p>
                  {t('legalPages.imprint.copyright')}
                </p>
              </section>

              <section className="pt-12 border-t border-brand-ink/10 text-sm italic">
                <p>{t('legalPages.imprint.disclosure')}</p>
                <p>{t('legalPages.imprint.mediaOwner')}</p>
                <p>{t('legalPages.imprint.purpose')}</p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
