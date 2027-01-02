import { motion, AnimatePresence } from 'motion/react';
import PageHeader from '../components/PageHeader';
import { Calendar, CalendarPlus, MapPin, Clock, ArrowRight, Loader2, X, CheckCircle2 } from 'lucide-react';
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
import { PAGE_TOP } from '../components/PageParts';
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
  const loc = (ev: any, field: string) => {
    const lang = i18n.language;
    return lang === 'mn' ? (ev[`${field}Mn`] || ev[field]) : lang === 'de' ? (ev[`${field}De`] || ev[field]) : lang === 'tr' ? (ev[`${field}Tr`] || ev[`${field}En`] || ev[field]) : (ev[`${field}En`] || ev[field]);
  };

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
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-24 md:py-40">
              <Loader2 className="animate-spin text-brand-gold" size={48} />
            </div>
          ) : (
            <div className="space-y-16 md:space-y-20">
              {/* Upcoming Events */}
              <div>
                {categories.length > 1 && (
                  <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label={t('events.tag')}>
                    {['all', ...categories].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCategory(c)}
                        aria-pressed={category === c}
                        className={cn(
                          'min-h-11 px-5 rounded-full border text-sm font-semibold transition-colors',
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
                <h2 className="mb-8 text-3xl md:text-4xl font-serif text-brand-ink">{t('pagesMisc.events.upcoming')}</h2>
                <div className="space-y-8">
                  {upcomingEvents.length === 0 ? (
                    <div className="rounded-2xl bg-[#FBF6EA] border border-brand-gold/30 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                      <p className="text-lg text-brand-ink">{t('siteUi.events.none')}</p>
                      <Link to="/contact" className="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-lg bg-brand-indigo text-white font-semibold hover:bg-brand-blue transition-colors shrink-0">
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
                          <Photo src={event.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          <DateTile date={event.date} />
                        </Link>

                        <div className="flex flex-col p-6 md:p-10">
                          <p className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
                            <span className="text-sm font-semibold text-brand-gold-deep">{categoryOf(event)}</span>
                            <span className="font-serif text-xl text-brand-ink">{event.price === 0 ? t('pagesMisc.events.free') : `€${(event.price / 100).toFixed(2)}`}</span>
                          </p>
                          <h3 className="mt-2 text-2xl md:text-4xl font-serif leading-tight text-brand-ink">
                            <Link to={`/events/${event.id}`} className="hover:text-brand-blue transition-colors">{dTitle}</Link>
                          </h3>
                          <p className="mt-4 text-slate-600 leading-relaxed line-clamp-3">{dDesc}</p>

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
                            <p className="mt-3 text-sm text-slate-600">{t('pagesMisc.events.spotsFilled', { registered: event.registeredCount || 0, capacity: event.capacity })}</p>
                          )}

                          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <button
                              type="button"
                              onClick={() => handleRegister(event)}
                              disabled={isFullEvent(event)}
                              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-ink px-7 font-semibold text-white hover:bg-brand-blue transition-colors disabled:opacity-50"
                            >
                              {isFullEvent(event) ? t('pagesMisc.events.soldOut') : <>{t('events.register')} <ArrowRight size={16} aria-hidden="true" /></>}
                            </button>
                            <Link to={`/events/${event.id}`} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-brand-ink/25 px-7 font-semibold text-brand-ink hover:border-brand-blue hover:text-brand-blue transition-colors">
                              {t('events.viewDetails')}
                            </Link>
                            <button
                              type="button"
                              onClick={() => downloadEventIcs({ id: event.id, title: dTitle, description: dDesc, location: dLocation, date: event.date, time: event.time })}
                              className="inline-flex min-h-12 items-center justify-center gap-2 px-3 font-semibold text-brand-gold-deep hover:text-brand-ink transition-colors"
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
                  <h2 className="mb-8 text-3xl md:text-4xl font-serif text-brand-ink">{t('pagesMisc.events.past')}</h2>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {pastEvents.map((event) => <EventCard key={event.id} event={event} />)}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Private Events CTA */}
      <section className="bg-[#F4F8FD] py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif leading-tight text-brand-ink text-balance">
            {t('events.bespoke.title')} {t('events.bespoke.titleItalic')}
          </h2>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">{t('events.bespoke.desc')}</p>
          <Link to="/contact" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-ink px-8 font-semibold text-white hover:bg-brand-blue transition-colors">
            {t('events.bespoke.cta')}
          </Link>
        </div>
      </section>

      {/* Free Event Registration Modal */}
      <AnimatePresence>
        {showRegistrationModal && selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeRegistration}
              className="absolute inset-0 bg-brand-ink/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl p-8 md:p-12 w-full max-w-lg relative z-10 shadow-lg"
            >
              <button 
                onClick={closeRegistration}
                aria-label={t('pagesMisc.eventReg.close')}
                className="absolute top-8 right-8 text-brand-ink/65 hover:text-brand-ink transition-colors"
              >
                <X size={24} />
              </button>

              {registrationSuccess ? (
                <div className="text-center py-8">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                    className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500"
                  >
                    <CheckCircle2 size={48} />
                  </motion.div>
                  <h3 className="text-3xl font-serif text-brand-ink mb-4">{t('pagesMisc.eventReg.complete')}</h3>
                  <p className="text-brand-ink/60">{t('pagesMisc.eventReg.lookForward', { title: loc(selectedEvent, 'title') })}</p>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <span className="inline-block px-3 py-1 bg-brand-gold/10 text-brand-gold-deep rounded-lg text-xs uppercase tracking-widest font-bold mb-4">
                      {selectedEvent.price === 0 ? t('pagesMisc.eventReg.tagFree') : t('pagesMisc.eventReg.tag')}
                    </span>
                    <h3 className="text-3xl font-serif text-brand-ink mb-2">{loc(selectedEvent, 'title')}</h3>
                    <p className="text-brand-ink/60 text-sm">{t('pagesMisc.eventReg.intro')}</p>
                  </div>

                  <form onSubmit={submitRegistration} className="space-y-5">
                    <div>
                      <label htmlFor="reg-name" className="text-xs font-bold uppercase tracking-widest text-brand-ink/60 mb-2 block">{t('pagesMisc.eventReg.fullName')}</label>
                      <input 
                        required
                        type="text"
                        id="reg-name"
                        value={registrationForm.name}
                        onChange={e => setRegistrationForm({...registrationForm, name: e.target.value})}
                        className="w-full bg-white border border-slate-300 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-email" className="text-xs font-bold uppercase tracking-widest text-brand-ink/60 mb-2 block">{t('pagesMisc.eventReg.email')}</label>
                      <input 
                        required
                        type="email"
                        id="reg-email"
                        value={registrationForm.email}
                        onChange={e => setRegistrationForm({...registrationForm, email: e.target.value})}
                        className="w-full bg-white border border-slate-300 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-phone" className="text-xs font-bold uppercase tracking-widest text-brand-ink/60 mb-2 block">{t('pagesMisc.eventReg.phone')}</label>
                      <input 
                        type="tel"
                        id="reg-phone"
                        value={registrationForm.phone}
                        onChange={e => setRegistrationForm({...registrationForm, phone: e.target.value})}
                        className="w-full bg-white border border-slate-300 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-notes" className="text-xs font-bold uppercase tracking-widest text-brand-ink/60 mb-2 block">{t('pagesMisc.eventReg.notes')}</label>
                      <textarea 
                        id="reg-notes"
                        value={registrationForm.notes}
                        onChange={e => setRegistrationForm({...registrationForm, notes: e.target.value})}
                        rows={3}
                        className="w-full bg-white border border-slate-300 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all resize-none"
                      />
                    </div>
                    
                    {error && <p role="alert" className="text-sm text-red-600 font-medium">{error}</p>}

                    <button 
                      type="submit"
                      disabled={isRegistering}
                      className="w-full bg-brand-ink text-white px-8 py-4 rounded-lg text-xs uppercase tracking-[0.1em] font-medium hover:bg-brand-gold transition-all disabled:opacity-50 shadow-xl flex items-center justify-center gap-3 mt-4"
                    >
                      {isRegistering ? <Loader2 className="animate-spin" size={18} /> : t('pagesMisc.eventReg.submit')}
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
