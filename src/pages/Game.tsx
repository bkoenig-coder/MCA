import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Loader } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { PAGE_TOP } from '../components/PageParts';
import HallOfHeroes from '../components/game/HallOfHeroes';

const LetsPlayGame = lazy(() => import('../components/game/LetsPlayGame'));

/** The Steppe Runner game on its own page. */
export default function Game() {
  const { t } = useTranslation();
  return (
    <div className={`${PAGE_TOP} min-h-screen bg-white`}>
      <PageHeader photo="orkhon" tag={t('heritagePage.game.badge')} title={t('heritagePage.game.title')} italic={t('heritagePage.game.titleNative')} subtitle={t('heritagePage.game.blurb')} />

      <section className="mx-auto max-w-6xl px-3 pb-12 pt-6 sm:px-6 md:py-14 lg:px-8">
        <Suspense
          fallback={
            <div className="h-[620px] rounded-2xl bg-brand-ink flex items-center justify-center">
              <Loader className="w-8 h-8 text-brand-gold animate-spin" />
            </div>
          }
        >
          <LetsPlayGame />
        </Suspense>

        <HallOfHeroes />

        <div className="mt-8 text-center">
          <Link to="/heritage" className="inline-flex min-h-11 items-center gap-2 text-[17px] font-semibold text-brand-blue transition-colors hover:text-brand-ink">
            <ArrowLeft size={16} />
            {t('nav.heritage')}
          </Link>
        </div>
      </section>
    </div>
  );
}
