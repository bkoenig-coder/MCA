import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { db, collection, onSnapshot, query, orderBy, limit, handleFirestoreError, OperationType } from '../firebase';
import { cn, plain } from '../lib/utils';
import { inLanguage } from '../lib/categories';
import { longDate, shortDate } from '../lib/dates';
import type { PhotoId } from '../data/photos';
import { KeyLine } from '../components/MongolianDesign';
import { BUTTON_LINE, BUTTON_MAIN, LinkRows, MoreLink, Part, PART, WRAP } from '../components/PageParts';
import SectionHeading from '../components/SectionHeading';
import Photo, { SitePhoto } from '../components/Photo';
import { PhotoCredit } from '../components/PhotoCredit';
import { PhotoBand, PhotoSplit } from '../components/PhotoBand';
import PictureWall, { ON_PHOTO, ZOOM } from '../components/PictureWall';
import PartnerLogos from '../components/PartnerLogos';
import TourBox from '../components/TourBox';

const TRADITIONS: { key: string; photo: PhotoId; focus?: string }[] = [
  { key: 'tsuur', photo: 'tsuur' },
  { key: 'song', photo: 'urtiin-duu' },
  { key: 'khoomei', photo: 'khoomei-throat-singing', focus: '58% 20%' },
  { key: 'eagles', photo: 'falconry', focus: '27% 50%' },
];

const WORK: { key: string; photo: PhotoId; focus?: string; to: string }[] = [
  { key: 'people', photo: 'shagai-shooting', to: '/events' },
  { key: 'culture', photo: 'bichig-script', to: '/events' },
  { key: 'help', photo: 'herders', to: '/impact' },
];

const MEMBERSHIPS = ['professional', 'student', 'institutional'];

