import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, LogIn, LogOut, User as UserIcon, ChevronDown, Calendar, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { useState, useEffect, useRef } from 'react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { signInWithGoogle, logOut, db, collection, query, where, orderBy, onSnapshot, handleFirestoreError, OperationType } from '../firebase';
import { useTranslation } from 'react-i18next';
import { MeanderBand } from './MongolianDesign';
import mcaLogoWide from '../assets/media/mca-logo-wide.png';
import AT from 'country-flag-icons/react/3x2/AT';
import MN from 'country-flag-icons/react/3x2/MN';
import { LANGUAGES } from '../lib/languages';
import SiteMenu from './SiteMenu';
import { longDate } from '../lib/dates';

/** Accurate flag tile (the flags carry the real Soyombo and colours), with a gold rim and a slow sheen. */
const FlagTile = ({ children }: { children: React.ReactNode }) => (
  <span className="flag-sheen relative block shrink-0 w-9 h-6 rounded-[4px] overflow-hidden ring-1 ring-brand-gold/60 shadow-[0_3px_10px_rgba(0,0,0,0.5)]">
    {children}
    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/15 pointer-events-none" />
  </span>
);

/** The four languages by name. In the top strip the button is a word; on phones and tablets it is the round flag beside the menu button. */
function LanguagePicker({ round }: { round?: boolean }) {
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
        aria-label={t('siteUi.nav.selectLanguage')}
        aria-expanded={open}
        className={round
          ? 'flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-brand-ink/15 bg-white shadow-sm transition-colors hover:border-brand-gold'
          : 'flex items-center gap-2 py-1 text-white/85 transition-colors hover:text-brand-gold'}
      >
        <current.Flag className="h-auto w-5 rounded-[2px] shadow-sm" aria-hidden="true" />
        {!round && <>{current.name} <ChevronDown size={14} aria-hidden="true" className={cn('text-brand-gold transition-transform', open && 'rotate-180')} /></>}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-white/15 bg-brand-indigo p-1.5 shadow-2xl"
          >
            {LANGUAGES.map(({ code, name, Flag }) => (
              <li key={code}>
                <button
                  type="button"
                  lang={code}
                  aria-current={code === current.code ? 'true' : undefined}
                  onClick={() => { i18n.changeLanguage(code); setOpen(false); }}
                  className={cn('flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-base font-semibold transition-colors', code === current.code ? 'bg-white/10 text-brand-gold' : 'text-white hover:bg-white/10')}
                >
                  <Flag className="h-auto w-6 shrink-0 rounded-[2px]" aria-hidden="true" /> {name}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/** The menu button that is visible at this screen size (one for computers, one for phones). */
const menuButton = () => Array.from(document.querySelectorAll<HTMLElement>('[data-menu-toggle]')).find((el) => el.offsetParent !== null);

export default function Navbar() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [nextEvent, setNextEvent] = useState<any>(null);
  const location = useLocation();
  const { user, isEditor } = useAuth();
  const menuRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  /** The links in the bar itself, left and right of the logo. The opened menu (SiteMenu) lists every page. */
  const navItems = [
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.events'), path: '/events' },
    { name: t('nav.membership'), path: '/membership' },
    { name: t('nav.news'), path: '/news' },
    { name: t('nav.gallery'), path: '/gallery' },
    { name: t('nav.impact'), path: '/impact' },
    { name: t('nav.contact'), path: '/contact' },
    { name: t('nav.heritage'), path: '/heritage' },
  ];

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
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousedown', handleClickOutside);

    // Fetch next event
    const today = new Date().toISOString().split('T')[0];
    const q = query(
      collection(db, 'events'), 
      where('date', '>=', today),
      orderBy('date', 'asc')
    );
    const unsubscribeEvents = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        setNextEvent({ id: snapshot.docs[0].id, ...snapshot.docs[0].data() });
      } else {
        setNextEvent(null);
      }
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
  }, [location.pathname]);

  // Keyboard: Escape closes the menu. After the last link of the open menu, Tab returns to the menu button,
  // so the page behind the menu is never reached by accident.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        return;
      }
      if (e.key !== 'Tab' || e.shiftKey || !isOpen || !overlayRef.current) return;
      const items = overlayRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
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


  return (
    <header ref={menuRef} className="fixed top-0 left-0 right-0 z-[100]">
      {/* Skip link: first stop for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[200] focus:rounded-md focus:bg-brand-gold focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.12em] focus:text-[#0A2A5C] focus:shadow-lg"
      >
        {t('siteUi.nav.skipToContent')}
      </a>

      {/* Top Banner */}
      <AnimatePresence>
        {nextEvent && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="text-[#0A2A5C] py-2 overflow-hidden border-b border-[#AA7C11]/30 relative z-[120] shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
            style={{
              backgroundImage: 'linear-gradient(135deg, #AA7C11 0%, #D4AF37 25%, #FFF2B2 50%, #E6C280 75%, #AA7C11 100%)',
            }}
          >
            {/* Shimmer overlay for gold texture depth */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-black/5 pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-[1px] bg-white/35" />
            
            <div className="flex whitespace-nowrap animate-marquee relative z-10">
              {[...Array(10)].map((_, i) => (
                <Link 
                  key={i}
                  to={`/events/${nextEvent.id}`}
                  aria-hidden={i > 0 ? true : undefined}
                  tabIndex={i > 0 ? -1 : undefined}
                  className="flex items-center gap-8 px-8 group transition-all duration-500 text-[#0A2A5C] hover:text-[#0A2A5C]/80"
                >
                  <div className="flex items-center gap-3">
                    <Calendar size={12} className="text-[#0A2A5C] opacity-90" />
                    <span className="text-[15px] font-semibold text-[#0A2A5C]/90">
                      {t('events.nextUpcoming')}: <span className="text-black font-black italic">{nextEvent.title}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[15px] font-semibold text-[#0A2A5C]/80">
                      {longDate(nextEvent.date, t('common.locale'))}
                    </span>
                    <ArrowRight size={10} className="group-hover:translate-x-1.5 transition-transform text-[#0A2A5C]" />
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0A2A5C]/60 mx-4" />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Utility Bar (Mobile & Desktop) */}
      <div className={cn(
        "carpet-field text-white transition-all duration-500 relative z-[130] overflow-visible",
        scrolled ? "h-0 opacity-0 pointer-events-none overflow-hidden" : "hidden sm:flex h-11 items-center"
      )}>
        <div className="max-w-[1600px] w-full mx-auto px-4 md:px-10 2xl:px-16 grid grid-cols-[1fr_auto_1fr] items-center h-full text-[15px] font-sans font-semibold select-none min-w-0 relative">
          <div aria-hidden="true" />

          {/* Centre: the banner. Austria | title | Mongolia */}
          <div className="flex items-center gap-4 min-w-0" role="img" aria-label={t('siteUi.nav.bannerLabel')}>
            <FlagTile>
              <AT className="w-full h-full block" aria-hidden="true" />
            </FlagTile>
            <span aria-hidden="true" className="lg:hidden h-px w-10 bg-gradient-to-r from-brand-gold/80 to-transparent" />
            <span aria-hidden="true" className="hidden 2xl:block h-px w-12 bg-gradient-to-r from-transparent to-brand-gold/80" />
            <span className="hidden lg:flex items-center gap-3 text-[15px] whitespace-nowrap">
              <span className="font-semibold text-brand-gold">{t('siteUi.nav.bannerPrefix')}</span>
              <span aria-hidden="true" className="h-3.5 w-px bg-brand-gold/60 shrink-0" />
              <span className="font-medium text-white">{t('siteUi.nav.bannerTitle')}</span>
            </span>
            <span aria-hidden="true" className="lg:hidden h-px w-10 bg-gradient-to-l from-brand-gold/80 to-transparent" />
            <span aria-hidden="true" className="hidden 2xl:block h-px w-12 bg-gradient-to-l from-transparent to-brand-gold/80" />
            <FlagTile>
              <MN className="w-full h-full block" aria-hidden="true" />
            </FlagTile>
          </div>

          {/* Right: Language Selector and Sign In */}
          <div className="hidden sm:flex items-center gap-6 flex-shrink-0 justify-self-end whitespace-nowrap text-[14px] xl:text-[15px]">
            {/* On smaller screens the round flag in the bar below does this */}
            <div className="hidden xl:flex items-center gap-6">
              <LanguagePicker />
              <span className="h-3.5 w-px bg-white/25" />
            </div>

            {/* Portal Sign-in inline trigger */}
            <div>
              {user ? (
                <div className="flex items-center gap-3">
                  <Link to="/profile" className="flex items-center gap-2 text-white/85 hover:text-[#C5A059] transition-all">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="" className="w-4.5 h-4.5 rounded-full border border-[#C5A059]/40 p-0.5" />
                    ) : (
                      <UserIcon size={14} className="text-brand-gold" />
                    )}
                    <span className="truncate max-w-[9rem]">{user.displayName || t('nav.member')}</span>
                  </Link>
                  <button onClick={() => logOut()} aria-label={t('siteUi.nav.logOut')} className="text-white/40 hover:text-red-400 transition-all">
                    <LogOut size={14} />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={signIn}
                  aria-label={t('siteUi.nav.memberPortalAria')}
                  className="flex items-center gap-2 text-white/85 hover:text-[#C5A059] transition-all"
                >
                  <LogIn size={14} className="text-[#C5A059]" />
                  <span>{t('siteUi.nav.memberPortal')}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <nav
        aria-label={t('footer.navTitle')}
        className={cn(
          'transition-all duration-500 px-4 md:px-10 2xl:px-16 relative w-full bg-white',
          'z-[120]',
          scrolled ? 'py-2' : 'py-2.5',
        )}
      >
        <div className="max-w-[1600px] w-full mx-auto flex items-center justify-between relative xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-0">
          
          {/* Left Nav Links (Desktop only) */}
          <div className="hidden xl:flex items-center justify-end gap-4 min-[85rem]:gap-6 2xl:gap-8 pr-5 min-[85rem]:pr-8 2xl:pr-10">
            {navItems.filter(item => ['/about', '/events', '/membership', '/news'].includes(item.path)).map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    "group text-[14.5px] min-[85rem]:text-[15px] font-sans font-semibold transition-colors duration-300 relative py-2 whitespace-nowrap",
                    isActive ? "text-[#0066B3]" : "text-slate-700 hover:text-[#0066B3]"
                  )}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive ? (
                    <motion.div
                      layoutId="activeSubNavTabLeft"
                      className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[#0066B3]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : (
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[#C5A059]/70 scale-0 group-hover:scale-100 transition-all duration-300" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Centered full logo (already contains the organization name) */}
          <Link to="/" aria-label={t('siteUi.nav.homeAria')} className="group flex-shrink-0 z-10 absolute left-1/2 -translate-x-1/2 xl:static xl:left-auto xl:translate-x-0 pointer-events-auto">
            <img
              src={mcaLogoWide}
              alt={t('siteUi.org.name')}
              className={cn("w-auto object-contain select-none transition-all duration-500 group-hover:scale-105", scrolled ? "h-9 sm:h-10 xl:h-12" : "h-11 sm:h-12 xl:h-[72px]")}
            />
          </Link>

          {/* Right Nav Links & Actions (Desktop only) */}
          <div className="hidden xl:flex items-center gap-4 min-[85rem]:gap-6 2xl:gap-8 pl-5 min-[85rem]:pl-8 2xl:pl-10 min-w-0">
            {navItems.filter(item => ['/gallery', '/impact', '/contact', '/heritage'].includes(item.path)).map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    "group text-[14.5px] min-[85rem]:text-[15px] font-sans font-semibold transition-colors duration-300 relative py-2 whitespace-nowrap",
                    isActive ? "text-[#0066B3]" : "text-slate-700 hover:text-[#0066B3]"
                  )}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive ? (
                    <motion.div
                      layoutId="activeSubNavTabRight"
                      className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[#0066B3]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : (
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[#C5A059]/70 scale-0 group-hover:scale-100 transition-all duration-300" />
                  )}
                </Link>
              );
            })}

            <div className="ml-auto flex items-center gap-2 min-[85rem]:gap-3">
              {/* The one action most visitors are here for, always in reach */}
              {!location.pathname.startsWith('/membership') && (
                <Link
                  to="/membership"
                  className="inline-flex items-center rounded-lg border border-brand-gold bg-brand-gold/10 px-4 py-2.5 text-[15px] font-semibold text-[#0A2A5C] transition-colors duration-300 hover:bg-brand-gold"
                >
                  {t('siteUi.nav.badgeJoin')}
                </Link>
              )}
              <button
                onClick={() => setIsOpen(!isOpen)}
                data-menu-toggle
                aria-expanded={isOpen}
                aria-controls="site-menu"
                aria-label={isOpen ? t('siteUi.nav.closeMenu') : t('siteUi.nav.openMenu')}
                className="flex items-center gap-2 text-[15px] font-semibold py-2.5 px-4 rounded-lg bg-[#0A2A5C] text-white hover:bg-[#0066B3] transition-colors duration-300"
              >
                {isOpen ? <X size={18} className="text-brand-gold" /> : <Menu size={18} className="text-brand-gold" />}
                <span className="hidden 2xl:inline">{isOpen ? t('siteUi.nav.close') : t('siteUi.nav.menu')}</span>
              </button>
            </div>
          </div>

          {/* Mobile Layout Actions Row */}
          <div className="xl:hidden flex items-center gap-2 sm:gap-3 z-10 ml-auto">
            <LanguagePicker round />

            {/* Profile Avatar Trigger */}
            {user && (
              <Link to="/profile" aria-label={t('siteUi.nav.viewProfile')} className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#C5A059]/30 p-0.5 bg-white flex items-center justify-center shadow-sm">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" className="w-full h-full rounded-full object-cover" />
                ) : (
                  <UserIcon size={12} className="text-[#C5A059]" />
                )}
              </Link>
            )}

            {/* Burger Trigger */}
            <button 
              className="w-10 h-10 sm:w-11 sm:h-11 transition-all duration-300 text-white rounded-lg bg-[#0A2A5C] hover:bg-brand-blue active:scale-95 flex items-center justify-center shadow-sm"
              onClick={() => setIsOpen(!isOpen)}
              data-menu-toggle
              aria-expanded={isOpen}
              aria-controls="site-menu"
              aria-label={isOpen ? t('siteUi.nav.closeMenu') : t('siteUi.nav.openMenu')}
            >
              {isOpen ? <X size={20} className="text-brand-gold" /> : <Menu size={20} className="text-brand-gold" />}
            </button>
          </div>

        </div>

        {/* Heritage meander along the lower edge of the bar */}
        <MeanderBand className="absolute top-full left-0 right-0 pointer-events-none" />
      </nav>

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
            className="fixed inset-0 z-[105] bg-[#061C3F]/60"
          />
        )}
        {isOpen && (
          <SiteMenu
            key="menu"
            panelRef={overlayRef}
            onClose={() => setIsOpen(false)}
            userName={user ? user.displayName || t('nav.member') : undefined}
            isEditor={isEditor}
            onSignIn={signIn}
            onSignOut={() => { logOut(); setIsOpen(false); }}
          />
        )}
      </AnimatePresence>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        @media (max-width: 768px) {
          .animate-marquee {
            animation: marquee 20s linear infinite;
          }
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </header>
  );
}
