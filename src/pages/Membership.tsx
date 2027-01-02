import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { BUTTON, BUTTON_PLAIN, PAGE_TOP, TextList, TEXT_LINK } from '../components/PageParts';
import { BANK_TRANSFER_READY } from '../config/donations';

const BENEFITS = ['feature1', 'feature2', 'feature3', 'feature4'] as const;

const TIERS = [
  { key: 'student', to: '/membership/apply-student' },
  { key: 'professional', to: '/membership/apply-professional' },
  { key: 'institutional', to: '/membership/apply-institutional' },
] as const;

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
    <div className={`bg-white ${PAGE_TOP}`}>
      <PageHeader title={t('nav.membership')} subtitle={t('homeMembership.desc')} />

      {/* Choose a membership */}
      <section id="membership-tiers" className="mx-auto max-w-7xl scroll-mt-32 px-6 py-12 md:py-16 lg:px-8">
        <h2 className="text-2xl md:text-3xl">{`${m('tiers.titleNormal')}${m('tiers.titleItalic')}`}</h2>
        <div className="mt-7 grid gap-6 lg:grid-cols-3">
          {TIERS.map(({ key, to }) => {
            const main = key === 'professional';
            return (
              <div key={key} className={`flex flex-col border border-t-[6px] border-slate-300 p-6 md:p-7 ${main ? 'border-t-brand-blue' : 'border-t-brand-indigo'}`}>
                <h3 className="text-xl md:text-2xl">{m(`tiers.${key}.name`)}</h3>
                {main && <p className="mt-1 font-semibold text-brand-blue">{m('tiers.recommended')}</p>}
                <p className="mt-2 leading-relaxed text-slate-700">{m(`tiers.${key}.desc`)}</p>
                <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-3xl font-bold text-brand-ink">{price[key].amount}</span>
                  {price[key].unit && <span className="text-slate-700">{price[key].unit}</span>}
                </p>
                {main && !BANK_TRANSFER_READY && (
                  <p className="mt-4 border-l-4 border-brand-red bg-brand-mist p-4 leading-relaxed text-brand-ink">{m('tiers.payLater')}</p>
                )}
                <ul className="my-6 list-disc space-y-2 border-t border-slate-300 pt-5 pl-5 leading-relaxed text-slate-800 marker:text-brand-blue">
                  {tierBenefits(key).map((benefit) => <li key={benefit}>{benefit}</li>)}
                </ul>
                <Link to={to} className={`mt-auto ${main ? BUTTON : BUTTON_PLAIN}`}>{m(`tiers.${key}.cta`)}</Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-brand-mist py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="mb-7 text-2xl md:text-3xl">{m('benefits.tag')}</h2>
          <TextList items={BENEFITS.map((k) => ({ title: m(`benefits.${k}.title`), text: m(`benefits.${k}.desc`) }))} />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-x-16 gap-y-14 px-6 py-14 md:py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-2xl md:text-3xl">{`${m('process.titleNormal')}${m('process.titleItalic')}`}</h2>
          <ol className="mt-6 list-decimal space-y-5 pl-6 text-lg marker:font-bold marker:text-brand-blue">
            {[1, 2, 3].map((n) => (
              <li key={n} className="pl-2">
                <h3 className="text-lg">{m(`process.step${n}.title`)}</h3>
                <p className="mt-1 leading-relaxed text-slate-700">{m(`process.step${n}.desc`)}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl">{t('siteUi.faq.title')}</h2>
          <div className="mt-6 border-t border-slate-300">
            {faq.map((item) => (
              <details key={item.q} className="group border-b border-slate-300">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-brand-ink [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-brand-blue group-open:rotate-180" />
                </summary>
                <p className="pb-5 leading-relaxed text-slate-700">{item.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 leading-relaxed text-slate-800">
            {m('finalCta.desc')} <Link to="/contact" className={TEXT_LINK}>{t('siteUi.team.write')}</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
