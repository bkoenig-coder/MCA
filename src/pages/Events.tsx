import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Calendar, CalendarPlus, Clock, MapPin } from 'lucide-react';
import { downloadEventIcs } from '../lib/calendar';
import { useAuth } from '../contexts/AuthContext';
import { db, collection, onSnapshot, query, orderBy, handleFirestoreError, OperationType } from '../firebase';
import { registerForEvent, confirmTicket, isFullEvent, isPastEvent } from '../services/registrations';
import { eventCategory, inLanguage } from '../lib/categories';
import { cn, plain } from '../lib/utils';
import { longDate } from '../lib/dates';
import EventCard, { DateTile } from '../components/EventCard';
import { KeyLine } from '../components/MongolianDesign';
import PageHeader from '../components/PageHeader';
import { BUTTON_LINE, BUTTON_MAIN, Part, PART, tab, TABS, Waiting, WRAP } from '../components/PageParts';
import Photo from '../components/Photo';
import { PhotoBand, PhotoSplit } from '../components/PhotoBand';
import { CARDS } from '../components/PictureCard';
import RegistrationDialog from '../components/RegistrationDialog';
import SectionHeading from '../components/SectionHeading';

export default function Events() {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [registrationForm, setRegistrationForm] = useState({ name: '', email: '', phone: '', notes: '' });
  const [isRegistering, setIsRegistering] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  // Back from Stripe: the server checks the payment before anything is shown as paid
  const ticket = searchParams.get('ticket');
  useEffect(() => {
    if (!ticket || events.length === 0) return;
    setSearchParams({}, { replace: true });
    confirmTicket(ticket).then((eventId) => {
      const event = events.find((e) => e.id === eventId);
      if (!eventId) {
        toast.error(t('pagesMisc.eventReg.errors.ticket'), { duration: 15000 });
      } else if (event) {
        setSelectedEvent(event);
        setRegistrationSuccess(true);
        setShowRegistrationModal(true);
      } else {
        toast.success(t('pagesMisc.eventReg.complete'));
      }
    });
  }, [ticket, events.length]);

  useEffect(() => {
    const q = query(collection(db, 'events'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        setEvents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } else {
        setEvents([]);
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'events');
      setEvents([]);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleRegister = async (event: any) => {
    setError(null);
    setSelectedEvent(event);
    setRegistrationForm({ ...registrationForm, name: user?.displayName || '', email: user?.email || '' });
    setShowRegistrationModal(true);
  };

  const closeRegistration = () => {
    setShowRegistrationModal(false);
    setRegistrationSuccess(false);
    setError(null);
  };

  const submitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent || isRegistering) return;

    setError(null);
    setIsRegistering(true);
    const problem = await registerForEvent(selectedEvent, registrationForm, user?.uid);
    setIsRegistering(false);
    if (problem) {
      setError(t(`pagesMisc.eventReg.errors.${problem}`));
      return;
    }
    if (selectedEvent.price > 0) return; // on the way to Stripe
    setRegistrationSuccess(true);
    setRegistrationForm({ name: '', email: '', phone: '', notes: '' });
  };

  // Category filter (the labels are the event categories in the visitor's language)
  const [category, setCategory] = useState('all');
  useEffect(() => setCategory('all'), [i18n.language]);
  const categoryOf = (ev: any): string => eventCategory(t, i18n.language, ev);
  const categories = Array.from(new Set(events.map(categoryOf)));
  const inCategory = (ev: any) => category === 'all' || categoryOf(ev) === category;
  const upcomingEvents = events.filter((e) => !isPastEvent(e) && inCategory(e)).sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const pastEvents = events.filter((e) => isPastEvent(e) && inCategory(e)).sort((a, b) => String(b.date).localeCompare(String(a.date)));

  return (
    <>
      <PageHeader photo="naadam-festival" tag={t('events.tag')} title={`${t('events.title')} ${t('events.titleItalic')}`} subtitle={t('events.subtitle')} />

      {loading ? (
        <Waiting className="min-h-[50vh]" />
      ) : (
        <>
          {categories.length > 1 && (
            <div className={cn(WRAP, 'pt-8 md:pt-14')}>
              <div className={TABS} role="group" aria-label={t('events.tag')}>
                {['all', ...categories].map((c) => (
                  <button key={c} type="button" onClick={() => setCategory(c)} aria-pressed={category === c} className={tab(category === c)}>
                    {c === 'all' ? t('pagesMisc.events.allCategories') : c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Upcoming events: each one half picture, half words */}
          {upcomingEvents.length > 0 ? (
            <section className={cn(PART, 'pt-10 md:pt-14')}>
              <div className={WRAP}><SectionHeading title={t('pagesMisc.events.upcoming')} className="mb-7 md:mb-12" /></div>
              <div className="space-y-1">
                {upcomingEvents.map((event) => {
                  const dTitle = plain(inLanguage(event, 'title', i18n.language));
                  const dDesc = plain(inLanguage(event, 'description', i18n.language));
                  const dLocation = inLanguage(event, 'location', i18n.language) || t('events.vienna');
                  const full = isFullEvent(event);
                  return (
                    <article key={event.id} className="on-black grid lg:grid-cols-2">
                      <Link to={`/events/${event.id}`} tabIndex={-1} aria-hidden="true" className="group relative block h-[19rem] overflow-hidden sm:h-[30rem] lg:h-auto lg:min-h-[40rem]">
                        <Photo bw src={event.imageUrl} sizes="(max-width: 639px) 70vw, (max-width: 1023px) 100vw, 50vw" alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                        <DateTile date={event.date} />
                      </Link>

                      <div className="flex min-w-0 flex-col justify-center px-[1.15rem] py-9 sm:px-8 md:py-16 lg:pl-16 lg:pr-[max(3rem,calc(50vw-42rem))]">
                        <p className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 font-semibold">
                          <span>{categoryOf(event)}</span>
                          <span className="font-head text-[1.6rem] leading-none">{event.price === 0 ? t('pagesMisc.events.free') : `€${(event.price / 100).toFixed(2)}`}</span>
                        </p>
                        <h3 className="long-words mt-2 text-[2rem] leading-[1.18] md:text-[2.8rem]">
                          <Link to={`/events/${event.id}`} className="underline-offset-[6px] hover:underline">{dTitle}</Link>
                        </h3>
                        <p className="mt-3 line-clamp-3 text-pretty text-fg/85 md:mt-4">{dDesc}</p>

                        <ul className="mt-5 space-y-2">
                          <li className="flex items-start gap-3"><Calendar size={20} aria-hidden="true" className="mt-1 shrink-0" /> {longDate(event.date, t('common.locale'), { weekday: true })}</li>
                          <li className="flex items-start gap-3"><Clock size={20} aria-hidden="true" className="mt-1 shrink-0" /> {event.time || t('events.tba')}</li>
                          <li className="flex items-start gap-3"><MapPin size={20} aria-hidden="true" className="mt-1 shrink-0" /> {dLocation}</li>
                        </ul>
                        {event.capacity > 0 && (
                          <p className="mt-3 text-fg/80">{t('pagesMisc.events.spotsFilled', { registered: event.registeredCount || 0, capacity: event.capacity })}</p>
                        )}

                        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                          <button type="button" onClick={() => handleRegister(event)} disabled={full} className={BUTTON_MAIN}>
                            {full ? t('pagesMisc.events.soldOut') : t('events.register')}
                          </button>
                          <Link to={`/events/${event.id}`} className={BUTTON_LINE}>{t('events.viewDetails')}</Link>
                          <button
                            type="button"
                            onClick={() => downloadEventIcs({ id: event.id, title: dTitle, description: dDesc, location: dLocation, date: event.date, time: event.time })}
                            className="inline-flex min-h-12 items-center justify-center gap-2.5 px-2 font-semibold underline-offset-4 hover:underline"
                          >
                            <CalendarPlus size={20} aria-hidden="true" /> {t('pagesMisc.events.addToCalendar')}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ) : (
            <PhotoSplit photo="limbe" focus="50% 22%" className="mt-8 md:mt-14" black right>
              <SectionHeading title={t('pagesMisc.events.upcoming')} intro={t('siteUi.events.none')} />
              <Link to="/contact" className={cn(BUTTON_MAIN, 'mt-7 self-start')}>{t('siteUi.events.ask')}</Link>
            </PhotoSplit>
          )}

          {/* Past events */}
          {pastEvents.length > 0 && (
            <Part className={upcomingEvents.length > 0 ? 'pt-0 md:pt-0' : undefined}>
              <SectionHeading title={t('pagesMisc.events.past')} className="mb-7 md:mb-12" />
              <div className={CARDS}>{pastEvents.map((event) => <EventCard key={event.id} event={event} />)}</div>
            </Part>
          )}
        </>
      )}

      {/* Events for companies, schools and families */}
      <KeyLine />
      <PhotoBand photo="mongolian-ger" focus="50% 60%" title={`${t('events.bespoke.title')} ${t('events.bespoke.titleItalic')}`} text={t('events.bespoke.desc')}>
        <Link to="/contact" className={BUTTON_MAIN}>{t('events.bespoke.cta')}</Link>
      </PhotoBand>

      <RegistrationDialog
        event={showRegistrationModal ? selectedEvent : null}
        title={selectedEvent ? plain(inLanguage(selectedEvent, 'title', i18n.language)) : ''}
        form={registrationForm}
        setForm={setRegistrationForm}
        error={error}
        busy={isRegistering}
        success={registrationSuccess}
        onSubmit={submitRegistration}
        onClose={closeRegistration}
      />
    </>
  );
}