/** Large title of a part with a link to everything else of its kind */
function Top({ title, to, link }: { title: string; to: string; link: string }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 md:mb-14">
      <SectionHeading title={title} />
      <MoreLink to={to} className="lg:mb-3">{link}</MoreLink>
    </div>
  );
}

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const locale = t('common.locale');
  const [events, setEvents] = useState<any[]>([]);
  const [showingPastEvents, setShowingPastEvents] = useState(false);
  const [news, setNews] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    // Upcoming events (soonest first). If there are none, fall back to the most recent past events.
    const unsubEvents = onSnapshot(query(collection(db, 'events'), orderBy('date', 'desc'), limit(50)), (snapshot) => {
      const all = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as any[];
      const upcoming = all.filter((e) => e.date >= today).reverse();
      setEvents((upcoming.length > 0 ? upcoming : all).slice(0, 3));
      setShowingPastEvents(upcoming.length === 0);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'events');
      setEvents([]);
    });

    const unsubNews = onSnapshot(query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(4)), (snapshot) => {
      setNews(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'posts');
      setNews([]);
    });

    const unsubGallery = onSnapshot(query(collection(db, 'gallery'), orderBy('createdAt', 'desc'), limit(5)), (snapshot) => {
      setGallery(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'gallery');
      setGallery([]);
    });

    return () => { unsubEvents(); unsubNews(); unsubGallery(); };
  }, []);

  const [lead, second, ...moreNews] = news;
  const storyPath = (post: any) => `/news/${post.slug || post.id}`;
  const about = t('siteUi.home.lead');
  const firstStop = about.indexOf('. ') + 1;

  return (
    <div className="on-white">
      {/* Together with the line of pattern it fills the screen exactly, so the next part does not show cut in half */}
      <section data-photo-top className="on-black relative flex min-h-[calc(100svh-21px)] flex-col justify-end overflow-hidden sm:min-h-[max(44rem,calc(100svh-30px))] short:min-h-[26rem] lg:min-h-[max(42rem,calc(min(100svh,65vw)-30px))]">
        <picture>
          <source media="(min-width: 1024px), (min-width: 640px) and (max-height: 540px)" srcSet="/media/photos/home-wide-medium.webp?v=2 1440w, /media/photos/home-wide-large.webp?v=2 2400w" sizes="100vw" width={2400} height={1567} />
          <img src="/media/photos/home-tall-large.webp?v=2" srcSet="/media/photos/home-tall-medium.webp?v=2 640w, /media/photos/home-tall-large.webp?v=2 960w, /media/photos/home-tall-xlarge.webp?v=2 1600w" sizes="100vw" width={960} height={1290} alt="" fetchPriority="high" className="absolute inset-x-0 top-0 h-[74%] w-full object-cover object-top sm:h-[83%] sm:object-[50%_25%] short:h-full short:object-right lg:h-full lg:object-right" />
        </picture>
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(#0008,#0000_14%,#0000_36%,#000b_53%,#000_68%)] sm:bg-[linear-gradient(#0008,#0000_12%,#0000_40%,#000a_58%,#000_80%)] short:bg-[linear-gradient(#0007,#0000_20%,#0000_45%,#000b)] lg:bg-[linear-gradient(#0007,#0000_18%,#0000_70%,#000)]" />
        <div className={cn(WRAP, 'relative pb-6 pt-28 sm:pb-12 lg:pb-14')}>
          <h1 className="title-1 max-sm:[&:lang(de)]:text-[clamp(1.7rem,8.7vw,2.2rem)] lg:max-w-[9.4em] short:max-w-[14em] short:text-[2.35rem]">
            <span className="block text-balance">{t('hero.title')}</span> <span className="block text-balance">{t('hero.titleItalic')}</span>
          </h1>
          <p className="mt-3.5 max-w-[27em] text-pretty sm:mt-6 sm:text-xl short:mt-4 short:max-w-[23em] short:text-lg">{about.slice(0, firstStop)}</p>
          <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-7">
            <Link to="/events" className={BUTTON_MAIN}>{t('hero.ctaEvents')}</Link>
            <Link to="/membership" className={BUTTON_LINE}>{t('homeMembership.btnApply')}</Link>
          </div>
        </div>
      </section>
      <KeyLine />

      {/* News and events on one white page: a large story, a second one beside it, then the events */}
      <div className={PART}>
        <div className={WRAP}>
          {lead && (
            <section>
              <Top title={t('news.featuredNews')} to="/news" link={t('news.allNews')} />
              <div className="grid gap-x-7 gap-y-9 lg:grid-cols-12">
                <Link to={storyPath(lead)} className="group block lg:col-span-8">
                  <span className="relative -mx-[1.15rem] block h-[19rem] overflow-hidden bg-black sm:mx-0 sm:h-[30rem] lg:h-[35rem]">
                    {!lead.photoPending && <Photo src={lead.imageUrl} sizes="(max-width: 639px) 70vw, (max-width: 1023px) 100vw, 880px" alt="" className={cn(ZOOM, 'object-[50%_65%]')} />}
                  </span>
                  <h3 className="mt-4 max-w-[20em] text-pretty text-[1.85rem] font-medium leading-[1.2] tracking-normal underline-offset-[6px] group-hover:underline max-sm:long-words md:mt-5 md:text-[2.6rem]">{plain(inLanguage(lead, 'title', lang))}</h3>
                  <span className="mt-2 block">{longDate(lead.createdAt, locale)}</span>
                </Link>
                <div className="lg:col-span-4">
                  {second && (
                    <Link to={storyPath(second)} className="group block">
                      <span className="relative block h-[15.5rem] overflow-hidden bg-black sm:h-[26rem] lg:h-[20.5rem]">
                        {!second.photoPending && <Photo src={second.imageUrl} sizes="(max-width: 639px) 70vw, (max-width: 1023px) 100vw, 430px" alt="" className={ZOOM} />}
                      </span>
                      <h3 className="mt-4 text-pretty text-[1.6rem] font-medium leading-[1.2] tracking-normal underline-offset-[6px] group-hover:underline max-sm:long-words md:text-[1.8rem]">{plain(inLanguage(second, 'title', lang))}</h3>
                      <span className="mt-2 block">{longDate(second.createdAt, locale)}</span>
                    </Link>
                  )}
                  {moreNews.map((post) => (
                    <Link key={post.id} to={storyPath(post)} className="group mt-5 block border-t-2 border-fg pt-4">
                      <h3 className="line-clamp-3 text-[1.35rem] font-medium leading-[1.25] tracking-normal underline-offset-[5px] group-hover:underline">{plain(inLanguage(post, 'title', lang))}</h3>
                      <span className="mt-1 block">{longDate(post.createdAt, locale)}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {events.length > 0 && (
            <section className="mt-16 grid gap-x-16 gap-y-8 md:mt-24 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-center">
              <Link to={`/events/${events[0].id}`} tabIndex={-1} aria-hidden="true" className="group relative -mx-[1.15rem] block h-[17rem] overflow-hidden bg-black sm:mx-0 sm:h-[28rem] lg:h-[34rem]">
                <Photo src={events[0].imageUrl} sizes="(max-width: 639px) 70vw, (max-width: 1023px) 100vw, 660px" alt="" className={cn(ZOOM, 'object-[50%_30%]')} />
              </Link>
              <div>
                <h2 className="title-3 text-balance max-sm:long-words md:text-[3.1rem]">{showingPastEvents ? t('siteUi.home.pastTitle') : t('siteUi.home.upcomingTitle')}</h2>
                <ul className="mt-5 md:mt-7">
                  {events.map((event) => (
                    <li key={event.id}>
                      <Link to={`/events/${event.id}`} className="group grid items-baseline gap-x-6 gap-y-1 border-t-2 border-fg py-4 md:grid-cols-[9.5rem_minmax(0,1fr)] md:py-5">
                        <span className="whitespace-nowrap font-head text-[1.45rem] font-light leading-tight tabular-nums md:text-[1.8rem]">{shortDate(event.date, locale)}</span>
                        <span className="font-head text-[1.45rem] font-medium leading-[1.22] underline-offset-[5px] group-hover:underline md:text-[1.6rem]">{plain(inLanguage(event, 'title', lang))}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link to="/events" className={cn(BUTTON_MAIN, 'mt-5')}>{t('highlight.cta')}</Link>
              </div>
            </section>
          )}
        </div>
      </div>

      <TourBox id="tour" title={t('siteUi.home.tour3d.title')} text={t('siteUi.home.tour3d.desc')} />
      <KeyLine />

      {/* Heritage: four tall portraits from edge to edge */}
      <section className="on-black pt-[3.75rem] md:pt-[6.25rem]">
        <div className={cn(WRAP, 'grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end')}>
          <SectionHeading title={t('siteUi.home.heritage.title')} />
          <div>
            <p className="max-w-[30em] text-pretty md:text-xl">{t('siteUi.home.heritage.text')}</p>
            <MoreLink to="/heritage" className="mt-3">{t('siteUi.home.heritage.cta')}</MoreLink>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-1 md:mt-14 lg:grid-cols-[1.25fr_1fr_1fr_1.25fr]">
          {TRADITIONS.map(({ key, photo, focus }) => (
            <Link key={key} to="/heritage#traditions" className="group relative h-[19.5rem] overflow-hidden md:h-[34rem] lg:h-[42.5rem]">
              <SitePhoto id={photo} focus={focus} sizes="(max-width: 1023px) 75vw, 1020px" className={ZOOM} />
              <span className={cn(ON_PHOTO, 'px-3.5 pb-3.5 pt-24 text-[1.55rem] uppercase md:px-6 md:pb-6 md:text-[2.5rem]')}>{t(`siteUi.home.heritage.${key}`)}</span>
            </Link>
          ))}
        </div>
        <p className={cn(WRAP, 'pb-5 pt-3 text-xs text-white/75')}><PhotoCredit id="tsuur" /></p>
      </section>

      {/* Membership: half photo, half words */}
      <PhotoSplit photo="camel-coaxing" focus="50% 32%">
          <SectionHeading title={`${t('homeMembership.titleNormal')}${t('homeMembership.titleItalic')}`} intro={t('homeMembership.desc')} />
          <div className="mt-8 border-b-2 border-fg md:mt-10">
            {MEMBERSHIPS.map((key) => (
              <Link key={key} to={`/membership/apply-${key}`} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 border-t-2 border-fg py-4">
                <span className="grid gap-x-5 xl:grid-cols-2 xl:items-baseline">
                  <h3 className="text-[1.6rem] leading-[1.2] tracking-normal underline-offset-[5px] group-hover:underline max-sm:long-words">{t(`homeMembership.slides.${key}.title`)}</h3>
                  <span>{t(`homeMembership.slides.${key}.benefit1`)}</span>
                </span>
                <ArrowRight size={25} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
          <Link to="/membership" className={cn(BUTTON_MAIN, 'mt-8 self-start')}>{t('homeMembership.btnExplore')}</Link>
      </PhotoSplit>

      {/* Gallery: a wall of pictures without gaps */}
      {gallery.length > 0 && (
        <section className="on-black pt-[3.75rem] md:pt-[6.25rem]">
          <div className={WRAP}><Top title={t('gallery.featuredGallery')} to="/gallery" link={t('gallery.allGallery')} /></div>
          <PictureWall art={gallery} />
        </section>
      )}

      {/* What the association does: three photos, each a step lower than the last */}
      <Part>
        <SectionHeading title={t('siteUi.home.do.title')} intro={about.slice(firstStop).trim()} />
        <div className="mt-8 grid gap-x-7 gap-y-7 md:mt-14 md:grid-cols-3">
          {WORK.map(({ key, photo, focus, to }, i) => (
            <Link key={key} to={to} className={cn('group grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 md:block', i === 1 && 'md:mt-16 lg:mt-24', i === 2 && 'md:mt-32 lg:mt-48')}>
              <span className="relative block h-full min-h-[9rem] overflow-hidden bg-black md:h-[24rem] lg:h-[32rem]">
                <SitePhoto id={photo} focus={focus} sizes="(max-width: 767px) 50vw, 800px" className={ZOOM} />
              </span>
              <span className="block self-center">
                <h3 className="text-[1.6rem] uppercase leading-[1.16] underline-offset-[6px] group-hover:underline max-sm:long-words md:mt-5 md:text-[2.1rem]">{t(`siteUi.home.do.${key}`)}</h3>
                <p className="mt-1.5 text-pretty max-md:text-base md:mt-2.5">{t(`siteUi.home.do.${key}Text`)}</p>
              </span>
            </Link>
          ))}
        </div>
      </Part>

      {/* How to help: words on one wide photo */}
      <PhotoBand photo="stage" alt={t('siteUi.home.impactAlt')} title={t('impactCta.title')} text={t('impactCta.desc')}>
        <Link to="/impact" className={BUTTON_MAIN}>{t('impactCta.cta')}</Link>
      </PhotoBand>

      {/* Partners, and an invitation to become one */}
      <Part>
        <h2 className="title-3 md:text-[3.4rem]">{t('siteUi.home.partnersTitle')}</h2>
        <PartnerLogos className="mt-7 md:mt-11" />

        <div className="mt-16 grid gap-x-16 gap-y-8 md:mt-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <SectionHeading title={`${t('collab.titleNormal')}${t('collab.titleItalic')}`} small intro={t('collab.desc')} />
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Link to="/contact" className={BUTTON_MAIN}>{t('collab.ctaPartner')}</Link>
              <Link to="/membership" className={BUTTON_LINE}>{t('collab.ctaMember')}</Link>
            </div>
          </div>
          <LinkRows
            items={[
              { to: '/contact', title: t('collab.institutions.title'), text: t('collab.institutions.text') },
              { to: '/membership', title: t('collab.businesses.title'), text: t('collab.businesses.text') },
              { to: '/membership', title: t('collab.individuals.title'), text: t('collab.individuals.text') },
            ]}
          />
        </div>
      </Part>
    </div>
  );
}
