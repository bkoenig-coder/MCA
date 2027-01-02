import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, LogIn, LogOut, User as UserIcon, ChevronDown, Calendar, ArrowRight, Info, Newspaper, Image as ImageIcon, Heart, Mail, Compass, Shield, Award, ChevronRight, Linkedin, Instagram, Facebook, ArrowLeft, ChevronLeft, Briefcase } from 'lucide-react';
import { toast } from 'sonner';
import { useState, useEffect, useRef } from 'react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { signInWithGoogle, logOut, db, collection, query, where, orderBy, onSnapshot, handleFirestoreError, OperationType } from '../firebase';
import { useTranslation } from 'react-i18next';
import { UlziiSymbol, MeanderBand } from './MongolianDesign';
import BridgeMap from './BridgeMap';
import mcaLogoWide from '../assets/media/mca-logo-wide.png';
import GB from 'country-flag-icons/react/3x2/GB';
import AT from 'country-flag-icons/react/3x2/AT';
import MN from 'country-flag-icons/react/3x2/MN';
import TR from 'country-flag-icons/react/3x2/TR';
import { longDate } from '../lib/dates';

const languages = [
  { code: 'mn', name: 'Монгол', Flag: MN },
  { code: 'en', name: 'English', Flag: GB },
  { code: 'de', name: 'Deutsch', Flag: AT },
  { code: 'tr', name: 'Türkçe', Flag: TR },
];

