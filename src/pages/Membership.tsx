import PageHeader from '../components/PageHeader';
import { motion } from 'motion/react';
import { ArrowRight, Newspaper, Users, Megaphone, Handshake, Check, ChevronDown, Building2, GraduationCap, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BANK_TRANSFER_READY } from '../config/donations';
import { useTranslation } from 'react-i18next';
import SectionHeading from '../components/heritage/SectionHeading';
import PartnerLogos from '../components/PartnerLogos';
import { MeanderBand } from '../components/MongolianDesign';
import { BUTTON_BLUE, BUTTON_GOLD, MoreLink, PAGE_TOP } from '../components/PageParts';

const fade = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.5 } };

const BENEFITS = [
  { key: 'feature1', icon: Users },
  { key: 'feature2', icon: Newspaper },
  { key: 'feature3', icon: Handshake },
  { key: 'feature4', icon: Megaphone },
] as const;

const TIERS = [
  { key: 'student', icon: GraduationCap, to: '/membership/apply-student' },
  { key: 'professional', icon: Briefcase, to: '/membership/apply-professional' },
  { key: 'institutional', icon: Building2, to: '/membership/apply-institutional' },
] as const;

const toTiers = () => document.getElementById('membership-tiers')?.scrollIntoView({ behavior: 'smooth' });

