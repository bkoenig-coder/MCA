import React from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { LinkList, PAGE_TOP, TEXT_LINK } from '../components/PageParts';
import { useTranslation } from 'react-i18next';

export default function InitiativeDetails() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();

  const initiatives = [
    {
      id: "preservation",
      title: t('impact.initiatives.preservation', 'Cultural Preservation'),
      desc: t('impact.initiatives.preservationDesc', 'Protecting and promoting traditional Mongolian arts, music, and literature through dedicated workshops and archival projects.'),
      fullDesc: t('pagesMisc.initiative.items.preservation.fullDesc'),
      goals: t('pagesMisc.initiative.items.preservation.goals', { returnObjects: true }) as unknown as string[]
    },
    {
      id: "bridge",
      title: t('impact.initiatives.bridge', 'Community Bridge'),
      desc: t('impact.initiatives.bridgeDesc', 'Creating meaningful connections between the Mongolian diaspora and local Austrian communities via shared events and festivals.'),
      fullDesc: t('pagesMisc.initiative.items.bridge.fullDesc'),
      goals: t('pagesMisc.initiative.items.bridge.goals', { returnObjects: true }) as unknown as string[]
    },
    {
      id: "exchange",
      title: t('impact.initiatives.exchange', 'Youth Exchange'),
      desc: t('impact.initiatives.exchangeDesc', 'Empowering the next generation with scholarships and cross-cultural study programs to build a connected future.'),
      fullDesc: t('pagesMisc.initiative.items.exchange.fullDesc'),
      goals: t('pagesMisc.initiative.items.exchange.goals', { returnObjects: true }) as unknown as string[]
    }
  ];

  const initiative = initiatives.find(i => i.id === id);

  if (!initiative) {
    return (
      <div className={`${PAGE_TOP} pb-24 min-h-[60vh] flex flex-col items-center justify-center bg-white px-6`}>
        <h1 className="text-2xl text-brand-ink mb-6">{t('pagesMisc.initiative.notFound')}</h1>
        <Link to="/impact" className={TEXT_LINK}>
          {t('pagesMisc.initiative.back')}
        </Link>
      </div>
    );
  }

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      <SEO title={initiative.title} />
      <PageHeader title={initiative.title} subtitle={initiative.fullDesc} />
      <section className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-6 py-12 md:py-16 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-2xl">{t('pagesMisc.initiative.keyGoals')}</h2>
          <ul className="mt-5 list-disc space-y-2.5 pl-5 text-lg leading-relaxed text-slate-800 marker:text-brand-blue">
            {initiative.goals.map((goal) => <li key={goal}>{goal}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="mb-6 text-2xl">{t('siteUi.initiative.others')}</h2>
          <LinkList
            items={[
              ...initiatives.filter((other) => other.id !== initiative.id).map((other) => ({ to: `/initiative/${other.id}`, title: other.title, text: other.desc })),
              { to: '/impact', title: t('nav.impact'), text: t('siteUi.plain.donate') },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
