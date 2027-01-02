import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import { BUTTON_LINE, BUTTON_MAIN } from '../PageParts';
import { STOPS, type StopId } from './world';

const SMALL = 'inline-flex h-12 min-w-12 items-center justify-center gap-2 shadow-[inset_0_0_0_2px_var(--fg)]';

/**
 * The words of the 3D tour: first a title (`children`), a start button and, on phones, the names of the islands; then
 * one text after the other with Back and Next. Empty areas let clicks through to the scene.
 */
export function TourGuide({
  focus,
  onFocus,
  children,
  more,
  className,
}: {
  focus: StopId | null;
  onFocus: (id: StopId | null) => void;
  children: ReactNode;
  /** A second button beside the start button */
  more?: ReactNode;
  className?: string;
}) {
  const { t } = useTranslation();
  const at = focus ? STOPS.findIndex((stop) => stop.id === focus) : -1;
  const last = at === STOPS.length - 1;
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

  // The start button disappears when the tour begins: move the keyboard focus on to the new text
  useEffect(() => {
    if (focus && !started.current) title.current?.focus({ preventScroll: true });
    started.current = !!focus;
  }, [focus]);

  return (
    <div aria-live="polite" className={cn('pointer-events-auto', className)}>
      {!focus ? (
        <>
          {children}
          {/* On phones the islands carry numbers only: here are their names */}
          <ol className="hide-scrollbar -mx-[1.15rem] mt-4 flex gap-2 overflow-x-auto px-[1.15rem] sm:hidden">
            {STOPS.map(({ id }, i) => (
              <li key={id} className="shrink-0">
                <button type="button" onClick={() => onFocus(id)} className="flex min-h-12 items-center gap-2.5 pr-4 font-semibold shadow-[inset_0_0_0_2px_var(--fg)]">
                  <span aria-hidden="true" className="grid h-12 w-9 shrink-0 place-items-center bg-fg font-bold text-bg">{i + 1}</span>
                  {t(`diorama.${id}.label`)}
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap gap-3 sm:mt-6">
            <button type="button" onClick={() => onFocus(STOPS[0].id)} className={BUTTON_MAIN}>
              <Play size={19} className="fill-current" aria-hidden="true" /> {t('siteUi.diorama.start')}
            </button>
            {more}
          </div>
        </>
      ) : (
        <>
          {/* Phones: everything to press stands in one row right below the scene, in reach however long the text is */}
          <div className="flex items-center gap-2.5 sm:hidden">
            <p className="mr-auto font-head text-2xl font-light tabular-nums">{at + 1} / {STOPS.length}</p>
            {!last && <button type="button" onClick={() => onFocus(null)} aria-label={t('siteUi.diorama.overview')} className={SMALL}><X size={22} aria-hidden="true" /></button>}
            {at > 0 && <button type="button" onClick={() => onFocus(STOPS[at - 1].id)} aria-label={t('siteUi.diorama.back')} className={SMALL}><ArrowLeft size={22} aria-hidden="true" /></button>}
            <button type="button" onClick={() => onFocus(last ? null : STOPS[at + 1].id)} className={cn(SMALL, 'bg-fg px-4 font-bold text-bg')}>
              {last ? t('siteUi.diorama.overview') : t('siteUi.diorama.next')} {!last && <ArrowRight size={19} aria-hidden="true" />}
            </button>
          </div>
          <div className="flex items-center justify-between gap-4 max-sm:hidden">
            <p className="font-head text-2xl font-light tabular-nums">{at + 1} / {STOPS.length}</p>
            <button type="button" onClick={() => onFocus(null)} className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline">
              <X size={20} aria-hidden="true" /> {t('siteUi.diorama.overview')}
            </button>
          </div>
          <h2 ref={title} tabIndex={-1} className="title-3 mt-3 text-balance sm:mt-2 outline-none max-sm:long-words">{t(`diorama.${focus}.title`)}</h2>
          <p className="mt-2 max-w-[32em] sm:mt-3 text-pretty">{t(`diorama.${focus}.content`)}</p>
          <div className="mt-6 flex flex-wrap gap-3 max-sm:hidden">
            {at > 0 && (
              <button type="button" onClick={() => onFocus(STOPS[at - 1].id)} className={BUTTON_LINE}>
                <ArrowLeft size={19} aria-hidden="true" /> {t('siteUi.diorama.back')}
              </button>
            )}
            <button type="button" onClick={() => onFocus(last ? null : STOPS[at + 1].id)} className={BUTTON_MAIN}>
              {last ? t('siteUi.diorama.overview') : t('siteUi.diorama.next')} {!last && <ArrowRight size={19} aria-hidden="true" />}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/** Can this device draw 3D at all? */
export function can3d() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}
