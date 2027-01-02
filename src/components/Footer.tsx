import { ArrowUp, Facebook, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import logo from '../assets/media/mca-logo-white.webp';
import { OPEN_SETTINGS_EVENT } from '../lib/consent';
import { cn } from '../lib/utils';
import { KeyLine } from './MongolianDesign';
import { WRAP } from './PageParts';
import { SitePhoto } from './Photo';
import { PhotoCredit } from './PhotoCredit';

const SOCIAL = [
  { icon: Instagram, label: 'Instagram', url: 'https://www.instagram.com/mncenteraustria/' },
  { icon: Facebook, label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61568045031863' },
  { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/company/mongolian-center-in-austria/' },
];

const LINK = 'inline-block py-1.5 font-semibold underline-offset-4 hover:underline';
const HEADING = 'mb-2 font-head text-xl font-semibold uppercase md:mb-3';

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
    <footer>
      <KeyLine />
      <div className="on-black relative overflow-hidden">
        <SitePhoto id="altai" focus="50% 30%" sizes="(max-width: 639px) 80vw, 100vw" className="absolute inset-x-0 top-0 h-[30rem] w-full md:h-full" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[30.1rem] bg-[linear-gradient(#0000_24%,#000c_62%,#000)] md:h-full md:bg-[linear-gradient(#0000_12%,#0009_38%,#000d_66%,#000)]" />

        {/* On phones the button for the chat helper lies over the lower corner: a little more room there */}
        <div className={cn(WRAP, 'relative pb-28 pt-[13rem] sm:pb-10 md:pt-[20rem]')}>
          <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1.1fr)]">
            <div>
              <Link to="/" aria-label={t('nav.home')} className="inline-block">
                <img loading="lazy" decoding="async" src={logo} alt={t('siteUi.org.name')} width={475} height={268} className="h-[5.6rem] w-auto md:h-[7rem]" />
              </Link>
              <p className="mt-5 max-w-sm text-pretty">{t('footer.desc')}</p>
              <div className="-ml-2.5 mt-4 flex gap-1">
                {SOCIAL.map(({ icon: Icon, label, url }) => (
                  <a key={label} href={url} aria-label={label} target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center transition-colors hover:bg-fg hover:text-bg">
                    <Icon size={25} aria-hidden="true" />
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
              <address className="not-italic">
                Schöpfleuthergasse 25<br />1210 {t('contact.info.vienna')}
              </address>
              <p className="mt-2"><a href="tel:+4367761160389" className={LINK}>+43 677 611 603 89</a></p>
              <p><a href="mailto:info@mongoliancenter.org" className={`${LINK} break-words`}>info@<wbr />mongoliancenter.org</a></p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-5 border-t-2 border-fg pt-6 text-sm md:mt-14 md:flex-row md:items-start md:justify-between md:gap-12">
            <div className="max-w-3xl">
              <p className="font-bold">{t('footer.copyright', { year: new Date().getFullYear() })}</p>
              <p className="mt-1 text-fg/80">{t('siteUi.footer.legalNote')}</p>
              <p className="mt-1 text-fg/80"><PhotoCredit id="altai" /></p>
            </div>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start text-base font-bold underline-offset-4 hover:underline">
              <ArrowUp size={19} aria-hidden="true" /> {t('siteUi.footer.backToTop')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
