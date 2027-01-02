import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Mail } from 'lucide-react';
import margadPic from '../assets/media/margadpic.jpg';
import berniPic from '../assets/media/bernipic.jpg';
import chinggisPic from '../assets/media/chinggiskhan1.png';
import SEO from '../components/SEO';
import { BackLink, PAGE_TOP } from '../components/PageParts';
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
        <Link to="/about" className="flex items-center gap-2 text-brand-gold-deep hover:text-brand-ink transition-colors font-sans uppercase tracking-widest text-xs font-bold">
          <ArrowLeft size={16} /> {t('pagesMisc.team.back')}
        </Link>
      </div>
    );
  }

  return (
    <div className={`${PAGE_TOP} bg-white min-h-screen`}>
      <SEO title={member.name} />
      <div className="max-w-6xl mx-auto px-6">
        <BackLink to="/about">{t('pagesMisc.team.back')}</BackLink>

        <div className="grid md:grid-cols-12 gap-12 lg:gap-24 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg bg-[#020202]">
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border border-brand-gold/10 rounded-2xl pointer-events-none" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-7 pt-4"
          >
            <div className="text-xs text-brand-gold-deep font-semibold tracking-[0.18em] uppercase mb-4">
              {member.role}
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-ink leading-tight mb-8">
              {member.name}
            </h1>
            
            <p className="text-lg md:text-xl text-brand-ink/80 leading-relaxed max-w-2xl mb-10 whitespace-pre-line">
              {member.bio}
            </p>
            
            <div className="mb-12">
              <h3 className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-brand-ink mb-4">{t('pagesMisc.team.coreFocus')}</h3>
              <div className="flex flex-wrap gap-2">
                {member.skills.map(skill => (
                  <span key={skill} className="px-4 py-2 border border-brand-ink/10 rounded-full text-sm text-brand-ink/80 bg-white">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <a href="mailto:info@mongoliancenter.org" className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-brand-ink px-6 font-semibold text-white hover:bg-brand-blue transition-colors">
              <Mail size={18} aria-hidden="true" /> {t('siteUi.team.write')}
            </a>
          </motion.div>
        </div>

        <section className="mt-16 border-t border-slate-200 py-12 md:py-16">
          <h2 className="mb-8 font-serif text-2xl md:text-3xl text-brand-ink">{t('siteUi.team.others')}</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {members.filter((other) => other.id !== member.id).map((other) => (
              <Link key={other.id} to={`/team/${other.id}`} className="group flex items-center gap-5 rounded-2xl border border-slate-200 p-4 hover:border-brand-blue/40 hover:shadow-lg transition-all duration-300">
                <img src={other.image} alt="" loading="lazy" className="h-24 w-20 shrink-0 rounded-xl bg-slate-100 object-cover object-top" />
                <span>
                  <span className="block font-serif text-xl text-brand-ink group-hover:text-brand-blue transition-colors">{other.name}</span>
                  <span className="mt-1 block text-sm font-medium text-brand-gold-deep">{other.role}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
