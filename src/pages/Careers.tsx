import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Loader2, Mail } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { BUTTON_BLUE, LinkCards, PAGE_TOP } from '../components/PageParts';
import SectionHeading from '../components/heritage/SectionHeading';
import { isMissingTable, listOpenJobs, type Job } from '../services/careers';
import { longDate } from '../lib/dates';

export const formatDeadline = (date: string | null, locale: string) => longDate(date, locale);

export function JobMeta({ job }: { job: Job }) {
  const parts = [job.department, job.location, job.employmentType].filter(Boolean);
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold text-slate-600">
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
    <div className={`${PAGE_TOP} bg-white`}>
      <PageHeader photo="orkhon" tag={t('careers.tag')} title={t('careers.title')} subtitle={t('careers.intro')} />

      {/* Open positions */}
      <section className="py-10 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={t('careers.openRoles')} className="mb-5 md:mb-10" />

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="animate-spin text-brand-gold" size={32} />
            </div>
          ) : failed ? (
            <p className="text-slate-600 py-6 border-t border-slate-200">{t('careers.loadError')}</p>
          ) : jobs.length === 0 ? (
            <div className="rounded-2xl border border-brand-gold/40 bg-[#FBF6EA] p-5 md:p-8">
              <p className="text-lg font-semibold leading-snug text-brand-ink">{t('careers.noRoles')}</p>
              <p className="mt-2 text-[17px] leading-relaxed text-slate-700">{t('careers.noRolesHint')}</p>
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
                  <Link to={`/careers/${job.id}`} className="group grid md:grid-cols-[1fr_auto] gap-3 md:gap-10 items-center py-5 md:py-7 px-2 -mx-2 rounded-lg hover:bg-slate-50 transition-colors">
                    <div>
                      <h3 className="text-[1.65rem] leading-tight text-brand-ink transition-colors group-hover:text-brand-blue md:text-3xl">{job.title}</h3>
                      <div className="mt-2">
                        <JobMeta job={job} />
                      </div>
                      {job.description && (
                        <p className="mt-2 line-clamp-2 max-w-3xl text-base leading-relaxed text-slate-700 md:mt-3">{job.description}</p>
                      )}
                    </div>
                    <div className="flex md:flex-col items-center md:items-end justify-between gap-3 text-[15px]">
                      {job.deadline && (
                        <span className="text-slate-600">
                          {t('careers.deadline')}: <span className="text-brand-ink font-medium">{formatDeadline(job.deadline, locale)}</span>
                        </span>
                      )}
                      <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-brand-ink group-hover:text-brand-blue transition-colors">
                        {t('careers.viewRole')} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </motion.li>
              ))}
            </ul>
          )}

          {/* Other ways to take part */}
          <SectionHeading title={t('siteUi.careers.waysTitle')} className="mb-5 mt-12 md:mb-10 md:mt-20" />
          <LinkCards
            items={[
              { to: '/contact', title: t('siteUi.careers.volunteer'), text: t('siteUi.careers.volunteerText') },
              { to: '/contact', title: t('siteUi.careers.show'), text: t('siteUi.careers.showText') },
              { to: '/membership', title: t('siteUi.careers.member'), text: t('siteUi.pages.membershipText') },
            ]}
          />

          {/* Open application */}
          <div className="mt-10 flex flex-col justify-between gap-5 rounded-2xl bg-[#FBF6EA] p-5 md:mt-14 md:flex-row md:items-center md:gap-10 md:p-10">
            <div className="max-w-2xl">
              <h3 className="text-[1.65rem] leading-tight text-brand-ink md:text-3xl">{t('careers.openAppTitle')}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-slate-700">{t('careers.openAppText')}</p>
            </div>
            <Link to="/contact" className={`${BUTTON_BLUE} shrink-0`}>
              <Mail size={19} aria-hidden="true" /> {t('careers.openAppCta')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
