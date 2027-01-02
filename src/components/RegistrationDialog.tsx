import { useEffect, useId } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Loader2, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BUTTON_BLUE } from './PageParts';

export interface RegistrationForm {
  name: string;
  email: string;
  phone: string;
  notes: string;
}

interface Props {
  /** The event people sign up for, or null while the window is closed */
  event: any | null;
  title: string;
  form: RegistrationForm;
  setForm: (form: RegistrationForm) => void;
  error: string | null;
  busy: boolean;
  success: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

const FIELDS = [
  { key: 'name', label: 'fullName', type: 'text', autoComplete: 'name', required: true },
  { key: 'email', label: 'email', type: 'email', autoComplete: 'email', required: true },
  { key: 'phone', label: 'phone', type: 'tel', autoComplete: 'tel', required: false },
] as const;

/** Window to sign up for an event. On phones it slides up from the bottom and scrolls if the form is taller than the screen. */
export default function RegistrationDialog({ event, title, form, setForm, error, busy, success, onSubmit, onClose }: Props) {
  const { t } = useTranslation();
  const id = useId();
  const reg = (k: string, options?: Record<string, unknown>) => t(`pagesMisc.eventReg.${k}`, options) as string;
  const open = !!event;

  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const field = 'w-full rounded-lg border border-slate-400 bg-white px-4 py-3 text-base text-brand-ink focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/25';
  const label = 'mb-1.5 block text-base font-semibold text-slate-700';

  return (
    <AnimatePresence>
      {event && (
        <div className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center sm:p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-brand-ink/75 backdrop-blur-sm" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative z-10 max-h-[92dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-2xl bg-white px-5 pb-7 pt-6 shadow-lg sm:rounded-2xl sm:p-10"
          >
            <button type="button" onClick={onClose} aria-label={reg('close')} className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-brand-ink/70 transition-colors hover:bg-slate-100 hover:text-brand-ink">
              <X size={24} />
            </button>

            {success ? (
              <div role="status" className="py-8 text-center">
                <CheckCircle2 size={56} strokeWidth={1.6} aria-hidden="true" className="mx-auto mb-5 text-green-600" />
                <h3 className="mb-3 text-3xl text-brand-ink">{reg('complete')}</h3>
                <p className="text-[17px] text-slate-700">{reg('lookForward', { title })}</p>
              </div>
            ) : (
              <>
                <p className="pr-12 text-base font-semibold text-brand-gold-deep">{reg(event.price === 0 ? 'tagFree' : 'tag')}</p>
                <h3 className="mt-1.5 text-[1.6rem] leading-[1.15] text-brand-ink sm:text-3xl">{title}</h3>
                <p className="mt-2 text-base text-slate-700">{reg('intro')}</p>

                <form onSubmit={onSubmit} className="mt-5 space-y-4">
                  {FIELDS.map(({ key, label: name, type, autoComplete, required }) => (
                    <div key={key}>
                      <label htmlFor={`${id}-${key}`} className={label}>{reg(name)}</label>
                      <input
                        id={`${id}-${key}`}
                        type={type}
                        required={required}
                        autoComplete={autoComplete}
                        value={form[key]}
                        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                        className={field}
                      />
                    </div>
                  ))}
                  <div>
                    <label htmlFor={`${id}-notes`} className={label}>{reg('notes')}</label>
                    <textarea id={`${id}-notes`} rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={`${field} resize-none`} />
                  </div>
                  {error && <p role="alert" className="text-base font-medium text-red-600">{error}</p>}
                  <button type="submit" disabled={busy} className={`${BUTTON_BLUE} w-full disabled:opacity-60`}>
                    {busy ? <Loader2 className="animate-spin" size={20} /> : reg('submit')}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
