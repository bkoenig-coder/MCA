import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { db, doc, getDoc, OperationType, handleFirestoreError } from '../firebase';
import { registerForEvent, isFullEvent, isPastEvent } from '../services/registrations';
import { useAuth } from '../contexts/AuthContext';
import { Loader2, X, ChevronLeft, ChevronRight, Facebook } from 'lucide-react';
import SEO from '../components/SEO';
import { BackLink, BUTTON, PAGE_TOP, TEXT_LINK } from '../components/PageParts';
import { MoreEvents } from '../components/Related';
import { cleanImageUrl } from '../components/Photo';
import { eventCategory } from '../lib/categories';
import { plain, withoutIcons } from '../lib/utils';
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
      <div className="flex min-h-screen items-center justify-center bg-white">
        <Loader2 className="animate-spin text-brand-blue" size={40} />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className={`${PAGE_TOP} min-h-[70vh] bg-white`}>
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <h1 className="mb-5 text-3xl">{error || t('common.error.unexpected')}</h1>
          <Link to="/events" className={TEXT_LINK}>{t('events.details.back')}</Link>
        </div>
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

  const details = [
    { label: t('events.details.date'), value: longDate(event.date, t('common.locale'), { weekday: true }) },
    { label: t('events.details.time'), value: event.time || t('events.tba') },
    { label: t('events.details.location'), value: dLocation || t('events.vienna') },
    { label: t('events.details.fee'), value: event.price === 0 ? t('pagesMisc.events.free') : `€${(event.price / 100).toFixed(2)}` },
    ...(event.capacity > 0 ? [{ label: t('events.category'), value: dCat }] : []),
  ];
  const showImage = (step: number) => setCurrentImageIndex((prev) => (prev + step + allImages.length) % allImages.length);

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      <SEO title={dTitle} description={plain(dDesc).slice(0, 160)} />
      <div className="mx-auto max-w-7xl px-6 pb-16 md:pb-20 lg:px-8">
        <BackLink to="/events">{t('events.details.back')}</BackLink>

        <article>
          <h1 className="max-w-4xl text-3xl md:text-[2.75rem] md:leading-[1.12]">{plain(dTitle)}</h1>

          <div className="mt-8 grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {allImages.length > 0 && (
                <div className="bg-brand-mist">
                  <img
                    src={allImages[currentImageIndex]}
                    alt={dTitle}
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-[34rem] w-full object-contain"
                  />
                </div>
              )}
              {allImages.length > 1 && (
                <div className="mt-2 flex items-center justify-between gap-4">
                  <p className="text-slate-700">{currentImageIndex + 1} / {allImages.length}</p>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => showImage(-1)} className="flex h-11 w-11 items-center justify-center rounded border border-slate-400 hover:border-brand-blue hover:text-brand-blue" aria-label={t('pagesMisc.common.prevImage')}>
                      <ChevronLeft size={22} />
                    </button>
                    <button type="button" onClick={() => showImage(1)} className="flex h-11 w-11 items-center justify-center rounded border border-slate-400 hover:border-brand-blue hover:text-brand-blue" aria-label={t('pagesMisc.common.nextImage')}>
                      <ChevronRight size={22} />
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-slate-800">
                {withoutIcons(dDesc).split(/\r?\n\s*\r?\n/).map((text: string) => text.trim()).filter(Boolean).map((text: string, n: number) => (
                  <p key={n} className="whitespace-pre-line">{text}</p>
                ))}
              </div>

              {event.whatsIncluded && event.whatsIncluded.length > 0 && (
                <div className="mt-10 max-w-3xl">
                  <h2 className="text-2xl">{t('events.details.included')}</h2>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed text-slate-800 marker:text-brand-blue">
                    {event.whatsIncluded.map((item: string) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              )}
            </div>

            <aside className="order-first self-start lg:sticky lg:top-28 lg:order-none lg:col-span-4">
              <dl className="border-t-2 border-brand-ink">
                {details.map(({ label, value }) => (
                  <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-x-4 border-b border-slate-300 py-3">
                    <dt className="text-slate-700">{label}</dt>
                    <dd className="font-semibold text-brand-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              {event.capacity > 0 && (
                <p className="mt-4 text-slate-800">{t('pagesMisc.events.spotsFilled', { registered: event.registeredCount || 0, capacity: event.capacity })}</p>
              )}
              <button type="button" onClick={handleRegister} disabled={isPastEvent(event) || isFullEvent(event)} className={`mt-5 w-full ${BUTTON} disabled:opacity-60`}>
                {isPastEvent(event) ? t('pagesMisc.events.completed') : isFullEvent(event) ? t('pagesMisc.events.soldOut') : t('events.details.cta')}
              </button>
              <div className="mt-7">
                <h2 className="text-base">{t('pagesMisc.eventDetails.shareEvent')}</h2>
                <div className="mt-1 flex flex-wrap gap-x-5">
                  <button type="button" onClick={() => handleShare('facebook')} className={`min-h-11 ${TEXT_LINK}`}>Facebook</button>
                  <button type="button" onClick={() => handleShare('linkedin')} className={`min-h-11 ${TEXT_LINK}`}>LinkedIn</button>
                  <button type="button" onClick={handleCopyLink} className={`min-h-11 ${TEXT_LINK}`}>{copied ? t('siteUi.plain.copied') : t('pagesMisc.common.copyLink')}</button>
                </div>
              </div>
            </aside>
          </div>
        </article>

        <MoreEvents id={event.id} />
      </div>

      {/* Free Event Registration Modal */}
      <AnimatePresence>
        {showRegistrationModal && event && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeRegistration}
              className="absolute inset-0 bg-brand-ink/80"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded bg-white p-6 md:p-10"
            >
              <button 
                onClick={closeRegistration}
                aria-label={t('pagesMisc.eventReg.close')}
                className="absolute top-8 right-8 text-brand-ink/65 hover:text-brand-ink transition-colors"
              >
                <X size={24} />
              </button>

              {registrationSuccess ? (
                <div className="py-4">
                                    <h3 className="text-2xl text-brand-ink mb-4">{t('pagesMisc.eventReg.complete')}</h3>
                  <p className="text-brand-ink/60">{t('pagesMisc.eventReg.lookForward', { title: dTitle })}</p>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h3 className="text-2xl text-brand-ink mb-2">{dTitle}</h3>
                    <p className="text-brand-ink/60 text-sm">{t('pagesMisc.eventReg.intro')}</p>
                  </div>

                  <form onSubmit={submitRegistration} className="space-y-5">
                    <div>
                      <label htmlFor="reg-name" className="text-sm font-semibold text-brand-ink/60 mb-2 block">{t('pagesMisc.eventReg.fullName')}</label>
                      <input 
                        required
                        type="text"
                        id="reg-name"
                        value={registrationForm.name}
                        onChange={e => setRegistrationForm({...registrationForm, name: e.target.value})}
                        className="w-full bg-white border border-slate-300 rounded px-4 py-3 text-base focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-email" className="text-sm font-semibold text-brand-ink/60 mb-2 block">{t('pagesMisc.eventReg.email')}</label>
                      <input 
                        required
                        type="email"
                        id="reg-email"
                        value={registrationForm.email}
                        onChange={e => setRegistrationForm({...registrationForm, email: e.target.value})}
                        className="w-full bg-white border border-slate-300 rounded px-4 py-3 text-base focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-phone" className="text-sm font-semibold text-brand-ink/60 mb-2 block">{t('pagesMisc.eventReg.phone')}</label>
                      <input 
                        type="tel"
                        id="reg-phone"
                        value={registrationForm.phone}
                        onChange={e => setRegistrationForm({...registrationForm, phone: e.target.value})}
                        className="w-full bg-white border border-slate-300 rounded px-4 py-3 text-base focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-notes" className="text-sm font-semibold text-brand-ink/60 mb-2 block">{t('pagesMisc.eventReg.notes')}</label>
                      <textarea 
                        id="reg-notes"
                        value={registrationForm.notes}
                        onChange={e => setRegistrationForm({...registrationForm, notes: e.target.value})}
                        rows={3}
                        className="w-full bg-white border border-slate-300 rounded px-4 py-3 text-base focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue resize-none"
                      />
                    </div>
                    
                    {formError && <p role="alert" className="text-sm text-red-600 font-medium">{formError}</p>}

                    <button 
                      type="submit"
                      disabled={registering}
                      className="w-full bg-brand-ink text-white py-5 rounded-2xl font-semibold text-sm hover:bg-brand-gold disabled:opacity-50 shadow-brand-ink/10 flex items-center justify-center gap-3 mt-4"
                    >
                      {registering ? <Loader2 className="animate-spin" size={18} /> : t('pagesMisc.eventReg.submit')}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
