import { motion, AnimatePresence } from 'motion/react';
import PageHeader from '../components/PageHeader';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import { PAGE_TOP } from '../components/PageParts';
import { galleryCategory, inLanguage } from '../lib/categories';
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
      <PageHeader photo="script" tag={t('gallery.tag')} title={t('gallery.title')} italic={t('gallery.titleItalic')} subtitle={t('gallery.subtitle')}>
        {categories.length > 2 && <div className="flex flex-wrap gap-3" role="group" aria-label={t('gallery.tag')}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={filter === cat.id}
              onClick={() => setFilter(cat.id)}
              className={cn(
                'min-h-11 px-5 rounded-full text-sm font-semibold transition-colors border',
                filter === cat.id
                  ? 'bg-brand-gold text-brand-ink border-brand-gold'
                  : 'bg-brand-indigo/60 text-white border-white/45 hover:border-white hover:bg-brand-indigo'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>}
      </PageHeader>

      {/* Gallery Grid */}
      <section className="py-14 md:py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-12 h-12 border-4 border-brand-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredArt.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12 md:gap-y-16">
              <AnimatePresence mode="popLayout">
                {filteredArt.map((art) => {
                  const lang = i18n.language;
                  const dTitle = inLanguage(art, 'title', lang);
                  const dArtist = inLanguage(art, 'artist', lang);
                  const dCat = galleryCategory(t, lang, art);
                  return (
                  <motion.div
                    key={art.id}
                    layout
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="group relative"
                  >
                    <Link to={`/gallery/${art.id}`}>
                      <div className="aspect-[16/10] rounded-2xl overflow-hidden relative">
                        <Photo src={art.imageUrl} alt={dTitle} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="pt-5 px-1">
                        <span className="text-sm font-medium text-brand-gold-deep">{dCat}</span>
                        <h3 className="mt-1 text-2xl md:text-3xl font-serif text-brand-ink group-hover:text-brand-blue transition-colors">{dTitle}</h3>
                        <p className="mt-1.5 text-base text-slate-600">{[dArtist && `${t('gallery.by')} ${dArtist}`, art.year].filter(Boolean).join(' • ')}</p>
                      </div>
                    </Link>
                  </motion.div>
                );
                })}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-brand-ink/5">
              <p className="text-brand-ink/65 italic">{t('siteUi.gallery.empty')}</p>
            </div>
          )}
        </div>
      </section>

      {/* Artist Submission CTA */}
      <section className="bg-[#FBF6EA] py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif leading-tight text-brand-ink text-balance">
            {t('gallery.submission.title')} {t('gallery.submission.titleItalic')}
          </h2>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">{t('gallery.submission.desc')}</p>
          <Link to="/contact" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-ink px-8 font-semibold text-white hover:bg-brand-blue transition-colors">
            {t('gallery.submission.cta')}
          </Link>
        </div>
      </section>
    </div>
  );
}
