import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Shield, Lock, Eye, FileText } from 'lucide-react';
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
      <section className="relative py-12 md:py-16 px-6 bg-white overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="prose prose-lg prose-brand max-w-none text-brand-ink/80 font-normal leading-relaxed space-y-8">
              <p className="text-xl text-brand-ink font-normal">
                {t('legalPages.privacy.intro')}
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-12">
                <div className="p-8 bg-white rounded-2xl border border-slate-200">
                  <Shield className="text-brand-gold mb-4" size={32} />
                  <h3 className="text-xl font-serif text-brand-ink mb-2">{t('legalPages.privacy.securityTitle')}</h3>
                  <p className="text-base">{t('legalPages.privacy.securityText')}</p>
                </div>
                <div className="p-8 bg-white rounded-2xl border border-slate-200">
                  <Eye className="text-brand-gold mb-4" size={32} />
                  <h3 className="text-xl font-serif text-brand-ink mb-2">{t('legalPages.privacy.transparencyTitle')}</h3>
                  <p className="text-base">{t('legalPages.privacy.transparencyText')}</p>
                </div>
              </div>

              <section>
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.privacy.s1Title')}</h2>
                <p>
                  {t('legalPages.privacy.s1Text')}
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.privacy.s2Title')}</h2>
                <p>
                  {t('legalPages.privacy.s2Text')}
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.privacy.s3Title')}</h2>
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
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.privacy.s4Title')}</h2>
                <p>
                  {t('legalPages.privacy.s4P1')}
                </p>
                <p>
                  {t('legalPages.privacy.s4P2')}
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.privacy.s5Title')}</h2>
                <p>
                  {t('legalPages.privacy.s5Text')}
                </p>
              </section>

              <section>
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.privacy.providersTitle')}</h2>
                <p>{t('legalPages.privacy.providersIntro')}</p>
                <ul className="list-disc pl-6 space-y-3 my-4">
                  {['hosting', 'database', 'events', 'jobs', 'newsletter', 'chat'].map((k) => (
                    <li key={k}>{t(`legalPages.privacy.providers.${k}`)}</li>
                  ))}
                </ul>
                <p>{t('legalPages.privacy.providersUsa')}</p>
              </section>

              <section>
                <h2 className="text-3xl font-serif text-brand-ink mb-6">{t('legalPages.privacy.s6Title')}</h2>
                <p>
                  {t('legalPages.privacy.s6Text')}
                </p>
                <p>{t('legalPages.privacy.complaint')}</p>
              </section>

              <section className="pt-12 border-t border-brand-ink/10">
                <h2 className="text-2xl font-serif text-brand-ink mb-4">{t('legalPages.privacy.contactTitle')}</h2>
                <p className="font-medium">{t('legalPages.orgName')}</p>
                <p>{t('legalPages.emailLabel')}: info@mongoliancenter.org</p>
                <p>{t('legalPages.privacy.addressLabel')}: {t('legalPages.privacy.addressValue')}</p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
