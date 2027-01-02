import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { longDate } from '../lib/dates';
import { cn } from '../lib/utils';
import { isMissingTable, listOpenJobs, type Job } from '../services/careers';
import PageHeader from '../components/PageHeader';
import { BUTTON_MAIN, LinkRows, Part, Waiting } from '../components/PageParts';
import { PhotoBand } from '../components/PhotoBand';
import SectionHeading from '../components/SectionHeading';

export const formatDeadline = (date: string | null, locale: string) => longDate(date, locale);

/** Team, place and kind of work in one line */
export function JobMeta({ job, className }: { job: Job; className?: string }) {
  return <p className={cn('font-semibold leading-snug', className)}>{[job.department, job.location, job.employmentType].filter(Boolean).join(' · ')}</p>;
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
    <>
      <PageHeader photo="orkhon" tag={t('careers.tag')} title={t('careers.title')} subtitle={t('careers.intro')} />

      {/* Open positions */}
      <Part>
        <SectionHeading title={t('careers.openRoles')} className="mb-7 md:mb-12" />
        {loading ? (
          <Waiting />
        ) : failed ? (
          <p className="border-t-2 border-fg py-6">{t('careers.loadError')}</p>
        ) : jobs.length === 0 ? (
          <div className="border-y-2 border-fg py-7 md:py-11">
            <p className="max-w-[24em] font-head text-[1.7rem] font-medium leading-[1.28] md:text-[2.6rem]">{t('careers.noRoles')}</p>
            <p className="mt-3 text-pretty text-fg/85 md:mt-5 md:text-xl">{t('careers.noRolesHint')}</p>
          </div>
        ) : (
          <ul className="border-b-2 border-fg">
            {jobs.map((job) => (
              <li key={job.id} className="border-t-2 border-fg">
                <Link to={`/careers/${job.id}`} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 py-6 md:py-9">
                  <span className="block min-w-0">
                    <h3 className="long-words text-[1.8rem] leading-[1.18] underline-offset-[7px] group-hover:underline md:text-[2.6rem]">{job.title}</h3>
                    <JobMeta job={job} className="mt-2" />
                    {job.description && <p className="mt-2 line-clamp-2 max-w-[48em] text-fg/85">{job.description}</p>}
                    {job.deadline && <p className="mt-2 text-fg/85">{t('careers.deadline')}: <span className="font-semibold text-fg">{formatDeadline(job.deadline, locale)}</span></p>}
                  </span>
                  <ArrowRight size={34} aria-label={t('careers.viewRole')} className="transition-transform group-hover:translate-x-2" />
                </Link>
              </li>
            ))}
          </ul>
        )}

        {/* Other ways to take part */}
        <SectionHeading title={t('siteUi.careers.waysTitle')} small className="mb-6 mt-16 md:mb-10 md:mt-28" />
        <LinkRows
          items={[
            { to: '/contact', title: t('siteUi.careers.volunteer'), text: t('siteUi.careers.volunteerText') },
            { to: '/contact', title: t('siteUi.careers.show'), text: t('siteUi.careers.showText') },
            { to: '/membership', title: t('siteUi.careers.member'), text: t('siteUi.pages.membershipText') },
          ]}
        />
      </Part>

      {/* Open application */}
      <PhotoBand photo="bichig-script" focus="70% 60%" title={t('careers.openAppTitle')} text={t('careers.openAppText')}>
        <Link to="/contact" className={BUTTON_MAIN}>{t('careers.openAppCta')}</Link>
      </PhotoBand>
    </>
  );
}
