import { useState, type RefObject } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, LogIn } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import { LANGUAGES } from '../lib/languages';
import { Cloud } from './Clouds';
import { MeanderBand } from './MongolianDesign';

type Entry = { path: string; photo: string; name: string; text: string };

/** Every page of the website in two groups. `photo` is the picture in public/media/menu (free photos, no credit needed). */
const GROUPS: { title: string; entries: Entry[] }[] = [
  {
    title: 'siteUi.menu.culture',
    entries: [
      { path: '/heritage', photo: 'heritage', name: 'nav.heritage', text: 'siteUi.pages.heritageText' },
      { path: '/events', photo: 'events', name: 'nav.events', text: 'siteUi.pages.eventsText' },
      { path: '/news', photo: 'news', name: 'nav.news', text: 'siteUi.pages.newsText' },
      { path: '/gallery', photo: 'gallery', name: 'nav.gallery', text: 'siteUi.menu.galleryText' },
      { path: '/diorama', photo: 'tour', name: 'siteUi.home.tour', text: 'siteUi.menu.tourText' },
      { path: '/game', photo: 'game', name: 'heritagePage.game.title', text: 'siteUi.menu.gameText' },
    ],
  },
  {
    title: 'siteUi.menu.center',
    entries: [
      { path: '/about', photo: 'about', name: 'nav.about', text: 'siteUi.menu.aboutText' },
      { path: '/membership', photo: 'membership', name: 'nav.membership', text: 'siteUi.pages.membershipText' },
      { path: '/partners', photo: 'partners', name: 'partnersPage.navLabel', text: 'siteUi.pages.partnersText' },
      { path: '/careers', photo: 'careers', name: 'nav.careers', text: 'siteUi.menu.careersText' },
      { path: '/impact', photo: 'donate', name: 'nav.impact', text: 'siteUi.menu.donateText' },
      { path: '/contact', photo: 'contact', name: 'nav.contact', text: 'siteUi.pages.contactText' },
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
  const [stack, setStack] = useState([entry.photo]);
  if (stack[stack.length - 1] !== entry.photo) setStack([...stack.filter((photo) => photo !== entry.photo), entry.photo]);
  return (
    <div className="relative hidden min-h-[20rem] lg:block">
      <div className="absolute inset-0 overflow-hidden rounded-xl bg-brand-navy shadow-[0_24px_60px_-20px_rgba(2,12,32,0.8)] ring-1 ring-white/15">
        {stack.map((photo) => (
          <img
            key={photo}
            src={`/media/menu/${photo}.webp`}
            alt=""
            width={840}
            height={900}
            loading="lazy"
            decoding="async"
            onLoad={(e) => { e.currentTarget.dataset.ready = ''; }}
            className="menu-photo absolute inset-0 h-full w-full object-cover"
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06204A] via-[#06204A]/80 to-transparent px-8 pb-7 pt-28">
          <p className="font-serif text-[2rem] font-semibold leading-tight text-white">{t(entry.name)}</p>
          <p className="mt-1.5 max-w-[24rem] text-[17px] leading-relaxed text-white/90">{t(entry.text)}</p>
        </div>
      </div>
      <Cloud shape="bank" pace={21} flip className="-right-24 -top-7 w-[17rem] xl:-right-28 xl:w-[20rem]" />
    </div>
  );
}

/** The opened menu: unrolls from under the border of the menu bar like a carpet. */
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
      className="absolute inset-x-0 top-full z-[110] flex h-[calc(100dvh-100%)] flex-col text-white md:h-auto md:max-h-[calc(100dvh-100%)]"
    >
      <div className="carpet-field custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="overflow-hidden">
        {/* The distances follow the height of the screen, so everything fits on small laptops without scrolling */}
        <div className="mx-auto max-w-[1600px] px-5 pb-8 pt-8 sm:px-10 md:pt-12 lg:pb-[clamp(0.75rem,2.4vh,1.75rem)] lg:pt-[clamp(2.6rem,6.2vh,4rem)] 2xl:px-16">
          <div className="grid gap-x-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] xl:gap-x-20">
            <div>
              <nav aria-label={t('siteUi.menu.all')} className="grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:gap-x-14">
                {GROUPS.map((group) => (
                  <div key={group.title}>
                    <h2 className="mb-2 font-sans text-[17px] font-semibold tracking-normal text-brand-gold">{t(group.title)}</h2>
                    <ul>
                      {[...group.entries, ...(isEditor && group.title === 'siteUi.menu.center' ? [{ path: '/admin', photo: '', name: 'nav.admin', text: '' }] : [])].map((entry) => {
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
                                'flex min-h-[3.1rem] items-center gap-4 border-b py-1 font-serif text-[1.5rem] font-semibold leading-tight transition-colors duration-200 md:min-h-[3.5rem] lg:min-h-[clamp(2.5rem,6.4vh,4.25rem)] lg:py-0 lg:text-[1.6rem] xl:text-[clamp(1.6rem,4vh,1.9rem)]',
                                here ? 'border-brand-gold text-brand-gold' : 'border-white/15 text-white hover:border-brand-gold hover:text-brand-gold',
                              )}
                            >
                              {entry.photo && (
                                <img src={`/media/menu/${entry.photo}-small.webp`} alt="" width={216} height={162} loading="lazy" decoding="async" className="h-10 w-[3.35rem] shrink-0 rounded-md object-cover md:h-11 md:w-[3.7rem] lg:hidden" />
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

              <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-1 text-[17px] lg:mt-[clamp(1.1rem,3.2vh,2rem)]">
                <span className="text-white/80">{t('siteUi.menu.join')}</span>
                {APPLY.map((link) => (
                  <Link key={link.to} to={link.to} onClick={onClose} className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-brand-gold decoration-2 underline-offset-[6px] transition-colors hover:text-brand-gold">
                    {t(link.key)}
                  </Link>
                ))}
              </p>
            </div>
            <PagePhoto entry={shown} />
          </div>

          <div className="mt-7 flex flex-col gap-6 border-t border-white/15 pt-6 lg:mt-[clamp(1rem,3.2vh,2.25rem)] lg:flex-row lg:items-center lg:justify-between lg:pt-[clamp(1rem,2.6vh,1.5rem)]">
            <div role="group" aria-label={t('siteUi.nav.selectLanguage')} className="grid grid-cols-4 gap-2 sm:flex">
              {LANGUAGES.map(({ code, name, Flag }) => {
                const current = !!i18n.language?.startsWith(code);
                return (
                  <button
                    key={code}
                    type="button"
                    lang={code}
                    aria-pressed={current}
                    onClick={() => i18n.changeLanguage(code)}
                    className={cn(
                      'flex min-h-[3.75rem] flex-col items-center justify-center gap-1.5 rounded-lg border px-2 text-[15px] font-semibold transition-colors sm:min-h-12 sm:flex-row sm:gap-2.5 sm:px-4 sm:text-base lg:px-3 xl:px-4',
                      current ? 'border-brand-gold bg-brand-gold text-brand-ink' : 'border-white/30 text-white hover:border-white hover:bg-white/10',
                    )}
                  >
                    <Flag className="h-auto w-6 rounded-[2px]" aria-hidden="true" /> {name}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 lg:justify-end">
              <div className="flex gap-1">
                {SOCIAL.map(({ href, label, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 hover:text-brand-gold">
                    <Icon size={21} aria-hidden="true" />
                  </a>
                ))}
              </div>
              {userName ? (
                <div className="flex items-center gap-5 text-base font-semibold">
                  <Link to="/profile" onClick={onClose} className="inline-flex min-h-11 items-center hover:text-brand-gold transition-colors">{userName}</Link>
                  <button type="button" onClick={onSignOut} className="min-h-11 text-white/85 hover:text-brand-gold transition-colors">{t('nav.signOut')}</button>
                </div>
              ) : (
                <button type="button" onClick={onSignIn} className="inline-flex min-h-12 items-center gap-2.5 rounded-lg border-2 border-white/80 px-5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-brand-ink">
                  <LogIn size={18} aria-hidden="true" /> {t('siteUi.nav.memberAccess')}
                </button>
              )}
            </div>
          </div>

          <div aria-hidden="true" className="relative -mx-5 -mb-8 mt-4 h-28 sm:-mx-10 lg:hidden">
            <Cloud shape="bank" pace={23} className="-left-16 -bottom-1 w-56" />
            <Cloud shape="sun" pace={14} flip className="bottom-0 left-[44%] w-28" />
            <Cloud shape="bank" pace={21} flip className="-bottom-1 -right-20 w-56" />
          </div>
        </div>
        </div>
      </div>
      <MeanderBand className="relative shrink-0" />
    </motion.div>
  );
}
