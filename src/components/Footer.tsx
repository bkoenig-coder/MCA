import { ArrowUp, Facebook, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MeanderBand } from './MongolianDesign';
import { CloudRow } from './Clouds';
import mcaLogoWide from '../assets/media/mca-logo-wide.webp';
import { OPEN_SETTINGS_EVENT } from '../lib/consent';

const SOCIAL = [
  { icon: Instagram, label: 'Instagram', url: 'https://www.instagram.com/mncenteraustria/' },
  { icon: Facebook, label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61568045031863' },
  { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/company/mongolian-center-in-austria/' },
];

const LINK = 'inline-block py-1.5 text-[17px] text-slate-800 underline-offset-4 transition-colors hover:text-brand-blue hover:underline';
const HEADING = 'mb-1.5 md:mb-3 font-serif text-2xl font-semibold text-brand-ink';

/** German compound words are wider than half a small phone: this lets them break at the right place. */
const soft = (word: string) => word.replace('Nutzungsbedingungen', 'Nutzungs\u00ADbedingungen').replace('Datenschutzerklärung', 'Datenschutz\u00ADerklärung');

export default function Footer() {
  const { t } = useTranslation();

  const pages = [
    { to: '/about', label: t('nav.about') },
    { to: '/events', label: t('nav.events') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/impact', label: t('nav.impact') },
    { to: '/partners', label: t('partnersPage.navLabel') },
    { to: '/game', label: t('heritagePage.game.title') },
    { to: '/news', label: t('nav.news') },
    { to: '/careers', label: t('nav.careers') },
  ];
  const legal = [
    { to: '/privacy', label: soft(t('footer.privacy')) },
    { to: '/terms', label: soft(t('footer.terms')) },
    { to: '/imprint', label: t('footer.imprint') },
    { to: '/governance', label: t('footer.governance') },
  ];

  return (
    <footer className="relative">
      <CloudRow className="bg-white" />
      <MeanderBand className="relative z-10" />
      <div className="bg-[#FBF6EA] px-5 pb-24 pt-10 sm:px-6 sm:pb-8 md:pt-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-9 md:grid-cols-2 md:gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1.5fr)_minmax(0,1.1fr)_minmax(0,1.15fr)] lg:gap-10">
          <div>
            <Link to="/" aria-label={t('nav.home')} className="inline-block">
              <img loading="lazy" decoding="async" src={mcaLogoWide} alt={t('siteUi.org.name')} className="h-16 w-auto object-contain md:h-20" />
            </Link>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-slate-700 md:mt-6">{t('footer.desc')}</p>
            <div className="mt-5 flex gap-3 md:mt-6">
              {SOCIAL.map(({ icon: Icon, label, url }) => (
                <a key={label} href={url} aria-label={label} target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-indigo text-white transition-colors hover:bg-brand-blue">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="max-md:order-3">
            <h4 className={HEADING}>{t('footer.navTitle')}</h4>
            <ul className="grid grid-cols-2 gap-x-6">
              {pages.map(({ to, label }) => (
                <li key={to}><Link to={to} className={LINK}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="max-md:order-4">
            <h4 className={HEADING}>{t('footer.legalTitle')}</h4>
            <ul className="grid grid-cols-2 gap-x-6 md:block">
              {legal.map(({ to, label }) => (
                <li key={to}><Link to={to} className={LINK}>{label}</Link></li>
              ))}
              <li>
                <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))} aria-label={`${t('cookies.title')} – ${t('cookies.settings')}`} className={`${LINK} text-left`}>
                  {t('cookies.title')}
                </button>
              </li>
            </ul>
          </div>

          <div className="max-md:order-2">
            <h4 className={HEADING}>{t('nav.contact')}</h4>
            <address className="text-[17px] not-italic leading-relaxed text-slate-800">
              Schöpfleuthergasse 25<br />1210 {t('contact.info.vienna')}
            </address>
            <p className="mt-2"><a href="tel:+4367761160389" className={LINK}>+43 677 611 603 89</a></p>
            <p><a href="mailto:info@mongoliancenter.org" className={`${LINK} break-words`}>info@<wbr />mongoliancenter.org</a></p>
          </div>
        </div>

        <div className="mx-auto mt-9 md:mt-14 flex max-w-7xl flex-col gap-6 border-t border-brand-ink/20 pt-6 text-[15px] leading-relaxed text-slate-700 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <p className="font-semibold text-brand-ink">{t('footer.copyright', { year: new Date().getFullYear() })}</p>
            <p className="mt-1">{t('siteUi.footer.legalNote')}</p>
          </div>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start font-semibold text-brand-blue transition-colors hover:text-brand-ink md:self-auto">
            <ArrowUp size={17} aria-hidden="true" /> {t('siteUi.footer.backToTop')}
          </button>
        </div>
      </div>
    </footer>
  );
}
