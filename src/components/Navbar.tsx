import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Globe, LogIn, Menu, User as UserIcon, X } from 'lucide-react';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { signInWithGoogle, logOut, db, collection, query, where, orderBy, onSnapshot, handleFirestoreError, OperationType } from '../firebase';
import logo from '../assets/media/mca-logo-white.webp';
import { inLanguage } from '../lib/categories';
import { longDate } from '../lib/dates';
import { LANGUAGES } from '../lib/languages';
import { cn, plain } from '../lib/utils';
import { WRAP } from './PageParts';
import SiteMenu from './SiteMenu';

/** The links in the bar itself. The opened menu (SiteMenu) lists every page. */
const LINKS = [
  { to: '/about', key: 'nav.about' },
  { to: '/events', key: 'nav.events' },
  { to: '/heritage', key: 'nav.heritage' },
  { to: '/membership', key: 'nav.membership' },
  { to: '/news', key: 'nav.news' },
  { to: '/contact', key: 'nav.contact' },
];

/** The four languages by name. */
function LanguagePicker() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((lang) => i18n.language?.startsWith(lang.code)) || LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={box}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={`${t('siteUi.nav.selectLanguage')}: ${current.name}`}
        aria-expanded={open}
        className="flex h-12 items-center gap-1.5 text-lg font-semibold underline-offset-4 hover:underline"
      >
        <Globe size={19} aria-hidden="true" className="max-[359px]:hidden" /> {current.code.toUpperCase()}
        <ChevronDown size={16} aria-hidden="true" className={cn('transition-transform', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="on-white absolute right-0 top-full z-50 mt-2 w-48 py-2"
          >
            {LANGUAGES.map(({ code, name }) => (
              <li key={code}>
                <button
                  type="button"
                  lang={code}
                  aria-current={code === current.code ? 'true' : undefined}
                  onClick={() => { i18n.changeLanguage(code); setOpen(false); }}
                  className={cn('flex min-h-12 w-full items-center px-5 text-left text-lg font-semibold -outline-offset-4', code === current.code ? 'bg-fg text-bg' : 'hover:bg-fg/10')}
                >
                  {name}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

const menuButton = () => document.querySelector<HTMLElement>('[data-menu-toggle]');

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [nextEvent, setNextEvent] = useState<any>(null);
  const { pathname } = useLocation();
  const { user, isEditor } = useAuth();
  const barRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  const signIn = async () => {
    try {
      await signInWithGoogle();
      setIsOpen(false);
    } catch (error: any) {
      if (error?.code !== 'auth/popup-closed-by-user') toast.error(t('siteUi.nav.loginFailed'));
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const handleClickOutside = (event: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(event.target as Node)) setIsOpen(false);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousedown', handleClickOutside);

    const today = new Date().toISOString().split('T')[0];
    const unsubscribeEvents = onSnapshot(query(collection(db, 'events'), where('date', '>=', today), orderBy('date', 'asc')), (snapshot) => {
      setNextEvent(snapshot.empty ? null : { id: snapshot.docs[0].id, ...snapshot.docs[0].data() });
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'events');
      setNextEvent(null);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousedown', handleClickOutside);
      unsubscribeEvents();
    };
  }, []);

  // The line about the next event makes the bar taller: pages without a large photo start that much lower (see PAGE_TOP)
  const showEvent = !!nextEvent && !scrolled && !isOpen;
  useEffect(() => {
    document.documentElement.style.setProperty('--strip', nextEvent ? '2.9rem' : '0px');
  }, [nextEvent]);

  // The page behind the open menu stands still; its scrollbar keeps its place, so nothing jumps sideways
  useEffect(() => {
    if (!isOpen) return;
    document.documentElement.style.scrollbarGutter = 'stable';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.scrollbarGutter = '';
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close the menu whenever the page changes (links, browser back and forward)
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Keyboard: Escape closes the menu. After the last link of the open menu, Tab returns to the menu button,
  // so the page behind the menu is never reached by accident.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        return;
      }
      if (e.key !== 'Tab' || e.shiftKey || !isOpen || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (items.length && document.activeElement === items[items.length - 1]) {
        e.preventDefault();
        menuButton()?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Back to the menu button when the menu closes
  useEffect(() => {
    if (isOpen) {
      wasOpen.current = true;
    } else if (wasOpen.current) {
      wasOpen.current = false;
      menuButton()?.focus();
    }
  }, [isOpen]);

  const small = scrolled && !isOpen;
  return (
    <header ref={barRef} className="on-photo fixed inset-x-0 top-0 z-[100]">
      {/* Skip link: first stop for keyboard users */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[200] focus:bg-white focus:px-5 focus:py-3 focus:font-bold focus:text-black">
        {t('siteUi.nav.skipToContent')}
      </a>

      {showEvent && (
        <Link to={`/events/${nextEvent.id}`} className="on-white group relative z-[120] flex h-[2.9rem] items-center justify-center gap-2.5 px-5 text-base">
          <span className="shrink-0 max-sm:hidden">{t('events.nextUpcoming')}:</span>
          <span className="truncate font-bold underline-offset-4 group-hover:underline">{plain(inLanguage(nextEvent, 'title', i18n.language))}</span>
          <span className="shrink-0">{longDate(nextEvent.date, t('common.locale'))}</span>
          <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
        </Link>
      )}

      <div data-solid={scrolled || isOpen ? '' : undefined} className="site-bar relative z-[120]">
        <nav aria-label={t('footer.navTitle')} className={cn(WRAP, 'flex items-center gap-4 transition-[height] duration-300 sm:gap-6 2xl:gap-8', small ? 'h-[4.1rem] lg:h-[4.75rem]' : 'h-[5.75rem] short:h-[4.1rem] lg:h-[7.75rem]')}>
          <Link to="/" aria-label={t('siteUi.nav.homeAria')} className="mr-auto shrink-0">
            <img src={logo} alt={t('siteUi.org.name')} width={475} height={268} className={cn('w-auto transition-[height] duration-300', small ? 'h-11 lg:h-[3.25rem]' : 'h-[3.9rem] short:h-11 lg:h-[5.4rem]')} />
          </Link>

          <ul className="hidden items-center gap-x-7 xl:flex 2xl:gap-x-9">
            {LINKS.map(({ to, key }) => {
              const here = pathname === to || pathname.startsWith(`${to}/`);
              return (
                <li key={to}>
                  <Link to={to} aria-current={pathname === to ? 'page' : undefined} className={cn('inline-block whitespace-nowrap py-2 text-lg font-semibold decoration-2 underline-offset-8 hover:underline', here && 'underline')}>
                    {t(key)}
                  </Link>
                </li>
              );
            })}
          </ul>

          <LanguagePicker />

          {user ? (
            <Link to="/profile" aria-label={t('siteUi.nav.viewProfile')} className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-white sm:flex">
              {user.photoURL ? <img src={user.photoURL} alt="" referrerPolicy="no-referrer" className="bw h-full w-full rounded-full object-cover" /> : <UserIcon size={20} aria-hidden="true" />}
            </Link>
          ) : (
            <button type="button" onClick={signIn} aria-label={t('siteUi.nav.memberPortalAria')} title={t('siteUi.nav.memberPortal')} className="hidden h-12 w-9 items-center justify-center xl:flex">
              <LogIn size={22} aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            data-menu-toggle
            aria-expanded={isOpen}
            aria-controls="site-menu"
            aria-label={isOpen ? t('siteUi.nav.closeMenu') : t('siteUi.nav.openMenu')}
            className="on-white flex h-12 shrink-0 items-center gap-2 px-4 text-lg font-bold"
          >
            {isOpen ? <X size={20} strokeWidth={2.6} aria-hidden="true" /> : <Menu size={20} strokeWidth={2.6} aria-hidden="true" />}
            {isOpen ? t('siteUi.nav.close') : t('siteUi.nav.menu')}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="shade"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[105] bg-black/70"
          />
        )}
        {isOpen && (
          <SiteMenu
            key="menu"
            panelRef={panelRef}
            onClose={() => setIsOpen(false)}
            userName={user ? user.displayName || t('nav.member') : undefined}
            isEditor={isEditor}
            onSignIn={signIn}
            onSignOut={() => { logOut(); setIsOpen(false); }}
          />
        )}
      </AnimatePresence>
    </header>
  );
}
