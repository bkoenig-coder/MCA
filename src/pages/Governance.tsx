import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Users, ShieldCheck } from 'lucide-react';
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
      <PageHeader photo="altai" tag={t('legalPages.eyebrow')} title={t('legalPages.governance.title')} italic={t('legalPages.governance.titleAccent')}>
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
                {t('legalPages.governance.intro')}
              </p>

              <div className="grid gap-x-10 md:grid-cols-2">
                <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 border-t border-brand-ink/15 py-4 md:py-6 [&>p]:col-start-2">
                  <ShieldCheck className="mt-0.5 text-brand-gold-deep" size={28} strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="mb-1 text-2xl leading-tight text-brand-ink">{t('legalPages.governance.integrityTitle')}</h3>
                  <p className="text-[17px]">{t('legalPages.governance.integrityText')}</p>
                </div>
                <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 border-t border-brand-ink/15 py-4 md:py-6 [&>p]:col-start-2">
                  <Users className="mt-0.5 text-brand-gold-deep" size={28} strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="mb-1 text-2xl leading-tight text-brand-ink">{t('legalPages.governance.inclusivityTitle')}</h3>
                  <p className="text-[17px]">{t('legalPages.governance.inclusivityText')}</p>
                </div>
              </div>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.governance.s1Title')}</h2>
                <p>
                  {t('legalPages.governance.s1Text')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.governance.s2Title')}</h2>
                <p>
                  {t('legalPages.governance.s2Text')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.governance.s3Title')}</h2>
                <p>
                  {t('legalPages.governance.s3Text')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.governance.s4Title')}</h2>
                <p>
                  {t('legalPages.governance.s4Text')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.governance.s5Title')}</h2>
                <p>
                  {t('legalPages.governance.s5Text')}
                </p>
              </section>

              <section className="border-t border-brand-ink/15 pt-7 md:pt-10">
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:text-3xl">{t('legalPages.governance.inquiriesTitle')}</h2>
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
