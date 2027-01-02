import PageHeader from '../components/PageHeader';
import { BUTTON, LinkList, PAGE_TOP, TEXT_LINK } from '../components/PageParts';
import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import NewsletterForm from '../components/NewsletterForm';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Schöpfleuthergasse 25, 1210 Wien');

const inputClass =
  'w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors';
const labelClass = 'block mb-2 text-sm font-semibold text-slate-600';

const TOPIC_KEYS = ['t1', 't2', 't3', 't4', 't5', 't6'] as const;

export default function Contact() {
  const { t, i18n } = useTranslation();
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', topic: 't1', message: '', subscribe: false, website: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;
    if (formData.website) {
      // Hidden field filled in: a bot. Pretend success.
      setStatus('success');
      return;
    }
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          subject: t(`contactPage.${formData.topic}`, { lng: 'en' }),
          message: formData.message,
        }),
      });
      if (!res.ok) throw new Error('Failed to send contact form');

      if (formData.subscribe) {
        try {
          await fetch('/api/newsletter/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: formData.email, lang: (i18n.language || 'en').slice(0, 2) }),
          });
        } catch (err) {
          console.error('Newsletter subscription failed during contact form submission:', err);
        }
      }

      setStatus('success');
      setFormData({ firstName: '', lastName: '', email: '', topic: 't1', message: '', subscribe: false, website: '' });
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      <PageHeader title={t('nav.contact')} subtitle={t('contactPage.intro')} />

      <section className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-6 py-12 md:py-16 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <h2 className="mb-6 text-2xl md:text-3xl">{t('contactPage.formTitle')}</h2>
              {status === 'success' ? (
                <div role="status" className="border-l-4 border-brand-blue bg-brand-mist p-6">
                  <p className="text-lg text-brand-ink">{t('contactPage.success')}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass} htmlFor="c-first">{t('contactPage.firstName')}</label>
                      <input id="c-first" required maxLength={100} autoComplete="given-name" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="c-last">{t('contactPage.lastName')}</label>
                      <input id="c-last" required maxLength={100} autoComplete="family-name" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="c-email">{t('contactPage.yourEmail')}</label>
                    <input id="c-email" type="email" required maxLength={200} autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="c-topic">{t('contactPage.topic')}</label>
                    <select id="c-topic" value={formData.topic} onChange={(e) => setFormData({ ...formData, topic: e.target.value })} className={inputClass}>
                      {TOPIC_KEYS.map((k) => (
                        <option key={k} value={k}>{t(`contactPage.${k}`)}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="c-message">{t('contactPage.message')}</label>
                    <textarea id="c-message" required rows={6} maxLength={5000} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder={t('contactPage.messagePh')} className={`${inputClass} resize-none`} />
                  </div>

                  {/* Honeypot: real people never see or fill this */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label>
                      Website
                      <input tabIndex={-1} autoComplete="off" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} />
                    </label>
                  </div>

                  <label className="flex items-start gap-3 text-slate-800 cursor-pointer">
                    <input type="checkbox" checked={formData.subscribe} onChange={(e) => setFormData({ ...formData, subscribe: e.target.checked })} className="mt-1 h-4 w-4 accent-brand-blue" />
                    <span>{t('contactPage.newsletter')}</span>
                  </label>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    {t('contactPage.consent')} <Link to="/privacy" className="underline hover:text-brand-blue">{t('contactPage.nameTitle')}</Link>.
                  </p>

                  {status === 'error' && (
                    <div role="alert" className="p-3.5 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm flex items-start gap-2.5">
                      <AlertCircle className="shrink-0 w-4 h-4 mt-0.5" />
                      <p>{t('contactPage.error')}</p>
                    </div>
                  )}

                  <button type="submit" disabled={status === 'loading'} className={`${BUTTON} disabled:opacity-60`}>
                    {status === 'loading' ? <><Loader2 className="animate-spin" size={18} /> {t('contactPage.sending')}</> : t('contactPage.send')}
                  </button>
                </form>
              )}
        </div>

        <aside className="lg:col-span-5">
          <h2 className="text-2xl">{t('siteUi.org.name')}</h2>
          <address className="mt-4 text-lg leading-relaxed text-slate-800 not-italic">
            Schöpfleuthergasse 25
            <br />
            1210 {t('contact.info.vienna')}
            <br />
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>{t('contactPage.maps')}</a>
          </address>
          <p className="mt-5 text-lg leading-loose">
            <a href="mailto:info@mongoliancenter.org" className={TEXT_LINK}>info@mongoliancenter.org</a>
            <br />
            <a href="tel:+4367761160389" className={TEXT_LINK}>+43 677 611 603 89</a>
          </p>
          <p className="mt-5 leading-relaxed text-slate-700">{t('siteUi.org.legalLine')}, {t('siteUi.impact.zvrLabel')} 1673049268</p>

          <h2 className="mt-12 mb-4 text-xl">{t('siteUi.pages.contactQuick')}</h2>
          <LinkList
            items={[
              { to: '/membership', title: t('nav.membership') },
              { to: '/events', title: t('nav.events') },
              { to: '/partners', title: t('partnersPage.navLabel') },
            ]}
          />
        </aside>
      </section>

      <section className="bg-brand-mist py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-5 px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="text-2xl">{t('siteUi.plain.newsletter')}</h2>
            <p className="mt-2 leading-relaxed text-slate-800">{t('news.newsletter.desc')}</p>
          </div>
          <div className="lg:col-span-7"><NewsletterForm /></div>
        </div>
      </section>
    </div>
  );
}
