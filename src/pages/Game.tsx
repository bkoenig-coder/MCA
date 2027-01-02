import { Suspense, lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { BackLink, WRAP } from '../components/PageParts';
import HallOfHeroes from '../components/game/HallOfHeroes';
import { cn } from '../lib/utils';

const LetsPlayGame = lazy(() => import('../components/game/LetsPlayGame'));

/** The Steppe Runner game on its own page. */
export default function Game() {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader photo="orkhon" tag={t('heritagePage.game.badge')} title={`${t('heritagePage.game.title')} ${t('heritagePage.game.titleNative')}`} subtitle={t('heritagePage.game.blurb')} />

      <section className={cn(WRAP, 'pb-14 pt-6 max-sm:px-3 md:py-16')}>
        <Suspense
          fallback={
            <div className="on-black flex h-[620px] items-center justify-center">
              <Loader2 size={40} className="animate-spin" />
            </div>
          }
        >
          <LetsPlayGame />
        </Suspense>

        <HallOfHeroes />

        <div className="mx-auto mt-8 max-w-3xl">
          <BackLink to="/heritage">{t('nav.heritage')}</BackLink>
        </div>
      </section>
    </>
  );
}
