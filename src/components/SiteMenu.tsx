import { useState, type RefObject } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, LogIn } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PHOTOS } from '../data/photos';
import type { PhotoId } from '../data/photos';
import { LANGUAGES } from '../lib/languages';
import { cn } from '../lib/utils';
import { KeyLine } from './MongolianDesign';
import { BUTTON_LINE, WRAP } from './PageParts';

type Entry = { path: string; photo?: PhotoId; name: string; text: string };

/** Every page of the website in two groups. The photos are free ones that need no credit (CC0) or the association's own. */
const GROUPS: { title: string; entries: Entry[] }[] = [
  {
    title: 'siteUi.menu.culture',
    entries: [
      { path: '/heritage', photo: 'urtiin-duu', name: 'nav.heritage', text: 'siteUi.pages.heritageText' },
      { path: '/events', photo: 'naadam-festival', name: 'nav.events', text: 'siteUi.pages.eventsText' },
      { path: '/news', photo: 'khoomei-throat-singing', name: 'nav.news', text: 'siteUi.pages.newsText' },
      { path: '/gallery', photo: 'falconry', name: 'nav.gallery', text: 'siteUi.menu.galleryText' },
      { path: '/diorama', photo: 'mongolian-ger', name: 'siteUi.home.tour', text: 'siteUi.menu.tourText' },
      { path: '/game', photo: 'rider', name: 'heritagePage.game.title', text: 'siteUi.menu.gameText' },
    ],
  },
  {
    title: 'siteUi.menu.center',
    entries: [
      { path: '/about', photo: 'stage', name: 'nav.about', text: 'siteUi.menu.aboutText' },
      { path: '/membership', photo: 'shagai-shooting', name: 'nav.membership', text: 'siteUi.pages.membershipText' },
      { path: '/partners', photo: 'herders', name: 'partnersPage.navLabel', text: 'siteUi.pages.partnersText' },
      { path: '/careers', photo: 'mongol-tuuli', name: 'nav.careers', text: 'siteUi.menu.careersText' },
      { path: '/impact', photo: 'biyelgee-dance', name: 'nav.impact', text: 'siteUi.menu.donateText' },
      { path: '/contact', photo: 'bichig-script', name: 'nav.contact', text: 'siteUi.pages.contactText' },
    ],
  },
];
const ENTRIES = GROUPS.flatMap((group) => group.entries);

const APPLY = [
  { to: '/membership/apply-student', key: 'siteUi.nav.forStudents' },
  { to: '/membership/apply-professional', key: 'siteUi.nav.forCompanies' },
  { to: '/contact', key: 'siteUi.nav.forInstitutions' },
];

const SOCIAL = [
  { href: 'https://www.instagram.com/mncenteraustria/', label: 'Instagram', Icon: Instagram },
  { href: 'https://www.facebook.com/profile.php?id=61568045031863', label: 'Facebook', Icon: Facebook },
  { href: 'https://www.linkedin.com/company/mongolian-center-in-austria/', label: 'LinkedIn', Icon: Linkedin },
];

