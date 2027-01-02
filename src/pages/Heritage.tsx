import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import { BUTTON_BLUE, MoreLink, PAGE_TOP, PILLS } from '../components/PageParts';
import TourBox, { FullTourLink } from '../components/TourBox';
import GameBanner from '../components/GameBanner';
import SectionHeading from '../components/heritage/SectionHeading';
import Traditions from '../components/heritage/Traditions';
import ScriptSection from '../components/heritage/ScriptSection';
import WorldHeritage from '../components/heritage/WorldHeritage';
import heritagePage from '../locales/heritagePage';
import heritageTraditions from '../locales/heritageTraditions';
import { registerTranslations } from '../locales/register';

// The heritage text is downloaded with this page, not with the whole site
registerTranslations(heritagePage);
registerTranslations(heritageTraditions);

const JUMPS = ['traditions', 'script', 'places', 'settlement'];

export default function Heritage() {
  const { t } = useTranslation();
  const { hash } = useLocation();

  // A link such as /heritage#traditions opens the page at that section
  useEffect(() => {
    if (!JUMPS.includes(hash.slice(1))) return;
    const timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 100);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      <PageHeader photo="ovoo" tag={t('heritagePage.heroBadge')} title={t('heritagePage.heroTitle1')} italic={t('heritagePage.heroTitle2')} subtitle={t('heritagePage.heroIntro')}>
        <nav aria-label={t('heritagePage.jump.label')} className={PILLS}>
          {JUMPS.map((id) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-white/45 bg-brand-indigo/60 px-4 text-[15px] font-semibold text-white hover:border-white hover:bg-brand-indigo transition-colors">
              {t(`heritagePage.jump.${id}`)}
            </a>
          ))}
        </nav>
      </PageHeader>

      <Traditions />
      <ScriptSection />
      <WorldHeritage />

      {/* The steppe settlement in 3D */}
      <section id="settlement" className="scroll-mt-20 pb-4 pt-12 sm:scroll-mt-36 sm:pb-8 md:pt-20">
        <div className="mx-auto mb-7 flex max-w-7xl flex-col justify-between gap-4 px-5 sm:px-6 md:mb-10 md:flex-row md:items-end lg:px-8">
          <SectionHeading title={`${t('heritagePage.diorama.title1')} ${t('heritagePage.diorama.title2')}`} intro={t('siteUi.home.tour3d.desc')} />
          <FullTourLink className="max-sm:hidden" />
        </div>
        <div className="mx-auto max-w-[88rem] sm:px-6 lg:px-8">
          <TourBox className="sm:rounded-2xl" />
        </div>
        <FullTourLink className="mx-5 mt-3 sm:hidden" />
      </section>

      <GameBanner />

      {/* An invitation to people who keep a tradition alive */}
      <section className="bg-[#FBF6EA] py-12 md:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 sm:text-center">
          <SectionHeading title={t('heritagePage.invite.title')} intro={t('heritagePage.invite.text')} className="sm:mx-auto" />
          <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-center sm:gap-7">
            <Link to="/contact" className={BUTTON_BLUE}>{t('heritagePage.invite.write')}</Link>
            <MoreLink to="/events" className="justify-center">{t('heritagePage.invite.events')}</MoreLink>
          </div>
        </div>
      </section>
    </div>
  );
}
