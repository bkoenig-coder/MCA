import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MeanderBand } from './MongolianDesign';
import mcaLogoLight from '../assets/media/mca-logo-wide-light.png';
import { OPEN_SETTINGS_EVENT } from '../lib/consent';
import { SOCIAL_LINKS } from '../data/social';

const SITE_LINKS = [
  ['/about', 'nav.about'],
  ['/events', 'nav.events'],
  ['/membership', 'nav.membership'],
  ['/news', 'nav.news'],
  ['/gallery', 'nav.gallery'],
  ['/heritage', 'nav.heritage'],
  ['/impact', 'nav.impact'],
  ['/careers', 'nav.careers'],
  ['/partners', 'partnersPage.navLabel'],
  ['/game', 'heritagePage.game.title'],
] as const;

const LEGAL_LINKS = [
  ['/imprint', 'footer.imprint'],
  ['/privacy', 'footer.privacy'],
  ['/terms', 'footer.terms'],
  ['/governance', 'footer.governance'],
] as const;

const link = 'inline-flex min-h-9 items-center text-left text-white/90 hover:text-white hover:underline underline-offset-4';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-brand-indigo text-white">
      <MeanderBand />
      <div className="mx-auto max-w-7xl px-6 pt-12 pb-8 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <Link to="/" aria-label={t('nav.home')} className="inline-block">
              <img loading="lazy" decoding="async" src={mcaLogoLight} alt={t('siteUi.org.name')} className="h-16 w-auto object-contain" />
            </Link>
            <address className="mt-6 leading-relaxed text-white/90 not-italic">
              Schöpfleuthergasse 25
              <br />
              1210 {t('contact.info.vienna')}
              <br />
              <a href="mailto:info@mongoliancenter.org" className={link}>info@mongoliancenter.org</a>
              <br />
              <a href="tel:+4367761160389" className={link}>+43 677 611 603 89</a>
            </address>
          </div>

          <nav aria-label={t('footer.navTitle')} className="col-span-2 sm:col-span-1 lg:col-span-4">
            <ul className="grid grid-cols-2 gap-x-6">
              {SITE_LINKS.map(([to, key]) => (
                <li key={to}><Link to={to} className={link}>{t(key)}</Link></li>
              ))}
            </ul>
          </nav>

          <ul className="lg:col-span-2">
            {LEGAL_LINKS.map(([to, key]) => (
              <li key={to}><Link to={to} className={link}>{t(key)}</Link></li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
                aria-label={`${t('cookies.title')} – ${t('cookies.settings')}`}
                className={link}
              >
                {t('cookies.title')}
              </button>
            </li>
          </ul>

          <ul className="lg:col-span-2">
            {SOCIAL_LINKS.map(({ label, url }) => (
              <li key={label}><a href={url} target="_blank" rel="noopener noreferrer" className={link}>{label}</a></li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-x-10 gap-y-2 border-t border-white/25 pt-6 text-sm leading-relaxed text-white/80 md:flex-row md:justify-between">
          <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
          <p>{t('siteUi.footer.legalNote')}</p>
        </div>
      </div>
    </footer>
  );
}
