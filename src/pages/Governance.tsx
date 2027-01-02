import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import { LegalNav, PAGE_TOP } from '../components/PageParts';
import legalPages from '../locales/legalPages';
import { registerTranslations } from '../locales/register';

// The legal text is downloaded with this page, not with the whole site
registerTranslations(legalPages);

export default function Governance() {
  const { t } = useTranslation();

  return (
    <div className={PAGE_TOP}>
      <PageHeader title={t('siteUi.about.govGovernance')}>
        <LegalNav />
      </PageHeader>
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div>
            <div className="max-w-3xl space-y-10 text-lg leading-relaxed text-slate-800">
              <p className="text-lg text-brand-ink">
                {t('legalPages.governance.intro')}
              </p>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.governance.s1Title')}</h2>
                <p>
                  {t('legalPages.governance.s1Text')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.governance.s2Title')}</h2>
                <p>
                  {t('legalPages.governance.s2Text')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.governance.s3Title')}</h2>
                <p>
                  {t('legalPages.governance.s3Text')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.governance.s4Title')}</h2>
                <p>
                  {t('legalPages.governance.s4Text')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.governance.s5Title')}</h2>
                <p>
                  {t('legalPages.governance.s5Text')}
                </p>
              </section>

              <section className="pt-12 border-t border-brand-ink/10">
                <h2 className="text-xl mb-3">{t('legalPages.governance.inquiriesTitle')}</h2>
                <p className="font-medium">{t('legalPages.orgName')}</p>
                <p>{t('legalPages.emailLabel')}: info@mongoliancenter.org</p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