/** Large photo beside the links. It changes with the link under the pointer; each new photo fades in over the last one. */
function PagePhoto({ entry }: { entry: Entry }) {
  const { t } = useTranslation();
  const [stack, setStack] = useState([entry.photo!]);
  if (stack[stack.length - 1] !== entry.photo) setStack([...stack.filter((photo) => photo !== entry.photo), entry.photo!]);
  return (
    <div className="relative hidden min-h-[20rem] overflow-hidden lg:block">
      {stack.map((photo) => (
        <img
          key={photo}
          src={`/media/photos/${photo}-medium.webp?v=2`}
          alt=""
          width={PHOTOS[photo].size[0]}
          height={PHOTOS[photo].size[1]}
          loading="lazy"
          decoding="async"
          onLoad={(e) => { e.currentTarget.dataset.ready = ''; }}
          style={{ objectPosition: PHOTOS[photo].focus }}
          className="menu-photo absolute inset-0 h-full w-full object-cover"
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent px-7 pb-6 pt-32">
        <p className="font-head text-[2.1rem] font-semibold uppercase leading-[1.16]">{t(entry.name)}</p>
        <p className="mt-1.5 max-w-[26rem] text-pretty">{t(entry.text)}</p>
      </div>
    </div>
  );
}

/** The opened menu: it comes down from under the menu bar. */
export default function SiteMenu({
  panelRef,
  onClose,
  userName,
  isEditor,
  onSignIn,
  onSignOut,
}: {
  panelRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
  /** Name of the signed-in person, or nothing */
  userName?: string;
  isEditor?: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
}) {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const still = useReducedMotion();
  const isHere = (path: string) => pathname === path || (path === '/impact' && pathname === '/donate');
  const [shown, setShown] = useState<Entry>(() => ENTRIES.find((entry) => isHere(entry.path)) || ENTRIES[0]);

  return (
    <motion.div
      id="site-menu"
      ref={panelRef}
      // Written as `transform`, the browser can slide the menu on the graphics chip: it stays smooth while a heavy page is loading
      initial={{ transform: 'translateY(-100%)' }}
      animate={{ transform: 'translateY(0%)' }}
      exit={{ transform: 'translateY(-100%)' }}
      transition={{ duration: still ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="on-black absolute inset-x-0 top-full z-[110] flex h-[calc(100dvh-100%)] flex-col md:h-auto md:max-h-[calc(100dvh-100%)]"
    >
      <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {/* The distances follow the height of the screen, so everything fits on small laptops without scrolling */}
        <div className={cn(WRAP, 'pb-8 pt-4 md:pt-8 lg:pb-[clamp(0.75rem,2.4vh,1.75rem)] lg:pt-[clamp(0.75rem,2.4vh,2rem)]')}>
          <div className="grid gap-x-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] xl:gap-x-20">
            <div>
              <nav aria-label={t('siteUi.menu.all')} className="grid gap-x-10 gap-y-9 sm:grid-cols-2 xl:gap-x-14">
                {GROUPS.map((group) => (
                  <div key={group.title}>
                    <h2 className="mb-2 font-sans text-base font-semibold normal-case tracking-normal text-fg/75">{t(group.title)}</h2>
                    <ul>
                      {[...group.entries, ...(isEditor && group.title === 'siteUi.menu.center' ? [{ path: '/admin', name: 'nav.admin', text: '' } as Entry] : [])].map((entry) => {
                        const here = isHere(entry.path);
                        const show = () => { if (entry.photo) setShown(entry); };
                        return (
                          <li key={entry.path}>
                            <Link
                              to={entry.path}
                              onClick={onClose}
                              onMouseEnter={show}
                              onFocus={show}
                              aria-current={here ? 'page' : undefined}
                              className={cn(
                                'flex min-h-[3.6rem] items-center gap-4 border-t border-fg/35 py-1.5 font-head text-[1.45rem] font-semibold uppercase leading-[1.16] underline-offset-[7px] hover:underline md:min-h-[3.9rem] lg:min-h-[clamp(2.7rem,6.5vh,4.4rem)] lg:py-0 lg:text-[1.5rem] xl:text-[clamp(1.55rem,3.9vh,1.95rem)]',
                                here && 'underline',
                              )}
                            >
                              {entry.photo && (
                                <img src={`/media/photos/${entry.photo}-small.webp?v=2`} alt="" width={480} height={320} loading="lazy" decoding="async" style={{ objectPosition: PHOTOS[entry.photo].focus }} className="h-11 w-[4.1rem] shrink-0 object-cover lg:hidden" />
                              )}
                              {t(entry.name)}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </nav>

              <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-fg/35 pt-4 lg:mt-[clamp(0.5rem,2vh,1.25rem)]">
                <span className="text-fg/75">{t('siteUi.menu.join')}</span>
                {APPLY.map((link) => (
                  <Link key={link.to} to={link.to} onClick={onClose} className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-[6px] hover:no-underline">
                    {t(link.key)}
                  </Link>
                ))}
              </p>
            </div>
            <PagePhoto entry={shown} />
          </div>

          <div className="mt-6 flex flex-col gap-6 border-t border-fg/35 pt-6 lg:mt-[clamp(0.6rem,2vh,1.5rem)] lg:flex-row lg:items-center lg:justify-between lg:pt-[clamp(0.75rem,2vh,1.25rem)]">
            <div role="group" aria-label={t('siteUi.nav.selectLanguage')} className="grid grid-cols-4 gap-2 sm:flex">
              {LANGUAGES.map(({ code, name }) => {
                const current = !!i18n.language?.startsWith(code);
                return (
                  <button
                    key={code}
                    type="button"
                    lang={code}
                    aria-pressed={current}
                    onClick={() => i18n.changeLanguage(code)}
                    className={cn('min-h-12 px-1.5 text-base font-bold shadow-[inset_0_0_0_2px_var(--fg)] transition-colors sm:px-5', current ? 'bg-fg text-bg' : 'hover:bg-fg hover:text-bg')}
                  >
                    {name}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 lg:justify-end">
              <div className="-ml-2.5 flex gap-1">
                {SOCIAL.map(({ href, label, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-12 w-12 items-center justify-center transition-colors hover:bg-fg hover:text-bg">
                    <Icon size={23} aria-hidden="true" />
                  </a>
                ))}
              </div>
              {userName ? (
                <div className="flex items-center gap-6 font-bold">
                  <Link to="/profile" onClick={onClose} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{userName}</Link>
                  <button type="button" onClick={onSignOut} className="min-h-11 underline-offset-4 hover:underline">{t('nav.signOut')}</button>
                </div>
              ) : (
                <button type="button" onClick={onSignIn} className={cn(BUTTON_LINE, 'min-h-12 px-5 py-2')}>
                  <LogIn size={19} aria-hidden="true" /> {t('siteUi.nav.memberAccess')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <KeyLine className="shrink-0" />
    </motion.div>
  );
}
