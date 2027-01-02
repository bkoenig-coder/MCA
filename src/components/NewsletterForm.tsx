import { useState, FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUTTON } from './PageParts';

export default function NewsletterForm() {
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

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex max-w-xl flex-col gap-3 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('news.newsletter.placeholder')}
          aria-label={t('news.newsletter.placeholder')}
          required
          disabled={status === 'loading' || status === 'success'}
          className="min-h-12 flex-1 rounded border border-slate-400 bg-white px-4 text-base text-brand-ink placeholder:text-slate-600 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
        />
        <button type="submit" disabled={status === 'loading' || status === 'success'} className={`${BUTTON} disabled:opacity-60`}>
          {status === 'loading' ? <Loader2 className="animate-spin" size={18} /> : t('news.newsletter.cta')}
        </button>
      </form>
      {status !== 'idle' && status !== 'loading' && (
        <p role="status" className={`mt-3 font-semibold ${status === 'success' ? 'text-green-800' : 'text-brand-red'}`}>{message}</p>
      )}
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-700">
        {t('siteUi.newsletter.consent')} <Link to="/privacy" className="underline underline-offset-2 hover:text-brand-blue">{t('footer.privacy')}</Link>
      </p>
    </div>
  );
}
