import { motion, AnimatePresence } from 'motion/react';
import PageHeader from '../components/PageHeader';
import { Loader2, X, CheckCircle2 } from 'lucide-react';
import { downloadEventIcs } from '../lib/calendar';
import { useAuth } from '../contexts/AuthContext';
import { db, collection, onSnapshot, query, orderBy, handleFirestoreError, OperationType } from '../firebase';
import { registerForEvent, confirmTicket, isFullEvent, isPastEvent } from '../services/registrations';
import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import EventRow from '../components/EventRow';
import Photo from '../components/Photo';
import { BUTTON, PAGE_TOP, TEXT_LINK } from '../components/PageParts';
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
      <PageHeader title={t('nav.events')} subtitle={t('siteUi.plain.events')} />

      {/* Events List */}
      <section className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-24 md:py-40">
              <Loader2 className="animate-spin text-brand-gold" size={48} />
            </div>
          ) : (
            <div className="space-y-14 md:space-y-20">
              {/* Upcoming Events */}
              <div>
                {categories.length > 1 && (
                  <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label={t('events.category')}>
                    {['all', ...categories].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCategory(c)}
                        aria-pressed={category === c}
                        className={cn(
                          'min-h-11 px-5 rounded border text-sm font-semibold transition-colors',
                          category === c
                            ? 'bg-brand-blue border-brand-blue text-white'
                            : 'border-slate-400 text-brand-ink hover:border-brand-blue hover:text-brand-blue'
                        )}
                      >
                        {c === 'all' ? t('pagesMisc.events.allCategories') : c}
                      </button>
                    ))}
                  </div>
                )}
                <h2 className="mb-6 text-2xl md:text-3xl">{t('pagesMisc.events.upcoming')}</h2>
                <div className="space-y-12">
                  {upcomingEvents.length === 0 ? (
                    <p className="max-w-3xl text-lg leading-relaxed text-slate-800">
                      {t('siteUi.events.none')} <Link to="/contact" className={TEXT_LINK}>{t('siteUi.events.ask')}</Link>
                    </p>
                  ) : upcomingEvents.map((event) => {
                    const dTitle = plain(inLanguage(event, 'title', i18n.language));
                    const dDesc = plain(inLanguage(event, 'description', i18n.language));
                    const dLocation = inLanguage(event, 'location', i18n.language) || t('events.vienna');
                    return (
                      <article key={event.id} className="grid gap-x-10 gap-y-5 border-t-2 border-brand-ink pt-6 md:grid-cols-12">
                        <Link to={`/events/${event.id}`} tabIndex={-1} aria-hidden="true" className="block aspect-[3/2] overflow-hidden self-start md:col-span-5">
                          <Photo src={event.imageUrl} alt="" className="h-full w-full object-cover" />
                        </Link>
                        <div className="md:col-span-7">
                          <p className="text-lg font-semibold text-brand-blue">
                            {[longDate(event.date, t('common.locale'), { weekday: true }), event.time].filter(Boolean).join(', ')}
                          </p>
                          <h3 className="mt-1.5 text-2xl md:text-3xl">
                            <Link to={`/events/${event.id}`} className="hover:text-brand-blue">{dTitle}</Link>
                          </h3>
                          <p className="mt-2 text-lg text-slate-800">
                            {dLocation}. {event.price === 0 ? t('pagesMisc.events.free') : `€${(event.price / 100).toFixed(2)}`}
                            {event.capacity > 0 && `. ${t('pagesMisc.events.spotsFilled', { registered: event.registeredCount || 0, capacity: event.capacity })}`}
                          </p>
                          <p className="mt-3 leading-relaxed text-slate-700 line-clamp-3">{dDesc}</p>
                          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <button type="button" onClick={() => handleRegister(event)} disabled={isFullEvent(event)} className={`${BUTTON} disabled:opacity-60`}>
                              {isFullEvent(event) ? t('pagesMisc.events.soldOut') : t('events.register')}
                            </button>
                            <Link to={`/events/${event.id}`} className={`inline-flex min-h-11 items-center ${TEXT_LINK}`}>{t('events.viewDetails')}</Link>
                            <button
                              type="button"
                              onClick={() => downloadEventIcs({ id: event.id, title: dTitle, description: dDesc, location: dLocation, date: event.date, time: event.time })}
                              className={`min-h-11 ${TEXT_LINK}`}
                            >
                              {t('pagesMisc.events.addToCalendar')}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Past Events */}
              {pastEvents.length > 0 && (
                <div>
                  <h2 className="mb-6 text-2xl md:text-3xl">{t('pagesMisc.events.past')}</h2>
                  <ul className="border-t border-slate-300">
                    {pastEvents.map((event) => <EventRow key={event.id} event={event} />)}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="bg-brand-mist py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-3 px-6 lg:grid-cols-12 lg:px-8">
          <h2 className="text-2xl lg:col-span-5">{t('events.bespoke.title')} {t('events.bespoke.titleItalic')}</h2>
          <p className="text-lg leading-relaxed text-slate-800 lg:col-span-7">
            {t('events.bespoke.desc')} <Link to="/contact" className={TEXT_LINK}>{t('events.bespoke.cta')}</Link>
          </p>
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
              className="absolute inset-0 bg-brand-ink/80"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl p-8 md:p-12 w-full max-w-lg relative z-10"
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
                  <h3 className="text-2xl text-brand-ink mb-4">{t('pagesMisc.eventReg.complete')}</h3>
                  <p className="text-brand-ink/60">{t('pagesMisc.eventReg.lookForward', { title: loc(selectedEvent, 'title') })}</p>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <span className="inline-block px-3 py-1 bg-brand-gold/10 text-slate-600 rounded-lg text-sm font-semibold mb-4">
                      {selectedEvent.price === 0 ? t('pagesMisc.eventReg.tagFree') : t('pagesMisc.eventReg.tag')}
                    </span>
                    <h3 className="text-2xl text-brand-ink mb-2">{loc(selectedEvent, 'title')}</h3>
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
                        className="w-full bg-white border border-slate-300 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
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
                        className="w-full bg-white border border-slate-300 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-phone" className="text-sm font-semibold text-brand-ink/60 mb-2 block">{t('pagesMisc.eventReg.phone')}</label>
                      <input 
                        type="tel"
                        id="reg-phone"
                        value={registrationForm.phone}
                        onChange={e => setRegistrationForm({...registrationForm, phone: e.target.value})}
                        className="w-full bg-white border border-slate-300 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-notes" className="text-sm font-semibold text-brand-ink/60 mb-2 block">{t('pagesMisc.eventReg.notes')}</label>
                      <textarea 
                        id="reg-notes"
                        value={registrationForm.notes}
                        onChange={e => setRegistrationForm({...registrationForm, notes: e.target.value})}
                        rows={3}
                        className="w-full bg-white border border-slate-300 rounded-xl px-5 py-3.5 text-sm focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 resize-none"
                      />
                    </div>
                    
                    {error && <p role="alert" className="text-sm text-red-600 font-medium">{error}</p>}

                    <button 
                      type="submit"
                      disabled={isRegistering}
                      className="w-full bg-brand-ink text-white px-8 py-4 rounded-lg text-sm font-medium hover:bg-brand-gold disabled:opacity-50 flex items-center justify-center gap-3 mt-4"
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