/** Accurate flag tile (the flags carry the real Soyombo and colours), with a gold rim and a slow sheen. */
const FlagTile = ({ children }: { children: React.ReactNode }) => (
  <span className="flag-sheen relative block shrink-0 w-9 h-6 rounded-[4px] overflow-hidden ring-1 ring-brand-gold/60 shadow-[0_3px_10px_rgba(0,0,0,0.5)]">
    {children}
    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/15 pointer-events-none" />
  </span>
);

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [nextEvent, setNextEvent] = useState<any>(null);
  const location = useLocation();
  const { user, isEditor } = useAuth();
  const langRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const navItems = [
    { name: t('nav.about'), path: '/about', icon: Info },
    { name: t('nav.events'), path: '/events', icon: Calendar },
    { name: t('nav.membership'), path: '/membership', icon: Award },
    { name: t('nav.news'), path: '/news', icon: Newspaper },
    { name: t('nav.gallery'), path: '/gallery', icon: ImageIcon },
    { name: t('nav.impact'), path: '/impact', icon: Heart },
    { name: t('nav.contact'), path: '/contact', icon: Mail },
    { name: t('nav.heritage'), path: '/heritage', icon: Compass },
    { name: t('nav.careers'), path: '/careers', icon: Briefcase },
  ];

  // The admin link shows for people whose role in the database is admin or moderator
  if (isEditor) {
    navItems.push({ name: t('nav.admin'), path: '/admin', icon: Shield });
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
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

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close both menus whenever the page changes (links, browser back and forward)
  useEffect(() => {
    setIsOpen(false);
    setIsLangOpen(false);
  }, [location.pathname]);

  // Keyboard: Escape closes the menus; Tab stays inside the open menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLangOpen(false);
        setIsOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !isOpen || !overlayRef.current) return;
      const items = overlayRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Move focus into the menu when it opens, and back to the menu button when it closes
  useEffect(() => {
    if (isOpen) {
      wasOpen.current = true;
      closeBtnRef.current?.focus();
    } else if (wasOpen.current) {
      wasOpen.current = false;
      const toggles = Array.from(document.querySelectorAll<HTMLElement>('[data-menu-toggle]'));
      toggles.find((el) => el.offsetParent !== null)?.focus();
    }
  }, [isOpen]);

  const currentLang = languages.find(l => i18n.language?.startsWith(l.code)) || languages[0];

  return (
    <header ref={menuRef} className="fixed top-0 left-0 right-0 z-[100]">
      {/* Skip link: first stop for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[200] focus:rounded-md focus:bg-brand-gold focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.12em] focus:text-[#0A1128] focus:shadow-lg"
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
            className="text-[#0A1128] py-2 overflow-hidden border-b border-[#AA7C11]/30 relative z-[120] shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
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
                  className="flex items-center gap-8 px-8 group transition-all duration-500 text-[#0A1128] hover:text-[#0A1128]/80"
                >
                  <div className="flex items-center gap-3">
                    <Calendar size={12} className="text-[#0A1128] opacity-90" />
                    <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-[#0A1128]/90">
                      {t('events.nextUpcoming')}: <span className="text-black font-black italic">{nextEvent.title}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-[#0A1128]/80">
                      {longDate(nextEvent.date, t('common.locale'))}
                    </span>
                    <ArrowRight size={10} className="group-hover:translate-x-1.5 transition-transform text-[#0A1128]" />
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0A1128]/60 mx-4" />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Utility Bar (Mobile & Desktop) */}
      <div className={cn(
        "bg-gradient-to-r from-[#0A1128] via-[#11224d] to-[#0A1128] text-white/80 transition-all duration-500 border-b border-brand-gold/40 relative z-[130] overflow-visible",
        scrolled ? "h-0 opacity-0 pointer-events-none overflow-hidden" : "hidden sm:flex h-11 items-center"
      )}>
        <span aria-hidden="true" className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-gold/70 to-transparent" />
        <MeanderBand tone="ghost" className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-white/[0.04] pointer-events-none" />
        <div className="max-w-[1600px] w-full mx-auto px-4 md:px-10 2xl:px-16 grid grid-cols-[1fr_auto_1fr] items-center h-full text-xs uppercase tracking-[0.18em] font-sans font-bold select-none min-w-0 relative">
          <div aria-hidden="true" />

          {/* Centre: the banner. Austria | title | Mongolia */}
          <div className="flex items-center gap-4 min-w-0" role="img" aria-label={t('siteUi.nav.bannerLabel')}>
            <FlagTile>
              <AT className="w-full h-full block" aria-hidden="true" />
            </FlagTile>
            <span aria-hidden="true" className="lg:hidden h-px w-10 bg-gradient-to-r from-brand-gold/80 to-transparent" />
            <span aria-hidden="true" className="hidden 2xl:block h-px w-12 bg-gradient-to-r from-transparent to-brand-gold/80" />
            <span className="hidden lg:flex items-center gap-3 text-xs tracking-[0.22em] uppercase whitespace-nowrap">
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
          <div className="hidden sm:flex items-center gap-6 flex-shrink-0 justify-self-end whitespace-nowrap">
            {/* Language Selection Trigger */}
            <div className="relative" ref={langRef}>
              <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                aria-label={t('siteUi.nav.selectLanguage')}
                aria-expanded={isLangOpen}
                aria-haspopup="true"
                className="flex items-center gap-2 text-white/85 hover:text-[#C5A059] transition-all py-1"
              >
                <span><currentLang.Flag className="w-5 h-auto rounded-[2px] shadow-sm" aria-hidden="true" /></span>
                <span className="font-extrabold text-xs">{currentLang.code}</span>
                <ChevronDown size={10} className={cn('transition-all text-[#C5A059] opacity-70', isLangOpen && 'rotate-180')} />
              </button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-44 bg-[#0A1128]/95 backdrop-blur-md rounded-lg shadow-2xl border border-white/10 overflow-hidden z-50 p-1.5"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        aria-current={i18n.language?.startsWith(lang.code) ? 'true' : undefined}
                        onClick={() => {
                          i18n.changeLanguage(lang.code);
                          setIsLangOpen(false);
                        }}
                        className={cn(
                          'w-full flex items-center justify-between px-3.5 py-2.5 rounded text-xs uppercase tracking-widest hover:bg-white/5 transition-all text-left',
                          i18n.language?.startsWith(lang.code) ? 'text-[#C5A059] font-black bg-white/10' : 'text-white/70'
                        )}
                      >
                        <span>{lang.name}</span>
                        <span><lang.Flag className="w-5 h-auto rounded-[2px] shadow-sm" aria-hidden="true" /></span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <span className="h-3 w-px bg-white/10" />

            {/* Portal Sign-in inline trigger */}
            <div>
              {user ? (
                <div className="flex items-center gap-3">
                  <Link to="/profile" className="flex items-center gap-2 text-white/85 hover:text-[#C5A059] transition-all">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="" className="w-4.5 h-4.5 rounded-full border border-[#C5A059]/40 p-0.5" />
                    ) : (
                      <UserIcon size={11} className="text-[#C5A059]" />
                    )}
                    <span className="text-xs normal-case truncate max-w-[80px]">{user.displayName || t('nav.member')}</span>
                  </Link>
                  <button onClick={() => logOut()} aria-label={t('siteUi.nav.logOut')} className="text-white/40 hover:text-red-400 transition-all">
                    <LogOut size={11} />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={async () => {
                    try {
                      await signInWithGoogle();
                    } catch (error: any) {
                      if (error?.code !== 'auth/popup-closed-by-user') {
                        toast.error(t('siteUi.nav.loginFailed'));
                      }
                    }
                  }}
                  aria-label={t('siteUi.nav.memberPortalAria')}
                  className="flex items-center gap-1.5 text-white/85 hover:text-[#C5A059] transition-all font-bold text-xs"
                >
                  <LogIn size={10} className="text-[#C5A059]" />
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
          isOpen ? 'z-[155]' : 'z-[120]',
          scrolled 
            ? 'py-2 shadow-[0_4px_30px_rgba(0,0,0,0.04)] border-b border-brand-gold/15 bg-white/95'
            : 'py-2.5 border-b border-[#0F0F0F]/5',
          isOpen && 'border-b-0 bg-white'
        )}
      >
        <div className="max-w-[1600px] w-full mx-auto flex items-center justify-between relative xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-0">
          
          {/* Left Nav Links (Desktop only) */}
          <div className="hidden xl:flex items-center justify-end gap-6 2xl:gap-8 pr-8 2xl:pr-10">
            {navItems.filter(item => ['/about', '/events', '/membership', '/news'].includes(item.path)).map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    "group text-xs uppercase tracking-[0.1em] font-sans font-semibold transition-colors duration-300 relative py-2 whitespace-nowrap",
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
          <div className="hidden xl:flex items-center gap-6 2xl:gap-8 pl-8 2xl:pl-10 min-w-0">
            {navItems.filter(item => ['/gallery', '/impact', '/contact', '/heritage'].includes(item.path)).map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    "group text-xs uppercase tracking-[0.1em] font-sans font-semibold transition-colors duration-300 relative py-2 whitespace-nowrap",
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

            <div className="ml-auto flex items-center gap-3">
              {/* The one action most visitors are here for, always in reach */}
              {!location.pathname.startsWith('/membership') && (
                <Link
                  to="/membership"
                  className="inline-flex items-center rounded-lg border border-brand-gold bg-brand-gold/10 px-4 py-2.5 text-xs uppercase tracking-[0.1em] font-semibold text-[#0A1128] transition-colors duration-300 hover:bg-brand-gold"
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
                className="flex items-center gap-2 text-xs uppercase tracking-[0.1em] font-semibold py-2.5 px-4 rounded-lg bg-[#0A1128] text-white hover:bg-[#0066B3] transition-colors duration-300"
              >
                {isOpen ? <X size={14} className="text-[#C5A059]" /> : <Menu size={14} className="text-[#C5A059]" />}
                <span className="hidden 2xl:inline">{isOpen ? t('siteUi.nav.close') : t('siteUi.nav.menu')}</span>
              </button>
            </div>
          </div>

          {/* Mobile Layout Actions Row */}
          <div className="xl:hidden flex items-center gap-2 sm:gap-3 z-10 ml-auto">
            {/* Lang cycler flag */}
            <button
              onClick={() => {
                const currentIndex = languages.findIndex(l => i18n.language?.startsWith(l.code));
                const nextIndex = currentIndex !== -1 ? (currentIndex + 1) % languages.length : 0;
                const nextLang = languages[nextIndex];
                i18n.changeLanguage(nextLang.code);
              }}
              aria-label={t('siteUi.nav.switchLanguage')}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center text-xs sm:text-sm transition-all duration-300 bg-brand-paper hover:bg-white text-brand-ink border-brand-ink/10 shadow-sm active:scale-90"
            >
              <currentLang.Flag className="w-5 h-auto rounded-[2px] shadow-sm" aria-hidden="true" />
            </button>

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
              className="w-10 h-10 sm:w-11 sm:h-11 transition-all duration-300 text-white rounded bg-[#0A1128] hover:bg-neutral-800 active:scale-95 flex items-center justify-center shadow-sm"
              onClick={() => setIsOpen(!isOpen)}
              data-menu-toggle
              aria-expanded={isOpen}
              aria-controls="site-menu"
              aria-label={isOpen ? t('siteUi.nav.closeMenu') : t('siteUi.nav.openMenu')}
            >
              {isOpen ? <X size={15} className="text-[#C5A059]" /> : <Menu size={15} className="text-[#C5A059]" />}
            </button>
          </div>

        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              animate={{ opacity: 1, backdropFilter: 'blur(16px)' }}
              exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              id="site-menu"
              ref={overlayRef}
              role="dialog"
              aria-modal="true"
              aria-label={t('footer.navTitle')}
              className="fixed inset-0 h-screen w-full bg-slate-50/98 z-[130] flex flex-col overflow-hidden"
              style={{ willChange: 'opacity' }}
            >
              {/* Executive Top Header inside open Menu Overlay */}
              <div className="w-full bg-white border-b border-brand-ink/10 py-2.5 sm:py-3 shrink-0 relative z-20 shadow-[0_2px_15px_rgba(0,0,0,0.02)]">
                <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-8 md:px-12 flex items-center justify-between select-none min-w-0 relative">
                  {/* Centered full logo */}
                  <div className="mx-auto flex items-center">
                    <img src={mcaLogoWide} alt={t('siteUi.org.name')} className="h-9 sm:h-10 w-auto object-contain" />
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                    {/* Mobile language picker inside opened overlay */}
                    <button
                      onClick={() => {
                        const currentIndex = languages.findIndex(l => i18n.language?.startsWith(l.code));
                        const nextIndex = currentIndex !== -1 ? (currentIndex + 1) % languages.length : 0;
                        const nextLang = languages[nextIndex];
                        i18n.changeLanguage(nextLang.code);
                      }}
                      className="w-10 h-10 rounded-full border flex items-center justify-center text-xs transition-all duration-300 bg-[#0A1128]/5 hover:bg-[#0A1128]/10 text-brand-ink border-brand-ink/5 shadow-sm active:scale-90"
                      title={t('siteUi.nav.changeLanguage')}
                      aria-label={t('siteUi.nav.changeLanguage')}
                    >
                      <currentLang.Flag className="w-5 h-auto rounded-[2px] shadow-sm" aria-hidden="true" />
                    </button>

                    {/* Redundant, Beautiful Back Trigger */}
                    <button
                      ref={closeBtnRef}
                      onClick={() => setIsOpen(false)}
                      aria-label={t('siteUi.nav.closeMenu')}
                      className="group flex items-center gap-2 min-h-10 text-xs md:text-xs uppercase tracking-[0.18em] font-sans font-black text-white bg-[#0A1128] hover:bg-[#0066B3] transition-all py-2.5 px-3.5 sm:px-4.5 rounded shadow-sm hover:shadow active:scale-95"
                    >
                      <X size={13} className="text-[#C5A059]" />
                      <span className="hidden min-[400px]:inline">{t('siteUi.nav.close')}</span>
                    </button>
                  </div>
                </div>
              </div>

              <MeanderBand className="shrink-0" />

              {/* Background Cultural Emblem Accent */}
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20 flex items-center justify-center">
                <div className="absolute right-[-10%] bottom-[-10%] text-brand-gold/15 transition-transform duration-1000 rotate-[15deg]">
                  <UlziiSymbol className="w-[300px] h-[300px] md:w-[600px] md:h-[600px] text-brand-gold/10" />
                </div>
              </div>
              <div className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-8 md:px-16 flex flex-col justify-between pb-4 sm:pb-8 h-full min-h-0 relative z-10 pt-3 sm:pt-6">
                
                {/* Scrollable menu content grid */}
                <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar grid grid-cols-1 lg:grid-cols-[1.1fr_2fr] gap-6 lg:gap-16 pt-2 pb-4">
                  
                  {/* Left Column: Menu Links */}
                  <div className="flex flex-col justify-start lg:border-r border-brand-ink/10 lg:pr-12 text-left">
                     <span className="text-xs uppercase tracking-[0.18em] font-semibold text-brand-gold-deep mb-3 lg:mb-4 block">
                        {t('footer.navTitle')}
                     </span>
                     <div className="flex flex-col">
                       {navItems.map((item, idx) => {
                         const isActive = location.pathname === item.path;
                         return (
                           <div key={item.path} className="overflow-hidden">
                             <motion.div
                               initial={{ opacity: 0, x: -20 }}
                               animate={{ opacity: 1, x: 0 }}
                               exit={{ opacity: 0, x: -15 }}
                               transition={{ duration: 0.4, delay: 0.05 + idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                             >
                               <Link
                                 to={item.path}
                                 onClick={() => setIsOpen(false)}
                                 aria-current={isActive ? 'page' : undefined}
                                 className="group flex items-center justify-between w-full relative py-2 sm:py-3.5 border-b border-brand-ink/5 hover:bg-[#0A1128]/5 px-2 rounded-md transition-all"
                               >
                                 <div className="flex items-center gap-3.5">
                                   <span className={cn("font-serif text-sm w-6 tabular-nums transition-colors duration-300", isActive ? "text-[#0066B3]" : "text-brand-gold")}>{String(idx + 1).padStart(2, '0')}</span>
                                   <span className={cn(
                                     "font-serif font-medium text-[#0A1128] text-xl sm:text-2xl tracking-normal leading-none transition-all duration-300",
                                     isActive ? "text-[#0066B3] translate-x-1" : "text-brand-ink group-hover:text-[#0066B3] group-hover:translate-x-1"
                                   )}>
                                     {item.name}
                                   </span>
                                 </div>
                                 <div className="flex items-center gap-2">
                                   {item.path === '/events' && (
                                     <span className="text-xs bg-[#C5A059]/15 text-[#8a6b2a] px-2 py-0.5 rounded uppercase tracking-[0.1em] font-sans font-semibold">
                                       {t('siteUi.nav.badgeUpcoming')}
                                     </span>
                                   )}
                                   {item.path === '/membership' && (
                                     <span className="text-xs bg-[#0066B3]/10 text-[#0066B3] px-2 py-0.5 rounded uppercase tracking-[0.1em] font-sans font-semibold whitespace-nowrap">
                                        {t('siteUi.nav.badgeJoin')}
                                     </span>
                                   )}
                                   {item.path === '/impact' && (
                                     <span className="text-xs bg-[#DA2032]/10 text-[#DA2032] px-2 py-0.5 rounded uppercase tracking-[0.1em] font-sans font-semibold whitespace-nowrap">
                                        {t('siteUi.nav.badgeGive')}
                                      </span>
                                   )}                                 </div>
                               </Link>
                             </motion.div>
                           </div>
                         );
                       })}
                     </div>
                  </div>

                  {/* Right Column: the map, then the message */}
                  <div className="flex flex-col gap-5 lg:pl-4 border-t lg:border-t-0 border-brand-ink/10 pt-6 lg:pt-0 mt-6 lg:mt-0">
                     <motion.div
                       initial={{ opacity: 0, scale: 0.98 }}
                       animate={{ opacity: 1, scale: 1 }}
                       transition={{ duration: 0.8, delay: 0.1 }}
                       className="w-full rounded-xl border border-brand-ink/10 bg-white/80 px-6 py-5"
                     >
                       <BridgeMap viennaLabel={t('footer.vienna')} ulaanbaatarLabel={t('footer.ulaanbaatar')} />
                     </motion.div>

                     <div className="flex flex-col">
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.1 }}
                          className="mb-3"
                        >
                          <span className="bg-[#0A1128] text-white px-2.5 py-1 rounded-md text-xs uppercase tracking-[0.18em] font-sans font-black shadow-sm inline-block">
                            {t('siteUi.nav.featuredBadge')}
                          </span>
                        </motion.div>
                        
                        <motion.h2 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.7, delay: 0.2 }}
                          className="font-serif text-2xl sm:text-3xl lg:text-[34px] text-brand-ink font-light leading-tight tracking-tight mb-3"
                        >
                          {t('siteUi.nav.featuredTitle')}
                        </motion.h2>

                        <motion.p 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 0.3 }}
                          className="font-sans text-xs sm:text-[13px] text-brand-ink/70 max-w-xl leading-relaxed mb-4"
                        >
                          {t('siteUi.nav.featuredDesc')}
                        </motion.p>
                     </div>
                  </div>
                </div>

                {/* Footer Bar: DePaul inspired links & social icons */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="w-full pt-3 sm:pt-5 border-t border-brand-ink/10 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 relative z-10 shrink-0 mt-2 sm:mt-4"
                >
                  {/* Left: Quick Portal links */}
                  <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 sm:gap-x-6 text-xs font-sans font-bold uppercase tracking-[0.2em] text-brand-ink/60">
                     <Link to="/membership/apply-student" onClick={() => setIsOpen(false)} className="inline-block py-2 hover:text-[#0066B3] transition-colors">{t('siteUi.nav.forStudents')}</Link>
                     <Link to="/membership/apply-professional" onClick={() => setIsOpen(false)} className="inline-block py-2 hover:text-[#0066B3] transition-colors">{t('siteUi.nav.forCompanies')}</Link>
                     <Link to="/contact" onClick={() => setIsOpen(false)} className="inline-block py-2 hover:text-[#0066B3] transition-colors">{t('siteUi.nav.forInstitutions')}</Link>
                  </div>

                  {/* Right: Social icons & Sign in */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-end gap-5">
                     <div className="flex gap-4 items-center">
                        <a href="https://www.linkedin.com/company/mongolian-center-in-austria/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 -m-2 text-brand-ink/65 hover:text-brand-gold transition-colors">
                           <Linkedin size={14} />
                        </a>
                        <a href="https://www.instagram.com/mncenteraustria/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 -m-2 text-brand-ink/65 hover:text-brand-gold transition-colors">
                           <Instagram size={14} />
                        </a>
                        <a href="https://www.facebook.com/profile.php?id=61568045031863" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-2 -m-2 text-brand-ink/65 hover:text-brand-gold transition-colors">
                           <Facebook size={14} />
                        </a>
                     </div>
                     
                     <div className="h-3 w-px bg-brand-ink/10 hidden sm:block" />

                     <div>
                        {user ? (
                          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]">
                             <Link to="/profile" onClick={() => setIsOpen(false)} className="text-brand-ink hover:text-brand-gold transition-colors">
                               {user.displayName}
                             </Link>
                             <div className="h-2 w-px bg-brand-ink/20" />
                             <button onClick={() => { logOut(); setIsOpen(false); }} className="text-brand-ink/65 hover:text-brand-gold transition-colors">
                               {t('nav.signOut')}
                             </button>
                          </div>
                        ) : (
                          <button
                            onClick={async () => {
                               try {
                                 await signInWithGoogle();
                                 setIsOpen(false);
                               } catch (error: any) {
                                 if (error?.code !== 'auth/popup-closed-by-user') {
                                   toast.error(t('siteUi.nav.loginFailed'));
                                 }
                               }
                            }}
                            className="py-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-ink hover:text-brand-gold transition-colors flex items-center gap-1.5"
                          >
                            <LogIn size={11} /> {t('siteUi.nav.memberAccess')}
                          </button>
                        )}
                     </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Heritage meander along the lower edge of the bar */}
        <MeanderBand className="absolute top-full left-0 right-0 pointer-events-none bg-brand-gold/40" />

        {/* Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-gold/10">
          <motion.div
            className="absolute top-0 left-0 h-full bg-[#C5A059] origin-left w-full"
            style={{ scaleX }}
          />
          
        </div>
      </nav>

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
