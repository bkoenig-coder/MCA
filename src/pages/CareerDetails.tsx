import { useEffect, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getJob, submitApplication, type Job } from '../services/careers';
import { cn } from '../lib/utils';
import { DETAIL_TITLE, DetailTop, Missing } from '../components/DetailParts';
import { ALERT, BUTTON_MAIN, FIELD, LABEL, Waiting } from '../components/PageParts';
import SEO from '../components/SEO';
import { JobMeta, formatDeadline } from './Careers';

export default function CareerDetails() {
  const { id } = useParams();
  const { t } = useTranslation();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', linkedinUrl: '', cvUrl: '', message: '', consent: false, website: '' });

  useEffect(() => {
    let alive = true;
    setLoading(true);
    if (!id) {
      setLoading(false);
      return;
    }
    getJob(id)
      .then((j) => alive && setJob(j))
      .catch((e) => {
        console.error('Could not load role:', e);
        if (alive) setJob(null);
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [id]);

  const locale = t('common.locale', { defaultValue: 'en-GB' });
  const isOpen = !!job && job.status === 'open' && (!job.deadline || job.deadline >= new Date().toISOString().slice(0, 10));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!job || sending) return;
    if (form.website) {
      // Hidden field filled in: a bot. Pretend success.
      setSent(true);
      return;
    }
    setSending(true);
    setError(false);
    try {
      await submitApplication({
        jobId: job.id,
        jobTitle: job.title,
        name: form.name,
        email: form.email,
        phone: form.phone,
        linkedinUrl: form.linkedinUrl,
        cvUrl: form.cvUrl,
        message: form.message,
      });
      setSent(true);
    } catch (err) {
      console.error('Application failed:', err);
      setError(true);
    } finally {
      setSending(false);
    }
  };

  if (loading) return <Waiting className="on-black min-h-screen items-center" />;
  if (!job || !isOpen) return <Missing text={t('careers.closed')} to="/careers" back={t('careers.back')} />;

  return (
    <>
      <SEO title={job.title} />
      <DetailTop to="/careers" back={t('careers.back')}>
        <h1 className={cn(DETAIL_TITLE, 'max-w-[18em] lg:text-[4.2rem]')}>{job.title}</h1>
        <JobMeta job={job} className="mt-4 md:text-xl" />
        {job.deadline && <p className="mt-2">{t('careers.deadline')}: <span className="font-semibold">{formatDeadline(job.deadline, locale)}</span></p>}
      </DetailTop>

      {/* Half white with the description, half black with the form */}
      <div className="grid lg:grid-cols-2">
        <article className="on-white space-y-12 px-[1.15rem] py-[3.75rem] sm:px-8 md:py-[6.25rem] lg:pl-[max(3rem,calc(50vw-42rem))] lg:pr-16">
          {[
            { title: t('careers.aboutRole'), text: job.description },
            { title: t('careers.requirements'), text: job.requirements },
          ].filter((part) => part.text).map((part) => (
            <section key={part.title}>
              <h2 className="title-3">{part.title}</h2>
              <p className="mt-4 whitespace-pre-line leading-[1.65] [overflow-wrap:anywhere] md:text-xl md:leading-[1.65]">{part.text}</p>
            </section>
          ))}
        </article>

        <aside id="apply" className="on-black px-[1.15rem] py-[3.75rem] sm:px-8 md:py-[6.25rem] lg:pl-16 lg:pr-[max(3rem,calc(50vw-42rem))]">
          {sent ? (
            <div role="status">
              <h2 className="title-3">{t('careers.form.successTitle')}</h2>
              <p className="mt-4">{t('careers.form.successText')}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <h2 className="title-3 pb-3">{t('careers.form.title')}</h2>
              <div>
                <label className={LABEL} htmlFor="app-name">{t('careers.form.name')}</label>
                <input id="app-name" required maxLength={200} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={FIELD} autoComplete="name" />
              </div>
              <div>
                <label className={LABEL} htmlFor="app-email">{t('careers.form.email')}</label>
                <input id="app-email" type="email" required maxLength={200} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={FIELD} autoComplete="email" />
              </div>
              <div>
                <label className={LABEL} htmlFor="app-phone">{t('careers.form.phone')}</label>
                <input id="app-phone" type="tel" maxLength={60} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={FIELD} autoComplete="tel" />
              </div>
              <div>
                <label className={LABEL} htmlFor="app-cv">{t('careers.form.cv')}</label>
                <input id="app-cv" type="url" maxLength={500} value={form.cvUrl} onChange={(e) => setForm({ ...form, cvUrl: e.target.value })} className={FIELD} placeholder="https://" />
                <p className="mt-2 text-sm text-fg/80">{t('careers.form.cvHelp')}</p>
              </div>
              <div>
                <label className={LABEL} htmlFor="app-linkedin">{t('careers.form.linkedin')}</label>
                <input id="app-linkedin" type="url" maxLength={500} value={form.linkedinUrl} onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })} className={FIELD} placeholder="https://" />
              </div>
              <div>
                <label className={LABEL} htmlFor="app-message">{t('careers.form.message')}</label>
                <textarea id="app-message" required rows={5} maxLength={5000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={cn(FIELD, 'resize-none')} />
              </div>

              {/* Honeypot: real people never see or fill this */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Website
                  <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
                </label>
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-sm">
                <input type="checkbox" required checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="h-6 w-6 shrink-0 accent-white" />
                <span>{t('careers.form.consent')} <Link to="/privacy" className="underline underline-offset-4 hover:no-underline">{t('footer.privacy', { defaultValue: 'Privacy Policy' })}</Link></span>
              </label>

              {error && <p role="alert" className={ALERT}>{t('careers.form.error')}</p>}
              <button type="submit" disabled={sending} className={cn(BUTTON_MAIN, 'w-full')}>{sending ? t('careers.form.sending') : t('careers.form.submit')}</button>
            </form>
          )}
        </aside>
      </div>
    </>
  );
}
