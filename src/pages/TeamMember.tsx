import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Check, Mail } from 'lucide-react';
import margadPic from '../assets/media/margadpic.jpg';
import berniPic from '../assets/media/bernipic.jpg';
import chinggisPic from '../assets/media/chinggiskhan1.png';
import SEO from '../components/SEO';
import { BackLink, BUTTON_BLUE, PAGE_TOP, PHONE_LIST } from '../components/PageParts';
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
      <div className={`${PAGE_TOP} pb-24 min-h-[60vh] flex flex-col items-center justify-center bg-white px-6`}>
        <h1 className="text-3xl font-serif text-brand-ink mb-6">{t('pagesMisc.team.notFound')}</h1>
        <Link to="/about" className="flex items-center gap-2 text-brand-gold-deep hover:text-brand-ink transition-colors font-sans text-[15px] font-semibold">
          <ArrowLeft size={16} /> {t('pagesMisc.team.back')}
        </Link>
      </div>
    );
  }

  return (
    <div className={`${PAGE_TOP} bg-white min-h-screen`}>
      <SEO title={member.name} />
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <BackLink to="/about">{t('pagesMisc.team.back')}</BackLink>

        <div className="grid items-start gap-7 md:grid-cols-12 md:gap-12 lg:gap-20">
          <motion.img
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            src={member.image}
            alt={member.name}
            className="-mx-5 aspect-[4/5] w-[calc(100%+2.5rem)] max-w-none bg-slate-200 object-cover object-top sm:mx-0 sm:w-full sm:max-w-sm sm:rounded-2xl md:col-span-5 md:max-w-none"
          />

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="md:col-span-7 md:pt-4">
            <h1 className="text-[2.4rem] leading-[1.06] text-brand-ink md:text-5xl lg:text-6xl">{member.name}</h1>
            <p className="mt-2 text-[17px] font-semibold text-brand-gold-deep md:mt-3 md:text-lg">{member.role}</p>
            <p className="mt-4 max-w-2xl whitespace-pre-line text-[17px] leading-relaxed text-slate-700 md:mt-7 md:text-xl">{member.bio}</p>

            <h2 className="mt-8 text-2xl leading-tight text-brand-ink md:mt-10 md:text-3xl">{t('pagesMisc.team.coreFocus')}</h2>
            <ul className="mt-4 border-b border-brand-ink/15">
              {member.skills.map((skill) => (
                <li key={skill} className="flex items-start gap-3.5 border-t border-brand-ink/15 py-3 text-[17px] text-slate-800">
                  <Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold-deep" /> {skill}
                </li>
              ))}
            </ul>

            <a href="mailto:info@mongoliancenter.org" className={`${BUTTON_BLUE} mt-7 w-full sm:w-auto`}>
              <Mail size={19} aria-hidden="true" /> {t('siteUi.team.write')}
            </a>
          </motion.div>
        </div>

        <section className="mt-12 border-slate-200 pb-14 sm:border-t sm:py-12 md:mt-16 md:py-16">
          <h2 className="mb-4 text-[1.75rem] leading-tight text-brand-ink sm:mb-8 md:text-3xl">{t('siteUi.team.others')}</h2>
          <div className={`${PHONE_LIST} sm:grid-cols-2 sm:gap-5`}>
            {members.filter((other) => other.id !== member.id).map((other) => (
              <Link key={other.id} to={`/team/${other.id}`} className="group flex items-center gap-4 py-4 sm:gap-5 sm:rounded-2xl sm:border sm:border-slate-200 sm:p-4 sm:transition-all sm:duration-300 sm:hover:border-brand-blue/40 sm:hover:shadow-lg">
                <img src={other.image} alt="" loading="lazy" className="h-24 w-20 shrink-0 rounded-xl bg-slate-100 object-cover object-top" />
                <span>
                  <span className="block font-serif text-[1.45rem] font-semibold leading-tight text-brand-ink group-hover:text-brand-blue transition-colors">{other.name}</span>
                  <span className="mt-1 block text-[15px] font-semibold text-brand-gold-deep">{other.role}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
