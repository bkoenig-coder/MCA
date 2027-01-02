import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { FileText, CheckCircle, AlertCircle, Scale } from 'lucide-react';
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
      <section className="relative py-12 md:py-16 px-6 bg-white overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="prose prose-lg prose-brand max-w-none text-brand-ink/80 font-normal leading-relaxed space-y-8">
              <p className="text-xl text-brand-ink font-normal">
                {t('legalPages.terms.intro')}
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-12">
                <div className="p-8 bg-white rounded-2xl border border-slate-200">
                  <Scale className="text-brand-gold mb-4" size={32} />
                  <h3 className="text-xl font-serif text-brand-ink mb-2">{t('legalPages.terms.frameworkTitle')}</h3>
                  <p className="text-base">{t('legalPages.terms.frameworkText')}</p>
                </div>
                <div className="p-8 bg-white rounded-2xl border border-slate-200">
                  <CheckCircle className="text-brand-gold mb-4" size={32} />
                  <h3 className="text-xl font-serif text-brand-ink mb-2">{t('legalPages.terms.responsibilityTitle')}</h3>
                  <p className="text-base">{t('legalPages.terms.responsibilityText')}</p>
                </div>
              </div>

              <section>
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.terms.s1Title')}</h2>
                <p>
                  {t('legalPages.terms.s1Text')}
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.terms.s2Title')}</h2>
                <p>
                  {t('legalPages.terms.s2Text')}
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.terms.s3Title')}</h2>
                <p>
                  {t('legalPages.terms.s3Text')}
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.terms.s4Title')}</h2>
                <p>
                  {t('legalPages.terms.s4Text')}
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.terms.s5Title')}</h2>
                <p>
                  {t('legalPages.terms.s5Text')}
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.terms.s6Title')}</h2>
                <p>
                  {t('legalPages.terms.s6Text')}
                </p>
              </section>

              <section className="pt-12 border-t border-brand-ink/10">
                <h2 className="text-2xl font-serif text-brand-ink mb-4">{t('legalPages.terms.questionsTitle')}</h2>
                <p className="font-medium">{t('legalPages.orgName')}</p>
                <p>{t('legalPages.emailLabel')}: info@mongoliancenter.org</p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
