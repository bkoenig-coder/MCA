import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import SEO from '../components/SEO';
import { plain } from '../lib/utils';
import { useTranslation } from "react-i18next";
import { BackLink, BUTTON_PLAIN, PAGE_TOP, TEXT_LINK } from "../components/PageParts";
import { MorePictures } from "../components/Related";
import { galleryCategory } from "../lib/categories";
import {
  db,
  doc,
  onSnapshot,
  handleFirestoreError,
  OperationType,
} from "../firebase";

import { getFallbackGalleryItem } from "../data/fallbackContent";

export default function GalleryDetails() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const unsubscribe = onSnapshot(
      doc(db, "gallery", id),
      (doc) => {
        if (doc.exists()) {
          setItem({ id: doc.id, ...doc.data() });
        } else {
          const fallback = getFallbackGalleryItem(id);
          if (fallback) {
            setItem(fallback);
          } else {
            navigate("/gallery");
          }
        }
        setLoading(false);
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, `gallery/${id}`);
        const fallback = getFallbackGalleryItem(id);
        if (fallback) {
          setItem(fallback);
        } else {
          navigate("/gallery");
        }
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-brand-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!item) return null;

  const lang = i18n.language;
  const dTitle =
    lang === "mn"
      ? item.titleMn || item.title
      : lang === "de"
        ? item.titleDe || item.title
        : lang === "tr"
          ? item.titleTr || item.titleEn || item.title
          : item.titleEn || item.title;
  const dArtist =
    lang === "mn"
      ? item.artistMn || item.artist
      : lang === "de"
        ? item.artistDe || item.artist
        : lang === "tr"
          ? item.artistTr || item.artistEn || item.artist
          : item.artistEn || item.artist;
  const dDesc =
    lang === "mn"
      ? item.descriptionMn || item.description
      : lang === "de"
        ? item.descriptionDe || item.description
        : lang === "tr"
          ? item.descriptionTr || item.descriptionEn || item.description
          : item.descriptionEn || item.description;
  const dCat = galleryCategory(t, lang, item);

  const galleryPlates: string[] = Array.isArray(item?.galleryImages)
    ? item.galleryImages.filter((img: any) => typeof img === 'string' && img.trim().length > 0)
    : (typeof item?.galleryImages === 'string' && item.galleryImages.trim()
        ? item.galleryImages.split(/[,;\n]/).map((s: string) => s.trim().replace(/^["']|["']$/g, '')).filter((s: string) => s.length > 0 && (s.startsWith('http://') || s.startsWith('https://') || s.startsWith('/')))
        : []);

  const share = () => {
    const shareUrl = 'https://mongoliancenter.org' + window.location.pathname;
    (navigator.share
      ? navigator.share({ title: dTitle, text: t('pagesMisc.gallery.shareText', { title: dTitle, artist: dArtist || t('pagesMisc.gallery.anonymous') }), url: shareUrl })
      : Promise.reject(new Error('share unsupported'))
    ).catch(() => {
      navigator.clipboard.writeText(shareUrl);
      alert(t('pagesMisc.gallery.copied'));
    });
  };

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      <SEO title={dTitle} description={plain(dDesc).slice(0, 160)} />
      <div className="mx-auto max-w-7xl px-6 pb-16 md:pb-20 lg:px-8">
        <BackLink to="/gallery">{t('gallery.back')}</BackLink>

        <article className="grid gap-x-14 gap-y-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {[item.imageUrl, ...galleryPlates].filter(Boolean).map((src: string) => (
              <img key={src} src={src} alt={dTitle} referrerPolicy="no-referrer" className="max-h-[46rem] w-full bg-brand-mist object-contain" />
            ))}
          </div>
          <div className="lg:col-span-4">
            <h1 className="text-3xl md:text-4xl">{dTitle}</h1>
            <p className="mt-3 text-lg text-slate-700">{[dArtist || t('pagesMisc.gallery.anonymous'), item.year, dCat].filter(Boolean).join(', ')}</p>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-800">
              {(dDesc || t('pagesMisc.gallery.noDesc')).split(/\r?\n\s*\r?\n/).map((text: string) => text.trim()).filter(Boolean).map((text: string, n: number) => (
                <p key={n} className="whitespace-pre-line">{text}</p>
              ))}
            </div>
            <Link to="/contact" className={`mt-8 ${BUTTON_PLAIN}`}>{t('pagesMisc.gallery.inquire')}</Link>
            <p className="mt-3"><button type="button" onClick={share} className={`min-h-11 ${TEXT_LINK}`}>{t('pagesMisc.gallery.shareLabel')}</button></p>
          </div>
        </article>

        <MorePictures id={item.id} />
      </div>
    </div>
  );
}
