import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import SEO from '../components/SEO';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { BackLink, BUTTON_BLUE, PAGE_TOP } from '../components/PageParts';
import { getJob, submitApplication, type Job } from '../services/careers';
import { JobMeta, formatDeadline } from './Careers';

const inputClass =
  'w-full px-4 py-3 bg-white border border-slate-400 rounded-lg text-brand-ink placeholder:text-slate-500 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors text-base';
const labelClass = 'block mb-1.5 text-base font-semibold text-slate-700';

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

  const onSubmit = async (e: React.FormEvent) => {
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

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      {job && <SEO title={job.title} />}
      <div className="mx-auto max-w-7xl px-5 pb-14 sm:px-6 md:pb-20 lg:px-8">
        <BackLink to="/careers">{t('careers.back')}</BackLink>

        {loading ? (
          <div className="flex justify-center py-24">
            <Loader2 className="animate-spin text-brand-gold" size={32} />
          </div>
        ) : !job || !isOpen ? (
          <p className="py-16 text-lg text-brand-ink">{t('careers.closed')}</p>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_26rem] items-start gap-9 lg:gap-16">
            <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="max-sm:long-words mb-3 text-[2.1rem] leading-[1.1] text-brand-ink md:text-5xl">{job.title}</h1>
              <JobMeta job={job} />
              {job.deadline && (
                <p className="mt-3 text-base text-slate-500">
                  {t('careers.deadline')}: <span className="text-brand-ink font-medium">{formatDeadline(job.deadline, locale)}</span>
                </p>
              )}

              {job.description && (
                <section className="mt-7 border-t border-slate-200 pt-6 md:mt-10 md:pt-8">
                  <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink">{t('careers.aboutRole')}</h2>
                  <p className="whitespace-pre-line text-[17px] leading-relaxed text-slate-700 md:text-lg">{job.description}</p>
                </section>
              )}
              {job.requirements && (
                <section className="mt-7 border-t border-slate-200 pt-6 md:mt-10 md:pt-8">
                  <h2 className="mb-3 text-[1.65rem] leading-tight text-brand-ink">{t('careers.requirements')}</h2>
                  <p className="whitespace-pre-line text-[17px] leading-relaxed text-slate-700 md:text-lg">{job.requirements}</p>
                </section>
              )}
            </motion.article>

            <aside className="-mx-5 bg-[#FBF6EA] px-5 py-8 sm:mx-0 sm:rounded-2xl sm:p-8 lg:sticky lg:top-44" id="apply">
              {sent ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-12 h-12 text-brand-blue mx-auto mb-4" />
                  <h2 className="text-2xl font-serif text-brand-ink mb-2">{t('careers.form.successTitle')}</h2>
                  <p className="text-slate-600">{t('careers.form.successText')}</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <h2 className="text-2xl font-serif text-brand-ink">{t('careers.form.title')}</h2>

                  <div>
                    <label className={labelClass} htmlFor="app-name">{t('careers.form.name')}</label>
                    <input id="app-name" required maxLength={200} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} autoComplete="name" />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="app-email">{t('careers.form.email')}</label>
                    <input id="app-email" type="email" required maxLength={200} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} autoComplete="email" />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="app-phone">{t('careers.form.phone')}</label>
                    <input id="app-phone" type="tel" maxLength={60} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} autoComplete="tel" />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="app-cv">{t('careers.form.cv')}</label>
                    <input id="app-cv" type="url" maxLength={500} value={form.cvUrl} onChange={(e) => setForm({ ...form, cvUrl: e.target.value })} className={inputClass} placeholder="https://" />
                    <p className="mt-1.5 text-sm text-slate-500">{t('careers.form.cvHelp')}</p>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="app-linkedin">{t('careers.form.linkedin')}</label>
                    <input id="app-linkedin" type="url" maxLength={500} value={form.linkedinUrl} onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })} className={inputClass} placeholder="https://" />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="app-message">{t('careers.form.message')}</label>
                    <textarea id="app-message" required rows={5} maxLength={5000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-none`} />
                  </div>

                  {/* Honeypot: real people never see or fill this */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label>
                      Website
                      <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
                    </label>
                  </div>

                  <label className="flex items-start gap-3 text-sm text-slate-600 leading-snug cursor-pointer">
                    <input type="checkbox" required checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-0.5 h-5 w-5 shrink-0 accent-[#0066B3]" />
                    <span>
                      {t('careers.form.consent')}{' '}
                      <Link to="/privacy" className="underline hover:text-brand-blue">{t('footer.privacy', { defaultValue: 'Privacy Policy' })}</Link>
                    </span>
                  </label>

                  {error && <p role="alert" className="text-base text-red-600">{t('careers.form.error')}</p>}

                  <button
                    type="submit"
                    disabled={sending}
                    className={`${BUTTON_BLUE} group w-full disabled:opacity-50`}
                  >
                    {sending ? (
                      <span className="animate-pulse">{t('careers.form.sending')}</span>
                    ) : (
                      <>
                        <span>{t('careers.form.submit')}</span>
                        <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
