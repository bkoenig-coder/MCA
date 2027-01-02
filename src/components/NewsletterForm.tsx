import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { KeyLine } from './MongolianDesign';
import { BUTTON_MAIN, FIELD, Part } from './PageParts';
import SectionHeading from './SectionHeading';
import { cn } from '../lib/utils';

function NewsletterForm() {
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

  const closed = status === 'loading' || status === 'success';
  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('news.newsletter.placeholder')}
          aria-label={t('news.newsletter.placeholder')}
          autoComplete="email"
          required
          disabled={closed}
          className={cn(FIELD, 'sm:flex-1')}
        />
        <button type="submit" disabled={closed} className={BUTTON_MAIN}>
          {status === 'loading' ? <Loader2 className="animate-spin" size={21} /> : t('news.newsletter.cta')}
        </button>
      </form>
      <p role="status" className="mt-3 text-lg font-semibold empty:hidden">{(status === 'success' || status === 'error') && message}</p>
      <p className="mt-3 text-sm text-fg/80">
        {t('siteUi.newsletter.consent')} <Link to="/privacy" className="underline underline-offset-4 hover:no-underline">{t('footer.privacy')}</Link>
      </p>
    </div>
  );
}

/** Newsletter sign-up as a part of its own, on black. */
export function NewsletterSection() {
  const { t } = useTranslation();
  return (
    <>
      <KeyLine />
      <Part black className="py-14 md:py-24">
        <div className="grid gap-x-16 gap-y-7 lg:grid-cols-2 lg:items-center">
          <SectionHeading title={`${t('news.newsletter.title')} ${t('news.newsletter.titleItalic')}`} intro={t('news.newsletter.desc')} />
          <NewsletterForm />
        </div>
      </Part>
    </>
  );
}
