import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Loader } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { PAGE_TOP, TEXT_LINK } from '../components/PageParts';
import HallOfHeroes from '../components/game/HallOfHeroes';

const LetsPlayGame = lazy(() => import('../components/game/LetsPlayGame'));

/** The Steppe Runner game on its own page. */
export default function Game() {
  const { t } = useTranslation();
  return (
    <div className={`${PAGE_TOP} bg-white`}>
      <PageHeader title={t('heritagePage.game.title')} subtitle={t('heritagePage.game.blurb')} />

      <section className="px-4 sm:px-6 lg:px-8 py-10 md:py-14 max-w-6xl mx-auto">
        <Suspense
          fallback={
            <div className="h-[620px] bg-brand-ink flex items-center justify-center">
              <Loader className="w-8 h-8 text-white animate-spin" />
            </div>
          }
        >
          <LetsPlayGame />
        </Suspense>

        <HallOfHeroes />

        <p className="mt-8"><Link to="/heritage" className={TEXT_LINK}>{t('nav.heritage')}</Link></p>
      </section>
    </div>
  );
}
