import { useEffect, Suspense, lazy } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import { BUTTON, BUTTON_PLAIN, PAGE_TOP, TEXT_LINK } from '../components/PageParts';
import LazyMount from '../components/LazyMount';
import KeepGoing from '../components/KeepGoing';
import Traditions from '../components/heritage/Traditions';
import ScriptSection from '../components/heritage/ScriptSection';
import WorldHeritage from '../components/heritage/WorldHeritage';
import heritagePage from '../locales/heritagePage';
import heritageTraditions from '../locales/heritageTraditions';
import { registerTranslations } from '../locales/register';

// Heavy parts load only when the visitor scrolls to them
const DioramaCanvas = lazy(() => import('../components/diorama/DioramaCanvas'));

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
      <PageHeader photo="ovoo" title={t('nav.heritage')} subtitle={t('heritagePage.heroIntro')}>
        <nav aria-label={t('heritagePage.jump.label')} className="flex flex-wrap gap-x-6">
          {JUMPS.map((id) => (
            <a key={id} href={`#${id}`} className={`inline-flex min-h-11 items-center ${TEXT_LINK}`}>{t(`heritagePage.jump.${id}`)}</a>
          ))}
        </nav>
      </PageHeader>

      <Traditions />
      <ScriptSection />
      <WorldHeritage />

      {/* The steppe settlement in 3D */}
      <section id="settlement" className="scroll-mt-32 pt-14 md:pt-20">
        <div className="mx-auto mb-6 flex max-w-7xl flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl">{t('heritagePage.diorama.title1')} {t('heritagePage.diorama.title2')}</h2>
          <Link to="/diorama" className={TEXT_LINK}>{t('heritagePage.diorama.openFullscreen')}</Link>
        </div>
        <div className="relative h-[560px] bg-[#b4b99a] sm:h-[600px]">
          <picture>
            <source media="(min-width: 640px)" srcSet="/media/tour-poster-wide.webp" />
            <img src="/media/tour-poster-phone.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </picture>
          <LazyMount className="absolute inset-0" rootMargin="0px">
            <KeepGoing>
              <Suspense fallback={null}>
                <DioramaCanvas overPicture />
              </Suspense>
            </KeepGoing>
          </LazyMount>
        </div>
      </section>

      {/* The game and an invitation to people who keep a tradition alive */}
      <section className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-6 py-14 md:py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-2xl md:text-3xl">{t('heritagePage.invite.title')}</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-800">{t('heritagePage.invite.text')}</p>
          <Link to="/contact" className={`mt-6 ${BUTTON}`}>{t('heritagePage.invite.write')}</Link>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl">{t('heritagePage.game.title')}</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-800">{t('heritagePage.game.blurb')}</p>
          <Link to="/game" className={`mt-6 ${BUTTON_PLAIN}`}>{t('heritagePage.game.play')}</Link>
        </div>
      </section>
    </div>
  );
}
