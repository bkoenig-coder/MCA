import { motion, AnimatePresence } from 'motion/react';
import CloudHeader from '../components/CloudHeader';
import { Calendar, CalendarPlus, MapPin, Clock, ArrowRight, Loader2, Info, X, CheckCircle2 } from 'lucide-react';
import { downloadEventIcs } from '../lib/calendar';
import { useAuth } from '../contexts/AuthContext';
import { db, collection, onSnapshot, query, orderBy, handleFirestoreError, OperationType } from '../firebase';
import { registerForEvent, confirmTicket, isFullEvent, isPastEvent } from '../services/registrations';
import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { UlziiSymbol, MongolianLine, SoyomboSymbol, ArcherSymbol, SectionSeam } from '../components/MongolianDesign';
import { cn, plain } from '@/src/lib/utils';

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
  const categoryOf = (ev: any): string => loc(ev, 'category') || t('events.defaultCategory');
  const categories = Array.from(new Set(events.map(categoryOf)));
  const inCategory = (ev: any) => category === 'all' || categoryOf(ev) === category;
  const upcomingEvents = events.filter((e) => !isPastEvent(e) && inCategory(e));
  const pastEvents = events.filter((e) => isPastEvent(e) && inCategory(e));

  return (
    <div className="pt-[78px] sm:pt-[126px] xl:pt-[152px]">
      {/* Header */}
      <CloudHeader tag={t('events.tag')} title={t('events.title')} italic={t('events.titleItalic')} subtitle={t('events.subtitle')} />

      {/* Events List */}
      <section className="py-16 md:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          {loading ? (
            <div className="flex justify-center py-24 md:py-40">
              <Loader2 className="animate-spin text-brand-gold" size={48} />
            </div>
          ) : (
            <div className="space-y-24 md:space-y-40">
              {/* Upcoming Events */}
              <div>
                <h2 className={cn('text-3xl md:text-5xl font-serif text-brand-ink', categories.length > 1 ? 'mb-6' : 'mb-12')}>{t('pagesMisc.events.upcoming')}</h2>
                {categories.length > 1 && (
                  <div className="flex flex-wrap gap-2 mb-12" role="group" aria-label={t('events.tag')}>
                    {['all', ...categories].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCategory(c)}
                        aria-pressed={category === c}
                        className={cn(
                          'px-4 py-2 rounded-full border text-xs uppercase tracking-[0.14em] font-semibold transition-colors',
                          category === c
                            ? 'bg-brand-ink border-brand-ink text-white'
                            : 'border-brand-ink/20 text-brand-ink/70 hover:border-brand-gold-deep hover:text-brand-ink'
                        )}
                      >
                        {c === 'all' ? t('pagesMisc.events.allCategories') : c}
                      </button>
                    ))}
                  </div>
                )}
                <div className="space-y-8 md:space-y-12">
                  {upcomingEvents.length === 0 ? (
                    <div className="rounded-2xl bg-[#FBF6EA] border border-brand-gold/30 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                      <p className="text-lg text-brand-ink">{t('siteUi.events.none')}</p>
                      <Link to="/contact" className="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-lg bg-brand-indigo text-white font-semibold hover:bg-brand-blue transition-colors shrink-0">
                        {t('siteUi.events.ask')} <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  ) : upcomingEvents.map((event, idx) => {
                    const lang = i18n.language;
                    const dTitle = lang === 'mn' ? (event.titleMn || event.title) : lang === 'de' ? (event.titleDe || event.title) : lang === 'tr' ? (event.titleTr || event.titleEn || event.title) : (event.titleEn || event.title);
                    const dDesc = lang === 'mn' ? (event.descriptionMn || event.description) : lang === 'de' ? (event.descriptionDe || event.description) : lang === 'tr' ? (event.descriptionTr || event.descriptionEn || event.description) : (event.descriptionEn || event.description);
                    const dLocation = lang === 'mn' ? (event.locationMn || event.location) : lang === 'de' ? (event.locationDe || event.location) : lang === 'tr' ? (event.locationTr || event.locationEn || event.location) : (event.locationEn || event.location);
                    const dCat = lang === 'mn' ? (event.categoryMn || event.category) : lang === 'de' ? (event.categoryDe || event.category) : lang === 'tr' ? (event.categoryTr || event.categoryEn || event.category) : (event.categoryEn || event.category);

                    return (
                    <motion.div 
                      key={event.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="group bg-white rounded-2xl md:rounded-2xl overflow-hidden border border-brand-ink/5 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row"
                    >
                      {/* Image Section */}
                      <div className="md:w-[40%] relative overflow-hidden aspect-[16/10] md:aspect-auto md:min-h-[350px]">
                        {event.imageUrl ? <img loading="lazy" decoding="async"
                          src={event.imageUrl}
                          alt={dTitle} 
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        /> : <div aria-hidden="true" className="w-full h-full min-h-[200px] flex items-center justify-center bg-brand-ink"><UlziiSymbol className="w-16 h-16" color="#D4AF37" /></div>}
                        <div className="absolute inset-0 bg-brand-ink/10 group-hover:bg-transparent transition-colors duration-700 pointer-events-none" />
                      </div>
                      
                      {/* Content Section */}
                      <div className="md:w-[60%] p-8 md:p-12 flex flex-col justify-center">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-3">
                            <span className="px-4 py-1.5 bg-white rounded-lg text-xs uppercase tracking-widest font-bold text-brand-gold-deep">
                              {dCat || t('events.defaultCategory')}
                            </span>
                            {event.capacity > 0 && (
                              <span className="px-4 py-1.5 bg-brand-ink/5 rounded-lg text-xs uppercase tracking-widest font-bold text-brand-ink/60">
                                {t('pagesMisc.events.spotsFilled', { registered: event.registeredCount || 0, capacity: event.capacity })}
                              </span>
                            )}
                          </div>
                          <span className="font-serif text-xl text-brand-ink">
                            {event.price === 0 ? t('pagesMisc.events.free') : `€${(event.price / 100).toFixed(2)}`}
                          </span>
                        </div>
                        
                        <h3 className="text-3xl md:text-4xl font-serif text-brand-ink mb-4 group-hover:text-brand-gold transition-colors duration-500">
                          {dTitle}
                        </h3>
                        
                        <p className="text-brand-ink/60 font-normal leading-relaxed mb-8 line-clamp-2">
                          {plain(dDesc)}
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
                          <div className="flex items-center gap-3 text-brand-ink/60">
                            <Calendar size={16} className="text-brand-gold" />
                            <span className="text-xs uppercase tracking-widest font-medium">
                              {new Date(event.date).toLocaleDateString(t('common.locale'), { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-brand-ink/60">
                            <Clock size={16} className="text-brand-gold" />
                            <span className="text-xs uppercase tracking-widest font-medium">
                              {event.time || t('events.tba')}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-brand-ink/60">
                            <MapPin size={16} className="text-brand-gold" />
                            <span className="text-xs uppercase tracking-widest font-medium truncate">
                              {dLocation || t('events.vienna')}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            downloadEventIcs({
                              id: event.id,
                              title: dTitle,
                              description: plain(dDesc),
                              location: dLocation || t('events.vienna'),
                              date: event.date,
                              time: event.time,
                            })
                          }
                          className="mb-8 self-start inline-flex items-center gap-2 py-1 text-xs uppercase tracking-[0.14em] font-semibold text-brand-gold-deep hover:text-brand-ink transition-colors"
                        >
                          <CalendarPlus size={14} /> {t('pagesMisc.events.addToCalendar')}
                        </button>

                        <div className="mt-auto flex flex-col sm:flex-row gap-4">
                          <button
                            onClick={() => handleRegister(event)}
                            disabled={isFullEvent(event)}
                            className="flex-1 bg-brand-ink text-white px-8 py-4 rounded-lg text-xs uppercase tracking-[0.1em] font-medium hover:bg-brand-gold transition-all shadow-xl disabled:opacity-50 flex items-center justify-center gap-3"
                          >
                            {isFullEvent(event) ? (
                              <>{t('pagesMisc.events.soldOut')} <X size={14} /></>
                            ) : (
                              <>{t('events.register')} <ArrowRight size={14} /></>
                            )}
                          </button>
                          <Link 
                            to={`/events/${event.id}`}
                            className="flex-1 border border-brand-ink/20 text-brand-ink px-8 py-4 rounded-lg text-xs uppercase tracking-[0.1em] font-medium hover:border-brand-gold hover:text-brand-gold transition-all text-center flex items-center justify-center gap-3"
                          >
                            {t('events.viewDetails')} <Info size={14} />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Past Events */}
              {pastEvents.length > 0 && (
                <div>
                  <h2 className="text-3xl md:text-5xl font-serif text-brand-ink mb-12">{t('pagesMisc.events.past')}</h2>
                  <div className="space-y-8 md:space-y-12">
                    {pastEvents.map((event, idx) => {
                      const lang = i18n.language;
                      const dTitle = lang === 'mn' ? (event.titleMn || event.title) : lang === 'de' ? (event.titleDe || event.title) : lang === 'tr' ? (event.titleTr || event.titleEn || event.title) : (event.titleEn || event.title);
                      const dDesc = lang === 'mn' ? (event.descriptionMn || event.description) : lang === 'de' ? (event.descriptionDe || event.description) : lang === 'tr' ? (event.descriptionTr || event.descriptionEn || event.description) : (event.descriptionEn || event.description);
                      const dLocation = lang === 'mn' ? (event.locationMn || event.location) : lang === 'de' ? (event.locationDe || event.location) : lang === 'tr' ? (event.locationTr || event.locationEn || event.location) : (event.locationEn || event.location);
                      const dCat = lang === 'mn' ? (event.categoryMn || event.category) : lang === 'de' ? (event.categoryDe || event.category) : lang === 'tr' ? (event.categoryTr || event.categoryEn || event.category) : (event.categoryEn || event.category);

                      return (
                      <motion.div 
                        key={event.id}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: idx * 0.05 }}
                        className="group bg-white rounded-2xl md:rounded-2xl overflow-hidden border border-brand-ink/5 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row opacity-80"
                      >
                        {/* Image Section */}
                        <div className="md:w-[40%] relative overflow-hidden aspect-[16/10] md:aspect-auto md:min-h-[350px] grayscale-[30%]">
                          {event.imageUrl ? <img loading="lazy" decoding="async"
                            src={event.imageUrl}
                            alt={dTitle} 
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          /> : <div aria-hidden="true" className="w-full h-full min-h-[200px] flex items-center justify-center bg-brand-ink"><UlziiSymbol className="w-16 h-16" color="#D4AF37" /></div>}
                          <div className="absolute inset-0 bg-brand-ink/10 group-hover:bg-transparent transition-colors duration-700 pointer-events-none" />
                        </div>
                        
                        {/* Content Section */}
                        <div className="md:w-[60%] p-8 md:p-12 flex flex-col justify-center">
                          <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                              <span className="px-4 py-1.5 bg-white rounded-lg text-xs uppercase tracking-widest font-bold text-brand-gold-deep">
                                {dCat || t('events.defaultCategory')}
                              </span>
                            </div>
                            <span className="font-serif text-xs uppercase tracking-widest font-bold text-brand-ink/65">
                              {t('pagesMisc.events.completed')}
                            </span>
                          </div>
                          
                          <h3 className="text-3xl md:text-4xl font-serif text-brand-ink mb-4 group-hover:text-brand-gold transition-colors duration-500">
                            {dTitle}
                          </h3>
                          
                          <p className="text-brand-ink/60 font-normal leading-relaxed mb-8 line-clamp-2">
                            {plain(dDesc)}
                          </p>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                            <div className="flex items-center gap-3 text-brand-ink/60">
                              <Calendar size={16} className="text-brand-gold border border-brand-gold rounded-full p-0.5" />
                              <span className="text-xs uppercase tracking-widest font-medium">
                                {new Date(event.date).toLocaleDateString(t('common.locale'), { day: 'numeric', month: 'short', year: 'numeric' })}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 text-brand-ink/60">
                              <Clock size={16} className="text-brand-gold border border-brand-gold rounded-full p-0.5" />
                              <span className="text-xs uppercase tracking-widest font-medium">
                                {event.time || t('events.tba')}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 text-brand-ink/60">
                              <MapPin size={16} className="text-brand-gold border border-brand-gold rounded-full p-0.5" />
                              <span className="text-xs uppercase tracking-widest font-medium truncate">
                                {dLocation || t('events.vienna')}
                              </span>
                            </div>
                          </div>
                          
                          <div className="mt-auto flex flex-col sm:flex-row gap-4">
                            <Link 
                              to={`/events/${event.id}`}
                              className="w-full bg-brand-sand/50 text-brand-ink px-8 py-4 rounded-lg text-xs uppercase tracking-[0.1em] font-medium hover:bg-brand-sand transition-all text-center flex items-center justify-center gap-3"
                            >
                              {t('pagesMisc.events.viewPast')} <ArrowRight size={14} />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <SectionSeam />
      {/* Private Events CTA */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <div className="w-16 h-16 md:w-20 md:h-20 border border-brand-gold/30 rounded-full flex items-center justify-center mx-auto mb-8 md:mb-12 text-brand-gold">
            <UlziiSymbol className="w-8 h-8 md:w-10 md:h-10" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-ink mb-8 md:mb-10 tracking-tight">
            {t('events.bespoke.title')} <span className="italic text-brand-gold-rich">{t('events.bespoke.titleItalic')}</span>
          </h2>
          <p className="text-lg md:text-xl text-brand-ink/60 font-normal leading-relaxed mb-10 md:mb-12 max-w-2xl mx-auto">
            {t('events.bespoke.desc')}
          </p>
          <Link to="/contact" className="w-full sm:w-auto inline-block border border-brand-ink/20 text-brand-ink px-8 py-4 rounded-lg text-xs uppercase tracking-[0.1em] font-medium hover:border-brand-gold hover:text-brand-gold transition-all">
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
