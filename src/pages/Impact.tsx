import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import { BUTTON, LinkList, PAGE_TOP } from '../components/PageParts';
import { BANK_TRANSFER_READY, DONATION_PAYPAL_ACCOUNT } from '../config/donations';

const PROJECTS = ['preservation', 'bridge', 'exchange'] as const;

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

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      {showSuccess && (
        <div role="status" className="fixed inset-x-4 bottom-6 z-50 mx-auto max-w-md rounded bg-brand-indigo px-6 py-4 text-white shadow-xl">
          <p className="font-semibold">{t('impact.donation.successTitle')}</p>
          <p className="mt-0.5 text-white/90">{t('impact.donation.successDesc')}</p>
        </div>
      )}

      <PageHeader photo="herders" title={t('nav.impact')} subtitle={t('siteUi.plain.donate')} />

      <section className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-6 py-12 md:py-16 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          {!DONATION_PAYPAL_ACCOUNT ? (
            <div className="border-l-4 border-brand-blue bg-brand-mist p-6 md:p-8">
              <h2 className="text-2xl">{t('impact.donation.pendingTag')}</h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-800">{t('siteUi.plain.donateSoon')}</p>
              <p className="mt-3 text-lg leading-relaxed text-slate-800">{t('impact.donation.pendingAsk')}</p>
              <a href="mailto:info@mongoliancenter.org?subject=Donation" className={`mt-6 ${BUTTON}`}>{t('impact.donation.pendingCta')}</a>
              <p className="mt-3 text-slate-700">info@mongoliancenter.org</p>
            </div>
          ) : (
            <form onSubmit={handleDonateSubmit} className="border border-slate-300 p-6 md:p-8">
              <h2 className="mb-5 text-2xl">{t('impact.donation.oneTime')}</h2>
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
                        className={`py-4 rounded border text-xl font-semibold transition-colors ${
                          active ? 'border-brand-blue bg-brand-blue text-white' : 'border-slate-300 text-brand-ink hover:border-brand-blue'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  className={`mt-3 flex items-center px-5 py-3.5 rounded border transition-colors ${
                    selectedAmount === 'custom' ? 'border-brand-ink' : 'border-slate-300'
                  }`}
                >
                  <span className="text-lg text-slate-400 mr-3">€</span>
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
                  <div role="alert" className="mt-4 p-3.5 bg-red-50 border border-red-200 text-red-600 rounded text-sm flex items-start gap-2.5 font-medium">
                    <AlertCircle className="shrink-0 w-4 h-4 mt-0.5" />
                    <p>{error}</p>
                  </div>
                )}

                <button type="submit" disabled={loadingAmount !== null} className={`mt-6 w-full ${BUTTON} disabled:opacity-70`}>
                  {loadingAmount !== null ? <><Loader2 className="h-5 w-5 animate-spin" /> {t('siteUi.impact.processing')}</> : giveLabel}
                </button>
                <p className="mt-4 text-slate-700">{t('impact.donation.secure')}</p>
            </form>
          )}
        </div>
        <div className="lg:col-span-6">
          <h2 className="mb-6 text-2xl">{t('siteUi.plain.otherHelp')}</h2>
          <LinkList
            items={[
              { to: '/membership', title: t('impact.more.w1Title'), text: t('siteUi.pages.membershipText') },
              { to: '/careers', title: t('siteUi.careers.volunteer'), text: t('impact.more.w2Desc') },
              { to: '/partners', title: t('partnersPage.navLabel'), text: t('impact.more.w3Desc') },
            ]}
          />
          {BANK_TRANSFER_READY && (
            <p className="mt-6 leading-relaxed text-slate-800">
              <strong>{t('impact.more.w4Title')}:</strong> {t('impact.more.w4Desc')}{' '}
              <a href="mailto:info@mongoliancenter.org?subject=Donation%20by%20bank%20transfer" className="text-brand-blue underline underline-offset-4">info@mongoliancenter.org</a>
            </p>
          )}
        </div>
      </section>

      <section className="bg-brand-mist py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="mb-7 text-2xl md:text-3xl">{t('impact.initiatives.tag')}</h2>
          <LinkList items={PROJECTS.map((id) => ({ to: `/initiative/${id}`, title: t(`impact.initiatives.${id}`), text: t(`impact.initiatives.${id}Desc`) }))} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20 lg:px-8">
        <h2 className="mb-6 text-2xl md:text-3xl">{t('impact.trust.cardTitle')}</h2>
        <address className="text-lg leading-relaxed text-slate-800 not-italic">
          {t('siteUi.org.name')}
          <br />
          Schöpfleuthergasse 25, 1210 {t('contact.info.vienna')}
          <br />
          {t('siteUi.impact.zvrLabel')} 1673049268, {t('siteUi.impact.zvrRegister')}
        </address>
        <div className="mt-8 max-w-3xl">
          <LinkList
            items={[
              { to: '/governance', title: t('siteUi.about.govGovernance'), text: t('siteUi.about.govGovernanceText') },
              { to: '/imprint', title: t('siteUi.about.govImprint'), text: t('siteUi.about.govImprintText') },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
