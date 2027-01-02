import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { Check, CheckCircle2, Clock, Loader2, Mail, ShieldCheck } from 'lucide-react';
import { BANK_TRANSFER_READY, DONATION_PAYPAL_ACCOUNT } from '../config/donations';
import { PROJECT_PHOTOS } from '../data/projects';
import { cn } from '../lib/utils';
import { KeyLine } from '../components/MongolianDesign';
import PageHeader from '../components/PageHeader';
import { ALERT, BUTTON_LINE, BUTTON_MAIN, LinkRows, Part, WRAP } from '../components/PageParts';
import { SitePhoto } from '../components/Photo';
import { ON_PHOTO, ZOOM } from '../components/PictureWall';
import SectionHeading from '../components/SectionHeading';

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

  const handleDonateSubmit = (e: FormEvent) => {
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
    photo: PROJECT_PHOTOS[id],
  }));

  const ways = [
    { key: 'w1', to: '/membership' },
    { key: 'w2', to: '/careers' },
    { key: 'w3', to: '/contact' },
    ...(BANK_TRANSFER_READY ? [{ key: 'w4', to: 'mailto:info@mongoliancenter.org?subject=Donation%20by%20bank%20transfer' }] : []),
  ].map(({ key, to }) => ({ to, title: t(`impact.more.${key}Title`), text: t(`impact.more.${key}Desc`) }));

  return (
    <>
      {/* Thank you, after a donation */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="on-black fixed bottom-6 left-1/2 z-50 flex w-[min(34rem,calc(100vw-2rem))] -translate-x-1/2 items-center gap-4 border-2 border-white px-5 py-4"
          >
            <CheckCircle2 size={34} aria-hidden="true" className="shrink-0" />
            <div>
              <p className="text-lg font-bold">{t('impact.donation.successTitle')}</p>
              <p>{t('impact.donation.successDesc')}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <PageHeader photo="herders" tag={t('impact.tag')} title={`${t('impact.title')} ${t('impact.titleItalic')}`} subtitle={t('impact.subtitle')} />

      {/* Donation: half white with the reasons, half black with the donation itself */}
      <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <section className="on-white px-[1.15rem] py-[3.75rem] sm:px-8 md:py-[6.25rem] lg:pl-[max(3rem,calc(50vw-42rem))] lg:pr-16">
          <SectionHeading title={['title1', 'title2', 'title3', 'title4'].map((k) => t(`impact.donation.${k}`)).join(' ')} intro={t('impact.donation.mainDesc')} small />
          <h3 className="mt-10 text-[1.6rem] md:mt-16 md:text-[1.9rem]">{t('impact.donation.gives')}</h3>
          <ul className="mt-4 border-b-2 border-fg">
            {['g1', 'g2', 'g3'].map((k) => (
              <li key={k} className="flex items-start gap-4 border-t-2 border-fg py-4 md:text-xl"><Check size={24} aria-hidden="true" className="mt-0.5 shrink-0" /> {t(`impact.donation.${k}`)}</li>
            ))}
          </ul>
          <p className="mt-7 font-head text-[1.5rem] font-semibold leading-[1.3] md:text-[1.8rem]">{t('impact.donation.thanks')}</p>
        </section>

        <section className="on-black flex flex-col justify-center px-[1.15rem] py-[3.75rem] sm:px-8 md:py-[6.25rem] lg:px-14 lg:pr-[max(3rem,calc(50vw-42rem))]">
          {!DONATION_PAYPAL_ACCOUNT ? (
            <>
              <p className="flex items-center gap-2.5 text-lg font-semibold"><Clock size={23} aria-hidden="true" /> {t('impact.donation.pendingTag')}</p>
              <h3 className="title-3 mt-4 uppercase">{t('impact.donation.pendingTitle')}</h3>
              <p className="mt-5">{t('impact.donation.pendingText')}</p>
              <p className="mt-3">{t('impact.donation.pendingAsk')}</p>
              <a href="mailto:info@mongoliancenter.org?subject=Donation" className={cn(BUTTON_MAIN, 'mt-8')}><Mail size={21} aria-hidden="true" /> {t('impact.donation.pendingCta')}</a>
              <p className="mt-6 text-sm text-fg/80">{t('impact.donation.taxNote')}</p>
            </>
          ) : (
            <form onSubmit={handleDonateSubmit}>
              <h3 className="title-3 mb-6 uppercase">{t('impact.donation.oneTime')}</h3>
              <div role="radiogroup" aria-label={t('impact.donation.chooseAmount')} className="grid grid-cols-2 gap-2.5">
                {donationAmounts.map((opt) => {
                  const active = selectedAmount === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => { setSelectedAmount(opt.value); setError(null); }}
                      className={cn('border-2 border-fg py-4 font-head text-[1.9rem] font-semibold transition-colors', active ? 'bg-fg text-bg' : 'hover:bg-fg/15')}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              <div className={cn('mt-2.5 flex items-center border-2 px-5', selectedAmount === 'custom' ? 'border-fg' : 'border-fg/50')}>
                <span className="mr-3 font-head text-[1.6rem]">€</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  inputMode="decimal"
                  aria-label={t('siteUi.impact.customAmount')}
                  placeholder={t('impact.donation.customPlaceholder')}
                  className="min-h-[3.6rem] w-full bg-transparent text-lg outline-none placeholder:text-fg/60"
                  value={customAmount}
                  onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount('custom'); setError(null); }}
                  onClick={() => setSelectedAmount('custom')}
                />
              </div>
              {error && <p role="alert" className={cn(ALERT, 'mt-4')}>{error}</p>}
              <button type="submit" disabled={loadingAmount !== null} className={cn(BUTTON_MAIN, 'mt-6 w-full')}>
                {loadingAmount !== null ? <><Loader2 className="animate-spin" size={21} /> {t('siteUi.impact.processing')}</> : giveLabel}
              </button>
              <p className="mt-5 flex items-center gap-2.5 text-sm"><ShieldCheck size={19} aria-hidden="true" /> {t('impact.donation.secure')}</p>
              <p className="mt-3 text-sm text-fg/80">{t('impact.donation.impactNote')}</p>
              <p className="mt-2 text-sm text-fg/80">{t('impact.donation.taxNote')}</p>
            </form>
          )}
        </section>
      </div>

      {/* What we work on: three tall photos from edge to edge */}
      <section className="on-black pt-[3.75rem] md:pt-[6.25rem]">
        <div className={WRAP}><SectionHeading title={t('impact.initiatives.title')} intro={t('impact.initiatives.desc')} className="mb-8 md:mb-14" /></div>
        <div className="grid gap-1 md:grid-cols-3">
          {projects.map(({ id, title, desc, photo }) => (
            <Link key={id} to={`/initiative/${id}`} className="group relative block h-[23rem] overflow-hidden md:h-[36rem] lg:h-[44rem]">
              <SitePhoto {...photo} sizes="(max-width: 767px) 150vw, 75vw" className={ZOOM} />
              <span className={cn(ON_PHOTO, 'block px-[1.15rem] pb-5 pt-28 sm:px-8 md:px-6 md:pb-8')}>
                <h3 className="long-words text-[1.9rem] uppercase underline-offset-[7px] group-hover:underline lg:text-[2.4rem]">{title}</h3>
                <span className="mt-2 block text-pretty font-sans text-base font-normal leading-normal lg:text-lg">{desc}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* More ways to help */}
      <Part>
        <SectionHeading title={t('impact.more.title')} intro={t('impact.more.desc')} className="mb-7 md:mb-12" />
        <LinkRows items={ways} />
      </Part>

      {/* Who the association is */}
      <KeyLine />
      <Part black>
        <div className="grid gap-x-16 gap-y-9 lg:grid-cols-2 lg:items-end">
          <div>
            <SectionHeading title={t('impact.trust.title')} intro={t('impact.trust.desc')} />
            <div className="mt-8 flex flex-wrap gap-2.5">
              <Link to="/governance" className={BUTTON_MAIN}>{t('impact.trust.cta')}</Link>
              <Link to="/imprint" className={BUTTON_LINE}>{t('impact.trust.cta2')}</Link>
            </div>
          </div>
          <dl className="border-b border-fg/40">
            {[
              { label: t('impact.trust.nameLabel'), value: t('siteUi.org.name') },
              { label: t('siteUi.impact.zvrLabel'), value: `1673049268 · ${t('siteUi.impact.zvrRegister')}` },
              { label: t('impact.trust.addressLabel'), value: `Schöpfleuthergasse 25, 1210 ${t('contact.info.vienna')}` },
            ].map(({ label, value }) => (
              <div key={label} className="border-t border-fg/40 py-4">
                <dt className="text-fg/80">{label}</dt>
                <dd className="mt-0.5 text-lg font-semibold leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Part>
    </>
  );
}
