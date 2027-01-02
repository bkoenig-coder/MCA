import PageHeader from '../components/PageHeader';
import { useState, useEffect } from 'react';
import { db, collection, getPostTexts, onSnapshot, query, orderBy, handleFirestoreError, OperationType } from '../firebase';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Loader2, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { plain } from '../lib/utils';
import { inLanguage } from '../lib/categories';
import { UlziiSymbol } from '../components/MongolianDesign';
import { PAGE_TOP } from '../components/PageParts';
import Photo from '../components/Photo';
import PostCard from '../components/PostCard';
import { longDate } from '../lib/dates';
import NewsletterForm from '../components/NewsletterForm';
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
  const photoCount = (p: any): number =>
    (Array.isArray(p?.galleryImages) ? p.galleryImages : String(p?.galleryImages || '').split(/[,;\n]/)).filter((x: unknown) => String(x).trim()).length;

  return (
    <div className={`${PAGE_TOP} bg-white min-h-screen`}>
      {/* Header */}
      <PageHeader photo="shiveet" tag={t('news.tag')} title={t('news.title')} italic={t('news.titleItalic')} subtitle={t('news.subtitle')} />

      {/* Newspaper front page: a paper sheet on the page */}
      <section className="relative mx-auto w-[calc(100%-2rem)] max-w-7xl my-6 md:my-10 px-5 md:px-12 py-8 md:py-12 bg-[#FAF7EF] border border-slate-300 shadow-[0_10px_40px_rgba(15,23,42,0.08)]">
        {/* Paper grain: a small repeating speckle tile (a full-size noise filter is slow on old phones) */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-90" style={{ backgroundImage: getNoiseTile() ?? undefined, backgroundSize: '64px 64px' }} />

        {/* Masthead */}
        <header className="relative mb-8 md:mb-10">
          <div aria-hidden="true" className="border-t-[4px] border-slate-900" />
          <div className="flex items-center justify-between gap-4 py-2.5 text-sm font-sans font-medium text-slate-600">
            <span>{t('events.vienna')}</span>
            <span>{longDate(new Date(), t('common.locale'), { weekday: true })}</span>
          </div>
          <div aria-hidden="true" className="border-t border-slate-900" />

          <div className="text-center py-4 md:py-5">
            <p className="font-serif font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-tight uppercase text-slate-900 leading-none">
              The MCA Gazette
            </p>
            <p className="mt-2 font-serif italic text-sm text-slate-600">{t('news.tagline')}</p>
          </div>

          <div aria-hidden="true" className="border-t border-slate-900" />
          <div aria-hidden="true" className="border-t-[4px] border-slate-900 mt-1" />
        </header>

        {loading ? (
          <div className="flex justify-center py-32">
            <Loader2 className="animate-spin text-brand-gold" size={44} />
          </div>
        ) : posts.length > 0 ? (
          <div className="relative space-y-12 md:space-y-16">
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
              <article className="border-b border-slate-900 pb-12 md:pb-16">
                <Link to={`/news/${lead.slug || lead.id}`} className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <span className="block aspect-[16/10] overflow-hidden border border-slate-300 bg-slate-100 lg:col-span-7">
                    {!lead.photoPending && <Photo eager src={lead.imageUrl} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />}
                  </span>
                  <span className="block lg:col-span-5">
                    <span className="mb-3 block text-sm font-semibold text-brand-gold-deep">{t('news.latest')}</span>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold leading-[1.15] text-slate-900 group-hover:text-[#0066B3] transition-colors">{plain(inLanguage(lead, 'title', lang))}</h2>
                    <span className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-slate-600">
                      <span>{longDate(lead.createdAt, t('common.locale'))}</span>
                      {photoCount(lead) > 0 && <span>{t('siteUi.news.photos', { n: photoCount(lead) + 1 })}</span>}
                    </span>
                    <span className="mt-5 font-serif text-base md:text-lg leading-relaxed text-slate-700 line-clamp-5">{plain(inLanguage(lead, 'content', lang))}</span>
                    <span className="mt-5 inline-flex items-center gap-2 font-semibold text-slate-900 group-hover:text-brand-blue transition-colors">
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
                {!word && <h2 className="mb-8 border-b border-slate-300 pb-3 font-serif text-2xl md:text-3xl text-slate-900">{t('news.moreNews')}</h2>}
                <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {visible.map((post) => <PostCard key={post.id} post={post} />)}
                </div>
                {rest.length > visible.length && (
                  <div className="mt-12 text-center">
                    <button
                      type="button"
                      onClick={() => setShown((n) => n + PAGE_SIZE)}
                      className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-slate-900 bg-white px-8 font-semibold text-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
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

      {/* Broadsheet Newsletter Suite */}
      <section className="py-16 md:py-24 px-6 bg-[#0A1128] text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-serif mb-4 tracking-tight">
            {t('news.newsletter.title')} <span className="italic text-brand-gold font-light">{t('news.newsletter.titleItalic')}</span>
          </h2>
          <p className="text-sm md:text-base text-slate-300 font-sans font-normal leading-relaxed mb-8 max-w-2xl mx-auto">
            {t('news.newsletter.desc')}
          </p>
          <NewsletterForm variant="dark" />
        </div>
      </section>
    </div>
  );
}
