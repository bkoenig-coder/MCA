import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import { toast } from 'sonner';
import GB from 'country-flag-icons/react/3x2/GB';
import AT from 'country-flag-icons/react/3x2/AT';
import MN from 'country-flag-icons/react/3x2/MN';
import TR from 'country-flag-icons/react/3x2/TR';
import { useAuth } from '../contexts/AuthContext';
import { signInWithGoogle, logOut, db, collection, query, where, orderBy, onSnapshot, handleFirestoreError, OperationType } from '../firebase';
import { MeanderBand } from './MongolianDesign';
import { SOCIAL_LINKS } from '../data/social';
import { inLanguage } from '../lib/categories';
import { longDate } from '../lib/dates';
import { cn, plain } from '../lib/utils';
import mcaLogoWide from '../assets/media/mca-logo-wide.png';

const languages = [
  { code: 'mn', name: 'Монгол', Flag: MN },
  { code: 'en', name: 'English', Flag: GB },
  { code: 'de', name: 'Deutsch', Flag: AT },
  { code: 'tr', name: 'Türkçe', Flag: TR },
];

const PAGES = [
  { path: '/about', key: 'nav.about' },
  { path: '/events', key: 'nav.events' },
  { path: '/membership', key: 'nav.membership' },
  { path: '/news', key: 'nav.news' },
  { path: '/gallery', key: 'nav.gallery' },
  { path: '/heritage', key: 'nav.heritage' },
  { path: '/impact', key: 'nav.impact' },
  { path: '/careers', key: 'nav.careers' },
  { path: '/contact', key: 'nav.contact' },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [nextEvent, setNextEvent] = useState<any>(null);
  const location = useLocation();
  const { user, isEditor } = useAuth();
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // The admin link shows for people whose role in the database is admin or moderator
  const pages = isEditor ? [...PAGES, { path: '/admin', key: 'nav.admin' }] : PAGES;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const today = new Date().toISOString().split('T')[0];
    const q = query(collection(db, 'events'), where('date', '>=', today), orderBy('date', 'asc'));
    const unsubscribeEvents = onSnapshot(q, (snapshot) => {
      setNextEvent(snapshot.empty ? null : { id: snapshot.docs[0].id, ...snapshot.docs[0].data() });
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'events');
      setNextEvent(null);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribeEvents();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close the menu whenever the page changes (links, browser back and forward)
  useEffect(() => setIsOpen(false), [location.pathname]);

  // Keyboard: Escape closes the menus; Tab stays inside the open menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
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

  const signIn = async () => {
    try {
      await signInWithGoogle();
      setIsOpen(false);
    } catch (error: any) {
      if (error?.code !== 'auth/popup-closed-by-user') toast.error(t('siteUi.nav.loginFailed'));
    }
  };

  const languageButtons = (dark: boolean) => (
    <div role="group" aria-label={t('siteUi.nav.selectLanguage')} className={cn('flex', dark ? 'gap-x-4' : 'flex-wrap gap-2')}>
      {languages.map(({ code, name, Flag }) => {
        const current = !!i18n.language?.startsWith(code);
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-current={current ? 'true' : undefined}
            onClick={() => i18n.changeLanguage(code)}
            className={cn(
              'inline-flex items-center gap-2',
              dark
                ? cn('h-9 hover:underline underline-offset-4', current ? 'font-semibold text-white' : 'text-white/80')
                : cn('min-h-11 rounded border px-3.5', current ? 'border-brand-blue bg-brand-blue font-semibold text-white' : 'border-slate-400 text-brand-ink'),
            )}
          >
            <Flag className="h-3 w-auto" aria-hidden="true" /> {name}
          </button>
        );
      })}
    </div>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-[100]">
      {/* Skip link: first stop for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[200] focus:rounded focus:bg-white focus:px-4 focus:py-2.5 focus:font-semibold focus:text-brand-blue"
      >
        {t('siteUi.nav.skipToContent')}
      </a>

      {/* Blue line: next event, language, sign-in. It makes room once the visitor scrolls. */}
      <div className={cn('bg-brand-indigo text-sm text-white', scrolled ? 'hidden' : 'hidden sm:block')}>
        <div className="mx-auto flex h-9 max-w-[90rem] items-center justify-between gap-8 px-6 lg:px-8">
          <p className="min-w-0 truncate">
            {nextEvent ? (
              <Link to={`/events/${nextEvent.id}`} className="hover:underline underline-offset-4">
                {t('events.nextUpcoming')}: {plain(inLanguage(nextEvent, 'title', i18n.language))}, {longDate(nextEvent.date, t('common.locale'))}
              </Link>
            ) : (
              <span className="hidden lg:inline">{t('siteUi.org.legalLine')}</span>
            )}
          </p>
          <div className="flex shrink-0 items-center gap-6">
            {languageButtons(true)}
            <span aria-hidden="true" className="h-4 w-px bg-white/40" />
            {user ? (
              <span className="flex items-center gap-4">
                <Link to="/profile" className="max-w-36 truncate hover:underline underline-offset-4">{user.displayName || t('nav.member')}</Link>
                <button type="button" onClick={() => logOut()} className="h-9 hover:underline underline-offset-4">{t('nav.signOut')}</button>
              </span>
            ) : (
              <button type="button" onClick={signIn} aria-label={t('siteUi.nav.memberPortalAria')} className="h-9 hover:underline underline-offset-4">{t('nav.signIn')}</button>
            )}
          </div>
        </div>
      </div>

      <nav aria-label={t('footer.navTitle')} className="bg-white">
        <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-6 px-5 sm:h-[72px] sm:px-6 lg:px-8">
          <Link to="/" aria-label={t('siteUi.nav.homeAria')} className="shrink-0">
            <img src={mcaLogoWide} alt={t('siteUi.org.name')} className="h-11 w-auto object-contain sm:h-[52px]" />
          </Link>

          <ul className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {pages.map(({ path, key }) => {
              const active = location.pathname === path || location.pathname.startsWith(`${path}/`);
              return (
                <li key={path} className={path === '/careers' ? 'hidden min-[1400px]:block' : undefined}>
                  <Link
                    to={path}
                    aria-current={active ? 'page' : undefined}
                    className={cn('inline-flex h-11 items-center whitespace-nowrap border-b-[3px] border-t-[3px] border-t-transparent font-medium', active ? 'border-b-brand-blue text-brand-blue' : 'border-b-transparent text-brand-ink hover:text-brand-blue')}
                  >
                    {t(key)}
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            data-menu-toggle
            aria-expanded={isOpen}
            aria-controls="site-menu"
            aria-label={t('siteUi.nav.openMenu')}
            className="inline-flex h-11 items-center gap-2 rounded border border-slate-400 px-3.5 font-semibold text-brand-ink xl:hidden"
          >
            <Menu size={20} aria-hidden="true" /> {t('siteUi.nav.menu')}
          </button>
        </div>
      </nav>
      <MeanderBand />

      {isOpen && (
        <div id="site-menu" ref={overlayRef} role="dialog" aria-modal="true" aria-label={t('footer.navTitle')} className="fixed inset-0 z-[130] overflow-y-auto bg-white">
          <div className="flex h-16 items-center justify-between gap-6 px-5 sm:h-[72px] sm:px-6">
            <img src={mcaLogoWide} alt={t('siteUi.org.name')} className="h-11 w-auto object-contain sm:h-[52px]" />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={t('siteUi.nav.closeMenu')}
              className="inline-flex h-11 items-center gap-2 rounded border border-slate-400 px-3.5 font-semibold text-brand-ink"
            >
              <X size={20} aria-hidden="true" /> {t('siteUi.nav.close')}
            </button>
          </div>
          <MeanderBand />
          <div className="mx-auto max-w-xl px-5 pt-3 pb-10 sm:px-6">
            <ul>
              {pages.map(({ path, key }) => (
                <li key={path} className="border-b border-slate-300">
                  <Link
                    to={path}
                    onClick={() => setIsOpen(false)}
                    aria-current={location.pathname === path ? 'page' : undefined}
                    className={cn('flex min-h-[3.25rem] items-center text-xl font-semibold', location.pathname === path ? 'text-brand-blue' : 'text-brand-ink')}
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-7">{languageButtons(false)}</div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 text-brand-blue">
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setIsOpen(false)} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{user.displayName || t('siteUi.nav.viewProfile')}</Link>
                  <button type="button" onClick={() => { logOut(); setIsOpen(false); }} className="min-h-11 font-semibold underline underline-offset-4">{t('nav.signOut')}</button>
                </>
              ) : (
                <button type="button" onClick={signIn} aria-label={t('siteUi.nav.memberPortalAria')} className="min-h-11 font-semibold underline underline-offset-4">{t('nav.signIn')}</button>
              )}
              {SOCIAL_LINKS.map(({ label, url }) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">{label}</a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
