import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { db, collection, query, orderBy, limit, onSnapshot, handleFirestoreError, OperationType } from '../firebase';
import { CloudSky } from '../components/Clouds';
import EventRow from '../components/EventRow';
import HeroVideo from '../components/HeroVideo';
import KeepGoing from '../components/KeepGoing';
import LazyMount from '../components/LazyMount';
import { MeanderBand } from '../components/MongolianDesign';
import PartnerLogos from '../components/PartnerLogos';
import Photo from '../components/Photo';
import { BUTTON, BUTTON_PLAIN, LinkList, TEXT_LINK } from '../components/PageParts';
import { Credit } from '../components/heritage/PhotoCredits';
import { photoSrc } from '../components/heritage/photos';
import { DONATION_PAYPAL_ACCOUNT } from '../config/donations';
import { inLanguage } from '../lib/categories';
import { longDate } from '../lib/dates';
import { plain } from '../lib/utils';

const DioramaCanvas = lazy(() => import('../components/diorama/DioramaCanvas'));

const HERITAGE = [
  { id: 'naadam-festival', key: 'naadam', focus: '80% 50%' },
  { id: 'falconry', key: 'eagles', focus: '50% 50%' },
  { id: 'khoomei-throat-singing', key: 'khoomei', focus: '50% 20%' },
  { id: 'mongolian-ger', key: 'ger', focus: '50% 50%' },
];

const TIERS = ['student', 'professional', 'institutional'] as const;

