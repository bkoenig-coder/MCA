import { Globe, Mail, MapPin, Phone, Instagram, Facebook, Linkedin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, Variants } from 'motion/react';
import { UlziiSymbol, MeanderBand, CloudDrift, CloudSky } from './MongolianDesign';
import mcaLogoWide from '../assets/media/mca-logo-wide.png';
import { OPEN_SETTINGS_EVENT } from '../lib/consent';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function Footer() {
  const { t } = useTranslation();

  const socialLinks = [
    { icon: Instagram, label: 'Instagram', url: 'https://www.instagram.com/mncenteraustria/' },
    { icon: Facebook, label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61568045031863' },
    { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/company/mongolian-center-in-austria/' }
  ];

  return (
    <footer className="bg-brand-paper border-t border-brand-ink/5 pt-12 md:pt-16 pb-6 px-6 mt-12 relative overflow-hidden">
      <MeanderBand className="absolute top-0 left-0 right-0 bg-brand-gold/40" />
      <CloudDrift variant="b" className="bottom-44 left-[2%] w-32 md:w-56 opacity-[0.22]" duration={30} />
      <CloudDrift variant="c" tone="gold" className="bottom-24 right-[5%] w-28 md:w-48 opacity-[0.2]" delay={5} duration={26} />

      
      <CloudSky className="-mx-6 mb-6 h-28 opacity-90" />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col">
        {/* Giant Monogram / Title - Moved to top */}
        <motion.div 
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-full flex flex-col items-center mb-8 md:mb-12"
        >
          <div className="w-full overflow-hidden flex justify-center text-center select-none pointer-events-none">
             <div aria-hidden="true" className={`${t('siteUi.footer.monogram1').length > 9 ? 'text-[10.5vw]' : 'text-[14vw]'} sm:text-[8.5vw] md:text-[7.5vw] lg:text-[7vw] xl:text-[90px] leading-none font-sans font-black tracking-tighter text-brand-ink/5 uppercase`}>
                {t('siteUi.footer.monogram1')}<br className="md:hidden" /> <span className="hidden md:inline"> </span>{t('siteUi.footer.monogram2')}
             </div>
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16 md:mb-20"
        >
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="md:col-span-12 lg:col-span-5 flex flex-col">
            <Link to="/" aria-label={t('nav.home')} className="mb-8 group inline-block w-max">
              <img loading="lazy" decoding="async" src={mcaLogoWide} alt={t('siteUi.org.name')} className="h-16 md:h-20 w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
            </Link>
            <p className="text-sm md:text-base text-brand-ink/70 font-light leading-relaxed max-w-sm mb-10">
              {t('footer.desc')}
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, label, url }, idx) => (
                <a
                  key={idx}
                  href={url}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full border border-brand-ink/10 flex items-center justify-center text-brand-ink/50 hover:border-brand-gold hover:text-brand-gold hover:bg-white transition-all duration-300 shadow-sm"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-1"></div>

          {/* Links Group */}
          <div className="col-span-1 md:col-span-12 lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-10 sm:gap-3 md:gap-8 overflow-hidden">
            {/* Links: Navigate */}
            <motion.div variants={itemVariants} className="flex flex-col">
              <h4 className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] md:tracking-[0.3em] font-bold text-brand-gold-deep mb-5 md:mb-8 break-words">{t('footer.navTitle')}</h4>
              <ul className="text-xs md:text-sm text-brand-ink/60 font-light flex flex-col">
                <li><Link to="/about" className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2">{t('nav.about')}</Link></li>
                <li><Link to="/events" className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2">{t('nav.events')}</Link></li>
                <li><Link to="/gallery" className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2">{t('nav.gallery')}</Link></li>
                <li><Link to="/impact" className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2">{t('nav.impact')}</Link></li>
                <li><Link to="/partners" className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2">{t('partnersPage.navLabel')}</Link></li>
                <li><Link to="/game" className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2">{t('heritagePage.game.title')}</Link></li>
                <li><Link to="/news" className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2">{t('nav.news')}</Link></li>
                <li><Link to="/careers" className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2">{t('nav.careers')}</Link></li>
              </ul>
            </motion.div>

            {/* Links: Legal */}
            <motion.div variants={itemVariants} className="flex flex-col">
              <h4 className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] md:tracking-[0.3em] font-bold text-brand-gold-deep mb-5 md:mb-8 break-words">{t('footer.legalTitle')}</h4>
              <ul className="text-xs md:text-sm text-brand-ink/60 font-light flex flex-col">
                <li><Link to="/privacy" className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2 text-balance">{t('footer.privacy')}</Link></li>
                <li><Link to="/terms" className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2 text-balance">{t('footer.terms')}</Link></li>
                <li><Link to="/imprint" className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2">{t('footer.imprint')}</Link></li>
                <li><Link to="/governance" className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2 text-balance">{t('footer.governance')}</Link></li>
                <li>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
                    aria-label={`${t('cookies.title')} – ${t('cookies.settings')}`}
                    className="hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block py-2 text-left"
                  >
                    {t('cookies.title')}
                  </button>
                </li>
              </ul>
            </motion.div>

            {/* Links: Contact */}
            <motion.div variants={itemVariants} className="flex flex-col col-span-2 sm:col-span-1">
              <h4 className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] md:tracking-[0.3em] font-bold text-brand-gold-deep mb-5 md:mb-8 break-words">{t('nav.contact')}</h4>
              <ul className="space-y-5 text-sm sm:text-[11px] md:text-sm text-brand-ink/60 font-light flex flex-col">
                <li className="flex items-start gap-2 sm:gap-4">
                  <MapPin className="text-brand-gold mt-0.5 shrink-0 w-[18px] h-[18px]" />
                  <address className="not-italic leading-tight sm:leading-relaxed break-words">
                    Schöpfleuthergasse 25<br />1210 {t('contact.info.vienna')}
                  </address>
                </li>
                <li className="flex items-center gap-2 sm:gap-4 break-all">
                  <Phone className="text-brand-gold shrink-0 w-[18px] h-[18px]" />
                  <a href="tel:+4367761160389" className="hover:text-brand-gold transition-colors">+4367761160389</a>
                </li>
                <li className="flex items-start gap-2 sm:gap-4">
                  <Mail className="text-brand-gold shrink-0 w-[18px] h-[18px]" />
                  <a href="mailto:info@mongoliancenter.org" className="hover:text-brand-gold transition-colors min-w-0 break-words">info@<wbr />mongoliancenter.org</a>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
        
        {/* Footer Bottom Setup */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="w-full border-t border-brand-ink/10 pt-8 mt-auto flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <div className="text-[10px] uppercase font-bold tracking-[0.25em] text-brand-ink/50 flex items-center gap-3">
             {t('footer.copyright', { year: new Date().getFullYear() })}
             <Link to="/diorama" className="inline-block w-1.5 h-1.5 rounded-full bg-brand-gold/30 hover:bg-brand-gold transition-colors" title={t('siteUi.footer.discoverSteppe')} />
          </div>
          
          <p className="text-[11px] text-brand-ink/60 text-center md:text-left max-w-xl leading-relaxed">
            {t('siteUi.footer.legalNote')}
          </p>

          <div className="flex gap-8 md:gap-12 text-[10px] uppercase font-bold tracking-[0.25em] text-brand-ink/50">
            <span className="flex items-center gap-2 italic">
              <div className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
              {t('footer.vienna')}
            </span>
            <span className="flex items-center gap-2 italic">
              <div className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
              {t('footer.ulaanbaatar')}
            </span>
          </div>
        </motion.div>
        
        {/* Back to Top */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="mx-auto mt-8 w-12 h-12 border border-brand-ink/10 rounded-full flex items-center justify-center hover:bg-brand-ink hover:text-white transition-colors duration-300 z-50 text-brand-ink group cursor-pointer"
          title={t('siteUi.footer.backToTop')}
          aria-label={t('siteUi.footer.backToTop')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowRight size={16} className="-rotate-90 group-hover:-translate-y-1 transition-transform" />
        </motion.button>

      </div>
    </footer>
  );
}
