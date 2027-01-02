import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { db, collection, onSnapshot, query, orderBy, limit, handleFirestoreError, OperationType } from '../firebase';
import { plain } from '../lib/utils';
import { inLanguage } from '../lib/categories';
import { longDate } from '../lib/dates';
import { MeanderBand } from '../components/MongolianDesign';
import { Cloud, CloudRow } from '../components/Clouds';
import { WovenFrame } from '../components/WovenFrame';
import { BUTTON_BLUE, BUTTON_GOLD, BUTTON_OUTLINE, MoreLink, PAGE_TOP, SwipeRow } from '../components/PageParts';
import SectionHeading from '../components/heritage/SectionHeading';
import HeroVideo from '../components/HeroVideo';
import HeroScroll, { useHeroScrollSize } from '../components/HeroScroll';
import EventCard from '../components/EventCard';
import Photo from '../components/Photo';
import TourBox from '../components/TourBox';
import deutschotekLogo from '../assets/media/deutschoteklogo.jpg';
import euActiveLogo from '../assets/media/euactivelogo.png';
import amoxLogo from '../assets/media/amoxlogo.png';
import delgerLogo from '../assets/media/delgerlogo.png';

const TRADITIONS = [
  { key: 'naadam', src: '/media/heritage/traditions/naadam-festival.jpg', focus: '80% 55%', span: 'col-span-2 md:col-span-4' },
  { key: 'eagles', src: '/media/heritage/traditions/falconry.jpg', focus: '45% 50%', span: 'md:col-span-2' },
  { key: 'khoomei', src: '/media/heritage/traditions/khoomei-throat-singing.jpg', focus: '50% 15%', span: 'md:col-span-2' },
  { key: 'ger', src: '/media/heritage/traditions/mongolian-ger.jpg', focus: '50% 60%', span: 'col-span-2 md:col-span-4' },
];

const WORK = [
  { key: 'people', src: '/media/heritage/traditions/shagai-shooting.jpg', focus: '50% 40%', to: '/events' },
  { key: 'culture', src: '/media/heritage/traditions/bichig-script.jpg', focus: '60% 60%', to: '/events' },
  { key: 'help', src: '/media/headers/herders.webp', focus: '50% 50%', to: '/impact' },
];

const MEMBERSHIPS = ['professional', 'student', 'institutional'];

const PARTNERS: { name: string; src: string; url: string; mark?: string }[] = [
  { name: 'Embassy of Mongolia in Vienna', src: '/embassy logo.png', url: 'https://vienna.embassy.mn/' },
  { name: 'Deutschothek Sprachschule', src: deutschotekLogo, url: 'https://deutschothek.com/' },
  { name: 'Verein für aktiv Leben und Bildung', src: euActiveLogo, url: 'https://www.euactive.org/' },
  { name: 'Verein der mongolischen StudentInnen in Österreich', src: amoxLogo, url: 'https://www.facebook.com/MongolianStudentAssociationInAustria' },
  { name: 'Gmax Mongolischer Kinder-und Jugendverein', src: '/gmax logo.jpg', url: 'https://www.facebook.com/gmax.gmax.9406' },
  { name: 'Delger Mongolian Placement', src: delgerLogo, url: 'https://www.delger-placement.at/' },
  { name: 'ISCA – International Sport and Culture Association', src: '/media/isca-logo.svg', mark: 'ISCA', url: 'https://www.isca.org/' },
];

/** Place of each picture in the gallery, by how many there are: one large picture, the others fill up the space beside it. */
const BIG = 'col-span-2 lg:row-span-2 h-64 sm:h-96 lg:h-auto';
const WIDE = 'col-span-2 h-52 sm:h-72 lg:h-[19rem]';
const SMALL = 'h-44 sm:h-64 lg:h-[19rem]';
const GALLERY_SPANS: Record<number, string[]> = {
  1: ['col-span-2 lg:col-span-4 h-72 sm:h-96 lg:h-[30rem]'],
  2: [WIDE, WIDE],
  3: [BIG, WIDE, WIDE],
  4: [BIG, SMALL, SMALL, WIDE],
  5: [BIG, SMALL, SMALL, SMALL, SMALL],
};

