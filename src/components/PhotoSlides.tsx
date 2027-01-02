import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useWindow } from '../lib/useWindow';
import { cn } from '../lib/utils';

/**
 * The pictures of an article, an event or an album: one large, the others small below it. A tap opens the picture over
 * the whole screen. Swiping, the arrows and the arrow keys change it. With `auto` the pictures also change by themselves
 * every five seconds, until someone chooses one.
 */
export default function PhotoSlides({ photos, title, caption, auto = false, bw = false }: { photos: string[]; title: string; caption?: string; auto?: boolean; bw?: boolean }) {
  const { t } = useTranslation();
  const [at, setAt] = useState(0);
  const [moving, setMoving] = useState(auto);
  const [large, setLarge] = useState(false);
  const many = photos.length > 1;
  const label = (k: string, values?: Record<string, unknown>) => t(`pagesMisc.${k}`, values) as string;

  const choose = (n: number) => {
    setMoving(false);
    setAt((n + photos.length) % photos.length);
  };
  const step = (by: number) => {
    setMoving(false);
    setAt((n) => (n + by + photos.length) % photos.length);
  };
  const close = () => setLarge(false);
  const panel = useWindow(large, close);

  useEffect(() => {
    if (!moving || !many || large || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setAt((n) => (n + 1) % photos.length), 5000);
    return () => window.clearInterval(timer);
  }, [moving, many, large, photos.length]);

  useEffect(() => {
    if (!large || !many) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [large, many]);

  const picture = (className: string, onTap?: () => void) => (
    <AnimatePresence mode="wait" initial={false}>
      <motion.img
        key={photos[at]}
        src={photos[at]}
        alt={label('newsDetails.photoAlt', { title, n: at + 1 })}
        referrerPolicy="no-referrer"
        draggable={false}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        onTap={onTap}
        drag={many ? 'x' : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={(_, { offset }) => Math.abs(offset.x) > 40 && step(offset.x < 0 ? 1 : -1)}
        className={cn(bw && 'bw', 'select-none', className)}
      />
    </AnimatePresence>
  );

  const square = 'flex h-12 w-12 shrink-0 items-center justify-center transition-colors hover:bg-fg hover:text-bg';
  const controls = many && (
    <div className="flex items-center gap-1 pt-2.5">
      <Thumbs bw={bw} photos={photos} at={at} choose={choose} label={(n) => label('common.goToSlide', { n })} />
      <span className="ml-2 shrink-0 whitespace-nowrap tabular-nums">{at + 1} / {photos.length}</span>
      <button type="button" onClick={() => step(-1)} aria-label={label('common.prevImage')} className={square}><ChevronLeft size={27} /></button>
      <button type="button" onClick={() => step(1)} aria-label={label('common.nextImage')} className={square}><ChevronRight size={27} /></button>
    </div>
  );

  return (
    <div className="on-black">
      <div className={cn('relative flex items-center justify-center overflow-hidden', many ? 'h-[min(78vw,34rem)] lg:h-[34rem]' : 'min-h-[14rem]')}>
        {picture(cn('w-full cursor-zoom-in object-contain', many ? 'h-full' : 'max-h-[75svh] lg:max-h-[38rem]'), () => setLarge(true))}
        <button type="button" onClick={() => setLarge(true)} aria-label={label('newsDetails.viewFull')} className={cn('on-black absolute right-0 top-0', square)}>
          <Maximize2 size={20} />
        </button>
      </div>
      {(controls || caption) && (
        <div className="max-sm:px-[1.15rem]">
          {controls}
          {caption && <p className="mt-2 text-xs text-fg/75">{caption}</p>}
        </div>
      )}

      {createPortal(
        <AnimatePresence>
          {large && (
            <motion.div ref={panel} role="dialog" aria-modal="true" aria-label={title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="on-black fixed inset-0 z-[9999] flex flex-col">
              <div className="flex items-center gap-4 py-1.5 pl-5 pr-1.5">
                <p className="min-w-0 flex-1 truncate font-semibold">{title}</p>
                <button type="button" onClick={close} aria-label={label('newsDetails.closeFull')} className={square}><X size={27} /></button>
              </div>
              <div className="relative min-h-0 flex-1">{picture('absolute inset-0 h-full w-full object-contain')}</div>
              {controls && <div className="px-4 pb-4">{controls}</div>}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}

/** All pictures small in a row. The row follows the open picture. */
function Thumbs({ bw, photos, at, choose, label }: { bw: boolean; photos: string[]; at: number; choose: (n: number) => void; label: (n: number) => string }) {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const current = row.current?.children[at] as HTMLElement | undefined;
    if (current) row.current?.scrollTo({ left: current.offsetLeft - 90, behavior: 'smooth' });
  }, [at]);
  return (
    <div ref={row} className="hide-scrollbar relative flex min-w-0 flex-1 gap-2 overflow-x-auto">
      {photos.map((photo, n) => (
        <button key={photo} type="button" onClick={() => choose(n)} aria-label={label(n + 1)} aria-current={n === at} className={cn('h-14 w-[4.6rem] shrink-0 border-[3px] transition-opacity', n === at ? 'border-fg' : 'border-transparent opacity-55 hover:opacity-100')}>
          <img src={photo} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" className={cn(bw && 'bw', 'h-full w-full object-cover')} />
        </button>
      ))}
    </div>
  );
}
