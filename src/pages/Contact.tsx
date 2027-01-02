import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { NewsletterSection } from '../components/NewsletterForm';
import PageHeader from '../components/PageHeader';
import { ALERT, BUTTON_MAIN, FIELD, LABEL, LinkRows, Part, TEXT_LINK } from '../components/PageParts';
import SectionHeading from '../components/SectionHeading';
import { cn } from '../lib/utils';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Schöpfleuthergasse 25, 1210 Wien');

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

  const row = 'group flex items-start gap-4 border-t-2 border-fg py-5';
  const value = 'mt-0.5 block font-head text-[1.45rem] font-semibold leading-[1.3] underline-offset-4 [overflow-wrap:anywhere] group-hover:underline md:text-[1.8rem]';

  return (
    <>
      <PageHeader photo="khoton" tag={t('contactPage.tag')} title={`${t('contactPage.title')} ${t('contactPage.titleItalic')}`} subtitle={t('contactPage.intro')} />

      {/* Half white with the addresses, half black with the form */}
      <div className="grid lg:grid-cols-2">
        <section className="on-white px-[1.15rem] py-[3.75rem] sm:px-8 md:py-[6.25rem] lg:pl-[max(3rem,calc(50vw-42rem))] lg:pr-16">
          <h2 className="title-3">{t('siteUi.org.name')}</h2>
          <p className="mt-3 text-fg/85">{t('siteUi.org.legalLine')}</p>

          <div className="mt-8 border-b-2 border-fg md:mt-12">
            <div className={row}>
              <MapPin size={25} aria-hidden="true" className="mt-1 shrink-0" />
              <div>
                <p>{t('contactPage.visit')}</p>
                <address className={cn(value, 'not-italic group-hover:no-underline')}>Schöpfleuthergasse 25, 1210 {t('contact.info.vienna')}</address>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={cn(TEXT_LINK, 'mt-1 inline-flex min-h-11 items-center gap-1.5')}>{t('contactPage.maps')} <ArrowUpRight size={18} aria-hidden="true" /></a>
              </div>
            </div>
            <a href="mailto:info@mongoliancenter.org" className={row}>
              <Mail size={25} aria-hidden="true" className="mt-1 shrink-0" />
              <span>{t('contactPage.email')}<span className={value}>info@mongoliancenter.org</span></span>
            </a>
            <a href="tel:+4367761160389" className={row}>
              <Phone size={25} aria-hidden="true" className="mt-1 shrink-0" />
              <span>{t('contactPage.phone')}<span className={value}>+43 677 611 603 89</span></span>
            </a>
          </div>
          <p className="mt-5 text-sm text-fg/80">{t('siteUi.impact.zvrLabel')} 1673049268 · {t('siteUi.impact.zvrRegister')}</p>
        </section>

        <section className="on-black px-[1.15rem] py-[3.75rem] sm:px-8 md:py-[6.25rem] lg:pl-16 lg:pr-[max(3rem,calc(50vw-42rem))]">
          <h2 className="title-3">{t('contactPage.formTitle')}</h2>
          <p className="mb-8 mt-3 text-fg/85">{t('contactPage.formIntro')}</p>

          {status === 'success' ? (
            <p role="status" className="border-l-8 border-fg py-2 pl-5 font-head text-[1.7rem] font-medium leading-[1.3]">{t('contactPage.success')}</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className={LABEL} htmlFor="c-first">{t('contactPage.firstName')}</label>
                  <input id="c-first" required maxLength={100} autoComplete="given-name" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} className={FIELD} />
                </div>
                <div>
                  <label className={LABEL} htmlFor="c-last">{t('contactPage.lastName')}</label>
                  <input id="c-last" required maxLength={100} autoComplete="family-name" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} className={FIELD} />
                </div>
              </div>

              <div>
                <label className={LABEL} htmlFor="c-email">{t('contactPage.yourEmail')}</label>
                <input id="c-email" type="email" required maxLength={200} autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={FIELD} />
              </div>

              <div>
                <label className={LABEL} htmlFor="c-topic">{t('contactPage.topic')}</label>
                <select id="c-topic" value={formData.topic} onChange={(e) => setFormData({ ...formData, topic: e.target.value })} className={FIELD}>
                  {TOPIC_KEYS.map((k) => <option key={k} value={k}>{t(`contactPage.${k}`)}</option>)}
                </select>
              </div>

              <div>
                <label className={LABEL} htmlFor="c-message">{t('contactPage.message')}</label>
                <textarea id="c-message" required rows={6} maxLength={5000} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder={t('contactPage.messagePh')} className={cn(FIELD, 'resize-none')} />
              </div>

              {/* Honeypot: real people never see or fill this */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Website
                  <input tabIndex={-1} autoComplete="off" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} />
                </label>
              </div>

              <label className="flex cursor-pointer items-start gap-3">
                <input type="checkbox" checked={formData.subscribe} onChange={(e) => setFormData({ ...formData, subscribe: e.target.checked })} className="mt-0.5 h-6 w-6 shrink-0 accent-white" />
                <span>{t('contactPage.newsletter')}</span>
              </label>

              <p className="text-sm text-fg/85">{t('contactPage.consent')} <Link to="/privacy" className="underline underline-offset-4 hover:no-underline">{t('contactPage.nameTitle')}</Link>.</p>

              {status === 'error' && <p role="alert" className={ALERT}>{t('contactPage.error')}</p>}

              <button type="submit" disabled={status === 'loading'} className={cn(BUTTON_MAIN, 'w-full')}>
                {status === 'loading' ? <><Loader2 className="animate-spin" size={21} /> {t('contactPage.sending')}</> : t('contactPage.send')}
              </button>
            </form>
          )}
        </section>
      </div>

      {/* Where to find what */}
      <Part>
        <SectionHeading title={t('siteUi.pages.contactQuick')} small className="mb-7 md:mb-10" />
        <LinkRows
          items={[
            { to: '/membership', title: t('nav.membership'), text: t('siteUi.pages.membershipText') },
            { to: '/events', title: t('nav.events'), text: t('siteUi.pages.eventsText') },
            { to: '/partners', title: t('partnersPage.navLabel'), text: t('siteUi.pages.partnersText') },
          ]}
        />
      </Part>

      <NewsletterSection />
    </>
  );
}
