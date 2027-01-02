import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import { LegalNav, PAGE_TOP } from '../components/PageParts';
import legalPages from '../locales/legalPages';
import { registerTranslations } from '../locales/register';

// The legal text is downloaded with this page, not with the whole site
registerTranslations(legalPages);

export default function TermsOfService() {
  const { t } = useTranslation();

  return (
    <div className={PAGE_TOP}>
      <PageHeader title={t('footer.terms')}>
        <LegalNav />
      </PageHeader>
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div>
            <div className="max-w-3xl space-y-9 text-lg leading-relaxed text-slate-800">
              <p className="text-lg text-brand-ink">
                {t('legalPages.terms.intro')}
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl text-brand-ink mb-2">{t('legalPages.terms.frameworkTitle')}</h3>
                  <p>{t('legalPages.terms.frameworkText')}</p>
                </div>
                <div>
                  <h3 className="text-xl text-brand-ink mb-2">{t('legalPages.terms.responsibilityTitle')}</h3>
                  <p>{t('legalPages.terms.responsibilityText')}</p>
                </div>
              </div>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.terms.s1Title')}</h2>
                <p>
                  {t('legalPages.terms.s1Text')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.terms.s2Title')}</h2>
                <p>
                  {t('legalPages.terms.s2Text')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.terms.s3Title')}</h2>
                <p>
                  {t('legalPages.terms.s3Text')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.terms.s4Title')}</h2>
                <p>
                  {t('legalPages.terms.s4Text')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.terms.s5Title')}</h2>
                <p>
                  {t('legalPages.terms.s5Text')}
                </p>
              </section>

              <section>
                <h2 className="text-xl md:text-2xl mb-3">{t('legalPages.terms.s6Title')}</h2>
                <p>
                  {t('legalPages.terms.s6Text')}
                </p>
              </section>

              <section className="pt-12 border-t border-brand-ink/10">
                <h2 className="text-xl mb-3">{t('legalPages.terms.questionsTitle')}</h2>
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
