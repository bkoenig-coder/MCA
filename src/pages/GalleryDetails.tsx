import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Share2 } from "lucide-react";
import {
  db,
  doc,
  onSnapshot,
  handleFirestoreError,
  OperationType,
} from "../firebase";
import { getFallbackGalleryItem } from "../data/fallbackContent";
import { galleryCategory } from "../lib/categories";
import { cn, plain } from '../lib/utils';
import { DetailTop, DETAIL_TITLE, Paragraphs } from "../components/DetailParts";
import { BUTTON_LINE, BUTTON_MAIN, Part, Waiting } from "../components/PageParts";
import { cleanImageUrl } from "../components/Photo";
import PhotoSlides from "../components/PhotoSlides";
import { MorePictures } from "../components/Related";
import SEO from '../components/SEO';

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

  if (loading) return <Waiting className="on-black min-h-screen items-center" />;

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

  const shareUrl = 'https://mongoliancenter.org' + window.location.pathname;
  const share = () => {
    const sent = navigator.share
      ? navigator.share({
          title: dTitle,
          text: t('pagesMisc.gallery.shareText', { title: dTitle, artist: dArtist || t('pagesMisc.gallery.anonymous') }),
          url: shareUrl,
        })
      : Promise.reject(new Error('share unsupported'));
    sent.catch((e: Error) => {
      if (e?.name === 'AbortError') return; // the visitor closed the phone's share window
      navigator.clipboard.writeText(shareUrl);
      alert(t('pagesMisc.gallery.copied'));
    });
  };

  const photos: string[] = Array.from(new Set([item.imageUrl, ...galleryPlates].map(cleanImageUrl).filter(Boolean)));

  return (
    <>
      <SEO title={dTitle} description={plain(dDesc).slice(0, 160)} />
      <DetailTop to="/gallery" back={t('gallery.back')} picture={photos.length > 0 && <PhotoSlides photos={photos} title={dTitle} />}>
        <p className="font-semibold">{[dCat || t('pagesMisc.gallery.category'), item.year].filter(Boolean).join(' · ')}</p>
        <h1 className={cn(DETAIL_TITLE, "mt-2 lg:text-[4rem]")}>{dTitle}</h1>
        <p className="mt-3 text-lg text-fg/85">{dArtist || t('pagesMisc.gallery.anonymous')}</p>
        <div className="mt-7 flex flex-wrap gap-2.5 md:mt-10">
          <Link to="/contact" className={BUTTON_MAIN}>{t('pagesMisc.gallery.inquire')}</Link>
          <button type="button" onClick={share} className={BUTTON_LINE}><Share2 size={20} aria-hidden="true" /> {t('pagesMisc.gallery.shareLabel')}</button>
        </div>
      </DetailTop>

      <Part>{dDesc ? <Paragraphs text={dDesc} className="max-w-[48rem]" /> : <p>{t('pagesMisc.gallery.noDesc')}</p>}</Part>

      <MorePictures id={item.id} />
    </>
  );
}
