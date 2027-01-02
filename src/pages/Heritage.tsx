import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import GameBanner from '../components/GameBanner';
import { KeyLine } from '../components/MongolianDesign';
import PageHeader from '../components/PageHeader';
import { BUTTON_LINE, BUTTON_MAIN, tab, TABS } from '../components/PageParts';
import { PhotoSplit } from '../components/PhotoBand';
import SectionHeading from '../components/SectionHeading';
import TourBox from '../components/TourBox';
import ScriptSection from '../components/heritage/ScriptSection';
import Traditions from '../components/heritage/Traditions';
import WorldHeritage from '../components/heritage/WorldHeritage';
import heritagePage from '../locales/heritagePage';
import heritageTraditions from '../locales/heritageTraditions';
import { registerTranslations } from '../locales/register';
import { cn } from '../lib/utils';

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
    <>
      <PageHeader photo="sacred-sites" tag={t('heritagePage.heroBadge')} title={`${t('heritagePage.heroTitle1')} ${t('heritagePage.heroTitle2')}`} subtitle={t('heritagePage.heroIntro')}>
        <nav aria-label={t('heritagePage.jump.label')} className={TABS}>
          {JUMPS.map((id) => <a key={id} href={`#${id}`} className={cn(tab(false), 'inline-flex items-center border-fg/40 text-fg')}>{t(`heritagePage.jump.${id}`)}</a>)}
        </nav>
      </PageHeader>

      <Traditions />
      <ScriptSection />
      <WorldHeritage />

      {/* An invitation to people who keep a tradition alive */}
      <PhotoSplit photo="urtiin-duu" right>
        <SectionHeading title={t('heritagePage.invite.title')} intro={t('heritagePage.invite.text')} />
        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <Link to="/contact" className={BUTTON_MAIN}>{t('heritagePage.invite.write')}</Link>
          <Link to="/events" className={BUTTON_LINE}>{t('heritagePage.invite.events')}</Link>
        </div>
      </PhotoSplit>

      {/* The steppe settlement in 3D, and the game */}
      <TourBox id="settlement" title={`${t('heritagePage.diorama.title1')} ${t('heritagePage.diorama.title2')}`} text={t('siteUi.home.tour3d.desc')} />
      <KeyLine />
      <GameBanner />
    </>
  );
}
