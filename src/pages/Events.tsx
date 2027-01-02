import { motion } from 'motion/react';
import PageHeader from '../components/PageHeader';
import { Calendar, CalendarPlus, MapPin, Clock, ArrowRight, Loader2 } from 'lucide-react';
import { downloadEventIcs } from '../lib/calendar';
import { useAuth } from '../contexts/AuthContext';
import { db, collection, onSnapshot, query, orderBy, handleFirestoreError, OperationType } from '../firebase';
import { registerForEvent, confirmTicket, isFullEvent, isPastEvent } from '../services/registrations';
import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import EventCard, { DateTile } from '../components/EventCard';
import Photo from '../components/Photo';
import { BUTTON_BLUE, BUTTON_GOLD, PAGE_TOP, PHONE_LIST, PILLS } from '../components/PageParts';
import RegistrationDialog from '../components/RegistrationDialog';
import SectionHeading from '../components/heritage/SectionHeading';
import { eventCategory, inLanguage } from '../lib/categories';
import { cn, plain } from '@/src/lib/utils';
import { longDate } from '../lib/dates';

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

  // Localized field for user/admin-generated content (Turkish falls back to English)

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
    <div className={PAGE_TOP}>
      {/* Header */}
      <PageHeader photo="herders" tag={t('events.tag')} title={t('events.title')} italic={t('events.titleItalic')} subtitle={t('events.subtitle')} />

      {/* Events List */}
      <section className="bg-white py-8 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-24 md:py-40">
              <Loader2 className="animate-spin text-brand-gold" size={48} />
            </div>
          ) : (
            <div className="space-y-12 md:space-y-20">
              {/* Upcoming Events */}
              <div>
                {categories.length > 1 && (
                  <div className={`${PILLS} mb-8 md:mb-10`} role="group" aria-label={t('events.tag')}>
                    {['all', ...categories].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCategory(c)}
                        aria-pressed={category === c}
                        className={cn(
                          'min-h-11 shrink-0 whitespace-nowrap rounded-full border px-5 text-[15px] font-semibold transition-colors',
                          category === c
                            ? 'bg-brand-ink border-brand-ink text-white'
                            : 'border-brand-ink/20 text-brand-ink/80 hover:border-brand-blue hover:text-brand-blue'
                        )}
                      >
                        {c === 'all' ? t('pagesMisc.events.allCategories') : c}
                      </button>
                    ))}
                  </div>
                )}
                <SectionHeading title={t('pagesMisc.events.upcoming')} className="mb-5 md:mb-10" />
                <div className="space-y-6 md:space-y-8">
                  {upcomingEvents.length === 0 ? (
                    <div className="flex flex-col justify-between gap-5 rounded-2xl border border-brand-gold/40 bg-[#FBF6EA] p-5 sm:flex-row sm:items-center md:p-8">
                      <p className="text-lg text-brand-ink">{t('siteUi.events.none')}</p>
                      <Link to="/contact" className={`${BUTTON_BLUE} shrink-0`}>
                        {t('siteUi.events.ask')} <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  ) : upcomingEvents.map((event) => {
                    const dTitle = plain(inLanguage(event, 'title', i18n.language));
                    const dDesc = plain(inLanguage(event, 'description', i18n.language));
                    const dLocation = inLanguage(event, 'location', i18n.language) || t('events.vienna');
                    return (
                      <motion.article
                        key={event.id}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                        className="group grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-[2fr_3fr]"
                      >
                        <Link to={`/events/${event.id}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[340px]">
                          <Photo src={event.imageUrl} sizes="(max-width: 639px) 60vw, (max-width: 1023px) 100vw, 640px" alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          <DateTile date={event.date} />
                        </Link>

                        <div className="flex flex-col p-5 md:p-10">
                          <p className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
                            <span className="text-[15px] font-semibold text-brand-gold-deep">{categoryOf(event)}</span>
                            <span className="font-serif text-xl text-brand-ink">{event.price === 0 ? t('pagesMisc.events.free') : `€${(event.price / 100).toFixed(2)}`}</span>
                          </p>
                          <h3 className="mt-1.5 text-[1.7rem] leading-[1.15] text-brand-ink md:mt-2 md:text-4xl">
                            <Link to={`/events/${event.id}`} className="hover:text-brand-blue transition-colors">{dTitle}</Link>
                          </h3>
                          <p className="mt-3 line-clamp-3 leading-relaxed text-slate-700 md:mt-4">{dDesc}</p>

                          <ul className="mt-5 space-y-2 text-brand-ink/85">
                            <li className="flex items-start gap-3">
                              <Calendar size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold-deep" />
                              {longDate(event.date, t('common.locale'), { weekday: true })}
                            </li>
                            <li className="flex items-start gap-3">
                              <Clock size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold-deep" /> {event.time || t('events.tba')}
                            </li>
                            <li className="flex items-start gap-3">
                              <MapPin size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold-deep" /> {dLocation}
                            </li>
                          </ul>
                          {event.capacity > 0 && (
                            <p className="mt-3 text-base text-slate-600">{t('pagesMisc.events.spotsFilled', { registered: event.registeredCount || 0, capacity: event.capacity })}</p>
                          )}

                          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3 md:mt-7">
                            <button
                              type="button"
                              onClick={() => handleRegister(event)}
                              disabled={isFullEvent(event)}
                              className={`${BUTTON_GOLD} disabled:opacity-50`}
                            >
                              {isFullEvent(event) ? t('pagesMisc.events.soldOut') : <>{t('events.register')} <ArrowRight size={16} aria-hidden="true" /></>}
                            </button>
                            <Link to={`/events/${event.id}`} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-brand-ink/30 px-3 text-center font-semibold leading-tight text-brand-ink transition-colors hover:border-brand-blue hover:text-brand-blue sm:px-7">
                              {t('events.viewDetails')}
                            </Link>
                            <button
                              type="button"
                              onClick={() => downloadEventIcs({ id: event.id, title: dTitle, description: dDesc, location: dLocation, date: event.date, time: event.time })}
                              className="inline-flex min-h-12 items-center justify-center gap-2 px-3 font-semibold leading-tight text-brand-blue transition-colors hover:text-brand-ink"
                            >
                              <CalendarPlus size={17} aria-hidden="true" /> {t('pagesMisc.events.addToCalendar')}
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              </div>

              {/* Past Events */}
              {pastEvents.length > 0 && (
                <div>
                  <SectionHeading title={t('pagesMisc.events.past')} className="mb-5 md:mb-10" />
                  <div className={`${PHONE_LIST} sm:grid-cols-2 sm:gap-6 lg:grid-cols-3`}>
                    {pastEvents.map((event) => <EventCard key={event.id} event={event} row />)}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Events for companies, schools and families */}
      <section className="bg-[#FBF6EA] py-12 md:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 sm:text-center lg:px-8">
          <SectionHeading
            title={`${t('events.bespoke.title')} ${t('events.bespoke.titleItalic')}`}
            intro={t('events.bespoke.desc')}
            className="sm:mx-auto"
          />
          <Link to="/contact" className={`${BUTTON_BLUE} mt-7 w-full sm:w-auto`}>{t('events.bespoke.cta')}</Link>
        </div>
      </section>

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
    </div>
  );
}