/** The association's name in the old vertical script, read from top to bottom. */
const SCRIPT_NAME = 'ᠮᠣᠩᠭᠣᠯ ᠲᠥᠪ';

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [events, setEvents] = useState<any[]>([]);
  const [showingPastEvents, setShowingPastEvents] = useState(false);
  const [news, setNews] = useState<any[]>([]);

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
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'events');
      setEvents([]);
    });

    const qNews = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(6));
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

    return () => { unsubscribe(); unsubNews(); };
  }, []);

  const [lead, ...moreNews] = news;
  const price = {
    student: `${t('membershipPage.tiers.free')} ${t('membershipPage.tiers.under25')}`,
    professional: `€80 ${t('membershipPage.tiers.hours')}`,
    institutional: t('membershipPage.tiers.custom'),
  };

  return (
    <div className="bg-white pt-[82px] sm:pt-[126px]">
      {/* Who we are, beside the film. Nothing is written over the film. */}
      <section className="grid bg-brand-indigo text-white lg:min-h-[min(40rem,calc(100vh-126px))] lg:grid-cols-[minmax(0,9fr)_5.5rem_minmax(0,11fr)]">
        <div className="relative order-first h-[15.5rem] overflow-hidden sm:h-96 lg:order-last lg:h-auto">
          <HeroVideo />
        </div>
        <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:py-14 lg:pr-12 lg:pl-8 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <h1 className="text-[2.1rem] leading-[1.1] sm:text-5xl lg:text-[3.1rem]">{t('siteUi.org.name')}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/95">{t('siteUi.plain.home.lead')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/events" className="inline-flex min-h-12 items-center rounded bg-white px-6 font-semibold text-brand-indigo hover:bg-brand-mist transition-colors">{t('siteUi.plain.home.seeEvents')}</Link>
            <Link to="/membership" className="inline-flex min-h-12 items-center rounded border border-white px-6 font-semibold text-white hover:bg-white/10 transition-colors">{t('siteUi.plain.home.join')}</Link>
          </div>
        </div>
        <div aria-hidden="true" className="hidden items-center justify-center bg-brand-blue lg:flex">
          <span lang="mn-Mong" className="font-mongolian text-[3.4rem] leading-none whitespace-nowrap" style={{ writingMode: 'vertical-lr' }}>{SCRIPT_NAME}</span>
        </div>
      </section>

      <MeanderBand />
      <CloudSky className="mt-8" />

      {/* The 3D tour: a still picture first, the heavy 3D part loads once the visitor scrolls to it */}
      <section id="tour" className="pt-8 md:pt-10">
        <div className="mx-auto mb-6 grid max-w-7xl gap-x-12 gap-y-2 px-6 lg:grid-cols-12 lg:px-8">
          <h2 className="text-2xl md:text-3xl lg:col-span-5">{t('siteUi.home.tour3d.title')}</h2>
          <p className="text-lg leading-relaxed text-slate-700 lg:col-span-7">
            {t('siteUi.home.tour3d.desc')}{' '}
            <Link to="/diorama" className={`whitespace-nowrap ${TEXT_LINK}`}>{t('siteUi.home.tour3d.full')}</Link>
          </p>
        </div>
        <div className="relative h-[560px] overflow-hidden bg-[#b4b99a] lg:h-[640px]">
          <picture>
            <source media="(min-width: 640px)" srcSet="/media/tour-poster-wide.webp" />
            <img src="/media/tour-poster-phone.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </picture>
          <LazyMount className="absolute inset-0" rootMargin="0px">
            <KeepGoing>
              <Suspense fallback={null}>
                <DioramaCanvas overPicture />
              </Suspense>
            </KeepGoing>
          </LazyMount>
        </div>
      </section>

      {events.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pt-14 md:pt-20 lg:px-8">
          <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl md:text-3xl">{showingPastEvents ? t('siteUi.home.pastEvents') : t('siteUi.plain.home.upcoming')}</h2>
              <p className="mt-3 hidden lg:block"><Link to="/events" className={TEXT_LINK}>{t('siteUi.plain.home.allEvents')}</Link></p>
            </div>
            <ul className="border-t border-slate-300 lg:col-span-8">
              {events.map((event) => <EventRow key={event.id} event={event} />)}
            </ul>
            <p className="lg:hidden"><Link to="/events" className={TEXT_LINK}>{t('siteUi.plain.home.allEvents')}</Link></p>
          </div>
        </section>
      )}

      {lead && (
        <section className="mx-auto max-w-7xl px-6 pt-14 md:pt-20 lg:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b-2 border-brand-ink pb-3">
            <h2 className="text-2xl md:text-3xl">{t('nav.news')}</h2>
            <Link to="/news" className={TEXT_LINK}>{t('news.allNews')}</Link>
          </div>
          <div className="grid gap-x-12 lg:grid-cols-12">
            <Link to={`/news/${lead.slug || lead.id}`} className="group block pt-6 lg:col-span-7">
              <span className="block aspect-[16/10] overflow-hidden bg-brand-mist">
                <Photo src={lead.imageUrl} alt="" className="h-full w-full object-cover" />
              </span>
              <span className="mt-4 block text-slate-600">{longDate(lead.createdAt, t('common.locale'))}</span>
              <h3 className="mt-1 text-xl group-hover:text-brand-blue group-hover:underline underline-offset-4 md:text-2xl">{plain(inLanguage(lead, 'title', lang))}</h3>
              <p className="mt-2 line-clamp-3 leading-relaxed text-slate-700">{plain(inLanguage(lead, 'content', lang))}</p>
            </Link>
            <ul className="mt-6 border-t border-slate-300 lg:col-span-5 lg:mt-0 lg:border-t-0">
              {moreNews.slice(0, 5).map((post) => (
                <li key={post.id} className="border-b border-slate-300">
                  <Link to={`/news/${post.slug || post.id}`} className="group block py-5">
                    <span className="block text-sm text-slate-600">{longDate(post.createdAt, t('common.locale'))}</span>
                    <span className="mt-1 line-clamp-3 font-semibold leading-snug text-brand-ink group-hover:text-brand-blue group-hover:underline underline-offset-4">{plain(inLanguage(post, 'title', lang))}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Heritage: four photos as they are */}
      <MeanderBand className="mt-16 md:mt-24" />
      <section className="bg-brand-mist py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-x-12 gap-y-3 lg:grid-cols-12">
            <h2 className="text-2xl md:text-3xl lg:col-span-5">{t('siteUi.plain.home.heritageTitle')}</h2>
            <p className="text-lg leading-relaxed text-slate-700 lg:col-span-7">
              {t('siteUi.plain.home.heritageText')}{' '}
              <Link to="/heritage" className={TEXT_LINK}>{t('siteUi.plain.home.heritageLink')}</Link>
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4 lg:gap-x-6">
            {HERITAGE.map(({ id, key, focus }) => (
              <li key={id}>
                <Link to="/heritage#traditions" className="group block">
                  <img src={photoSrc(id)} alt="" loading="lazy" decoding="async" style={{ objectPosition: focus }} className="aspect-[4/3] w-full object-cover" />
                  <span className="mt-3 block text-lg font-semibold leading-snug text-brand-ink group-hover:text-brand-blue group-hover:underline underline-offset-4">{t(`siteUi.home.heritage.${key}`)}</span>
                </Link>
                <span className="mt-1 block text-sm text-slate-600"><Credit id={id} /></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Membership and other ways to take part */}
      <section className="mx-auto grid max-w-7xl gap-x-16 gap-y-14 px-6 py-14 md:py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-2xl md:text-3xl">{t('nav.membership')}</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-700">{t('homeMembership.desc')}</p>
          <dl className="mt-6 border-t border-slate-300">
            {TIERS.map((tier) => (
              <div key={tier} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-slate-300 py-3.5">
                <dt className="text-lg font-semibold">{t(`membershipPage.tiers.${tier}.name`)}</dt>
                <dd className="text-slate-700">{price[tier]}</dd>
              </div>
            ))}
          </dl>
          <Link to="/membership" className={`mt-7 ${BUTTON}`}>{t('siteUi.plain.home.membershipLink')}</Link>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl">{t('siteUi.plain.home.helpTitle')}</h2>
          <div className="mt-6">
            <LinkList
              items={[
                { to: '/careers', title: t('nav.careers'), text: t('siteUi.plain.careers') },
                { to: '/partners', title: t('partnersPage.navLabel'), text: t('siteUi.pages.partnersText') },
                { to: '/impact', title: t('nav.impact'), text: t(DONATION_PAYPAL_ACCOUNT ? 'siteUi.plain.donate' : 'siteUi.plain.donateSoon') },
              ]}
            />
          </div>
          <Link to="/contact" className={`mt-7 ${BUTTON_PLAIN}`}>{t('siteUi.team.write')}</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 md:pb-24 lg:px-8">
        <h2 className="mb-6 border-t border-slate-300 pt-10 text-2xl md:text-3xl">{t('membershipPage.partners.title')}</h2>
        <PartnerLogos />
      </section>
    </div>
  );
}
