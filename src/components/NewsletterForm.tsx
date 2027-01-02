import { useState, FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { MeanderBand } from './MongolianDesign';
import SectionHeading from './heritage/SectionHeading';

interface NewsletterFormProps {
  variant?: 'light' | 'dark';
}

export default function NewsletterForm({ variant = 'dark' }: NewsletterFormProps) {
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, lang: (i18n.language || 'en').slice(0, 2) }),
      });

      if (response.ok) {
        setStatus('success');
        setMessage(t('news.newsletter.success'));
        setEmail('');
      } else {
        setStatus('error');
        setMessage(t('news.newsletter.error'));
      }
    } catch (error) {
      setStatus('error');
      setMessage(t('common.error.unexpected'));
    }
  };

  const isDark = variant === 'dark';

  return (
    <div className="w-full max-w-lg mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input 
          type="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('news.newsletter.placeholder')}
          aria-label={t('news.newsletter.placeholder')}
          required
          disabled={status === 'loading' || status === 'success'}
          className={`min-h-[3.25rem] flex-1 rounded-lg border px-5 text-base outline-none transition-colors ${
            isDark 
              ? 'border-white/50 bg-white/10 text-white placeholder:text-white/75 focus:border-brand-gold' 
              : 'border-slate-400 bg-white text-brand-ink placeholder:text-slate-500 focus:border-brand-blue'
          }`}
        />
        <button 
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className={`flex min-h-[3.25rem] min-w-[140px] items-center justify-center rounded-lg px-8 text-[17px] font-semibold transition-colors ${
            isDark
              ? 'bg-brand-gold text-brand-ink hover:bg-white disabled:bg-white/50'
              : 'bg-brand-ink text-white hover:bg-brand-gold disabled:bg-brand-ink/50'
          }`}
        >
          {status === 'loading' ? (
            <Loader2 className="animate-spin" size={16} />
          ) : (
            t('news.newsletter.cta')
          )}
        </button>
      </form>

      <p className={`mt-3 text-sm leading-relaxed sm:text-center ${isDark ? 'text-white/80' : 'text-slate-600'}`}>
        {t('siteUi.newsletter.consent')}{' '}
        <Link to="/privacy" className="underline hover:text-brand-gold transition-colors">{t('footer.privacy')}</Link>
      </p>

      <AnimatePresence>
        {status !== 'idle' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`mt-4 flex items-center gap-2 text-sm justify-center ${
              status === 'success' ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {status === 'success' ? (
              <CheckCircle2 size={16} />
            ) : (
              <AlertCircle size={16} />
            )}
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Newsletter sign-up as a full-width section, on the blue of the opening carpet. */
export function NewsletterSection() {
  const { t } = useTranslation();
  return (
    <>
      <MeanderBand className="relative z-10" />
      <section className="carpet-field py-12 text-white md:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 sm:text-center">
          <SectionHeading dark title={`${t('news.newsletter.title')} ${t('news.newsletter.titleItalic')}`} intro={t('news.newsletter.desc')} className="mb-6 sm:mx-auto md:mb-8" />
          <NewsletterForm variant="dark" />
        </div>
      </section>
    </>
  );
}
