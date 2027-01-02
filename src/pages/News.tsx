import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import { db, collection, getPostTexts, onSnapshot, query, orderBy, handleFirestoreError, OperationType } from '../firebase';
import { inLanguage } from '../lib/categories';
import { longDate } from '../lib/dates';
import { cn, plain } from '../lib/utils';
import { NewsletterSection } from '../components/NewsletterForm';
import PageHeader from '../components/PageHeader';
import { BUTTON_MAIN, FIELD, Part, TEXT_LINK, Waiting } from '../components/PageParts';
import Photo from '../components/Photo';
import { CARDS } from '../components/PictureCard';
import PostCard from '../components/PostCard';
import SectionHeading from '../components/SectionHeading';

const PAGE_SIZE = 9;

export default function News() {
  const { t, i18n } = useTranslation();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [shown, setShown] = useState(PAGE_SIZE);

  useEffect(() => {
    // The texts arrive first, so people can start reading while the pictures are still loading
    let complete = false;
    getPostTexts().then((texts) => {
      if (complete || texts.length === 0) return;
      setPosts(texts);
      setLoading(false);
    }).catch(() => { /* the full list below reports problems */ });

    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      complete = true;
      if (!snapshot.empty) {
        setPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } else {
        setPosts([]);
      }
      setLoading(false);
    }, (error) => {
      complete = true;
      handleFirestoreError(error, OperationType.GET, 'posts');
      setPosts([]);
      setLoading(false);
    });
    return () => {
      complete = true;
      unsubscribe();
    };
  }, []);

  const lang = i18n.language;
  const word = search.trim().toLocaleLowerCase(lang);
  const found = word
    ? posts.filter((p) => `${inLanguage(p, 'title', lang)} ${inLanguage(p, 'content', lang)}`.toLocaleLowerCase(lang).includes(word))
    : posts;
  // While someone is searching, every hit is an equal card; otherwise the newest story leads the page
  const lead = word ? null : found[0];
  const rest = word ? found : found.slice(1);
  const visible = rest.slice(0, shown);
  // some stories open with their own title: then the lines below the title would only say it twice
  const repeats = !!lead && plain(inLanguage(lead, 'content', lang)).slice(0, 30) === plain(inLanguage(lead, 'title', lang)).slice(0, 30);
  const photoCount = (p: any): number =>
    (Array.isArray(p?.galleryImages) ? p.galleryImages : String(p?.galleryImages || '').split(/[,;\n]/)).filter((x: unknown) => String(x).trim()).length;

  return (
    <>
      <PageHeader photo="mongol-tuuli" tag={t('news.tag')} title={`${t('news.title')} ${t('news.titleItalic')}`} subtitle={t('news.subtitle')} />

      <Part className="pt-7 md:pt-12">
        {/* Masthead, as on a newspaper */}
        <header className="border-b-[6px] border-fg pb-3 text-center md:pb-5">
          <div className="flex items-baseline justify-between gap-4 border-y-2 border-fg py-2 max-sm:text-sm">
            <span>{t('events.vienna')}</span>
            <span>{longDate(new Date(), t('common.locale'), { weekday: true })}</span>
          </div>
          <p lang="en" className="mt-4 whitespace-nowrap font-head text-[12.2vw] font-bold uppercase leading-[1.05] tracking-[-0.02em] sm:text-[clamp(4rem,11.8vw,11.2rem)] md:mt-6">The MCA Gazette</p>
          <p className="mt-2 text-balance md:mt-4 md:text-xl">{t('news.tagline')}</p>
        </header>

        {loading ? (
          <Waiting />
        ) : posts.length === 0 ? (
          <p className="title-3 py-16 font-head font-semibold">{t('news.noNews')}</p>
        ) : (
          <>
            <label className="relative mt-7 block max-w-xl md:mt-12">
              <Search size={22} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setShown(PAGE_SIZE); }}
                aria-label={t('siteUi.news.search')}
                placeholder={t('siteUi.news.search')}
                className={cn(FIELD, 'pl-[3.1rem]')}
              />
            </label>

            {/* The newest story leads the page */}
            {lead && (
              <Link to={`/news/${lead.slug || lead.id}`} className="group mt-7 grid items-center gap-x-14 gap-y-5 md:mt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                <span className="relative -mx-[1.15rem] block h-[18rem] overflow-hidden bg-black sm:mx-0 sm:h-[32rem] lg:h-[38rem]">
                  {!lead.photoPending && <Photo eager src={lead.imageUrl} sizes="(max-width: 639px) 70vw, (max-width: 1023px) 100vw, 800px" alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />}
                </span>
                <span className="block min-w-0">
                  <span className="block font-semibold">{t('news.latest')}</span>
                  <h2 className="long-words mt-2 text-[1.85rem] normal-case leading-[1.2] underline-offset-[7px] group-hover:underline md:text-[2.9rem]">{plain(inLanguage(lead, 'title', lang))}</h2>
                  <span className="mt-3 flex flex-wrap gap-x-6 text-fg/80 md:mt-5">
                    <span>{longDate(lead.createdAt, t('common.locale'))}</span>
                    {photoCount(lead) > 0 && <span>{t('siteUi.news.photos', { n: photoCount(lead) + 1 })}</span>}
                  </span>
                  {!repeats && <span className="mt-4 line-clamp-5 text-pretty md:mt-6 md:text-xl">{plain(inLanguage(lead, 'content', lang))}</span>}
                </span>
              </Link>
            )}

            {/* More stories */}
            {word && found.length === 0 ? (
              <div role="status" className="py-12">
                <p className="text-2xl">{t('siteUi.news.nothing', { q: search.trim() })}</p>
                <button type="button" onClick={() => setSearch('')} className={cn(TEXT_LINK, 'mt-4 min-h-11')}>{t('siteUi.news.clear')}</button>
              </div>
            ) : rest.length > 0 && (
              <div className={word ? 'mt-10' : 'mt-14 md:mt-24'}>
                {!word && <SectionHeading title={t('news.moreNews')} className="mb-7 md:mb-12" />}
                <div className={CARDS}>{visible.map((post) => <PostCard key={post.id} post={post} />)}</div>
                {rest.length > visible.length && (
                  <button type="button" onClick={() => setShown((n) => n + PAGE_SIZE)} className={cn(BUTTON_MAIN, 'mt-8 max-sm:w-full md:mt-14')}>{t('siteUi.news.showMore')}</button>
                )}
              </div>
            )}
          </>
        )}
      </Part>

      <NewsletterSection />
    </>
  );
}
