import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { ExternalLink, X } from 'lucide-react';
import { useWindow } from '../../lib/useWindow';
import { cn } from '../../lib/utils';
import { BUTTON_MAIN, PART, tab, TABS, TEXT_LINK, WRAP } from '../PageParts';
import { SitePhoto } from '../Photo';
import { PhotoCredit } from '../PhotoCredit';
import { isLarge, ON_PHOTO, places, WALL, wallSizes, ZOOM } from '../PictureWall';
import SectionHeading from '../SectionHeading';
import PhotoCredits from './PhotoCredits';
import { TRADITIONS, type Tradition, type TraditionCategory } from './traditions';

const CATEGORIES: ('all' | TraditionCategory)[] = ['all', 'music', 'feast', 'craft', 'steppe'];
/** Two groups of the wall; the rest opens with the button. */
const FIRST_SHOWN = 7;

/** The full story of one tradition: the photo beside the text, on phones above it. */
function Details({ tradition, onClose }: { tradition: Tradition; onClose: () => void }) {
  const { t } = useTranslation();
  const panel = useWindow(true, onClose);
  const text = (field: string) => t(`heritagePage.trad.items.${tradition.id}.${field}`);
  const name = text('name');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-end justify-center bg-black/85 sm:items-center sm:p-8"
    >
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={name}
        initial={{ y: 30 }}
        animate={{ y: 0 }}
        exit={{ y: 30 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="on-white relative flex max-h-[94dvh] w-full max-w-[80rem] flex-col overflow-hidden"
      >
        <button type="button" onClick={onClose} aria-label={t('heritagePage.modal.close')} className="absolute right-0 top-0 z-10 flex h-[3.4rem] w-[3.4rem] items-center justify-center bg-black text-white transition-colors hover:bg-white hover:text-black">
          <X size={27} />
        </button>
        <div className="overflow-y-auto overscroll-contain lg:grid lg:min-h-[40rem] lg:grid-cols-2">
          <div className="relative h-[17rem] bg-black sm:h-[26rem] lg:h-auto">
            <SitePhoto id={tradition.id} sizes="(max-width: 1023px) 100vw, 640px" className="absolute inset-0 h-full w-full" />
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-[1.15rem] pb-3 pt-14 text-xs text-white sm:px-8"><PhotoCredit id={tradition.id} /></p>
          </div>
          <div className="px-[1.15rem] pb-9 pt-7 sm:p-10 lg:px-14 lg:py-16">
            <p className="font-semibold">{t(`heritagePage.trad.cat.${tradition.category}`)}</p>
            <h3 className="title-3 long-words mt-2 uppercase">{name}</h3>
            <p className="mt-5 text-pretty md:text-xl">{text('text')}</p>
            <p className="mt-4 text-pretty text-fg/85">{text('more')}</p>
            {tradition.facts && (
              <ul className="mt-6 border-b border-fg/35">
                {['f1', 'f2'].map((field) => <li key={field} className="border-t border-fg/35 py-3">{text(field)}</li>)}
              </ul>
            )}
            <p className="mt-6 text-sm">{t(tradition.urgent ? 'heritagePage.trad.listUsl' : 'heritagePage.trad.listRl', { year: tradition.year })}</p>
            <a href={`https://ich.unesco.org/en/${tradition.unesco}`} target="_blank" rel="noopener noreferrer" className={cn(TEXT_LINK, 'mt-1 inline-flex min-h-11 items-center gap-2')}>
              {t('heritagePage.trad.official')} <ExternalLink size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** All of Mongolia's traditions on UNESCO's lists, as a wall of photos. Each one opens the full story. */
export default function Traditions() {
  const { t } = useTranslation();
  const [category, setCategory] = useState<'all' | TraditionCategory>('all');
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Tradition | null>(null);

  const matching = TRADITIONS.filter((x) => category === 'all' || x.category === category);
  const shown = category === 'all' && !showAll ? matching.slice(0, FIRST_SHOWN) : matching;
  const place = places(shown.length);

  return (
    <section id="traditions" className={cn('on-black scroll-mt-16', PART, 'md:pb-14')}>
      <div className={WRAP}>
        <SectionHeading title={t('heritagePage.trad.title')} intro={t('heritagePage.trad.intro')} />
        <div role="group" aria-label={t('heritagePage.trad.filter')} className={cn(TABS, 'mb-6 mt-6 md:mb-9 md:mt-10')}>
          {CATEGORIES.map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={tab(category === c)}>{t(`heritagePage.trad.cat.${c}`)}</button>
          ))}
        </div>
      </div>

      <div className={WALL}>
        {shown.map((x, i) => {
          const large = isLarge(place[i]);
          const wide = place[i].includes('col-span-2');
          return (
            <button key={x.id} type="button" onClick={() => setSelected(x)} aria-haspopup="dialog" className={cn('group relative block overflow-hidden text-left', place[i])}>
              <SitePhoto id={x.id} sizes={wallSizes(large)} className={ZOOM} />
              <span className={cn(ON_PHOTO, 'block px-3.5 pb-3 pt-16 md:px-6 md:pb-5', large ? 'text-[1.7rem] md:text-[2.5rem]' : 'text-[1.25rem] md:text-[1.6rem]')}>
                <span role="heading" aria-level={3} className="long-words block max-sm:line-clamp-3">{t(`heritagePage.trad.items.${x.id}.name`)}</span>
                <span className={cn('mt-1 block font-sans text-sm font-normal leading-snug md:text-base', !wide && 'max-sm:hidden')}>
                  {t('heritagePage.trad.year', { year: x.year })}{x.urgent && ` · ${t('heritagePage.trad.urgent')}`}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className={cn(WRAP, 'mt-8 md:mt-12')}>
        {shown.length < matching.length && (
          <button type="button" onClick={() => setShowAll(true)} className={cn(BUTTON_MAIN, 'mb-6 max-sm:w-full')}>{t('heritagePage.trad.showAll', { count: matching.length })}</button>
        )}
        <PhotoCredits />
      </div>

      <AnimatePresence>{selected && <Details key={selected.id} tradition={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}
