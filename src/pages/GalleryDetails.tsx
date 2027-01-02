import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import SEO from '../components/SEO';
import { plain } from '../lib/utils';
import { useTranslation } from "react-i18next";
import { Share2 } from "lucide-react";
import { BackLink, BUTTON_BLUE, PAGE_TOP } from "../components/PageParts";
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

  return (
    <div className={`${PAGE_TOP} bg-white px-5 pb-14 sm:px-6 md:pb-20`}>
      <SEO title={dTitle} description={plain(dDesc).slice(0, 160)} />
      <div className="mx-auto max-w-5xl">
        <BackLink to="/gallery">{t('gallery.back')}</BackLink>

        <motion.article initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <header className="mb-5 md:mb-10 lg:text-center">
            <p className="text-[15px] font-semibold text-brand-gold-deep">{[dCat || t('pagesMisc.gallery.category'), item.year].filter(Boolean).join(' · ')}</p>
            <h1 className="max-sm:long-words mt-1.5 text-[2.1rem] leading-[1.1] text-brand-ink md:text-5xl lg:mt-3 lg:text-6xl">{dTitle}</h1>
            <p className="mt-2 text-base text-slate-600 md:mt-4 md:text-lg">{dArtist || t('pagesMisc.gallery.anonymous')}</p>
          </header>

          {/* The whole picture, on a soft copy of itself */}
          <div className="relative -mx-5 flex items-center justify-center overflow-hidden bg-brand-indigo sm:mx-0 sm:rounded-xl">
            <img src={item.imageUrl} alt="" className="pointer-events-none absolute inset-0 h-full w-full scale-110 select-none object-cover opacity-45 blur-2xl" referrerPolicy="no-referrer" />
            <img src={item.imageUrl} alt={dTitle} className="relative max-h-[78svh] w-full object-contain md:max-h-[40rem]" referrerPolicy="no-referrer" />
          </div>

          <div className="mx-auto mt-6 max-w-3xl md:mt-12">
            {dDesc ? (
              <div className="space-y-5 text-[17px] leading-[1.7] text-slate-800 md:space-y-7 md:text-xl md:leading-[1.75]">
                {dDesc.split(/\r?\n\s*\r?\n/).map((text: string) => text.trim()).filter(Boolean).map((text: string, n: number) => (
                  <p key={n} className="whitespace-pre-line [overflow-wrap:anywhere]">{text}</p>
                ))}
              </div>
            ) : (
              <p className="text-[17px] text-slate-600">{t('pagesMisc.gallery.noDesc')}</p>
            )}

            <div className="mt-7 flex flex-col gap-2 border-t border-brand-ink/15 pt-6 sm:flex-row sm:items-center sm:gap-6 md:mt-10">
              <Link to="/contact" className={BUTTON_BLUE}>{t('pagesMisc.gallery.inquire')}</Link>
              <button type="button" onClick={share} className="inline-flex min-h-12 items-center justify-center gap-2.5 text-[17px] font-semibold text-brand-blue transition-colors hover:text-brand-ink">
                <Share2 size={19} aria-hidden="true" /> {t('pagesMisc.gallery.shareLabel')}
              </button>
            </div>

            {galleryPlates.length > 0 && (
              <div className="mt-10 md:mt-16">
                <h2 className="text-[1.75rem] leading-tight text-brand-ink md:text-4xl">{t('pagesMisc.gallery.moreImages', { count: galleryPlates.length })}</h2>
                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-5">
                  {galleryPlates.map((url: string, n: number) => (
                    <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="group block aspect-[4/3] overflow-hidden rounded-lg bg-brand-indigo">
                      <img loading="lazy" decoding="async" src={url} alt={t('pagesMisc.gallery.plateAlt', { title: dTitle, n: n + 1 })} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.article>
      </div>

      <MorePictures id={item.id} />
    </div>
  );
}
