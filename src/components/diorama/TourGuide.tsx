import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { STOPS, StopId } from './world';

/**
 * The text side of the 3D tour: a start button, then one card per island with Back and Next.
 * Lies over the scene; empty areas let clicks through to it.
 */
export function TourGuide({ focus, onFocus, full = false }: { focus: StopId | null; onFocus: (id: StopId | null) => void; full?: boolean }) {
  const { t } = useTranslation();
  const at = focus ? STOPS.findIndex((s) => s.id === focus) : -1;
  const title = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!focus) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFocus(null);
      if (e.key === 'ArrowRight' && at < STOPS.length - 1) onFocus(STOPS[at + 1].id);
      if (e.key === 'ArrowLeft' && at > 0) onFocus(STOPS[at - 1].id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focus, at, onFocus]);

  // the start button disappears when the tour begins: move the keyboard focus on to the new card
  useEffect(() => {
    if (focus && !started.current) title.current?.focus({ preventScroll: true });
    started.current = !!focus;
  }, [focus]);

  const last = at === STOPS.length - 1;
  const place = full ? 'left-3 right-3 bottom-24 sm:right-auto sm:left-6 sm:bottom-6 lg:left-10 lg:bottom-10' : 'left-3 right-3 bottom-3 sm:right-auto sm:left-5 sm:bottom-5';

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      <AnimatePresence mode="wait" initial={false}>
        {!focus ? (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            className={`absolute ${full ? 'left-3 bottom-6 right-20 sm:right-auto sm:left-6 lg:left-10 lg:bottom-10' : 'left-3 right-3 bottom-3 sm:right-auto sm:left-5 sm:bottom-5'} flex flex-col items-start gap-2.5`}
          >
            <button
              type="button"
              onClick={() => onFocus(STOPS[0].id)}
              className="pointer-events-auto inline-flex items-center gap-2.5 min-h-12 pl-5 pr-6 rounded-full bg-brand-gold text-brand-ink font-semibold text-base shadow-xl hover:bg-amber-400 transition-colors cursor-pointer"
            >
              <Play size={17} className="fill-current" aria-hidden="true" />
              {t('siteUi.diorama.start')}
            </button>
            <p className="rounded-2xl bg-slate-950/65 backdrop-blur-sm px-3.5 py-1.5 text-sm text-white">
              {full ? (
                <>
                  <span className="pointer-coarse:hidden">{t('siteUi.diorama.hintMouse')}</span>
                  <span className="hidden pointer-coarse:inline">{t('siteUi.diorama.hintTouch')}</span>
                </>
              ) : (
                t('siteUi.diorama.hintTap')
              )}
            </p>
          </motion.div>
        ) : (
          <motion.section
            key="card"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className={`pointer-events-auto absolute ${place} sm:w-[23rem] rounded-2xl bg-brand-paper/95 backdrop-blur-md shadow-2xl border border-brand-gold/40 p-4 sm:p-6`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-semibold text-brand-gold-deep tabular-nums pt-1.5">
                {at + 1} / {STOPS.length}
              </p>
              <button
                type="button"
                onClick={() => onFocus(null)}
                aria-label={t('siteUi.diorama.overview')}
                title={t('siteUi.diorama.overview')}
                className="-mt-1 -mr-1 grid place-items-center w-10 h-10 rounded-full text-brand-ink/70 hover:bg-brand-ink/10 hover:text-brand-ink transition-colors cursor-pointer"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <h2 ref={title} tabIndex={-1} className="font-serif text-2xl leading-tight text-brand-ink outline-none">
              {t(`diorama.${focus}.title`)}
            </h2>
            <p className={`mt-2 text-[15px] leading-relaxed text-slate-700 overflow-y-auto ${full ? 'max-h-[26svh] sm:max-h-[38svh]' : 'max-h-32 sm:max-h-56'}`}>{t(`diorama.${focus}.content`)}</p>
            <div className="mt-4 flex items-center gap-2">
              {at > 0 && (
                <button
                  type="button"
                  onClick={() => onFocus(STOPS[at - 1].id)}
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-full border border-brand-ink/25 text-brand-ink text-sm font-semibold hover:bg-brand-ink/5 transition-colors cursor-pointer"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  {t('siteUi.diorama.back')}
                </button>
              )}
              <button
                type="button"
                onClick={() => onFocus(last ? null : STOPS[at + 1].id)}
                className="ml-auto inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-full bg-brand-ink text-white text-sm font-semibold hover:bg-brand-indigo transition-colors cursor-pointer"
              >
                {last ? t('siteUi.diorama.overview') : t('siteUi.diorama.next')}
                {!last && <ArrowRight size={16} aria-hidden="true" />}
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}

/** For devices that cannot draw 3D: the same five places as plain text. */
export function TourAsText() {
  const { t } = useTranslation();
  return (
    <div className="h-full overflow-y-auto bg-brand-paper px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <p className="text-slate-700">{t('siteUi.diorama.no3d')}</p>
        <ol className="mt-6 space-y-6">
          {STOPS.map(({ id }, i) => (
            <li key={id}>
              <h2 className="font-serif text-2xl text-brand-ink">{i + 1}. {t(`diorama.${id}.title`)}</h2>
              <p className="mt-1.5 leading-relaxed text-slate-700">{t(`diorama.${id}.content`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Can this device draw 3D at all? */
export function can3d() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}
