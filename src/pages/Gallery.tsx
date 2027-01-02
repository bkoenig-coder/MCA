import PageHeader from '../components/PageHeader';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import { PAGE_TOP, TEXT_LINK } from '../components/PageParts';
import { inLanguage } from '../lib/categories';
import { cn } from '@/src/lib/utils';
import { db, collection, onSnapshot, query, orderBy, handleFirestoreError, OperationType } from '../firebase';


export default function Gallery() {
  const { t, i18n } = useTranslation();
  const [filter, setFilter] = useState('All');
  const [artworks, setArtworks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setArtworks(items);
      } else {
        setArtworks([]);
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'gallery');
      setArtworks([]);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  
  const categories = [
    { id: 'All', label: t('gallery.all') },
    { id: 'Traditional', label: t('gallery.traditional') },
    { id: 'Contemporary', label: t('gallery.contemporary') },
    { id: 'Cross-Cultural', label: t('gallery.crossCultural') },
    { id: 'Artifact Heritage', label: t('siteUi.gallery.artifact') },
  ].filter((cat) => cat.id === 'All' || artworks.some((art) => art.category === cat.id)); // no button that leads to an empty page

  const filteredArt = artworks.filter(art => filter === 'All' || art.category === filter);

  return (
    <div className={PAGE_TOP}>
      {/* Header */}
      <PageHeader title={t('nav.gallery')} subtitle={t('siteUi.plain.gallery')}>
        {categories.length > 2 && <div className="flex flex-wrap gap-3" role="group" aria-label={t('events.category')}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={filter === cat.id}
              onClick={() => setFilter(cat.id)}
              className={cn(
                'min-h-11 px-5 rounded text-sm font-semibold transition-colors border',
                filter === cat.id
                  ? 'bg-brand-blue border-brand-blue text-white'
                  : 'border-slate-400 text-brand-ink hover:border-brand-blue hover:text-brand-blue'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>}
      </PageHeader>

      {/* Gallery Grid */}
      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-blue border-t-transparent" />
            </div>
          ) : filteredArt.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12 md:gap-y-16">
              {filteredArt.map((art) => {
                const lang = i18n.language;
                const title = inLanguage(art, 'title', lang);
                const artist = inLanguage(art, 'artist', lang).trim();
                return (
                  <figure key={art.id}>
                    <Link to={`/gallery/${art.id}`} className="group block">
                      <span className="block aspect-[3/2] overflow-hidden">
                        <Photo src={art.imageUrl} alt={title} className="h-full w-full object-cover" />
                      </span>
                      <figcaption className="mt-3">
                        <span className="text-lg font-semibold text-brand-ink group-hover:text-brand-blue group-hover:underline underline-offset-4 md:text-xl">{title}</span>
                        <span className="mt-0.5 block text-slate-700">{[artist && `${t('gallery.by')} ${artist}`, art.year].filter(Boolean).join(', ')}</span>
                      </figcaption>
                    </Link>
                  </figure>
                );
              })}
            </div>
          ) : (
            <p className="text-lg text-slate-800">{t('siteUi.gallery.empty')}</p>
          )}
        </div>
      </section>

      <section className="bg-brand-mist py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-3 px-6 lg:grid-cols-12 lg:px-8">
          <h2 className="text-2xl lg:col-span-5">{t('gallery.submission.title')} {t('gallery.submission.titleItalic')}</h2>
          <p className="text-lg leading-relaxed text-slate-800 lg:col-span-7">
            {t('gallery.submission.desc')} <Link to="/contact" className={TEXT_LINK}>{t('gallery.submission.cta')}</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
