import { motion } from 'motion/react';
import PageHeader from '../components/PageHeader';
import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, ArrowUpRight, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NewsletterSection } from '../components/NewsletterForm';
import { BUTTON_BLUE, PAGE_TOP } from '../components/PageParts';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Schöpfleuthergasse 25, 1210 Wien');

const inputClass =
  'w-full bg-white border border-slate-400 rounded-lg px-4 py-3 text-base text-brand-ink placeholder:text-slate-500 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors';
const labelClass = 'block mb-1.5 text-base font-semibold text-slate-700';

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

  const row = 'flex items-start gap-4 py-3.5 md:py-4';
  const rowIcon = 'mt-1 shrink-0 text-brand-gold-deep';
  const rowLabel = 'block text-[15px] text-slate-600';
  const rowValue = 'block font-serif text-[1.35rem] font-semibold leading-snug text-brand-ink';

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      <PageHeader photo="khoton" tag={t('contactPage.tag')} title={t('contactPage.title')} italic={t('contactPage.titleItalic')} subtitle={t('contactPage.intro')} />

      <section className="py-10 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-9 px-5 sm:px-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-y-10 lg:px-8">
          {/* Details */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-5">
            <h2 className="text-[1.75rem] leading-tight text-brand-ink md:text-4xl">{t('siteUi.org.name')}</h2>
            <p className="mt-1.5 text-base text-slate-600">{t('siteUi.org.legalLine')}</p>

            <div className="mt-5 divide-y divide-brand-ink/15 border-y border-brand-ink/15 md:mt-7">
              <div className={row}>
                <MapPin size={22} aria-hidden="true" className={rowIcon} />
                <div>
                  <p className={rowLabel}>{t('contactPage.visit')}</p>
                  <address className={`${rowValue} not-italic`}>Schöpfleuthergasse 25, 1210 {t('contact.info.vienna')}</address>
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-[17px] font-semibold text-brand-blue transition-colors hover:text-brand-ink">
                    {t('contactPage.maps')} <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <a href="mailto:info@mongoliancenter.org" className={`${row} group`}>
                <Mail size={22} aria-hidden="true" className={rowIcon} />
                <span>
                  <span className={rowLabel}>{t('contactPage.email')}</span>
                  <span className={`${rowValue} break-all transition-colors group-hover:text-brand-blue`}>info@mongoliancenter.org</span>
                </span>
              </a>
              <a href="tel:+4367761160389" className={`${row} group`}>
                <Phone size={22} aria-hidden="true" className={rowIcon} />
                <span>
                  <span className={rowLabel}>{t('contactPage.phone')}</span>
                  <span className={`${rowValue} transition-colors group-hover:text-brand-blue`}>+43 677 611 603 89</span>
                </span>
              </a>
            </div>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{t('siteUi.impact.zvrLabel')} 1673049268 · {t('siteUi.impact.zvrRegister')}</p>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            <div className="-mx-5 bg-[#FBF6EA] px-5 py-9 sm:mx-0 sm:rounded-2xl sm:p-10">
              <h2 className="text-[1.9rem] leading-tight text-brand-ink md:text-4xl">{t('contactPage.formTitle')}</h2>
              <p className="mb-6 mt-2 text-[17px] text-slate-700 md:mb-8">{t('contactPage.formIntro')}</p>

              {status === 'success' ? (
                <div role="status" className="text-center py-10">
                  <CheckCircle2 className="w-12 h-12 text-brand-blue mx-auto mb-4" />
                  <p className="text-lg font-serif text-brand-ink max-w-md mx-auto">{t('contactPage.success')}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                  <div className="grid gap-4 md:grid-cols-2 md:gap-5">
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

                  <label className="flex items-start gap-3 cursor-pointer text-base text-slate-700">
                    <input type="checkbox" checked={formData.subscribe} onChange={(e) => setFormData({ ...formData, subscribe: e.target.checked })} className="mt-1 h-5 w-5 shrink-0 accent-[#0066B3]" />
                    <span>{t('contactPage.newsletter')}</span>
                  </label>

                  <p className="text-[15px] leading-relaxed text-slate-600">
                    {t('contactPage.consent')} <Link to="/privacy" className="underline hover:text-brand-blue">{t('contactPage.nameTitle')}</Link>.
                  </p>

                  {status === 'error' && (
                    <div role="alert" className="p-3.5 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm flex items-start gap-2.5">
                      <AlertCircle className="shrink-0 w-4 h-4 mt-0.5" />
                      <p>{t('contactPage.error')}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className={`${BUTTON_BLUE} group w-full disabled:opacity-60`}
                  >
                    {status === 'loading' ? (
                      <><Loader2 className="animate-spin" size={16} /> {t('contactPage.sending')}</>
                    ) : (
                      <>
                        <span>{t('contactPage.send')}</span>
                        <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Where to find what */}
          <div className="lg:col-span-5">
            <h2 className="mb-3 text-2xl leading-tight text-brand-ink">{t('siteUi.pages.contactQuick')}</h2>
            <ul className="divide-y divide-brand-ink/15 border-y border-brand-ink/15">
              {[
                { to: '/membership', title: t('nav.membership'), text: t('siteUi.pages.membershipText') },
                { to: '/events', title: t('nav.events'), text: t('siteUi.pages.eventsText') },
                { to: '/partners', title: t('partnersPage.navLabel'), text: t('siteUi.pages.partnersText') },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="group flex items-center justify-between gap-5 py-3.5">
                    <span>
                      <span className="block text-[17px] font-semibold text-brand-ink transition-colors group-hover:text-brand-blue">{link.title}</span>
                      <span className="block text-base text-slate-600">{link.text}</span>
                    </span>
                    <ArrowRight size={20} aria-hidden="true" className="shrink-0 text-brand-blue transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
