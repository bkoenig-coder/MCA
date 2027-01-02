import PageHeader from '../components/PageHeader';
import { motion } from 'motion/react';
import { ArrowRight, Newspaper, Users, Megaphone, Handshake, Check, ChevronDown, Building2, GraduationCap, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BANK_TRANSFER_READY } from '../config/donations';
import { useTranslation } from 'react-i18next';
import SectionHeading from '../components/heritage/SectionHeading';
import PartnerLogos from '../components/PartnerLogos';
import { PAGE_TOP } from '../components/PageParts';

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
          className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-brand-gold px-8 font-semibold text-brand-ink hover:bg-white transition-colors"
        >
          {m('benefits.btnPlans')}
          <ArrowRight size={16} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
        </button>
      </PageHeader>

      {/* Benefits */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            eyebrow={m('benefits.tag')}
            title={`${m('benefits.titleNormal')}${m('benefits.titleItalic')}${m('benefits.titleSuffix')}`}
            intro={m('benefits.desc')}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(({ key, icon: Icon }) => (
              <motion.div key={key} {...fade} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                  <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mb-2 font-serif text-xl text-brand-ink">{m(`benefits.${key}.title`)}</h3>
                <p className="text-slate-600 leading-relaxed">{m(`benefits.${key}.desc`)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Choose a membership */}
      <section id="membership-tiers" className="scroll-mt-24 xl:scroll-mt-36 bg-[#0A1128] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading dark eyebrow={m('hero.tag')} title={`${m('tiers.titleNormal')}${m('tiers.titleItalic')}`} intro={m('tiers.desc')} />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {TIERS.map(({ key, icon: Icon, to }) => {
              const main = key === 'professional';
              return (
                <motion.div
                  key={key}
                  {...fade}
                  className={`flex flex-col rounded-2xl bg-white p-7 md:p-8 ${main ? 'ring-4 ring-brand-gold' : ''}`}
                >
                  <div className="mb-5 flex min-h-12 items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                      <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    {main && <span className="rounded-full bg-brand-gold px-3.5 py-1.5 text-sm font-semibold text-slate-950">{m('tiers.recommended')}</span>}
                  </div>
                  <h3 className="font-serif text-2xl text-brand-ink">{m(`tiers.${key}.name`)}</h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">{m(`tiers.${key}.desc`)}</p>
                  <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                    <span className="font-serif text-4xl md:text-5xl text-brand-ink">{price[key].amount}</span>
                    {price[key].unit && <span className="text-slate-600">{price[key].unit}</span>}
                  </p>
                  {main && !BANK_TRANSFER_READY && (
                    <p className="mt-4 rounded-xl bg-[#FBF6EA] border border-brand-gold/40 p-4 text-sm text-brand-ink leading-relaxed">{m('tiers.payLater')}</p>
                  )}
                  <ul className="my-7 space-y-3 border-t border-slate-200 pt-7">
                    {tierBenefits(key).map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 text-slate-700 leading-relaxed">
                        <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-brand-gold-deep" /> {benefit}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={to}
                    className={`mt-auto inline-flex min-h-12 items-center justify-center rounded-lg px-5 py-3 text-center font-semibold transition-colors ${
                      main ? 'bg-brand-gold text-slate-950 hover:bg-amber-400' : 'bg-brand-ink text-white hover:bg-brand-blue'
                    }`}
                  >
                    {m(`tiers.${key}.cta`)}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to apply */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading eyebrow={m('hero.tag')} title={`${m('process.titleNormal')}${m('process.titleItalic')}`} intro={m('process.desc')} />
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <motion.li key={n} {...fade} className="flex gap-5 md:block">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-gold text-lg font-semibold text-brand-ink">{n}</span>
                <div className="md:mt-5">
                  <h3 className="font-serif text-xl text-brand-ink">{m(`process.step${n}.title`)}</h3>
                  <p className="mt-2 max-w-sm text-slate-600 leading-relaxed">{m(`process.step${n}.desc`)}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Questions */}
      <section className="bg-[#F4F8FD] py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl text-brand-ink">{t('siteUi.faq.title')}</h2>
          <div className="mt-8 space-y-3">
            {faq.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-slate-200 bg-white px-6">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium text-brand-ink [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-brand-blue transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-6 text-slate-600 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading eyebrow={m('partners.tag')} title={m('partners.title')} intro={m('partners.desc')} />
          <div className="mt-10">
            <PartnerLogos />
          </div>
        </div>
      </section>

      {/* Last step */}
      <section className="bg-[#FBF6EA] py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-5xl leading-tight text-brand-ink text-balance">
            {m('finalCta.titleNormal')}
            {m('finalCta.titleItalic')}
          </h2>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">{m('finalCta.desc')}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" onClick={toTiers} className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-ink px-8 font-semibold text-white hover:bg-brand-blue transition-colors">
              {m('finalCta.cta')}
            </button>
            <Link to="/contact" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-brand-ink/25 bg-white px-8 font-semibold text-brand-ink hover:border-brand-blue hover:text-brand-blue transition-colors">
              {t('siteUi.team.write')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
