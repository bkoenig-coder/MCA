import { useEffect, useState, Suspense, lazy } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Compass, Info, Loader, Maximize2 } from 'lucide-react';
import CloudHeader from '../components/CloudHeader';
import { Overlay } from '../components/diorama/Overlay';
import LazyMount from '../components/LazyMount';
import CultureShowcase from '../components/CultureShowcase';
import GameBanner from '../components/GameBanner';
import Traditions from '../components/heritage/Traditions';
import ScriptSection from '../components/heritage/ScriptSection';
import WorldHeritage from '../components/heritage/WorldHeritage';
import heritagePage from '../locales/heritagePage';
import heritageShowcase from '../locales/heritageShowcase';
import heritageTraditions from '../locales/heritageTraditions';
import { registerTranslations } from '../locales/register';

// Heavy parts load only when the visitor scrolls to them
const DioramaCanvas = lazy(() => import('../components/diorama/DioramaCanvas'));

// The heritage text is downloaded with this page, not with the whole site
registerTranslations(heritagePage);
registerTranslations(heritageShowcase);
registerTranslations(heritageTraditions);

const JUMPS = ['traditions', 'script', 'places', 'settlement'];

export default function Heritage() {
  const { t } = useTranslation();
  const [activeDioramaPopup, setActiveDioramaPopup] = useState<string | null>(null);
  const { hash } = useLocation();

  // A link such as /heritage#traditions opens the page at that section
  useEffect(() => {
    if (!JUMPS.includes(hash.slice(1))) return;
    const timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 100);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <div className="pt-[78px] sm:pt-[126px] xl:pt-[152px] bg-white min-h-screen text-slate-900 font-sans selection:bg-brand-gold/30 selection:text-slate-900">
      <CloudHeader tag={t('heritagePage.heroBadge')} title={t('heritagePage.heroTitle1')} italic={t('heritagePage.heroTitle2')} subtitle={t('heritagePage.heroIntro')}>
        <nav aria-label={t('heritagePage.jump.label')} className="flex flex-wrap gap-2 mt-6">
          {JUMPS.map((id) => (
            <a key={id} href={`#${id}`} className="inline-flex items-center min-h-11 px-4 rounded-full bg-white/90 border border-slate-300 text-sm font-medium text-brand-ink hover:border-brand-blue hover:text-brand-blue transition-colors">
              {t(`heritagePage.jump.${id}`)}
            </a>
          ))}
        </nav>
      </CloudHeader>

      <CultureShowcase />
      <Traditions />
      <ScriptSection />
      <WorldHeritage />

      {/* The steppe settlement in 3D */}
      <section id="settlement" className="scroll-mt-36 pt-16 md:pt-24 pb-4 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm text-slate-900">
          
          <div className="p-6 sm:p-8 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-amber-50 text-amber-900 rounded text-xs uppercase font-mono tracking-widest border border-amber-200/80 font-bold">
                  <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {t('heritagePage.diorama.badge')}
                </span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs text-slate-600 font-sans">{t('heritagePage.diorama.tag')}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-slate-900">
                {t('heritagePage.diorama.title1')} <span className="italic text-brand-gold-rich">{t('heritagePage.diorama.title2')}</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <Link 
                to="/diorama"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0A1128] text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-[#D4AF37] hover:text-[#0A1128] transition-colors shadow-md"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{t('heritagePage.diorama.openFullscreen')}</span>
              </Link>
            </div>
          </div>

          <div className="relative w-full h-[450px] sm:h-[550px] bg-[#E8EEF5]">
            <LazyMount className="absolute inset-0" placeholder={
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#E8EEF5] z-20">
                <Loader className="w-8 h-8 text-[#D4AF37] animate-spin mb-3" />
                <p className="text-xs font-mono tracking-widest text-slate-700 uppercase">{t('heritagePage.diorama.loading')}</p>
              </div>
            }>
              <Suspense fallback={
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#E8EEF5] z-20">
                <Loader className="w-8 h-8 text-[#D4AF37] animate-spin mb-3" />
                <p className="text-xs font-mono tracking-widest text-slate-700 uppercase">{t('heritagePage.diorama.loading')}</p>
              </div>
              }>
                <DioramaCanvas onSelect={setActiveDioramaPopup} />
              </Suspense>
            </LazyMount>

            <Overlay activePopup={activeDioramaPopup} onClose={() => setActiveDioramaPopup(null)} />

            <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-200 text-xs text-slate-700 font-sans shadow-sm pointer-events-none">
              <Info className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t('heritagePage.diorama.hint')}</span>
            </div>
          </div>
        </div>
      </section>

      <GameBanner />

      {/* An invitation to people who keep a tradition alive */}
      <section className="bg-brand-paper border-t border-[#E6D9B5] py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-ink leading-tight text-balance">{t('heritagePage.invite.title')}</h2>
          <p className="mt-4 text-base md:text-lg text-slate-600 leading-relaxed">{t('heritagePage.invite.text')}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-lg bg-brand-indigo text-white font-semibold hover:bg-brand-blue transition-colors">
              {t('heritagePage.invite.write')} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/events" className="inline-flex items-center justify-center min-h-12 px-7 rounded-lg border border-brand-indigo text-brand-indigo font-semibold hover:bg-white transition-colors">
              {t('heritagePage.invite.events')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
