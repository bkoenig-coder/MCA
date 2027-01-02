import { useEffect, useRef } from 'react';

const REACHABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])';

/**
 * For a window over the page: the page behind it stands still, Escape closes it, the Tab key stays inside, and after
 * closing the keyboard is back at the button that opened it. The returned ref belongs on the window itself.
 */
export function useWindow(open: boolean, onClose: () => void) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const reachable = () => [...(panel.current?.querySelectorAll<HTMLElement>(REACHABLE) ?? [])];
    reachable()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close.current();
      if (e.key !== 'Tab') return;
      const all = reachable();
      if (!all.length) return;
      const [edge, next] = e.shiftKey ? [all[0], all[all.length - 1]] : [all[all.length - 1], all[0]];
      if (document.activeElement === edge || !panel.current?.contains(document.activeElement)) {
        e.preventDefault();
        next.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [open]);

  return panel;
}
