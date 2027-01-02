import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, ArrowRight, Check, CheckCircle2, Clock, Heart, Loader2, Mail, ShieldCheck } from 'lucide-react';
import { BANK_TRANSFER_READY, DONATION_PAYPAL_ACCOUNT } from '../config/donations';
import { useTranslation } from 'react-i18next';
import { MeanderBand } from '../components/MongolianDesign';
import { BUTTON_BLUE, BUTTON_GOLD, BUTTON_OUTLINE, LinkCards, PAGE_TOP } from '../components/PageParts';
import SectionHeading from '../components/heritage/SectionHeading';
import { PROJECT_PHOTOS } from '../data/projects';
import { SitePhoto } from '../components/Photo';

export default function Impact() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [loadingAmount, setLoadingAmount] = useState<number | null>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(2500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (searchParams.get('success') === 'true' && searchParams.get('donation') === 'true') {
      setShowSuccess(true);
      const timer = setTimeout(() => setShowSuccess(false), 8000);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  const donationAmounts = [
    { value: 1000, label: '€10' },
    { value: 2500, label: '€25' },
    { value: 5000, label: '€50' },
    { value: 10000, label: '€100' }
  ];

  const handleDonate = (amount: number) => {
    setError(null);
    setLoadingAmount(amount);
    const amountInEuro = amount / 100;
    const paypalUrl = `https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=${encodeURIComponent(DONATION_PAYPAL_ACCOUNT)}&item_name=Donation+to+Mongolian+Center+Austria&currency_code=EUR&amount=${amountInEuro}`;
    window.open(paypalUrl, '_blank', 'noopener,noreferrer');
    setLoadingAmount(null);
  };

  const customValue = parseFloat(customAmount);
  const giveAmount = selectedAmount === 'custom' ? (customValue > 0 ? customValue : 0) : selectedAmount / 100;
  const giveLabel = giveAmount > 0 ? t('impact.donation.giveBtn', { amount: giveAmount }) : t('impact.donate');

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedAmount === 'custom') {
      const amount = parseFloat(customAmount);
      if (isNaN(amount) || amount <= 0) {
        setError(t('impact.donation.invalidAmount'));
        return;
      }
      handleDonate(Math.round(amount * 100));
    } else {
      handleDonate(selectedAmount);
    }
  };

  const projects = (['preservation', 'bridge', 'exchange'] as const).map((id) => ({
    id,
    title: t(`impact.initiatives.${id}`),
    desc: t(`impact.initiatives.${id}Desc`),
    ...PROJECT_PHOTOS[id],
  }));

  const ways = [
    { key: 'w1', to: '/membership' },
    { key: 'w2', to: '/careers' },
    { key: 'w3', to: '/contact' },
    ...(BANK_TRANSFER_READY ? [{ key: 'w4', to: 'mailto:info@mongoliancenter.org?subject=Donation%20by%20bank%20transfer' }] : []),
  ].map(({ key, to }) => ({ to, title: t(`impact.more.${key}Title`), text: t(`impact.more.${key}Desc`) }));

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      {/* Success Notification */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-slate-950 text-white px-8 py-4 rounded-full shadow-lg border border-brand-gold/50 flex items-center gap-4 min-w-[320px]"
          >
            <div className="bg-brand-gold/20 p-2 rounded-full">
              <CheckCircle2 className="text-brand-gold" size={24} />
            </div>
            <div>
              <p className="font-extrabold text-base">{t('impact.donation.successTitle')}</p>
              <p className="text-sm text-slate-300">{t('impact.donation.successDesc')}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <PageHeader photo="herders" tag={t('impact.tag')} title={t('impact.title')} italic={t('impact.titleItalic')} subtitle={t('impact.subtitle')} />

      {/* Donation */}
      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-7 px-5 sm:px-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-7">
            <SectionHeading
              title={['title1', 'title2', 'title3', 'title4'].map((k) => t(`impact.donation.${k}`)).join(' ')}
              intro={t('impact.donation.mainDesc')}
            />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
              {!DONATION_PAYPAL_ACCOUNT ? (
                <div className="rounded-2xl border border-brand-gold/40 bg-[#FBF6EA] p-5 md:p-9">
                  <p className="flex items-center gap-2.5 text-base font-semibold text-brand-gold-deep">
                    <Clock size={20} aria-hidden="true" /> {t('impact.donation.pendingTag')}
                  </p>
                  <h3 className="mt-3 text-[1.75rem] leading-tight text-brand-ink md:text-4xl">{t('impact.donation.pendingTitle')}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-slate-700">{t('impact.donation.pendingText')}</p>
                  <p className="mt-3 text-[17px] leading-relaxed text-slate-700">{t('impact.donation.pendingAsk')}</p>
                  <a href="mailto:info@mongoliancenter.org?subject=Donation" className={`${BUTTON_BLUE} mt-6 w-full`}>
                    <Mail size={19} aria-hidden="true" /> {t('impact.donation.pendingCta')}
                  </a>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{t('impact.donation.taxNote')}</p>
                </div>
              ) : (
              <form onSubmit={handleDonateSubmit} className="rounded-2xl border border-brand-gold/40 bg-[#FBF6EA] p-5 md:p-9">
                <div className="flex items-center gap-2.5 mb-6">
                  <Heart className="w-5 h-5 text-brand-gold fill-brand-gold" />
                  <span className="text-[15px] font-semibold text-brand-ink">{t('impact.donation.oneTime')}</span>
                </div>

                <div role="radiogroup" aria-label={t('impact.donation.chooseAmount')} className="grid grid-cols-2 gap-3">
                  {donationAmounts.map((opt) => {
                    const active = selectedAmount === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          setSelectedAmount(opt.value);
                          setError(null);
                        }}
                        className={`py-4 rounded-xl border text-2xl font-serif transition-colors ${
                          active ? 'border-brand-ink bg-brand-ink text-white' : 'border-slate-300 text-brand-ink hover:border-brand-gold'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  className={`mt-3 flex items-center px-5 py-3.5 rounded-xl border transition-colors ${
                    selectedAmount === 'custom' ? 'border-brand-ink' : 'border-slate-300'
                  }`}
                >
                  <span className="text-xl font-serif text-slate-400 mr-3">€</span>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    inputMode="decimal"
                    aria-label={t('siteUi.impact.customAmount')}
                    placeholder={t('impact.donation.customPlaceholder')}
                    className="bg-transparent text-lg text-brand-ink outline-none w-full placeholder:text-slate-400"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount('custom');
                      setError(null);
                    }}
                    onClick={() => setSelectedAmount('custom')}
                  />
                </div>

                {error && (
                  <div role="alert" className="mt-4 p-3.5 bg-red-50 border border-red-200 text-red-600 rounded-lg text-xs flex items-start gap-2.5 font-medium">
                    <AlertCircle className="shrink-0 w-4 h-4 mt-0.5" />
                    <p>{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loadingAmount !== null}
                  className="mt-6 w-full bg-brand-gold hover:bg-amber-400 text-slate-950 py-4 rounded-xl font-semibold text-[15px] transition-colors flex items-center justify-center gap-3 disabled:opacity-70 group"
                >
                  {loadingAmount !== null ? (
                    <><Loader2 className="animate-spin w-5 h-5" /> {t('siteUi.impact.processing')}</>
                  ) : (
                    <>
                      <Heart className="w-4 h-4 fill-slate-950" />
                      <span>{giveLabel}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </>
                  )}
                </button>

                <p className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-brand-blue" /> {t('impact.donation.secure')}
                </p>
                <p className="mt-3 text-sm text-slate-500 text-center leading-relaxed">{t('impact.donation.impactNote')}</p>
                <p className="mt-2 text-sm text-slate-400 text-center leading-relaxed">{t('impact.donation.taxNote')}</p>
              </form>
              )}
            </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl lg:col-span-7">
            <h3 className="text-2xl leading-tight text-brand-ink md:text-3xl">{t('impact.donation.gives')}</h3>
            <ul className="mt-4 border-b border-brand-ink/15">
              {['g1', 'g2', 'g3'].map((k) => (
                <li key={k} className="flex items-start gap-3.5 border-t border-brand-ink/15 py-3.5 text-[17px] leading-relaxed text-slate-800 md:text-lg">
                  <Check size={21} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold-deep" /> {t(`impact.donation.${k}`)}
                </li>
              ))}
            </ul>
            <p className="mt-5 font-serif text-[1.35rem] font-semibold leading-snug text-brand-blue md:text-2xl">{t('impact.donation.thanks')}</p>
          </motion.div>
        </div>
      </section>

      {/* What we work on */}
      <section className="bg-[#FBF6EA] py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={t('impact.initiatives.title')} intro={t('impact.initiatives.desc')} />
          <div className="mt-6 grid gap-5 md:mt-12 md:grid-cols-3 md:gap-8">
            {projects.map(({ id, title, desc, src, focus }) => (
              <Link key={id} to={`/initiative/${id}`} className="group grid grid-cols-[6rem_minmax(0,1fr)] items-start gap-4 min-[370px]:grid-cols-[7.5rem_minmax(0,1fr)] md:block">
                <span className="block aspect-[4/5] overflow-hidden rounded-xl bg-brand-indigo md:aspect-[4/3]">
                  <SitePhoto src={src} alt="" style={{ objectPosition: focus }} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </span>
                <span className="block min-w-0">
                  <h3 className="long-words text-[1.4rem] leading-tight text-brand-ink transition-colors group-hover:text-brand-blue min-[370px]:text-[1.55rem] md:mt-5 md:text-3xl">{title}</h3>
                  <p className="mt-1 text-base leading-normal text-slate-700 max-md:line-clamp-5 md:mt-2 md:text-[17px] md:leading-relaxed">{desc}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-[17px] font-semibold text-brand-blue max-md:hidden">
                    {t('impact.more.explore')} <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* More ways to help */}
      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={t('impact.more.title')} intro={t('impact.more.desc')} className="mb-6 md:mb-10" />
          <LinkCards items={ways} />
        </div>
      </section>

      {/* Who the association is */}
      <MeanderBand className="relative z-10" />
      <section className="carpet-field py-12 text-white md:py-20">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-8 px-5 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-7">
            <SectionHeading dark title={t('impact.trust.title')} intro={t('impact.trust.desc')} />
            <div className="mt-8 flex flex-wrap gap-4 max-lg:hidden">
              <Link to="/governance" className={BUTTON_GOLD}>{t('impact.trust.cta')}</Link>
              <Link to="/imprint" className={BUTTON_OUTLINE}>{t('impact.trust.cta2')}</Link>
            </div>
          </div>
          <dl className="divide-y divide-white/20 border-y border-white/20 lg:col-span-5">
            {[
              { label: t('impact.trust.nameLabel'), value: t('siteUi.org.name') },
              { label: t('siteUi.impact.zvrLabel'), value: `1673049268 · ${t('siteUi.impact.zvrRegister')}` },
              { label: t('impact.trust.addressLabel'), value: `Schöpfleuthergasse 25, 1210 ${t('contact.info.vienna')}` },
            ].map(({ label, value }) => (
              <div key={label} className="py-3.5 md:py-4">
                <dt className="text-[15px] text-brand-gold">{label}</dt>
                <dd className="mt-0.5 text-[17px] leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="grid gap-3 sm:flex lg:hidden">
            <Link to="/governance" className={BUTTON_GOLD}>{t('impact.trust.cta')}</Link>
            <Link to="/imprint" className={BUTTON_OUTLINE}>{t('impact.trust.cta2')}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
