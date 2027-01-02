import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Loader2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { LinkList, PAGE_TOP, TEXT_LINK } from '../components/PageParts';
import { isMissingTable, listOpenJobs, type Job } from '../services/careers';
import { longDate } from '../lib/dates';

export const formatDeadline = (date: string | null, locale: string) => longDate(date, locale);

export function JobMeta({ job }: { job: Job }) {
  return <p className="text-slate-700">{[job.department, job.location, job.employmentType].filter(Boolean).join(', ')}</p>;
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
      <PageHeader photo="orkhon" title={t('nav.careers')} subtitle={t('siteUi.plain.careers')} />

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16 lg:px-8">
        <h2 className="text-2xl md:text-3xl">{t('careers.openRoles')}</h2>
        {loading ? (
          <Loader2 className="my-10 animate-spin text-brand-blue" size={32} />
        ) : failed ? (
          <p className="mt-5 text-lg text-slate-800">{t('careers.loadError')}</p>
        ) : jobs.length === 0 ? (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-800">{t('careers.noRoles')} {t('careers.noRolesHint')}</p>
        ) : (
          <ul className="mt-6 border-t border-slate-300">
            {jobs.map((job) => (
              <li key={job.id} className="border-b border-slate-300">
                <Link to={`/careers/${job.id}`} className="group grid gap-x-12 gap-y-2 py-6 md:grid-cols-[1fr_auto]">
                  <div>
                    <h3 className="text-xl text-brand-blue underline decoration-1 underline-offset-4 group-hover:decoration-2">{job.title}</h3>
                    <div className="mt-1.5"><JobMeta job={job} /></div>
                    {job.description && <p className="mt-2 max-w-3xl leading-relaxed text-slate-700 line-clamp-2">{job.description}</p>}
                  </div>
                  {job.deadline && <p className="text-slate-700">{t('careers.deadline')}: <span className="font-semibold text-brand-ink">{formatDeadline(job.deadline, locale)}</span></p>}
                </Link>
              </li>
            ))}
          </ul>
        )}

        <h2 className="mt-14 mb-6 text-2xl md:text-3xl">{t('siteUi.careers.waysTitle')}</h2>
        <LinkList
          items={[
            { to: '/contact', title: t('siteUi.careers.volunteer'), text: t('siteUi.careers.volunteerText') },
            { to: '/contact', title: t('siteUi.careers.show'), text: t('siteUi.careers.showText') },
            { to: '/membership', title: t('siteUi.careers.member'), text: t('siteUi.pages.membershipText') },
          ]}
        />

        <h2 className="mt-14 text-2xl md:text-3xl">{t('careers.openAppTitle')}</h2>
        <p className="mt-3 text-lg leading-relaxed text-slate-800">
          {t('careers.openAppText')} <Link to="/contact" className={TEXT_LINK}>{t('siteUi.team.write')}</Link>
        </p>
      </section>
    </div>
  );
}
