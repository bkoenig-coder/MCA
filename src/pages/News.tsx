import PageHeader from '../components/PageHeader';
import { useState, useEffect } from 'react';
import { db, collection, getPostTexts, onSnapshot, query, orderBy, handleFirestoreError, OperationType } from '../firebase';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Loader2, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { plain } from '../lib/utils';
import { inLanguage } from '../lib/categories';
import { UlziiSymbol } from '../components/MongolianDesign';
import { PAGE_TOP, PHONE_LIST } from '../components/PageParts';
import Photo from '../components/Photo';
import PostCard from '../components/PostCard';
import { longDate } from '../lib/dates';
import { NewsletterSection } from '../components/NewsletterForm';
import { getNoiseTile } from '../lib/noise';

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
    <div className={`${PAGE_TOP} bg-white min-h-screen`}>
      {/* Header */}
      <PageHeader photo="shiveet" tag={t('news.tag')} title={t('news.title')} italic={t('news.titleItalic')} subtitle={t('news.subtitle')} />

      {/* Newspaper front page: a paper sheet on the page */}
      <section className="relative mx-auto max-w-7xl border-slate-300 bg-[#FAF7EF] px-5 pb-12 pt-6 sm:my-6 sm:w-[calc(100%-2rem)] sm:border sm:py-8 sm:shadow-[0_10px_40px_rgba(15,23,42,0.08)] md:my-10 md:px-12 md:py-12">
        {/* Paper grain: a small repeating speckle tile (a full-size noise filter is slow on old phones) */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-90" style={{ backgroundImage: getNoiseTile() ?? undefined, backgroundSize: '64px 64px' }} />

        {/* Masthead */}
        <header className="relative mb-6 md:mb-10">
          <div aria-hidden="true" className="border-t-[4px] border-slate-900" />
          <div className="flex items-center justify-between gap-4 py-2.5 text-sm font-sans font-medium text-slate-600">
            <span>{t('events.vienna')}</span>
            <span>{longDate(new Date(), t('common.locale'), { weekday: true })}</span>
          </div>
          <div aria-hidden="true" className="border-t border-slate-900" />

          <div className="py-3.5 text-center md:py-5">
            <p className="whitespace-nowrap font-serif text-[2.3rem] font-semibold leading-none text-slate-900 sm:text-4xl lg:text-5xl">
              The MCA Gazette
            </p>
            <p className="mt-2 font-serif italic text-base text-slate-600">{t('news.tagline')}</p>
          </div>

          <div aria-hidden="true" className="border-t border-slate-900" />
          <div aria-hidden="true" className="border-t-[4px] border-slate-900 mt-1" />
        </header>

        {loading ? (
          <div className="flex justify-center py-32">
            <Loader2 className="animate-spin text-brand-gold" size={44} />
          </div>
        ) : posts.length > 0 ? (
          <div className="relative space-y-8 md:space-y-16">
            <div className="relative max-w-md">
              <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setShown(PAGE_SIZE); }}
                aria-label={t('siteUi.news.search')}
                placeholder={t('siteUi.news.search')}
                className="min-h-12 w-full rounded-lg border border-slate-400 bg-white pl-11 pr-4 text-base text-brand-ink placeholder:text-slate-500 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/25"
              />
            </div>

            {/* Lead story */}
            {lead && (
              <article className="border-b border-slate-900 pb-8 md:pb-16">
                <Link to={`/news/${lead.slug || lead.id}`} className="group grid grid-cols-[minmax(0,1fr)] items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-12">
                  <span className="-mx-5 block aspect-[16/10] overflow-hidden border-slate-300 bg-slate-100 sm:mx-0 sm:border lg:col-span-7">
                    {!lead.photoPending && <Photo eager src={lead.imageUrl} sizes="(max-width: 639px) 60vw, (max-width: 1023px) 100vw, 720px" alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />}
                  </span>
                  <span className="block lg:col-span-5">
                    <span className="mb-2 block text-[15px] font-semibold text-brand-gold-deep md:mb-3">{t('news.latest')}</span>
                    <h2 className="max-sm:long-words text-[1.75rem] leading-[1.14] text-slate-900 transition-colors group-hover:text-[#0066B3] md:text-4xl md:leading-[1.15]">{plain(inLanguage(lead, 'title', lang))}</h2>
                    <span className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-slate-600 md:mt-4">
                      <span>{longDate(lead.createdAt, t('common.locale'))}</span>
                      {photoCount(lead) > 0 && <span>{t('siteUi.news.photos', { n: photoCount(lead) + 1 })}</span>}
                    </span>
                    {!repeats && <span className="mt-3 line-clamp-4 font-serif text-[17px] leading-relaxed text-slate-700 md:mt-5 md:line-clamp-5 md:text-lg">{plain(inLanguage(lead, 'content', lang))}</span>}
                    <span className="mt-4 inline-flex items-center gap-2 font-semibold text-slate-900 transition-colors group-hover:text-brand-blue md:mt-5">
                      {t('news.readMore')} <ArrowRight size={16} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </span>
                </Link>
              </article>
            )}

            {/* More stories */}
            {word && found.length === 0 ? (
              <div role="status" className="py-10">
                <p className="font-serif text-xl text-slate-800">{t('siteUi.news.nothing', { q: search.trim() })}</p>
                <button type="button" onClick={() => setSearch('')} className="mt-4 min-h-11 font-semibold text-brand-blue underline underline-offset-4">{t('siteUi.news.clear')}</button>
              </div>
            ) : rest.length > 0 && (
              <div>
                {!word && <h2 className="text-[1.75rem] leading-tight text-slate-900 max-sm:mb-4 sm:mb-8 sm:border-b sm:border-slate-300 sm:pb-3 md:text-3xl">{t('news.moreNews')}</h2>}
                <div className={`${PHONE_LIST} sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-3`}>
                  {visible.map((post) => <PostCard key={post.id} post={post} />)}
                </div>
                {rest.length > visible.length && (
                  <div className="mt-7 text-center md:mt-12">
                    <button
                      type="button"
                      onClick={() => setShown((n) => n + PAGE_SIZE)}
                      className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-lg border sm:w-auto border-slate-900 bg-white px-8 font-semibold text-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
                    >
                      {t('siteUi.news.showMore')} <ChevronDown size={18} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="relative text-center py-20 max-w-xl mx-auto">
            <UlziiSymbol className="w-14 h-14 text-brand-gold/40 mx-auto mb-6" />
            <p className="text-slate-700 font-serif text-xl italic">{t('news.noNews')}</p>
          </div>
        )}
      </section>

      <NewsletterSection />
    </div>
  );
}
