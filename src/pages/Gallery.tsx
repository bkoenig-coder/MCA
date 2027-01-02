import { motion, AnimatePresence } from 'motion/react';
import PageHeader from '../components/PageHeader';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import { BUTTON_BLUE, PAGE_TOP, PILLS } from '../components/PageParts';
import SectionHeading from '../components/heritage/SectionHeading';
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
        {categories.length > 2 && <div className={PILLS} role="group" aria-label={t('gallery.tag')}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={filter === cat.id}
              onClick={() => setFilter(cat.id)}
              className={cn(
                'min-h-11 shrink-0 whitespace-nowrap rounded-full border px-5 text-[15px] font-semibold transition-colors',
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
      <section className="relative bg-white py-8 md:py-20">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-12 h-12 border-4 border-brand-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredArt.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 md:gap-y-16">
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
                      <div className="relative -mx-5 aspect-[4/3] overflow-hidden bg-brand-indigo sm:mx-0 sm:aspect-[16/10] sm:rounded-2xl">
                        <Photo src={art.imageUrl} sizes="(max-width: 639px) 60vw, (max-width: 1023px) 50vw, 620px" alt={dTitle} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="pt-3.5 md:pt-5">
                        <span className="text-[15px] font-semibold text-brand-gold-deep">{dCat}</span>
                        <h3 className="mt-0.5 text-[1.65rem] leading-tight md:text-3xl font-serif text-brand-ink group-hover:text-brand-blue transition-colors">{dTitle}</h3>
                        <p className="mt-1 text-base text-slate-600">{[dArtist && `${t('gallery.by')} ${dArtist}`, art.year].filter(Boolean).join(' • ')}</p>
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

      {/* For artists */}
      <section className="bg-[#FBF6EA] py-12 md:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 sm:text-center lg:px-8">
          <SectionHeading
            title={`${t('gallery.submission.title')} ${t('gallery.submission.titleItalic')}`}
            intro={t('gallery.submission.desc')}
            className="sm:mx-auto"
          />
          <Link to="/contact" className={`${BUTTON_BLUE} mt-7 w-full sm:w-auto`}>{t('gallery.submission.cta')}</Link>
        </div>
      </section>
    </div>
  );
}
