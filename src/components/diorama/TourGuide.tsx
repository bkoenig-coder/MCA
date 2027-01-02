import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import { BUTTON_LINE, BUTTON_MAIN } from '../PageParts';
import { STOPS, type StopId } from './world';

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
          <ol className="mt-5 border-b border-fg/35 sm:hidden">
            {STOPS.map(({ id }, i) => (
              <li key={id}>
                <button type="button" onClick={() => onFocus(id)} className="flex min-h-12 w-full items-center gap-4 border-t border-fg/35 text-left text-lg font-semibold">
                  <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center bg-fg text-base font-bold text-bg">{i + 1}</span>
                  {t(`diorama.${id}.label`)}
                  <ArrowRight size={19} aria-hidden="true" className="ml-auto shrink-0" />
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => onFocus(STOPS[0].id)} className={BUTTON_MAIN}>
              <Play size={19} className="fill-current" aria-hidden="true" /> {t('siteUi.diorama.start')}
            </button>
            {more}
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between gap-4">
            <p className="font-head text-2xl font-light tabular-nums">{at + 1} / {STOPS.length}</p>
            <button type="button" onClick={() => onFocus(null)} className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline">
              <X size={20} aria-hidden="true" /> {t('siteUi.diorama.overview')}
            </button>
          </div>
          <h2 ref={title} tabIndex={-1} className="title-3 mt-2 text-balance outline-none max-sm:long-words">{t(`diorama.${focus}.title`)}</h2>
          <p className="mt-3 max-w-[32em] text-pretty">{t(`diorama.${focus}.content`)}</p>
          <div className="mt-6 flex flex-wrap gap-3">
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
