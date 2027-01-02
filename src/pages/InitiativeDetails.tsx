import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Check } from 'lucide-react';
import SEO from '../components/SEO';
import { BackLink, LinkCards, PAGE_TOP } from '../components/PageParts';
import { PROJECT_PHOTOS } from '../data/projects';
import { SitePhoto } from '../components/Photo';
import { useTranslation } from 'react-i18next';

export default function InitiativeDetails() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();

  const initiatives = (['preservation', 'bridge', 'exchange'] as const).map((key) => ({
    id: key as string,
    title: t(`impact.initiatives.${key}`),
    desc: t(`impact.initiatives.${key}Desc`),
    fullDesc: t(`pagesMisc.initiative.items.${key}.fullDesc`),
    goals: t(`pagesMisc.initiative.items.${key}.goals`, { returnObjects: true }) as unknown as string[],
    photo: PROJECT_PHOTOS[key],
  }));

  const initiative = initiatives.find(i => i.id === id);

  if (!initiative) {
    return (
      <div className={`${PAGE_TOP} pb-24 min-h-[60vh] flex flex-col items-center justify-center bg-white px-5 text-center`}>
        <h1 className="text-3xl font-serif text-brand-ink mb-6">{t('pagesMisc.initiative.notFound')}</h1>
        <Link to="/impact" className="flex items-center gap-2 text-brand-gold-deep hover:text-brand-ink transition-colors font-sans text-[15px] font-semibold">
          <ArrowLeft size={16} /> {t('pagesMisc.initiative.back')}
        </Link>
      </div>
    );
  }

  return (
    <div className={`${PAGE_TOP} bg-white min-h-screen`}>
      <SEO title={initiative.title} />
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <BackLink to="/donate">{t('pagesMisc.initiative.back')}</BackLink>

        <div className="grid items-start gap-7 md:grid-cols-2 md:gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="-mx-5 aspect-[4/3] overflow-hidden bg-brand-indigo sm:mx-0 sm:rounded-2xl"
          >
            <SitePhoto src={initiative.photo.src} alt="" loading="eager" style={{ objectPosition: initiative.photo.focus }} className="h-full w-full object-cover" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <h1 className="text-[2.4rem] leading-[1.06] text-brand-ink md:text-5xl lg:text-6xl">{initiative.title}</h1>
            <p className="mt-4 text-[17px] leading-relaxed text-slate-700 md:mt-6 md:text-xl">{initiative.fullDesc}</p>

            <h2 className="mt-8 text-2xl leading-tight text-brand-ink md:mt-10 md:text-3xl">{t('pagesMisc.initiative.keyGoals')}</h2>
            <ul className="mt-4 border-b border-brand-ink/15">
              {initiative.goals.map((goal) => (
                <li key={goal} className="flex items-start gap-3.5 border-t border-brand-ink/15 py-3.5 text-[17px] leading-relaxed text-slate-800">
                  <Check size={20} aria-hidden="true" className="mt-1 shrink-0 text-brand-gold-deep" /> {goal}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <section className="mt-12 border-slate-200 pb-14 sm:border-t sm:py-12 md:py-16">
          <h2 className="mb-4 text-[1.75rem] leading-tight text-brand-ink sm:mb-8 md:text-3xl">{t('siteUi.initiative.others')}</h2>
          <LinkCards
            items={[
              ...initiatives.filter((other) => other.id !== initiative.id).map((other) => ({ to: `/initiative/${other.id}`, title: other.title, text: other.desc })),
              { to: '/partners', title: t('partnersPage.navLabel'), text: t('siteUi.pages.partnersText') },
            ]}
          />
        </section>
      </div>
    </div>
  );
}
