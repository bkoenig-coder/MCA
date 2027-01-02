import React from 'react';
import { useParams, Link } from 'react-router-dom';
import margadPic from '../assets/media/margadpic.jpg';
import berniPic from '../assets/media/bernipic.jpg';
import chinggisPic from '../assets/media/chinggiskhan1.png';
import SEO from '../components/SEO';
import { BackLink, BUTTON, LinkList, PAGE_TOP, TEXT_LINK } from '../components/PageParts';
import { useTranslation } from 'react-i18next';

export default function MemberDetails() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();

  const members = [
    { 
      id: "margad-erdene-ganbold",
      name: "Margad-Erdene Ganbold", 
      role: t('about.team.roles.director', 'Founder & Head — Mongolian Center in Austria'), 
      image: margadPic,
      bio: t('pagesMisc.team.members.margad.bio'),
      skills: t('pagesMisc.team.members.margad.skills', { returnObjects: true }) as unknown as string[]
    },
    { 
      id: "bernadette-konig",
      name: "Bernadette König", 
      role: t('about.team.roles.manager', 'Operations Manager'), 
      image: berniPic,
      bio: t('pagesMisc.team.members.bernadette.bio'),
      skills: t('pagesMisc.team.members.bernadette.skills', { returnObjects: true }) as unknown as string[]
    },
    { 
      id: "batmunkh-unenbaatar",
      name: "Batmunkh Unenbaatar", 
      role: t('about.team.roles.outreach', 'Community Outreach'), 
      image: chinggisPic,
      bio: t('pagesMisc.team.members.batmunkh.bio'),
      skills: t('pagesMisc.team.members.batmunkh.skills', { returnObjects: true }) as unknown as string[]
    }
  ];

  const member = members.find(m => m.id === id);

  if (!member) {
    return (
      <div className={`${PAGE_TOP} bg-white`}>
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <h1 className="mb-5 text-3xl">{t('pagesMisc.team.notFound')}</h1>
          <Link to="/about" className={TEXT_LINK}>{t('pagesMisc.team.back')}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      <SEO title={member.name} />
      <div className="mx-auto max-w-7xl px-6 pb-16 md:pb-20 lg:px-8">
        <BackLink to="/about">{t('pagesMisc.team.back')}</BackLink>

        <div className="grid items-start gap-x-14 gap-y-8 md:grid-cols-12">
          <img src={member.image} alt={member.name} className="w-full max-w-sm bg-brand-mist md:col-span-4" />
          <div className="md:col-span-8">
            <h1 className="text-3xl md:text-[2.75rem]">{member.name}</h1>
            <p className="mt-2 text-lg text-slate-700">{member.role}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed whitespace-pre-line text-slate-800">{member.bio}</p>
            <h2 className="mt-8 text-xl">{t('pagesMisc.team.coreFocus')}</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-lg text-slate-800 marker:text-brand-blue">
              {member.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
            <a href="mailto:info@mongoliancenter.org" className={`mt-8 ${BUTTON}`}>{t('siteUi.team.write')}</a>
          </div>
        </div>

        <section className="mt-14">
          <h2 className="mb-6 text-2xl">{t('siteUi.team.others')}</h2>
          <LinkList items={members.filter((other) => other.id !== member.id).map((other) => ({ to: `/team/${other.id}`, title: other.name, text: other.role }))} />
        </section>
      </div>
    </div>
  );
}
