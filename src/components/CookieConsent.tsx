import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { OPEN_SETTINGS_EVENT, readConsent, saveConsent } from '../lib/consent';
import { afterIntro } from '../lib/intro';
import { BUTTON_LINE, BUTTON_MAIN, TEXT_LINK } from './PageParts';
import { cn } from '../lib/utils';

export default function CookieConsent() {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Ask on the first visit, a moment after the opening carpet has finished
    let timer: number | undefined;
    let stopWaiting = () => {};
    if (!readConsent()) {
      stopWaiting = afterIntro(() => {
        timer = window.setTimeout(() => setIsVisible(true), 1000);
      });
    }
    // The footer's cookie link lets visitors change their mind at any time
    const reopen = () => setIsVisible(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
    return () => {
      stopWaiting();
      if (timer) window.clearTimeout(timer);
      window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
    };
  }, []);

  const choose = (all: boolean) => {
    saveConsent({ essential: true, analytics: all, marketing: all });
    setIsVisible(false);
  };

  const button = 'min-h-12 flex-1 px-3 py-2 text-base md:min-w-32';
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="dialog"
          aria-label={t('cookies.title')}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="on-white fixed inset-x-3 bottom-3 z-[200] p-5 outline-2 outline-black md:inset-x-0 md:bottom-0 md:flex md:items-center md:justify-between md:gap-10 md:px-8 md:py-4 lg:px-12"
        >
          <div className="md:flex md:items-baseline md:gap-6">
            <h3 className="text-xl">{t('cookies.title')}</h3>
            <p className="max-w-[46em] text-pretty text-base max-md:mt-1.5">
              {t('cookies.description')} <Link to="/privacy" className={TEXT_LINK}>{t('cookies.policy')}</Link>
            </p>
          </div>
          <div className="flex shrink-0 gap-2.5 max-md:mt-4">
            <button type="button" onClick={() => choose(false)} className={cn(BUTTON_LINE, button)}>{t('cookies.reject')}</button>
            <button type="button" onClick={() => choose(true)} className={cn(BUTTON_MAIN, button)}>{t('cookies.accept')}</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
