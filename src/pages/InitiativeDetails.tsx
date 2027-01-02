import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Check } from 'lucide-react';
import SEO from '../components/SEO';
import { BackLink, LinkCards, PAGE_TOP } from '../components/PageParts';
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
      image: "https://images.unsplash.com/photo-1745155541633-da6d9bb28f5c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      goals: t('pagesMisc.initiative.items.preservation.goals', { returnObjects: true }) as unknown as string[]
    },
    {
      id: "bridge",
      title: t('impact.initiatives.bridge', 'Community Bridge'),
      desc: t('impact.initiatives.bridgeDesc', 'Creating meaningful connections between the Mongolian diaspora and local Austrian communities via shared events and festivals.'),
      fullDesc: t('pagesMisc.initiative.items.bridge.fullDesc'),
      image: "https://images.unsplash.com/photo-1623266880158-c683344cd073?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      goals: t('pagesMisc.initiative.items.bridge.goals', { returnObjects: true }) as unknown as string[]
    },
    {
      id: "exchange",
      title: t('impact.initiatives.exchange', 'Youth Exchange'),
      desc: t('impact.initiatives.exchangeDesc', 'Empowering the next generation with scholarships and cross-cultural study programs to build a connected future.'),
      fullDesc: t('pagesMisc.initiative.items.exchange.fullDesc'),
      image: "https://images.unsplash.com/photo-1645539818874-1801c031a86a?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      goals: t('pagesMisc.initiative.items.exchange.goals', { returnObjects: true }) as unknown as string[]
    }
  ];

  const initiative = initiatives.find(i => i.id === id);

  if (!initiative) {
    return (
      <div className={`${PAGE_TOP} pb-24 min-h-[60vh] flex flex-col items-center justify-center bg-white px-6`}>
        <h1 className="text-3xl font-serif text-brand-ink mb-6">{t('pagesMisc.initiative.notFound')}</h1>
        <Link to="/impact" className="flex items-center gap-2 text-brand-gold-deep hover:text-brand-ink transition-colors font-sans uppercase tracking-widest text-xs font-bold">
          <ArrowLeft size={16} /> {t('pagesMisc.initiative.back')}
        </Link>
      </div>
    );
  }

  return (
    <div className={`${PAGE_TOP} bg-white min-h-screen`}>
      <SEO title={initiative.title} />
      <div className="max-w-6xl mx-auto px-6">
        <BackLink to="/donate">{t('pagesMisc.initiative.back')}</BackLink>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-start">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <img 
                src={initiative.image} 
                alt={initiative.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-ink/10 pointer-events-none" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="pt-4"
          >
            <div className="text-xs text-brand-gold-deep font-semibold tracking-[0.18em] uppercase mb-4">
              {t('pagesMisc.initiative.tag')}
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-ink leading-tight mb-8">
              {initiative.title}
            </h1>
            
            <p className="text-lg md:text-xl text-brand-ink/70 leading-relaxed font-normal mb-10">
              {initiative.fullDesc}
            </p>
            
            <div className="mb-12">
              <h3 className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-brand-ink mb-6">{t('pagesMisc.initiative.keyGoals')}</h3>
              <ul className="space-y-4">
                {initiative.goals.map((goal, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-brand-gold/15 text-brand-gold-deep flex items-center justify-center shrink-0">
                      <Check size={14} aria-hidden="true" />
                    </div>
                    <span className="text-brand-ink/80 text-sm md:text-base">{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <section className="mt-12 border-t border-slate-200 py-12 md:py-16">
          <h2 className="mb-8 font-serif text-2xl md:text-3xl text-brand-ink">{t('siteUi.initiative.others')}</h2>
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
