import { useId } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Loader2, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useWindow } from '../lib/useWindow';
import { ALERT, BUTTON_MAIN, FIELD, LABEL } from './PageParts';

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
  const panel = useWindow(!!event, onClose);

  return (
    <AnimatePresence>
      {event && (
        <div className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center sm:p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/80" />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="on-white relative z-10 max-h-[92dvh] w-full max-w-xl overflow-y-auto overscroll-contain px-[1.15rem] pb-7 pt-5 sm:p-10"
          >
            <button type="button" onClick={onClose} aria-label={reg('close')} className="absolute right-1.5 top-1.5 flex h-12 w-12 items-center justify-center hover:bg-fg hover:text-bg">
              <X size={27} />
            </button>

            {success ? (
              <div role="status" className="py-8">
                <h3 className="title-3 uppercase">{reg('complete')}</h3>
                <p className="mt-3 sm:text-xl">{reg('lookForward', { title })}</p>
              </div>
            ) : (
              <>
                <p className="pr-12 font-semibold">{reg(event.price === 0 ? 'tagFree' : 'tag')}</p>
                <h3 className="long-words mt-1.5 text-[1.75rem] leading-[1.18] sm:text-[2.1rem]">{title}</h3>
                <p className="mt-2">{reg('intro')}</p>

                <form onSubmit={onSubmit} className="mt-6 space-y-4">
                  {FIELDS.map(({ key, label: name, type, autoComplete, required }) => (
                    <div key={key}>
                      <label htmlFor={`${id}-${key}`} className={LABEL}>{reg(name)}</label>
                      <input
                        id={`${id}-${key}`}
                        type={type}
                        required={required}
                        autoComplete={autoComplete}
                        value={form[key]}
                        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                        className={FIELD}
                      />
                    </div>
                  ))}
                  <div>
                    <label htmlFor={`${id}-notes`} className={LABEL}>{reg('notes')}</label>
                    <textarea id={`${id}-notes`} rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={`${FIELD} resize-none`} />
                  </div>
                  {error && <p role="alert" className={ALERT}>{error}</p>}
                  <button type="submit" disabled={busy} className={`${BUTTON_MAIN} w-full`}>
                    {busy ? <Loader2 className="animate-spin" size={21} /> : reg('submit')}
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
