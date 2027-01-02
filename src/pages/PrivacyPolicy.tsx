import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import { LegalNav, PAGE_TOP } from '../components/PageParts';
import legalPages from '../locales/legalPages';
import { registerTranslations } from '../locales/register';

// The legal text is downloaded with this page, not with the whole site
registerTranslations(legalPages);

export default function PrivacyPolicy() {
  const { t } = useTranslation();

  return (
    <div className={PAGE_TOP}>
      <PageHeader title={t('footer.privacy')}>
        <LegalNav />
      </PageHeader>
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div>
            <div className="max-w-3xl space-y-9 text-lg leading-relaxed text-slate-800">
              <p className="text-lg text-brand-ink">
                {t('legalPages.privacy.intro')}
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl text-brand-ink mb-2">{t('legalPages.privacy.securityTitle')}</h3>
                  <p>{t('legalPages.privacy.securityText')}</p>
                </div>
                <div>
                  <h3 className="text-xl text-brand-ink mb-2">{t('legalPages.privacy.transparencyTitle')}</h3>
                  <p>{t('legalPages.privacy.transparencyText')}</p>
                </div>
              </div>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.privacy.s1Title')}</h2>
                <p>
                  {t('legalPages.privacy.s1Text')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.privacy.s2Title')}</h2>
                <p>
                  {t('legalPages.privacy.s2Text')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.privacy.s3Title')}</h2>
                <p>
                  {t('legalPages.privacy.s3P1')}
                </p>
                <p>
                  {t('legalPages.privacy.s3P2')}
                </p>
                <p>
                  {t('legalPages.privacy.s3P3')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.privacy.s4Title')}</h2>
                <p>
                  {t('legalPages.privacy.s4P1')}
                </p>
                <p>
                  {t('legalPages.privacy.s4P2')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.privacy.s5Title')}</h2>
                <p>
                  {t('legalPages.privacy.s5Text')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.privacy.providersTitle')}</h2>
                <p>{t('legalPages.privacy.providersIntro')}</p>
                <ul className="list-disc pl-6 space-y-3 my-4">
                  {['hosting', 'database', 'events', 'jobs', 'newsletter', 'chat'].map((k) => (
                    <li key={k}>{t(`legalPages.privacy.providers.${k}`)}</li>
                  ))}
                </ul>
                <p>{t('legalPages.privacy.providersUsa')}</p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.privacy.s6Title')}</h2>
                <p>
                  {t('legalPages.privacy.s6Text')}
                </p>
                <p>{t('legalPages.privacy.complaint')}</p>
              </section>

              <section className="pt-12 border-t border-brand-ink/10">
                <h2 className="text-xl mb-3">{t('legalPages.privacy.contactTitle')}</h2>
                <p className="font-medium">{t('legalPages.orgName')}</p>
                <p>{t('legalPages.emailLabel')}: info@mongoliancenter.org</p>
                <p>{t('legalPages.privacy.addressLabel')}: {t('legalPages.privacy.addressValue')}</p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
