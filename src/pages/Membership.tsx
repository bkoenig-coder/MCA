import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Briefcase, Building2, Check, GraduationCap, Handshake, Megaphone, Newspaper, Plus, Users } from 'lucide-react';
import { BANK_TRANSFER_READY } from '../config/donations';
import { KeyLine } from '../components/MongolianDesign';
import PageHeader from '../components/PageHeader';
import { BUTTON_LINE, BUTTON_MAIN, Column, COLUMNS, Part } from '../components/PageParts';
import PartnerLogos from '../components/PartnerLogos';
import { PhotoBand, PhotoSplit } from '../components/PhotoBand';
import SectionHeading from '../components/SectionHeading';
import { cn } from '../lib/utils';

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
    <>
      <PageHeader photo="shagai-shooting" tag={m('hero.tag')} title={`${m('hero.titleNormal')} ${m('hero.titleItalic')}`} subtitle={m('hero.subtitle')}>
        <button type="button" onClick={toTiers} className={BUTTON_MAIN}>{m('benefits.btnPlans')}</button>
      </PageHeader>

      {/* Benefits */}
      <Part>
        <SectionHeading title={`${m('benefits.titleNormal')}${m('benefits.titleItalic')}${m('benefits.titleSuffix')}`} intro={m('benefits.desc')} className="mb-8 md:mb-14" />
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
          {BENEFITS.map(({ key, icon: Icon }) => <Column key={key} icon={<Icon size={40} strokeWidth={1.5} />} title={m(`benefits.${key}.title`)} text={m(`benefits.${key}.desc`)} />)}
        </div>
      </Part>

      {/* Choose a membership: three tall cards on black, the recommended one in white */}
      <KeyLine />
      <Part black id="membership-tiers">
        <SectionHeading title={`${m('tiers.titleNormal')}${m('tiers.titleItalic')}`} intro={m('tiers.desc')} className="mb-9 md:mb-14" />
        <div className="grid gap-5 lg:grid-cols-3 lg:gap-0">
          {TIERS.map(({ key, icon: Icon, to }) => {
            const main = key === 'professional';
            return (
              <div key={key} className={cn('flex min-w-0 flex-col border-2 border-white p-5 sm:p-9', main ? 'on-white lg:-my-5 lg:py-14' : 'on-black', key === 'student' && 'lg:border-r-0', key === 'institutional' && 'lg:border-l-0')}>
                <div className="mb-5 flex min-h-11 items-center justify-between gap-3">
                  <Icon size={42} strokeWidth={1.4} aria-hidden="true" />
                  {main && <span className="bg-fg px-3.5 py-1.5 font-bold text-bg">{m('tiers.recommended')}</span>}
                </div>
                <h3 className="long-words text-[1.9rem] uppercase md:text-[2.3rem]">{m(`tiers.${key}.name`)}</h3>
                <p className="mt-2 text-pretty text-fg/85">{m(`tiers.${key}.desc`)}</p>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-3">
                  <span className="font-head text-[min(3.4rem,13.5vw)] font-bold leading-none md:text-[4rem] lg:text-[3.1rem] xl:text-[4rem]">{price[key].amount}</span>
                  {price[key].unit && <span>{price[key].unit}</span>}
                </p>
                {main && !BANK_TRANSFER_READY && <p className="mt-5 border-2 border-fg p-4 leading-relaxed">{m('tiers.payLater')}</p>}
                <ul className="my-7 border-b border-fg/40">
                  {tierBenefits(key).map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 border-t border-fg/40 py-3 leading-snug"><Check size={20} aria-hidden="true" className="mt-0.5 shrink-0" /> {benefit}</li>
                  ))}
                </ul>
                <Link to={to} className={cn(BUTTON_MAIN, 'mt-auto')}>{m(`tiers.${key}.cta`)}</Link>
              </div>
            );
          })}
        </div>
      </Part>
      <KeyLine />

      {/* How to apply */}
      <Part>
        <SectionHeading title={`${m('process.titleNormal')}${m('process.titleItalic')}`} intro={m('process.desc')} className="mb-8 md:mb-14" />
        <div className={COLUMNS}>{[1, 2, 3].map((n) => <Column key={n} number={n} title={m(`process.step${n}.title`)} text={m(`process.step${n}.desc`)} />)}</div>
      </Part>

      {/* Questions */}
      <PhotoSplit photo="airag" focus="45% 50%" black>
        <SectionHeading title={t('siteUi.faq.title')} />
        <div className="mt-7 border-b-2 border-fg md:mt-10">
          {faq.map((item) => (
            <details key={item.q} className="group border-t-2 border-fg">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold leading-snug underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus size={26} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-6 pr-8 text-pretty text-fg/85">{item.a}</p>
            </details>
          ))}
        </div>
      </PhotoSplit>

      {/* Partners */}
      <Part>
        <SectionHeading title={m('partners.title')} intro={m('partners.desc')} className="mb-9 md:mb-16" />
        <PartnerLogos names />
      </Part>

      {/* Last step */}
      <PhotoBand photo="orkhon" title={`${m('finalCta.titleNormal')}${m('finalCta.titleItalic')}`} text={m('finalCta.desc')}>
        <button type="button" onClick={toTiers} className={BUTTON_MAIN}>{m('finalCta.cta')}</button>
        <Link to="/contact" className={BUTTON_LINE}>{t('siteUi.team.write')}</Link>
      </PhotoBand>
    </>
  );
}