export default function Membership() {
  const { t } = useTranslation();
  const m = (k: string) => t(`membershipPage.${k}`);

  // Each tier lists whatever benefits its translation holds, so the page can't ask for a line that doesn't exist
  const tierBenefits = (tier: 'student' | 'professional' | 'institutional'): string[] => {
    const list = t(`membershipPage.tiers.${tier}.benefits`, { returnObjects: true }) as unknown;
    return Array.isArray(list) ? list.map(String) : [];
  };

  const price = {
    student: { amount: m('tiers.free'), unit: m('tiers.under25') },
    professional: { amount: '€80', unit: m('tiers.hours') },
    institutional: { amount: m('tiers.custom'), unit: '' },
  };

  const faq = [
    { q: t('siteUi.faq.cost'), a: t('siteUi.faq.costText') },
    { q: t('siteUi.faq.pay'), a: BANK_TRANSFER_READY ? t('siteUi.faq.payText') : m('tiers.payLater') },
    { q: t('siteUi.faq.after'), a: t('siteUi.faq.afterText') },
    { q: t('siteUi.faq.google'), a: t('siteUi.faq.googleText') },
  ];

  return (
    <div className={`min-h-screen bg-white ${PAGE_TOP}`}>
      <PageHeader photo="orkhon" align="center" tag={m('hero.tag')} title={m('hero.titleNormal')} italic={m('hero.titleItalic')} subtitle={m('hero.subtitle')}>
        <button
          type="button"
          onClick={toTiers}
          className={`${BUTTON_GOLD} group w-full sm:w-auto`}
        >
          {m('benefits.btnPlans')}
          <ArrowRight size={16} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
        </button>
      </PageHeader>

      {/* Benefits */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            title={`${m('benefits.titleNormal')}${m('benefits.titleItalic')}${m('benefits.titleSuffix')}`}
            intro={m('benefits.desc')}
          />
          <div className="mt-6 grid gap-x-10 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
            {BENEFITS.map(({ key, icon: Icon }) => (
              <motion.div key={key} {...fade} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 border-t border-brand-ink/15 py-4 lg:block lg:py-6">
                <Icon size={28} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 text-brand-gold-deep" />
                <div>
                  <h3 className="text-2xl leading-tight text-brand-ink lg:mt-4">{m(`benefits.${key}.title`)}</h3>
                  <p className="mt-1 text-base leading-relaxed text-slate-700 md:mt-2 md:text-[17px]">{m(`benefits.${key}.desc`)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Choose a membership, on the blue of the opening carpet */}
      <MeanderBand className="relative z-10" />
      <section id="membership-tiers" className="carpet-field scroll-mt-20 py-12 sm:scroll-mt-28 md:py-20 xl:scroll-mt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading dark title={`${m('tiers.titleNormal')}${m('tiers.titleItalic')}`} intro={m('tiers.desc')} />
          <div className="mt-7 grid gap-5 md:mt-12 md:gap-6 lg:grid-cols-3">
            {TIERS.map(({ key, icon: Icon, to }) => {
              const main = key === 'professional';
              return (
                <motion.div
                  key={key}
                  {...fade}
                  className={`flex min-w-0 flex-col rounded-2xl bg-white p-5 [overflow-wrap:anywhere] max-[359px]:hyphens-auto md:p-8 ${main ? 'ring-4 ring-brand-gold' : ''}`}
                >
                  <div className="mb-3 flex min-h-10 items-center justify-between gap-3 md:mb-4">
                    <Icon size={32} strokeWidth={1.5} aria-hidden="true" className="text-brand-gold-deep" />
                    {main && <span className="rounded-full bg-brand-gold px-3.5 py-1.5 text-[15px] font-semibold text-slate-950">{m('tiers.recommended')}</span>}
                  </div>
                  <h3 className="text-[1.75rem] leading-tight text-brand-ink md:text-3xl">{m(`tiers.${key}.name`)}</h3>
                  <p className="mt-2 leading-relaxed text-slate-700">{m(`tiers.${key}.desc`)}</p>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-2 md:mt-6">
                    <span className="font-serif text-[2.6rem] font-semibold leading-none text-brand-ink md:text-5xl">{price[key].amount}</span>
                    {price[key].unit && <span className="text-slate-700">{price[key].unit}</span>}
                  </p>
                  {main && !BANK_TRANSFER_READY && (
                    <p className="mt-4 rounded-xl bg-[#FBF6EA] border border-brand-gold/40 p-4 text-base text-brand-ink leading-relaxed">{m('tiers.payLater')}</p>
                  )}
                  <ul className="my-5 space-y-2.5 border-t border-slate-200 pt-5 md:my-7 md:space-y-3 md:pt-7">
                    {tierBenefits(key).map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 text-slate-700 leading-relaxed">
                        <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-brand-gold-deep" /> {benefit}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={to}
                    className={`${main ? BUTTON_GOLD : BUTTON_BLUE} mt-auto leading-tight`}
                  >
                    {m(`tiers.${key}.cta`)}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <MeanderBand className="relative z-10" />

      {/* How to apply */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={`${m('process.titleNormal')}${m('process.titleItalic')}`} intro={m('process.desc')} />
          <ol className="mt-6 grid gap-x-10 md:mt-12 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <motion.li key={n} {...fade} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 border-t border-brand-ink/15 py-4 md:grid-cols-[3.5rem_minmax(0,1fr)] md:py-7">
                <span aria-hidden="true" className="font-serif text-[2.75rem] font-semibold leading-[0.85] text-brand-gold-deep md:text-6xl md:leading-[0.8]">{n}</span>
                <div>
                  <h3 className="text-2xl leading-tight text-brand-ink">{m(`process.step${n}.title`)}</h3>
                  <p className="mt-1 max-w-sm text-base leading-relaxed text-slate-700 md:mt-2 md:text-[17px]">{m(`process.step${n}.desc`)}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Questions */}
      <section className="bg-[#FBF6EA] py-12 md:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={t('siteUi.faq.title')} />
          <div className="mt-6 divide-y divide-brand-ink/20 border-y border-brand-ink/20 md:mt-10">
            {faq.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-lg font-semibold leading-snug text-brand-ink transition-colors hover:text-brand-blue [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown size={22} aria-hidden="true" className="shrink-0 text-brand-blue transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-5 text-[17px] leading-relaxed text-slate-700">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={m('partners.title')} intro={m('partners.desc')} className="mb-7 md:mb-10" />
          <PartnerLogos />
        </div>
      </section>

      {/* Last step */}
      <section className="bg-[#FBF6EA] py-12 md:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 sm:text-center lg:px-8">
          <SectionHeading title={`${m('finalCta.titleNormal')}${m('finalCta.titleItalic')}`} intro={m('finalCta.desc')} className="sm:mx-auto" />
          <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-center sm:gap-7">
            <button type="button" onClick={toTiers} className={BUTTON_BLUE}>{m('finalCta.cta')}</button>
            <MoreLink to="/contact" className="justify-center">{t('siteUi.team.write')}</MoreLink>
          </div>
        </div>
      </section>
    </div>
  );
}
