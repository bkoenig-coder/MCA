import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import SectionHeading from './SectionHeading';
import PhotoCredits, { Credit } from './PhotoCredits';
import { PHOTOS, photoSrc } from './photos';
import { SitePhoto } from '../Photo';
import { PILLS } from '../PageParts';
import { TRADITIONS, Tradition, TraditionCategory } from './traditions';

const CATEGORIES: ('all' | TraditionCategory)[] = ['all', 'music', 'feast', 'craft', 'steppe'];
/** One wide card and two rows of three; the rest opens with the button. */
const FIRST_SHOWN = 7;

function Picture({ id, className = '' }: { id: string; className?: string }) {
  return (
    <div className={`overflow-hidden bg-brand-indigo ${className}`}>
      <SitePhoto src={photoSrc(id)} alt="" style={{ objectPosition: PHOTOS[id].focus ?? '50% 35%' }} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
    </div>
  );
}

function Meta({ tradition }: { tradition: Tradition }) {
  const { t } = useTranslation();
  return (
    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
      <span>{t('heritagePage.trad.year', { year: tradition.year })}</span>
      {tradition.urgent && (
        <span className="inline-flex items-center gap-1.5 font-medium text-[#A32018]">
          <i aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#C8102E]" />
          {t('heritagePage.trad.urgent')}
        </span>
      )}
    </span>
  );
}

function Card({ tradition, wide, onOpen }: { tradition: Tradition; wide: boolean; onOpen: () => void }) {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={`group relative overflow-hidden rounded-xl bg-white text-left transition-shadow duration-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:flex sm:flex-col sm:rounded-2xl sm:border sm:border-slate-200 sm:hover:shadow-[0_24px_50px_-24px_rgba(10,17,40,0.45)] ${
        wide ? 'col-span-2 lg:col-span-3 lg:flex-row' : ''
      }`}
    >
      <Picture id={tradition.id} className={wide ? 'aspect-[16/10] sm:aspect-[2/1] lg:aspect-auto lg:w-3/5 lg:h-[380px]' : 'aspect-square w-full sm:aspect-[16/10]'} />
      {/* phones: the name on the photo; the text opens with a tap */}
      <span className={`max-sm:absolute max-sm:inset-x-0 max-sm:bottom-0 max-sm:bg-gradient-to-t max-sm:from-[#04142F]/95 max-sm:via-[#04142F]/70 max-sm:to-transparent max-sm:px-3.5 max-sm:pb-3 max-sm:pt-14 sm:flex sm:flex-1 sm:flex-col ${wide ? 'sm:p-6 md:p-10 lg:justify-center' : 'sm:p-6'}`}>
        <span className="mb-1.5 text-[15px] font-semibold text-brand-gold-deep max-sm:hidden">{t(`heritagePage.trad.cat.${tradition.category}`)}</span>
        <span role="heading" aria-level={3} className={`block font-serif font-semibold text-white transition-colors sm:text-brand-ink sm:group-hover:text-brand-blue ${wide ? 'text-[1.75rem] leading-[1.1] sm:text-4xl md:text-5xl' : 'text-[1.3rem] leading-[1.12] sm:text-[1.65rem]'}`}>
          {t(`heritagePage.trad.items.${tradition.id}.name`)}
        </span>
        <span className={`mt-3 leading-relaxed text-slate-700 max-sm:hidden ${wide ? 'text-base md:text-lg' : 'text-base'}`}>{t(`heritagePage.trad.items.${tradition.id}.text`)}</span>
        <span className={`flex items-center justify-between gap-4 pt-5 max-sm:hidden ${wide ? '' : 'mt-auto'}`}>
          <Meta tradition={tradition} />
          <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-brand-blue transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </span>
    </button>
  );
}

