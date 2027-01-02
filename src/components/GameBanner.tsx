import { SitePhoto } from './Photo';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Play } from 'lucide-react';
import { BUTTON_GOLD } from './PageParts';

/** A banner that opens the Steppe Runner game page. */
export default function GameBanner() {
  const { t } = useTranslation();
  return (
    <section className="mx-auto max-w-7xl px-5 py-9 sm:px-6 md:py-14 lg:px-8">
      <Link
        to="/game"
        className="group grid md:grid-cols-5 overflow-hidden rounded-2xl bg-brand-ink border border-brand-gold/30 sm:shadow-[0_30px_70px_-30px_rgba(10,17,40,0.65)] sm:hover:shadow-[0_40px_80px_-30px_rgba(212,175,55,0.45)] transition-shadow"
      >
        <div className="md:col-span-3 md:order-2 bg-black">
          <SitePhoto
            src="/media/steppe-rider-scene.jpg"
            alt={t('heritagePage.game.previewAlt')}
            width={1600}
            height={679}
            className="block w-full h-full object-cover"
          />
        </div>

        <div className="carpet-field flex flex-col justify-center p-5 pb-6 md:order-1 md:col-span-2 md:p-10">
          <h2 className="mb-2 text-[1.9rem] leading-tight text-white md:mb-3 md:text-4xl">
            {t('heritagePage.game.title')} {t('heritagePage.game.titleNative')}
          </h2>
          <p className="mb-5 text-[17px] leading-relaxed text-white/90 md:mb-7">{t('heritagePage.game.blurb')}</p>
          <span className={`${BUTTON_GOLD} sm:self-start`}>
            <Play size={18} aria-hidden="true" className="fill-current" /> {t('heritagePage.game.play')}
          </span>
        </div>
      </Link>
    </section>
  );
}