function FullTourLink({ className }: { className: string }) {
  const { t } = useTranslation();
  return (
    <Link to="/diorama" className={`inline-flex min-h-11 shrink-0 items-center gap-2 self-start text-[17px] font-semibold text-brand-blue transition-colors hover:text-brand-ink md:self-auto ${className}`}>
      <Maximize2 size={17} aria-hidden="true" /> {t('siteUi.home.tour3d.full')}
    </Link>
  );
}

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [events, setEvents] = useState<any[]>([]);
  const [showingPastEvents, setShowingPastEvents] = useState(false);
  const [news, setNews] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollSize = useHeroScrollSize();
  const lead1 = t('siteUi.home.lead');
  const firstStop = lead1.indexOf('. ') + 1; // phones show the first sentence only

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    // Upcoming events (soonest first). If there are none, fall back to the most recent past events.
    const q = query(collection(db, 'events'), orderBy('date', 'desc'), limit(50));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const all = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as any[];
      const upcoming = all.filter(e => e.date >= today).sort((x, y) => (x.date > y.date ? 1 : -1));
      if (upcoming.length > 0) {
        setEvents(upcoming.slice(0, 3));
        setShowingPastEvents(false);
      } else {
        setEvents(all.slice(0, 3)); // already newest-first
        setShowingPastEvents(all.length > 0);
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'events');
      setEvents([]);
      setLoading(false);
    });

    const qNews = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(4));
    const unsubNews = onSnapshot(qNews, (snapshot) => {
      if (!snapshot.empty) {
        setNews(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } else {
        setNews([]);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'posts');
      setNews([]);
    });

    const qGallery = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'), limit(5));
    const unsubGallery = onSnapshot(qGallery, (snapshot) => {
      if (!snapshot.empty) {
        setGallery(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } else {
        setGallery([]);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'gallery');
      setGallery([]);
    });

    return () => { unsubscribe(); unsubNews(); unsubGallery(); };
  }, []);

  const [lead, ...moreNews] = news;
  const storyPath = (post: any) => `/news/${post.slug || post.id}`;
  // some stories open with their own title: then the lines below the title would only say it twice
  const repeats = !!lead && plain(inLanguage(lead, 'content', lang)).slice(0, 30) === plain(inLanguage(lead, 'title', lang)).slice(0, 30);

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      {/* Opening: the caravan video, the gilded script panel, and clouds along the woven border */}
      <section className="relative overflow-hidden bg-brand-indigo text-white">
        {/* Phones: the film fills the upper part and the words stand below it. Larger screens: the film lies behind everything. */}
        <div className="absolute inset-x-0 top-0 h-[clamp(19.5rem,54svh,27rem)] md:bottom-0 md:h-auto">
          <HeroVideo />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent via-[#082B61]/20 via-55% to-brand-indigo md:bg-gradient-to-r md:from-[#082B61]/85 md:via-[#082B61]/50 md:via-45% md:to-transparent md:to-80%" />
        </div>
        <Cloud shape="puff" pace={17} className="bottom-4 left-[19%] hidden w-64 md:block" />
        <Cloud shape="bank" pace={23} className="-bottom-2 -left-24 w-60 md:-left-16 md:w-[27rem]" />
        <Cloud shape="sun" pace={14} flip className="-bottom-1 right-[29%] hidden w-48 lg:block" />
        <Cloud shape="drift" pace={19} className="bottom-5 right-[13%] hidden w-72 md:block" />
        <Cloud shape="bank" pace={21} flip className="-bottom-2 -right-20 w-52 md:-right-20 md:w-[26rem]" />
        {scrollSize === 'mini' && (
          <div className="absolute -top-2 right-5 z-10">
            <HeroScroll size="mini" />
          </div>
        )}

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-82px)] max-w-7xl flex-col justify-end px-5 pb-[6.5rem] pt-[clamp(11.5rem,31svh,17rem)] sm:px-6 md:grid md:min-h-0 md:items-center md:gap-12 md:pb-48 md:pt-16 lg:min-h-[calc(100svh-184px)] lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8 lg:pb-40 xl:grid-cols-[minmax(0,1fr)_350px] xl:gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <h1 className="text-[clamp(2.2rem,10.9vw,3rem)] max-sm:[&:lang(de)]:text-[clamp(1.8rem,9.5vw,3rem)] font-semibold leading-[1.02] text-white [text-shadow:0_2px_18px_rgba(4,20,48,0.55)] sm:text-6xl xl:text-7xl">
              <span className="block text-balance">{t('hero.title')}</span> <span className="block text-balance text-brand-gold">{t('hero.titleItalic')}</span>
            </h1>
            <div className="mt-4 flow-root md:mt-6">
              {scrollSize === 'compact' && (
                <div className="float-right mb-2 ml-10 mt-1">
                  <HeroScroll size="compact" />
                </div>
              )}
              <p className="text-pretty text-[17px] leading-relaxed text-white [text-shadow:0_1px_10px_rgba(4,20,48,0.7)] md:max-w-2xl md:text-xl md:leading-relaxed">
                {lead1.slice(0, firstStop)}<span className="hidden md:inline">{lead1.slice(firstStop)}</span>
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4 md:mt-8">
              <Link to="/events" className={`${BUTTON_GOLD} max-sm:px-3 max-sm:text-base max-sm:leading-tight`}>{t('hero.ctaEvents')}</Link>
              <Link to="/membership" className={`${BUTTON_OUTLINE} max-sm:px-3 max-sm:text-base max-sm:leading-tight`}>{t('homeMembership.btnApply')}</Link>
              <a href="#tour" className="hidden min-h-11 items-center justify-center gap-2 px-2 text-[17px] font-semibold text-white underline decoration-brand-gold decoration-2 underline-offset-[6px] hover:text-brand-gold sm:inline-flex">
                {t('siteUi.home.tour')} <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
          {scrollSize === 'desktop' && <HeroScroll />}
        </div>
      </section>
      <MeanderBand className="relative z-10" />

      {/* The 3D tour: a still picture first, the heavy 3D part loads once the visitor scrolls to it */}
      <section id="tour" className="relative scroll-mt-28 overflow-hidden bg-white pb-6 pt-12 sm:pb-20 md:pb-28 md:pt-20">
        <div className="mx-auto mb-7 flex max-w-7xl flex-col justify-between gap-4 px-5 sm:mb-10 sm:px-6 md:mb-14 md:flex-row md:items-end lg:px-8">
          <SectionHeading title={t('siteUi.home.tour3d.title')} intro={t('siteUi.home.tour3d.desc')} />
          <FullTourLink className="max-sm:hidden md:mr-64 lg:mr-72" />
        </div>
        <div className="relative mx-auto max-w-[88rem] sm:px-6 lg:px-8">
          <Cloud shape="drift" pace={19} flip className="-top-28 right-14 z-10 hidden w-72 md:block" />
          <TourBox className="sm:rounded-2xl sm:shadow-[0_30px_60px_-30px_rgba(11,33,73,0.55)]" />
          <Cloud shape="bank" pace={22} className="-bottom-24 left-0 z-10 hidden w-96 md:block" />
        </div>
        <FullTourLink className="mx-5 mt-3 sm:hidden" />
      </section>

      {/* News: one main story with the next three beside it */}
      {lead && (
        <section className="bg-[#FBF6EA] py-12 md:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-1 md:mb-12">
              <SectionHeading title={t('news.featuredNews')} />
              <MoreLink to="/news">{t('news.allNews')}</MoreLink>
            </div>
            <div className="grid gap-7 sm:gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
              <Link to={storyPath(lead)} className="group block">
                <span className="-mx-5 block aspect-[16/10] overflow-hidden bg-brand-indigo sm:mx-0 sm:rounded-xl">
                  {!lead.photoPending && <Photo src={lead.imageUrl} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
                </span>
                <span className="mt-5 block text-base text-slate-600">{longDate(lead.createdAt, t('common.locale'))}</span>
                <h3 className="mt-1.5 line-clamp-5 text-[1.75rem] leading-[1.14] text-brand-ink transition-colors group-hover:text-brand-blue md:line-clamp-none md:text-[2.5rem] md:leading-[1.12]">{plain(inLanguage(lead, 'title', lang))}</h3>
                {!repeats && <p className="mt-3 line-clamp-3 text-[17px] leading-relaxed text-slate-700 md:text-lg">{plain(inLanguage(lead, 'content', lang))}</p>}
              </Link>
              <div className="divide-y divide-brand-ink/15 border-t border-brand-ink/15 lg:border-t-0">
                {moreNews.map((post) => (
                  <Link key={post.id} to={storyPath(post)} className="group grid grid-cols-[minmax(0,1fr)_6.25rem] items-start gap-4 py-4 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-5 sm:py-6 lg:first:pt-0">
                    <span className="order-2 block aspect-square overflow-hidden rounded-lg bg-brand-indigo sm:order-none sm:aspect-[4/3]">
                      {!post.photoPending && <Photo src={post.imageUrl} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
                    </span>
                    <span className="block min-w-0">
                      <span className="block text-[15px] text-slate-600">{longDate(post.createdAt, t('common.locale'))}</span>
                      <h3 className="mt-1 line-clamp-3 text-[1.25rem] leading-[1.2] text-brand-ink transition-colors group-hover:text-brand-blue sm:line-clamp-5 sm:text-2xl sm:leading-[1.16]">{plain(inLanguage(post, 'title', lang))}</h3>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Events: the next three, or the last three when none are planned */}
      {(loading || events.length > 0) && (
        <section className="bg-white pb-4 pt-12 md:pb-16 md:pt-24">
          <div className="mx-auto min-h-[200px] max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-1 md:mb-12">
              <SectionHeading title={showingPastEvents ? t('siteUi.home.pastTitle') : `${t('highlight.title')} ${t('highlight.titleItalic')}`} />
              <MoreLink to="/events">{t('highlight.cta')}</MoreLink>
            </div>
            <SwipeRow className="sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => <EventCard key={event.id} event={event} />)}
            </SwipeRow>
          </div>
        </section>
      )}

      {/* Heritage: a first look at the traditions, on the blue of the opening carpet */}
      <CloudRow className="bg-white" />
      <MeanderBand className="relative z-10" />
      <section className="carpet-field py-14 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-x-14 gap-y-6 lg:grid-cols-2 lg:items-end">
            <SectionHeading dark title={t('siteUi.home.heritage.title')} />
            <p className="max-w-xl text-[17px] leading-relaxed text-white/90 md:text-lg">{t('siteUi.home.heritage.text')}</p>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-2.5 md:mt-12 md:grid-cols-6 md:gap-4">
            {TRADITIONS.map(({ key, src, focus, span }) => (
              <Link key={key} to="/heritage#traditions" className={`group relative h-48 overflow-hidden rounded-xl bg-brand-navy md:h-72 lg:h-80 ${span}`}>
                <img src={src} alt="" loading="lazy" style={{ objectPosition: focus }} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04142F]/90 to-transparent px-4 pb-3 pt-16 font-serif text-2xl font-semibold leading-tight md:px-6 md:pb-5 md:text-3xl">{t(`siteUi.home.heritage.${key}`)}</span>
              </Link>
            ))}
          </div>
          <Link to="/heritage" className={`${BUTTON_GOLD} mt-7 w-full sm:w-auto md:mt-10`}>{t('siteUi.home.heritage.cta')}</Link>
        </div>
      </section>
      <MeanderBand className="relative z-10" />

      {/* Membership */}
      <section className="relative overflow-hidden bg-white py-12 md:py-24">
        <Cloud shape="puff" pace={18} className="-left-14 bottom-8 hidden w-72 lg:block" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-5 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20 lg:px-8">
          <div>
            <SectionHeading title={`${t('homeMembership.titleNormal')}${t('homeMembership.titleItalic')}`} intro={t('homeMembership.desc')} />
            <Link to="/membership" className={`${BUTTON_BLUE} mt-8 max-lg:hidden`}>{t('homeMembership.btnExplore')}</Link>
          </div>
          <div className="border-b border-brand-ink/20">
            {MEMBERSHIPS.map((key) => (
              <Link key={key} to={`/membership/apply-${key}`} className="group flex items-center justify-between gap-6 border-t border-brand-ink/20 py-4 md:py-7">
                <span className="min-w-0">
                  <h3 className="text-[1.55rem] leading-tight text-brand-ink transition-colors group-hover:text-brand-blue md:text-3xl">{t(`homeMembership.slides.${key}.title`)}</h3>
                  <span className="mt-1 block text-[17px] leading-relaxed text-slate-700">{t(`homeMembership.slides.${key}.benefit1`)}</span>
                </span>
                <ArrowRight size={22} aria-hidden="true" className="shrink-0 text-brand-blue transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
          <Link to="/membership" className={`${BUTTON_BLUE} w-full sm:w-auto sm:justify-self-start lg:hidden`}>{t('homeMembership.btnExplore')}</Link>
        </div>
      </section>

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="bg-[#FBF6EA] py-12 md:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-1 md:mb-12">
              <SectionHeading title={t('gallery.featuredGallery')} />
              <MoreLink to="/gallery">{t('gallery.allGallery')}</MoreLink>
            </div>
            <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
              {gallery.map((item, i) => (
                <Link key={item.id} to={`/gallery/${item.id}`} className={`group relative overflow-hidden rounded-xl bg-brand-indigo ${GALLERY_SPANS[gallery.length]?.[i] || SMALL}`}>
                  <Photo src={item.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04142F]/90 to-transparent px-4 pb-3 pt-16 font-serif font-semibold leading-tight text-white ${i === 0 ? 'text-2xl md:px-6 md:pb-5 md:text-3xl' : 'text-xl'}`}>{plain(inLanguage(item, 'title', lang))}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What the association does */}
      <section className="bg-white py-12 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={t('siteUi.home.do.title')} />
          <div className="mt-6 grid gap-5 md:mt-12 md:grid-cols-3 md:gap-8">
            {WORK.map(({ key, src, focus, to }) => (
              <Link key={key} to={to} className="group grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-4 md:block">
                <span className="block aspect-square overflow-hidden rounded-xl bg-brand-indigo md:aspect-[4/3]">
                  <img src={src} alt="" loading="lazy" style={{ objectPosition: focus }} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </span>
                <span className="block min-w-0">
                  <h3 className="text-[1.55rem] leading-tight text-brand-ink transition-colors group-hover:text-brand-blue md:mt-5 md:text-3xl">{t(`siteUi.home.do.${key}`)}</h3>
                  <p className="mt-1 text-base leading-normal text-slate-700 md:mt-2 md:text-[17px] md:leading-relaxed">{t(`siteUi.home.do.${key}Text`)}</p>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How to help */}
      <section className="overflow-hidden bg-[#FBF6EA] py-12 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:px-8">
          <div className="relative">
            <img src="/media/heritage-stage.jpg" alt={t('siteUi.home.impactAlt')} loading="lazy" className="-mx-5 aspect-[3/2] w-[calc(100%+2.5rem)] max-w-none object-cover sm:mx-0 sm:w-full sm:rounded-xl" />
            <Cloud shape="bank" pace={21} flip className="-bottom-7 -right-14 w-44 md:-bottom-14 md:-right-16 md:w-80" />
          </div>
          <div>
            <SectionHeading title={t('impactCta.title')} intro={t('impactCta.desc')} />
            <Link to="/impact" className={`${BUTTON_GOLD} mt-6 w-full sm:w-auto md:mt-8`}>{t('impactCta.cta')}</Link>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="overflow-hidden bg-white py-12 md:py-16">
        <h2 className="px-6 text-center text-3xl text-brand-ink md:text-4xl">{t('siteUi.home.partnersTitle')}</h2>
        <div className="mt-6 flex overflow-hidden md:mt-8 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
          <motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 45, ease: 'linear', repeat: Infinity }} className="flex w-max">
            {[0, 1].map((group) => (
              <div key={group} aria-hidden={group > 0 ? true : undefined} className="flex items-start gap-6 px-3 md:gap-16 md:px-8">
                {PARTNERS.map((partner) => (
                  <a key={partner.name} href={partner.url} target="_blank" rel="noopener noreferrer" tabIndex={group > 0 ? -1 : undefined} className="group flex w-36 flex-col items-center gap-2.5 md:w-52 md:gap-3">
                    <span className="flex h-16 items-center justify-center md:h-24">
                      <img src={partner.src} alt="" loading="lazy" className="max-h-full w-auto max-w-full object-contain" />
                    </span>
                    <span className="text-center text-[15px] font-medium leading-snug text-slate-700 group-hover:text-brand-blue">{partner.name}</span>
                  </a>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Partnership: an invitation laid out on a woven carpet */}
      <section className="bg-white pb-12 md:px-8 md:pb-28">
        <div className="carpet-field relative mx-auto max-w-7xl text-white shadow-[0_30px_60px_-30px_rgba(11,33,73,0.6)]">
          <div className="md:hidden"><WovenFrame u={0.42} inset={0} /></div>
          <div className="hidden md:block"><WovenFrame u={0.72} inset={0} /></div>
          <div className="relative px-[2.9rem] py-14 md:px-24 md:py-28 lg:px-32">
            <SectionHeading dark title={`${t('collab.titleNormal')}${t('collab.titleItalic')}`} intro={t('collab.desc')} className="mx-auto md:text-center" />
            <div className="mt-7 grid md:mt-16 md:grid-cols-3 md:gap-12">
              {[
                { key: 'institutions', to: '/contact' },
                { key: 'businesses', to: '/membership' },
                { key: 'individuals', to: '/membership' },
              ].map(({ key, to }) => (
                <Link key={key} to={to} className="group block border-t border-white/20 py-4 md:border-0 md:py-0">
                  <h3 className="flex items-center justify-between gap-3 text-[1.6rem] leading-tight text-brand-gold md:block md:text-3xl">
                    {t(`collab.${key}.title`)} <ArrowRight size={20} aria-hidden="true" className="shrink-0 md:hidden" />
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-white/90 md:mt-2 md:text-[17px]">{t(`collab.${key}.text`)}</p>
                  <span className="mt-4 hidden items-center gap-2 text-[17px] font-semibold text-white underline decoration-brand-gold decoration-2 underline-offset-[6px] group-hover:text-brand-gold md:inline-flex">{t('collab.learnMore')}</span>
                </Link>
              ))}
            </div>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4 md:mt-16">
              <Link to="/contact" className={BUTTON_GOLD}>{t('collab.ctaPartner')}</Link>
              <Link to="/membership" className={BUTTON_OUTLINE}>{t('collab.ctaMember')}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
