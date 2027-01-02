import { useState, useEffect } from 'react';
import { db, collection, getPostTexts, onSnapshot, query, orderBy, handleFirestoreError, OperationType } from '../firebase';
import { Link } from 'react-router-dom';
import { Loader2, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { plain } from '../lib/utils';
import { inLanguage } from '../lib/categories';
import { BUTTON_PLAIN, PAGE_TOP } from '../components/PageParts';
import Photo from '../components/Photo';
import PostCard from '../components/PostCard';
import { longDate } from '../lib/dates';
import NewsletterForm from '../components/NewsletterForm';
import { CloudGroup } from '../components/Clouds';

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
      <section className="mx-auto max-w-7xl px-6 py-8 md:py-10 lg:px-8">
        <header className="mb-8 border-t-4 border-b border-brand-ink md:mb-10">
          <div className="flex items-baseline justify-between gap-4 border-b border-brand-ink py-2 text-slate-700">
            <span>{t('events.vienna')}</span>
            <span>{longDate(new Date(), t('common.locale'), { weekday: true })}</span>
          </div>
          <div className="items-center justify-between gap-10 py-5 sm:flex">
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl">The MCA Gazette</h1>
              <p className="mt-2 font-serif text-lg text-slate-700">{t('news.tagline')}</p>
            </div>
            <CloudGroup className="relative mt-5 h-24 w-60 shrink-0 sm:mt-0 lg:h-32 lg:w-80" />
          </div>
        </header>

        {loading ? (
          <div className="flex justify-center py-32">
            <Loader2 className="animate-spin text-brand-blue" size={44} />
          </div>
        ) : posts.length > 0 ? (
          <div className="relative space-y-10 md:space-y-14">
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
              <article className="border-b border-slate-900 pb-10 md:pb-14">
                <Link to={`/news/${lead.slug || lead.id}`} className="group grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
                  <span className="block aspect-[16/10] overflow-hidden bg-brand-mist lg:col-span-7">
                    {!lead.photoPending && <Photo eager src={lead.imageUrl} alt="" className="h-full w-full object-cover" />}
                  </span>
                  <span className="block lg:col-span-5">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold leading-[1.15] text-slate-900 group-hover:text-brand-blue transition-colors">{plain(inLanguage(lead, 'title', lang))}</h2>
                    <span className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-slate-600">
                      <span>{longDate(lead.createdAt, t('common.locale'))}</span>
                      {photoCount(lead) > 0 && <span>{t('siteUi.news.photos', { n: photoCount(lead) + 1 })}</span>}
                    </span>
                    <span className="mt-5 font-serif text-base md:text-lg leading-relaxed text-slate-700 line-clamp-5">{plain(inLanguage(lead, 'content', lang))}</span>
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
                  <div className="mt-12">
                    <button
                      type="button"
                      onClick={() => setShown((n) => n + PAGE_SIZE)}
                      className={BUTTON_PLAIN}
                    >
                      {t('siteUi.news.showMore')}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <p className="py-10 font-serif text-xl text-slate-800">{t('news.noNews')}</p>
        )}
      </section>

      <section className="bg-brand-mist py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-5 px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="text-2xl">{t('siteUi.plain.newsletter')}</h2>
            <p className="mt-2 leading-relaxed text-slate-800">{t('news.newsletter.desc')}</p>
          </div>
          <div className="lg:col-span-7"><NewsletterForm /></div>
        </div>
      </section>
    </div>
  );
}
