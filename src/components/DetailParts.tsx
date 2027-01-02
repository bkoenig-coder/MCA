import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, Facebook, Link as LinkIcon, Linkedin, Twitter } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import { KeyLine } from './MongolianDesign';
import { BackLink, BUTTON_MAIN, PAGE_TOP, WRAP } from './PageParts';

/** Title of an article or event: as written, because these titles can be long. */
export const DETAIL_TITLE = 'max-sm:long-words text-balance text-[1.95rem] normal-case leading-[1.2] sm:text-[2.6rem] lg:text-[3.1rem] lg:leading-[1.16]';

/** Top of a detail page on black: the words on the left, the picture on the right. On phones the picture comes first. */
export function DetailTop({ to, back, picture, children }: { to: string; back: string; picture?: ReactNode; children: ReactNode }) {
  return (
    <>
      <section className="on-black">
        <div className={cn(WRAP, PAGE_TOP, 'pb-11 md:pb-16')}>
          <BackLink to={to}>{back}</BackLink>
          <div className={cn('mt-2 grid gap-x-16 gap-y-7 md:mt-7', picture && 'items-center lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]')}>
            {picture && <div className="-mx-[1.15rem] min-w-0 sm:mx-0 lg:order-2">{picture}</div>}
            <div className="min-w-0">{children}</div>
          </div>
        </div>
      </section>
      <KeyLine />
    </>
  );
}

/** A longer text from the admin area: an empty line begins a new paragraph. */
export function Paragraphs({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cn('space-y-5 leading-[1.65] sm:text-xl sm:leading-[1.65] md:space-y-7', className)}>
      {text.split(/\r?\n\s*\r?\n/).map((part) => part.trim()).filter(Boolean).map((part, n) => (
        <p key={n} className="whitespace-pre-line [overflow-wrap:anywhere]">{part}</p>
      ))}
    </div>
  );
}

/** Share a page on Facebook, Twitter or LinkedIn, or copy its address. */
export function ShareLinks({ label, title, url, className }: { label: string; title: string; url: string; className?: string }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [u, name] = [encodeURIComponent(url), encodeURIComponent(title)];
  const places = [
    { key: 'shareFacebook', icon: Facebook, to: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { key: 'shareTwitter', icon: Twitter, to: `https://twitter.com/intent/tweet?url=${u}&text=${name}` },
    { key: 'shareLinkedIn', icon: Linkedin, to: `https://www.linkedin.com/shareArticle?mini=true&url=${u}&title=${name}` },
  ];
  const copy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const square = 'flex h-[3.1rem] w-[3.1rem] items-center justify-center border-2 border-fg transition-colors hover:bg-fg hover:text-bg';
  return (
    <div className={className}>
      <p className="font-head text-xl font-semibold">{label}</p>
      <div className="mt-3 flex gap-2">
        {places.map(({ key, icon: Icon, to }) => (
          <a key={key} href={to} target="_blank" rel="noopener noreferrer" aria-label={t(`pagesMisc.common.${key}`)} className={square}><Icon size={20} aria-hidden="true" /></a>
        ))}
        <button type="button" onClick={copy} aria-label={t('pagesMisc.common.copyLink')} className={square}>{copied ? <Check size={20} /> : <LinkIcon size={20} />}</button>
      </div>
    </div>
  );
}

/** Instead of a page whose content no longer exists. */
export function Missing({ text, to, back }: { text: string; to: string; back: string }) {
  return (
    <section className="on-black flex min-h-[80vh] items-center">
      <div className={cn(WRAP, PAGE_TOP, 'pb-20')}>
        <h1 className="title-2 max-w-[14em] text-balance max-sm:long-words">{text}</h1>
        <Link to={to} className={cn(BUTTON_MAIN, 'mt-8')}>{back}</Link>
      </div>
    </section>
  );
}
