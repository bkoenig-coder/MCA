import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { db, doc, getDoc, OperationType, handleFirestoreError } from '../firebase';
import { registerForEvent, isFullEvent, isPastEvent } from '../services/registrations';
import { useAuth } from '../contexts/AuthContext';
import { AlertCircle, ArrowLeft, Calendar, Check, ChevronLeft, ChevronRight, Clock, Facebook, Link as LinkIcon, Linkedin, Loader2, MapPin, Ticket, Twitter } from 'lucide-react';
import SEO from '../components/SEO';
import { BackLink, BUTTON_GOLD, PAGE_TOP } from '../components/PageParts';
import RegistrationDialog from '../components/RegistrationDialog';
import { MoreEvents } from '../components/Related';
import { cleanImageUrl } from '../components/Photo';
import { eventCategory } from '../lib/categories';
import { plain } from '../lib/utils';
import { useTranslation } from 'react-i18next';

import { getFallbackEvent } from '../data/fallbackContent';
import { longDate } from '../lib/dates';

export default function EventDetails() {
  const { t, i18n } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [registrationForm, setRegistrationForm] = useState({ name: '', email: '', phone: '', notes: '' });
  const [formError, setFormError] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, 'events', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setEvent({ id: docSnap.id, ...docSnap.data() });
        } else {
          const fallback = getFallbackEvent(id);
          if (fallback) {
            setEvent(fallback);
          } else {
            setError(t('events.details.notFound'));
          }
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `events/${id}`);
        const fallback = getFallbackEvent(id);
        if (fallback) {
          setEvent(fallback);
        } else {
          setError(t('events.details.notFound'));
        }
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleRegister = async () => {
    setRegistrationForm({ ...registrationForm, name: user?.displayName || '', email: user?.email || '' });
    setShowRegistrationModal(true);
  };

  const closeRegistration = () => {
    setShowRegistrationModal(false);
    setRegistrationSuccess(false);
    setFormError(null);
  };

  const submitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!event || registering) return;

    setFormError(null);
    setRegistering(true);
    const problem = await registerForEvent(event, registrationForm, user?.uid);
    setRegistering(false);
    if (problem) {
      setFormError(t(`pagesMisc.eventReg.errors.${problem}`));
      return;
    }
    if (event.price > 0) return; // on the way to Stripe
    setRegistrationSuccess(true);
    setRegistrationForm({ name: '', email: '', phone: '', notes: '' });
    getDoc(doc(db, 'events', event.id)).then((snap) => snap.exists() && setEvent({ id: snap.id, ...snap.data() })).catch(() => {});
  };

  const rawGallery = Array.isArray(event?.galleryImages)
    ? event.galleryImages
    : (typeof event?.galleryImages === 'string' && event.galleryImages.trim()
        ? event.galleryImages.split(/[,;\n]/).map((s: string) => s.trim().replace(/^["']|["']$/g, '')).filter((s: string) => s.length > 0 && (s.startsWith('http://') || s.startsWith('https://') || s.startsWith('/')))
        : []);
  const allImages = event ? [event.imageUrl, ...rawGallery].map(cleanImageUrl).filter(Boolean) : [];

  useEffect(() => {
    if (allImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [allImages.length, currentImageIndex]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-brand-gold" size={48} />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <AlertCircle className="text-red-500 mb-4" size={48} />
        <h1 className="text-3xl font-serif mb-4">{error || t('common.error.unexpected')}</h1>
        <Link to="/events" className="text-brand-gold font-bold flex items-center gap-2">
          <ArrowLeft size={20} /> {t('events.details.back')}
        </Link>
      </div>
    );
  }

  const lang = i18n.language;
  const dTitle = lang === 'mn' ? (event.titleMn || event.title) : lang === 'de' ? (event.titleDe || event.title) : lang === 'tr' ? (event.titleTr || event.titleEn || event.title) : (event.titleEn || event.title);
  const dDesc = lang === 'mn' ? (event.descriptionMn || event.description) : lang === 'de' ? (event.descriptionDe || event.description) : lang === 'tr' ? (event.descriptionTr || event.descriptionEn || event.description) : (event.descriptionEn || event.description);
  const dLocation = lang === 'mn' ? (event.locationMn || event.location) : lang === 'de' ? (event.locationDe || event.location) : lang === 'tr' ? (event.locationTr || event.locationEn || event.location) : (event.locationEn || event.location);
  const dCat = eventCategory(t, lang, event);

  const shareUrl = "https://mongoliancenter.org" + window.location.pathname;
  const shareTitle = dTitle;

  const handleShare = (platform: string) => {
    let url = "";
    switch (platform) {
      case "facebook":
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case "twitter":
        url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`;
        break;
      case "linkedin":
        url = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareTitle)}`;
        break;
    }
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const past = isPastEvent(event);
  const full = isFullEvent(event);
  const facts = [
    { icon: Calendar, text: longDate(event.date, t('common.locale'), { weekday: true }) },
    { icon: Clock, text: event.time || t('events.tba') },
    { icon: MapPin, text: dLocation || t('events.vienna') },
    { icon: Ticket, text: event.price === 0 ? t('pagesMisc.events.free') : `€${(event.price / 100).toFixed(2)}` },
  ];
  const step = (by: number) => setCurrentImageIndex((prev) => (prev + by + allImages.length) % allImages.length);
  const arrow = 'pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-brand-ink/60 text-white transition-colors hover:bg-brand-gold hover:text-brand-ink';
  const share = 'flex h-11 w-11 items-center justify-center rounded-full border border-brand-ink/25 text-brand-ink transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white';

  return (
    <div className={`${PAGE_TOP} relative bg-white px-5 pb-14 sm:px-6 md:pb-20`}>
      <SEO title={dTitle} description={plain(dDesc).slice(0, 160)} />
      <div className="relative z-10 mx-auto max-w-6xl">
        <BackLink to="/events">{t('events.details.back')}</BackLink>

        {/* Phones show the title, then date, place and sign-up, then pictures and text. On computers these facts stand beside the text. */}
        <motion.article initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col">
          <header className="order-1 mb-5 md:mb-10 lg:mx-auto lg:mb-12 lg:max-w-4xl lg:text-center">
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] font-semibold lg:justify-center">
              <span className="text-brand-gold-deep">{dCat}</span>
              <span className="text-slate-600 max-lg:hidden">{longDate(event.date, t('common.locale'))}</span>
            </p>
            <h1 className="max-sm:long-words mt-2 text-[2.1rem] leading-[1.1] text-brand-ink md:text-5xl lg:mt-4 lg:text-6xl">{plain(dTitle)}</h1>
          </header>

          {allImages.length > 0 && (
            <div className="group relative order-3 -mx-5 mb-7 aspect-[4/3] overflow-hidden bg-brand-indigo sm:mx-0 sm:rounded-xl md:mb-12 lg:order-2 lg:mb-16 lg:aspect-[2.3/1]">
              <AnimatePresence mode="wait">
                <motion.div key={currentImageIndex} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0">
                  <img src={allImages[currentImageIndex]} alt="" className="pointer-events-none absolute inset-0 h-full w-full scale-110 select-none object-cover opacity-45 blur-2xl" referrerPolicy="no-referrer" />
                  <motion.img
                    src={allImages[currentImageIndex]}
                    alt={dTitle}
                    className={`absolute inset-0 h-full w-full object-contain ${allImages.length > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
                    referrerPolicy="no-referrer"
                    drag={allImages.length > 1 ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={(_, { offset }) => Math.abs(offset.x) > 50 && step(offset.x < 0 ? 1 : -1)}
                  />
                </motion.div>
              </AnimatePresence>
              {allImages.length > 1 && (
                <>
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-between p-3 lg:opacity-0 lg:transition-opacity lg:focus-within:opacity-100 lg:group-hover:opacity-100">
                    <button type="button" onClick={() => step(-1)} className={arrow} aria-label={t('pagesMisc.common.prevImage')}><ChevronLeft size={24} /></button>
                    <button type="button" onClick={() => step(1)} className={arrow} aria-label={t('pagesMisc.common.nextImage')}><ChevronRight size={24} /></button>
                  </div>
                  <span className="absolute bottom-3 right-3 rounded-full bg-brand-ink/75 px-3 py-1 text-sm font-semibold text-white">{currentImageIndex + 1} / {allImages.length}</span>
                </>
              )}
            </div>
          )}

          <div className="contents lg:order-3 lg:grid lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-16">
            <aside className="contents lg:sticky lg:top-44 lg:block lg:h-fit">
              <div className="order-2 mb-7 rounded-xl border border-brand-gold/40 bg-[#FBF6EA] p-5 md:mb-10 lg:mb-0 lg:p-6">
                <ul className="space-y-3 text-[17px] text-brand-ink">
                  {facts.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-start gap-3">
                      <Icon size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold-deep" /> <span>{text}</span>
                    </li>
                  ))}
                </ul>
                {event.capacity > 0 && (
                  <p className="mt-4 text-base text-slate-700">{t('pagesMisc.events.spotsFilled', { registered: event.registeredCount || 0, capacity: event.capacity })}</p>
                )}
                {past ? (
                  <p className="mt-4 border-t border-brand-ink/15 pt-4 font-semibold text-slate-700">{t('pagesMisc.events.completed')}</p>
                ) : (
                  <button type="button" onClick={handleRegister} disabled={full} className={`${BUTTON_GOLD} mt-5 w-full disabled:opacity-60`}>
                    {full ? t('pagesMisc.events.soldOut') : t('events.details.cta')}
                  </button>
                )}
              </div>

              <div className="order-5 mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-brand-ink/15 pt-5 lg:mt-7 lg:block lg:border-0 lg:px-1 lg:pt-0">
                <p className="text-base font-semibold text-slate-700">{t('pagesMisc.eventDetails.shareEvent')}</p>
                <div className="flex gap-2 lg:mt-3">
                  <button type="button" onClick={() => handleShare('facebook')} className={share} aria-label={t('pagesMisc.common.shareFacebook')}><Facebook size={18} /></button>
                  <button type="button" onClick={() => handleShare('twitter')} className={share} aria-label={t('pagesMisc.common.shareTwitter')}><Twitter size={18} /></button>
                  <button type="button" onClick={() => handleShare('linkedin')} className={share} aria-label={t('pagesMisc.common.shareLinkedIn')}><Linkedin size={18} /></button>
                  <button type="button" onClick={handleCopyLink} className={share} aria-label={t('pagesMisc.common.copyLink')}>{copied ? <Check size={18} /> : <LinkIcon size={18} />}</button>
                </div>
              </div>
            </aside>

            <div className="order-4 min-w-0">
              <div className="space-y-5 text-[17px] leading-[1.7] text-slate-800 md:space-y-7 md:text-xl md:leading-[1.75]">
                {dDesc.split(/\r?\n\s*\r?\n/).map((text: string) => text.trim()).filter(Boolean).map((text: string, n: number) => (
                  <p key={n} className="whitespace-pre-line [overflow-wrap:anywhere]">{text}</p>
                ))}
              </div>
              {event.whatsIncluded && event.whatsIncluded.length > 0 && (
                <div className="mt-9 md:mt-14">
                  <h2 className="text-[1.75rem] leading-tight text-brand-ink md:text-4xl">{t('events.details.included')}</h2>
                  <ul className="mt-4 grid gap-x-8 border-t border-brand-ink/15 sm:grid-cols-2 md:mt-6">
                    {event.whatsIncluded.map((item: string) => (
                      <li key={item} className="flex items-start gap-3 border-b border-brand-ink/15 py-3 text-[17px] text-slate-800">
                        <Check size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold-deep" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </motion.article>

      <MoreEvents id={event.id} />
      </div>

      <RegistrationDialog
        event={showRegistrationModal ? event : null}
        title={plain(dTitle)}
        form={registrationForm}
        setForm={setRegistrationForm}
        error={formError}
        busy={registering}
        success={registrationSuccess}
        onSubmit={submitRegistration}
        onClose={closeRegistration}
      />
    </div>
  );
}
