import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { db, collection, onSnapshot, query, orderBy, handleFirestoreError, OperationType } from '../firebase';
import { cn } from '../lib/utils';
import { KeyLine } from '../components/MongolianDesign';
import PageHeader from '../components/PageHeader';
import { BUTTON_MAIN, tab, TABS, Waiting, WRAP } from '../components/PageParts';
import { PhotoBand } from '../components/PhotoBand';
import PictureWall from '../components/PictureWall';

export default function Gallery() {
  const { t } = useTranslation();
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
    <>
      <PageHeader photo="bichig-script" tag={t('gallery.tag')} title={`${t('gallery.title')} ${t('gallery.titleItalic')}`} subtitle={t('gallery.subtitle')} />

      <section className="on-black">
        {categories.length > 2 && (
          <div className={cn(WRAP, 'py-6 md:py-9')}>
            <div className={TABS} role="group" aria-label={t('gallery.tag')}>
              {categories.map((cat) => (
                <button key={cat.id} type="button" aria-pressed={filter === cat.id} onClick={() => setFilter(cat.id)} className={tab(filter === cat.id)}>{cat.label}</button>
              ))}
            </div>
          </div>
        )}

        {/* The wall of pictures, from edge to edge */}
        {loading ? (
          <Waiting className="min-h-[50vh]" />
        ) : filteredArt.length > 0 ? (
          <PictureWall art={filteredArt} details />
        ) : (
          <p className="title-3 px-5 py-28 text-center font-head">{t('siteUi.gallery.empty')}</p>
        )}
      </section>

      {/* For artists */}
      <KeyLine />
      <PhotoBand photo="felt" focus="50% 70%" title={`${t('gallery.submission.title')} ${t('gallery.submission.titleItalic')}`} text={t('gallery.submission.desc')}>
        <Link to="/contact" className={BUTTON_MAIN}>{t('gallery.submission.cta')}</Link>
      </PhotoBand>
    </>
  );
}
