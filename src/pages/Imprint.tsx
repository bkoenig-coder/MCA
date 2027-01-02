import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { MapPin, Mail, Globe, Info } from 'lucide-react';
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
      <PageHeader photo="altai" tag={t('legalPages.eyebrow')} title={t('legalPages.imprint.title')} italic={t('legalPages.imprint.titleAccent')}>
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
                {t('legalPages.imprint.intro')}
              </p>

              <div className="grid gap-x-12 gap-y-7 md:grid-cols-2 md:gap-y-12">
                <section>
                  <h2 className="mb-2 flex items-center gap-3 text-[1.5rem] leading-tight text-brand-ink md:mb-4 md:text-3xl">
                    <Info className="shrink-0 text-brand-gold-deep" size={24} strokeWidth={1.7} aria-hidden="true" />
                    {t('legalPages.imprint.operatorTitle')}
                  </h2>
                  <div>
                    <p className="font-semibold text-brand-ink">{t('legalPages.orgName')}</p>
                    <p>{t('legalPages.imprint.registry')}</p>
                    <p>{t('legalPages.imprint.nonprofit')}</p>
                  </div>
                </section>

                <section>
                  <h2 className="mb-2 flex items-center gap-3 text-[1.5rem] leading-tight text-brand-ink md:mb-4 md:text-3xl">
                    <MapPin className="shrink-0 text-brand-gold-deep" size={24} strokeWidth={1.7} aria-hidden="true" />
                    {t('legalPages.imprint.addressTitle')}
                  </h2>
                  <div>
                    <p>{t('legalPages.imprint.address')}</p>
                  </div>
                </section>

                <section>
                  <h2 className="mb-2 flex items-center gap-3 text-[1.5rem] leading-tight text-brand-ink md:mb-4 md:text-3xl">
                    <Mail className="shrink-0 text-brand-gold-deep" size={24} strokeWidth={1.7} aria-hidden="true" />
                    {t('legalPages.imprint.contactTitle')}
                  </h2>
                  <div>
                    <p>{t('legalPages.imprint.phoneLabel')}: <a href="tel:+4367761160389" className="text-brand-blue hover:underline">+43 677 611 603 89</a></p>
                    <p>{t('legalPages.emailLabel')}: <a href="mailto:info@mongoliancenter.org" className="text-brand-blue hover:underline">info@mongoliancenter.org</a></p>
                    <p>{t('legalPages.imprint.webLabel')}: www.mongoliancenter.org</p>
                  </div>
                </section>

                <section>
                  <h2 className="mb-2 flex items-center gap-3 text-[1.5rem] leading-tight text-brand-ink md:mb-4 md:text-3xl">
                    <Globe className="shrink-0 text-brand-gold-deep" size={24} strokeWidth={1.7} aria-hidden="true" />
                    {t('legalPages.imprint.authorityTitle')}
                  </h2>
                  <div>
                    <p>{t('legalPages.imprint.authority1')}</p>
                    <p>{t('legalPages.imprint.authority2')}</p>
                  </div>
                </section>
              </div>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.imprint.liabilityContentTitle')}</h2>
                <p>
                  {t('legalPages.imprint.liabilityContent')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.imprint.liabilityLinksTitle')}</h2>
                <p>
                  {t('legalPages.imprint.liabilityLinks')}
                </p>
              </section>

              <section>
                <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink md:mb-5 md:text-3xl">{t('legalPages.imprint.copyrightTitle')}</h2>
                <p>
                  {t('legalPages.imprint.copyright')}
                </p>
              </section>

              <section className="border-t border-brand-ink/15 pt-7 md:pt-10 text-sm italic">
                <p>{t('legalPages.imprint.disclosure')}</p>
                <p>{t('legalPages.imprint.mediaOwner')}</p>
                <p>{t('legalPages.imprint.purpose')}</p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
