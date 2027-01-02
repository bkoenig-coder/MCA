import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Shield, Eye } from 'lucide-react';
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
      <PageHeader photo="altai" tag={t('legalPages.eyebrow')} title={t('legalPages.privacy.title')} italic={t('legalPages.privacy.titleAccent')}>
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
                {t('legalPages.privacy.intro')}
              </p>

              <div className="grid gap-x-10 md:grid-cols-2">
                <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 border-t border-brand-ink/15 py-4 md:py-6 [&>p]:col-start-2">
                  <Shield className="mt-0.5 text-brand-gold-deep" size={28} strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="mb-1 text-2xl leading-tight text-brand-ink">{t('legalPages.privacy.securityTitle')}</h3>
                  <p className="text-[17px]">{t('legalPages.privacy.securityText')}</p>
                </div>
                <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 border-t border-brand-ink/15 py-4 md:py-6 [&>p]:col-start-2">
                  <Eye className="mt-0.5 text-brand-gold-deep" size={28} strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="mb-1 text-2xl leading-tight text-brand-ink">{t('legalPages.privacy.transparencyTitle')}</h3>
                  <p className="text-[17px]">{t('legalPages.privacy.transparencyText')}</p>
                </div>
              </div>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.privacy.s1Title')}</h2>
                <p>
                  {t('legalPages.privacy.s1Text')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.privacy.s2Title')}</h2>
                <p>
                  {t('legalPages.privacy.s2Text')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.privacy.s3Title')}</h2>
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
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.privacy.s4Title')}</h2>
                <p>
                  {t('legalPages.privacy.s4P1')}
                </p>
                <p>
                  {t('legalPages.privacy.s4P2')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.privacy.s5Title')}</h2>
                <p>
                  {t('legalPages.privacy.s5Text')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.privacy.providersTitle')}</h2>
                <p>{t('legalPages.privacy.providersIntro')}</p>
                <ul className="list-disc pl-6 space-y-3 my-4">
                  {['hosting', 'database', 'events', 'jobs', 'newsletter', 'chat'].map((k) => (
                    <li key={k}>{t(`legalPages.privacy.providers.${k}`)}</li>
                  ))}
                </ul>
                <p>{t('legalPages.privacy.providersUsa')}</p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.privacy.s6Title')}</h2>
                <p>
                  {t('legalPages.privacy.s6Text')}
                </p>
                <p>{t('legalPages.privacy.complaint')}</p>
              </section>

              <section className="border-t border-brand-ink/15 pt-7 md:pt-10">
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:text-3xl">{t('legalPages.privacy.contactTitle')}</h2>
                <p className="font-medium">{t('legalPages.orgName')}</p>
                <p>{t('legalPages.emailLabel')}: <a href="mailto:info@mongoliancenter.org" className="text-brand-blue hover:underline">info@mongoliancenter.org</a></p>
                <p>{t('legalPages.privacy.addressLabel')}: {t('legalPages.privacy.addressValue')}</p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
