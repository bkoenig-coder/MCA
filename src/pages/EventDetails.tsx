import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Calendar, Check, Clock, MapPin, Ticket } from 'lucide-react';
import { db, doc, getDoc, OperationType, handleFirestoreError } from '../firebase';
import { registerForEvent, isFullEvent, isPastEvent } from '../services/registrations';
import { useAuth } from '../contexts/AuthContext';
import { getFallbackEvent } from '../data/fallbackContent';
import { eventCategory } from '../lib/categories';
import { longDate } from '../lib/dates';
import { cn, plain } from '../lib/utils';
import { DetailTop, DETAIL_TITLE, Missing, Paragraphs, ShareLinks } from '../components/DetailParts';
import { BUTTON_MAIN, Part, Waiting } from '../components/PageParts';
import { cleanImageUrl } from '../components/Photo';
import PhotoSlides from '../components/PhotoSlides';
import RegistrationDialog from '../components/RegistrationDialog';
import { MoreEvents } from '../components/Related';
import SEO from '../components/SEO';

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
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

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
  const allImages: string[] = event ? Array.from(new Set<string>([event.imageUrl, ...rawGallery].map(cleanImageUrl).filter(Boolean))) : [];

  if (loading) return <Waiting className="on-black min-h-screen items-center" />;
  if (error || !event) return <Missing text={error || t('common.error.unexpected')} to="/events" back={t('events.details.back')} />;

  const lang = i18n.language;
  const dTitle = lang === 'mn' ? (event.titleMn || event.title) : lang === 'de' ? (event.titleDe || event.title) : lang === 'tr' ? (event.titleTr || event.titleEn || event.title) : (event.titleEn || event.title);
  const dDesc = lang === 'mn' ? (event.descriptionMn || event.description) : lang === 'de' ? (event.descriptionDe || event.description) : lang === 'tr' ? (event.descriptionTr || event.descriptionEn || event.description) : (event.descriptionEn || event.description);
  const dLocation = lang === 'mn' ? (event.locationMn || event.location) : lang === 'de' ? (event.locationDe || event.location) : lang === 'tr' ? (event.locationTr || event.locationEn || event.location) : (event.locationEn || event.location);
  const dCat = eventCategory(t, lang, event);

  const past = isPastEvent(event);
  const full = isFullEvent(event);
  const facts = [
    { icon: Calendar, text: longDate(event.date, t('common.locale'), { weekday: true }) },
    { icon: Clock, text: event.time || t('events.tba') },
    { icon: MapPin, text: dLocation || t('events.vienna') },
    { icon: Ticket, text: event.price === 0 ? t('pagesMisc.events.free') : `€${(event.price / 100).toFixed(2)}` },
  ];

  return (
    <>
      <SEO title={dTitle} description={plain(dDesc).slice(0, 160)} />
      <DetailTop to="/events" back={t('events.details.back')} picture={allImages.length > 0 && <PhotoSlides photos={allImages} title={plain(dTitle)} auto bw />}>
        <p className="font-semibold">{dCat}</p>
        <h1 className={cn(DETAIL_TITLE, 'mt-2')}>{plain(dTitle)}</h1>
        <ul className="mt-6 border-b border-fg/35 md:mt-8">
          {facts.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3.5 border-t border-fg/35 py-3 text-lg leading-snug">
              <Icon size={22} aria-hidden="true" className="mt-0.5 shrink-0" /> <span className="min-w-0">{text}</span>
            </li>
          ))}
        </ul>
        {event.capacity > 0 && (
          <p className="mt-4 text-fg/80">{t('pagesMisc.events.spotsFilled', { registered: event.registeredCount || 0, capacity: event.capacity })}</p>
        )}
        {past ? (
          <p className="mt-4 text-lg font-bold">{t('pagesMisc.events.completed')}</p>
        ) : (
          <button type="button" onClick={handleRegister} disabled={full} className={cn(BUTTON_MAIN, 'mt-6 max-sm:w-full')}>
            {full ? t('pagesMisc.events.soldOut') : t('events.details.cta')}
          </button>
        )}
      </DetailTop>

      <Part>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,48rem)_minmax(0,1fr)] xl:gap-x-28">
          <div>
            <Paragraphs text={dDesc} />
            {event.whatsIncluded && event.whatsIncluded.length > 0 && (
              <>
                <h2 className="title-3 mt-11 md:mt-16">{t('events.details.included')}</h2>
                <ul className="mt-5 grid gap-x-8 border-b-2 border-fg sm:grid-cols-2 md:mt-8">
                  {event.whatsIncluded.map((item: string) => (
                    <li key={item} className="flex items-start gap-3 border-t-2 border-fg py-3.5">
                      <Check size={21} aria-hidden="true" className="mt-1 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <ShareLinks label={t('pagesMisc.eventDetails.shareEvent')} title={dTitle} url={'https://mongoliancenter.org' + window.location.pathname} />
        </div>
      </Part>

      <MoreEvents id={event.id} />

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
    </>
  );
}
