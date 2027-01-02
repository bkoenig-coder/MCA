import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail } from 'lucide-react';
import margadPic from '../assets/media/margadpic.jpg';
import berniPic from '../assets/media/bernipic.jpg';
import chinggisPic from '../assets/media/chinggiskhan1.png';
import { cn } from '../lib/utils';
import { DetailTop, Missing, Paragraphs } from '../components/DetailParts';
import { BUTTON_MAIN, Part } from '../components/PageParts';
import SectionHeading from '../components/SectionHeading';
import SEO from '../components/SEO';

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

  if (!member) return <Missing text={t('pagesMisc.team.notFound')} to="/about" back={t('pagesMisc.team.back')} />;

  return (
    <>
      <SEO title={member.name} />
      <DetailTop
        to="/about"
        back={t('pagesMisc.team.back')}
        picture={<img src={member.image} alt={member.name} className="bw aspect-[4/5] w-full object-cover object-top sm:max-w-[27rem] lg:ml-auto" />}
      >
        <h1 className="title-1 [overflow-wrap:anywhere]">{member.name}</h1>
        <p className="mt-3 text-lg font-semibold md:mt-5 md:text-xl">{member.role}</p>
        <a href="mailto:info@mongoliancenter.org" className={cn(BUTTON_MAIN, 'mt-7 md:mt-10')}><Mail size={21} aria-hidden="true" /> {t('siteUi.team.write')}</a>
      </DetailTop>

      <Part>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Paragraphs text={member.bio} />
          <div>
            <h2 className="text-[1.9rem] md:text-[2.2rem]">{t('pagesMisc.team.coreFocus')}</h2>
            <ul className="mt-5 border-b-2 border-fg">
              {member.skills.map((skill) => <li key={skill} className="border-t-2 border-fg py-3.5 text-lg font-semibold leading-snug">{skill}</li>)}
            </ul>
          </div>
        </div>

        <SectionHeading title={t('siteUi.team.others')} small className="mb-6 mt-16 md:mb-10 md:mt-28" />
        <div className="grid gap-5 sm:grid-cols-2">
          {members.filter((other) => other.id !== member.id).map((other) => (
            <Link key={other.id} to={`/team/${other.id}`} className="group flex items-center gap-4 bg-black text-white sm:gap-7">
              <img src={other.image} alt="" loading="lazy" className="bw h-36 w-28 shrink-0 object-cover object-top sm:h-52 sm:w-40" />
              <span className="min-w-0 py-4 pr-4">
                <span className="block font-head text-[1.45rem] font-semibold leading-tight underline-offset-4 group-hover:underline md:text-[1.9rem]">{other.name}</span>
                <span className="mt-1.5 block leading-snug">{other.role}</span>
              </span>
            </Link>
          ))}
        </div>
      </Part>
    </>
  );
}