function Details({ tradition, onClose }: { tradition: Tradition; onClose: () => void }) {
  const { t } = useTranslation();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const text = (field: string) => t(`heritagePage.trad.items.${tradition.id}.${field}`);
  const name = text('name');

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      // Keep the keyboard inside the window while it is open
      const items = panelRef.current?.querySelectorAll<HTMLElement>('a[href], button');
      if (!items?.length) return;
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      before?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[200] bg-brand-ink/70 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-6"
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={name}
        initial={{ y: 30 }}
        animate={{ y: 0 }}
        exit={{ y: 30 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white w-full max-w-2xl max-h-[92dvh] rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col"
      >
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t('heritagePage.modal.close')} className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-white text-brand-ink shadow-lg flex items-center justify-center hover:bg-brand-sand transition-colors">
          <X size={22} />
        </button>
        <div className="overflow-y-auto">
          <div className="relative">
            <Picture id={tradition.id} className="h-56 sm:h-80 w-full" />
            <span className="absolute bottom-2 right-2 max-w-[calc(100%-1rem)] text-xs text-white bg-black/65 px-2.5 py-1 rounded">
              <Credit id={tradition.id} />
            </span>
          </div>
          <div className="p-6 sm:p-9">
            <p className="text-base font-medium text-brand-gold-deep mb-1.5">{t(`heritagePage.trad.cat.${tradition.category}`)}</p>
            <h3 className="text-3xl sm:text-4xl font-serif text-brand-ink leading-tight">{name}</h3>
            <p className="mt-4 text-lg text-slate-700 leading-relaxed">{text('text')}</p>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">{text('more')}</p>
            {tradition.facts && (
              <ul className="mt-5 space-y-2.5">
                {['f1', 'f2'].map((field) => (
                  <li key={field} className="flex gap-3 text-base text-slate-600 leading-relaxed">
                    <i aria-hidden="true" className="mt-2.5 w-1.5 h-1.5 rotate-45 bg-brand-gold shrink-0" />
                    {text(field)}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-7 pt-5 border-t border-slate-200 text-sm text-slate-600 flex flex-col gap-2">
              <span>{t(tradition.urgent ? 'heritagePage.trad.listUsl' : 'heritagePage.trad.listRl', { year: tradition.year })}</span>
              <a href={`https://ich.unesco.org/en/${tradition.unesco}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-brand-blue hover:underline self-start">
                {t('heritagePage.trad.official')} <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** All of Mongolia's traditions on UNESCO's lists, as cards that open with the full story. */
export default function Traditions() {
  const { t } = useTranslation();
  const [category, setCategory] = useState<'all' | TraditionCategory>('all');
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Tradition | null>(null);

  const matching = TRADITIONS.filter((x) => category === 'all' || x.category === category);
  const shown = category === 'all' && !showAll ? matching.slice(0, FIRST_SHOWN) : matching;
  // With one card too many for rows of three, the first card takes a whole row
  const firstIsWide = shown.length % 3 === 1;

  return (
    <section id="traditions" className="scroll-mt-20 bg-[#FBF6EA] py-12 sm:scroll-mt-36 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading title={t('heritagePage.trad.title')} intro={t('heritagePage.trad.intro')} />

        <div role="group" aria-label={t('heritagePage.trad.filter')} className={`${PILLS} my-6 md:my-8`}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`min-h-11 shrink-0 whitespace-nowrap rounded-full border px-4 text-[15px] font-semibold transition-colors ${
                category === c ? 'bg-brand-indigo border-brand-indigo text-white' : 'bg-white border-slate-300 text-slate-700 hover:border-brand-indigo'
              }`}
            >
              {t(`heritagePage.trad.cat.${c}`)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 md:gap-6 lg:grid-cols-3">
          {shown.map((x, i) => (
            <Card key={x.id} tradition={x} wide={firstIsWide && i === 0} onOpen={() => setSelected(x)} />
          ))}
        </div>

        {shown.length < matching.length && (
          <div className="mt-6 text-center md:mt-10">
            <button type="button" onClick={() => setShowAll(true)} className="min-h-[3.25rem] w-full rounded-lg bg-brand-indigo px-8 text-[17px] font-semibold text-white transition-colors hover:bg-brand-blue sm:w-auto">
              {t('heritagePage.trad.showAll', { count: matching.length })}
            </button>
          </div>
        )}
        <PhotoCredits />
      </div>

      <AnimatePresence>{selected && <Details key={selected.id} tradition={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}
