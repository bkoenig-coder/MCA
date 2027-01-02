import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, HandHelping, IdCard, Loader2, Mail, Music } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { LinkCards, PAGE_TOP } from '../components/PageParts';
import { isMissingTable, listOpenJobs, type Job } from '../services/careers';
import { longDate } from '../lib/dates';

export const formatDeadline = (date: string | null, locale: string) => longDate(date, locale);

export function JobMeta({ job }: { job: Job }) {
  const parts = [job.department, job.location, job.employmentType].filter(Boolean);
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.12em] font-semibold text-slate-500">
      {parts.map((p, i) => (
        <span key={i} className="flex items-center gap-3">
          {i > 0 && <span aria-hidden="true" className="w-1 h-1 rotate-45 bg-brand-gold" />}
          {p}
        </span>
      ))}
    </p>
  );
}

export default function Careers() {
  const { t } = useTranslation();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    listOpenJobs()
      .then((rows) => alive && setJobs(rows))
      .catch((e) => {
        // Tables not created yet: show the normal "no open positions" state instead of an error.
        if (isMissingTable(e)) return;
        console.error('Could not load careers:', e);
        if (alive) setFailed(true);
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const locale = t('common.locale', { defaultValue: 'en-GB' });

  return (
    <div className={`${PAGE_TOP} bg-white min-h-screen text-slate-900 font-sans`}>
      <PageHeader photo="orkhon" tag={t('careers.tag')} title={t('careers.title')} subtitle={t('careers.intro')} />

      {/* Open positions */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-serif text-brand-ink mb-8">{t('careers.openRoles')}</h2>

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="animate-spin text-brand-gold" size={32} />
            </div>
          ) : failed ? (
            <p className="text-slate-600 py-6 border-t border-slate-200">{t('careers.loadError')}</p>
          ) : jobs.length === 0 ? (
            <div className="rounded-2xl border border-brand-gold/30 bg-[#FBF6EA] p-7 md:p-8">
              <p className="text-lg text-brand-ink">{t('careers.noRoles')}</p>
              <p className="mt-2 text-slate-600">{t('careers.noRolesHint')}</p>
            </div>
          ) : (
            <ul className="border-b border-slate-200">
              {jobs.map((job, i) => (
                <motion.li
                  key={job.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="border-t border-slate-200"
                >
                  <Link to={`/careers/${job.id}`} className="group grid md:grid-cols-[1fr_auto] gap-4 md:gap-10 items-center py-7 px-2 -mx-2 rounded-lg hover:bg-slate-50 transition-colors">
                    <div>
                      <h3 className="text-2xl font-serif text-brand-ink group-hover:text-brand-blue transition-colors">{job.title}</h3>
                      <div className="mt-2">
                        <JobMeta job={job} />
                      </div>
                      {job.description && (
                        <p className="mt-3 text-sm md:text-base text-slate-600 leading-relaxed line-clamp-2 max-w-3xl">{job.description}</p>
                      )}
                    </div>
                    <div className="flex md:flex-col items-center md:items-end justify-between gap-3 text-sm">
                      {job.deadline && (
                        <span className="text-slate-500">
                          {t('careers.deadline')}: <span className="text-brand-ink font-medium">{formatDeadline(job.deadline, locale)}</span>
                        </span>
                      )}
                      <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-brand-ink group-hover:text-brand-blue transition-colors">
                        {t('careers.viewRole')} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </motion.li>
              ))}
            </ul>
          )}

          {/* Other ways to take part */}
          <h2 className="mt-16 mb-8 text-2xl md:text-3xl font-serif text-brand-ink">{t('siteUi.careers.waysTitle')}</h2>
          <LinkCards
            items={[
              { to: '/contact', icon: <HandHelping size={20} />, title: t('siteUi.careers.volunteer'), text: t('siteUi.careers.volunteerText') },
              { to: '/contact', icon: <Music size={20} />, title: t('siteUi.careers.show'), text: t('siteUi.careers.showText') },
              { to: '/membership', icon: <IdCard size={20} />, title: t('siteUi.careers.member'), text: t('siteUi.pages.membershipText') },
            ]}
          />

          {/* Open application */}
          <div className="mt-14 rounded-2xl bg-[#F4F8FD] p-7 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-serif text-brand-ink mb-2">{t('careers.openAppTitle')}</h3>
              <p className="text-slate-600 leading-relaxed">{t('careers.openAppText')}</p>
            </div>
            <Link
              to="/contact"
              className="group shrink-0 inline-flex items-center gap-3 min-h-12 bg-brand-ink text-white px-6 rounded-lg font-semibold hover:bg-brand-blue transition-colors duration-300"
            >
              <Mail size={14} /> {t('careers.openAppCta')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
