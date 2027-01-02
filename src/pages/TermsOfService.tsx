import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { CheckCircle, Scale } from 'lucide-react';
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
      <PageHeader photo="altai" tag={t('legalPages.eyebrow')} title={t('legalPages.terms.title')} italic={t('legalPages.terms.titleAccent')}>
        <LegalNav />
      </PageHeader>
      <section className="bg-white px-5 py-9 sm:px-6 md:py-16">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="max-w-none space-y-8 text-[17px] leading-relaxed text-slate-700 md:space-y-12 md:text-lg [&_p+p]:mt-3">
              <p className="text-lg leading-relaxed text-brand-ink md:text-xl">
                {t('legalPages.terms.intro')}
              </p>

              <div className="grid gap-x-10 md:grid-cols-2">
                <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 border-t border-brand-ink/15 py-4 md:py-6 [&>p]:col-start-2">
                  <Scale className="mt-0.5 text-brand-gold-deep" size={28} strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="mb-1 text-2xl leading-tight text-brand-ink">{t('legalPages.terms.frameworkTitle')}</h3>
                  <p className="text-[17px]">{t('legalPages.terms.frameworkText')}</p>
                </div>
                <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 border-t border-brand-ink/15 py-4 md:py-6 [&>p]:col-start-2">
                  <CheckCircle className="mt-0.5 text-brand-gold-deep" size={28} strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="mb-1 text-2xl leading-tight text-brand-ink">{t('legalPages.terms.responsibilityTitle')}</h3>
                  <p className="text-[17px]">{t('legalPages.terms.responsibilityText')}</p>
                </div>
              </div>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.terms.s1Title')}</h2>
                <p>
                  {t('legalPages.terms.s1Text')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.terms.s2Title')}</h2>
                <p>
                  {t('legalPages.terms.s2Text')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.terms.s3Title')}</h2>
                <p>
                  {t('legalPages.terms.s3Text')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.terms.s4Title')}</h2>
                <p>
                  {t('legalPages.terms.s4Text')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.terms.s5Title')}</h2>
                <p>
                  {t('legalPages.terms.s5Text')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.terms.s6Title')}</h2>
                <p>
                  {t('legalPages.terms.s6Text')}
                </p>
              </section>

              <section className="border-t border-brand-ink/15 pt-7 md:pt-10">
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:text-3xl">{t('legalPages.terms.questionsTitle')}</h2>
                <p className="font-medium">{t('legalPages.orgName')}</p>
                <p>{t('legalPages.emailLabel')}: <a href="mailto:info@mongoliancenter.org" className="text-brand-blue hover:underline">info@mongoliancenter.org</a></p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
