import { useState, useEffect } from "react";
import { renderInline } from '../lib/renderInline';
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  db,
  doc,
  getDoc,
  getDocs,
  collection,
  query,
  where,
  OperationType,
  handleFirestoreError,
} from "../firebase";
import { ArrowLeft, Loader2, Facebook, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { UlziiSymbol } from '../components/MongolianDesign';
import SEO from '../components/SEO';
import { plain, withoutIcons } from '../lib/utils';
import { useTranslation } from "react-i18next";
import { BackLink, PAGE_TOP, TEXT_LINK } from "../components/PageParts";
import { MoreNews } from "../components/Related";
import { cleanImageUrl } from "../components/Photo";
import { longDate } from "../lib/dates";

import { getFallbackPost } from "../data/fallbackContent";

export default function NewsDetails() {
  const { t, i18n } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) return;
      try {
        const q = query(collection(db, "posts"), where("slug", "==", id));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const docSnap = querySnapshot.docs[0];
          setPost({ id: docSnap.id, ...docSnap.data() });
        } else {
          const docRef = doc(db, "posts", id);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setPost({ id: docSnap.id, ...docSnap.data() });
          } else {
            const fallback = getFallbackPost(id);
            if (fallback) {
              setPost(fallback);
            } else {
              setError(t("news.details.notFound"));
            }
          }
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `posts/${id}`);
        const fallback = getFallbackPost(id);
        if (fallback) {
          setPost(fallback);
        } else {
          setError(t("news.details.notFound"));
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, t]);

  const rawGallery: string[] = Array.isArray(post?.galleryImages)
    ? post.galleryImages.filter((img: any) => typeof img === 'string' && img.trim().length > 0)
    : (typeof post?.galleryImages === "string" && post.galleryImages.trim()
        ? post.galleryImages.split(/[,;\n]/).map((s: string) => s.trim().replace(/^["']|["']$/g, '')).filter((s: string) => s.length > 0 && (s.startsWith('http://') || s.startsWith('https://') || s.startsWith('/') || s.startsWith('data:')))
        : []);

  const allPhotos: string[] = [
    post?.imageUrl,
    ...rawGallery
  ].map(cleanImageUrl).filter(Boolean);

  const uniquePhotos: string[] = Array.from(new Set(allPhotos));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      if (e.key === "Escape") {
        setIsLightboxOpen(false);
      } else if (e.key === "ArrowLeft" && uniquePhotos.length > 1) {
        setCurrentSlide((prev) => (prev - 1 + uniquePhotos.length) % uniquePhotos.length);
      } else if (e.key === "ArrowRight" && uniquePhotos.length > 1) {
        setCurrentSlide((prev) => (prev + 1) % uniquePhotos.length);
      }
    };

    if (isLightboxOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, uniquePhotos.length]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <Loader2 className="animate-spin text-brand-blue" size={40} />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className={`${PAGE_TOP} min-h-[70vh] bg-white`}>
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <h1 className="mb-5 text-3xl">{error || t('common.error.unexpected')}</h1>
          <Link to="/news" className={TEXT_LINK}>{t('news.details.back')}</Link>
        </div>
      </div>
    );
  }

  const lang = i18n.language;
  const dTitle = plain(
    lang === "mn"
      ? post.titleMn || post.title
      : lang === "de"
        ? post.titleDe || post.title
        : lang === "tr"
          ? post.titleTr || post.titleEn || post.title
          : post.titleEn || post.title
  );
  const dContent =
    lang === "mn"
      ? post.contentMn || post.content
      : lang === "de"
        ? post.contentDe || post.content
        : lang === "tr"
          ? post.contentTr || post.contentEn || post.content
          : post.contentEn || post.content;

  const shareUrl = "https://mongoliancenter.org" + window.location.pathname + "?v=new";
  const shareTitle = dTitle;

  const handleShare = (platform: string) => {
    let url = "";
    switch (platform) {
      case "facebook":
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case "linkedin":
        url = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareTitle)}`;
        break;
    }
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const showSlide = (step: number) => setCurrentSlide((prev) => (prev + step + uniquePhotos.length) % uniquePhotos.length);

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      <SEO title={dTitle} description={plain(dContent).slice(0, 160)} type="article" />
      <div className="mx-auto max-w-5xl px-6 pb-12">
        <BackLink to="/news">{t("news.details.back")}</BackLink>

        <article>
          <h1 className="font-serif text-3xl leading-[1.15] sm:text-4xl md:text-5xl">{dTitle}</h1>
          <p className="mt-5 border-y border-slate-300 py-3 text-slate-700">
            {[longDate(post.createdAt, t("common.locale")), t("pagesMisc.newsDetails.byline")].filter(Boolean).join(", ")}
          </p>

          {uniquePhotos.length > 0 && (
            <div className="my-8">
              <button type="button" onClick={() => setIsLightboxOpen(true)} className="block w-full cursor-zoom-in bg-brand-mist" aria-label={t("pagesMisc.newsDetails.viewFull")}>
                <img
                  src={uniquePhotos[currentSlide]}
                  alt={t("pagesMisc.newsDetails.photoAlt", { title: dTitle, n: currentSlide + 1 })}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[38rem] w-full object-contain"
                />
              </button>
              {uniquePhotos.length > 1 && (
                <div className="mt-3 flex items-center justify-between gap-4">
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {uniquePhotos.map((photoUrl, idx) => (
                      <button
                        key={photoUrl}
                        type="button"
                        onClick={() => setCurrentSlide(idx)}
                        aria-label={t("pagesMisc.common.goToSlide", { n: idx + 1 })}
                        aria-pressed={idx === currentSlide}
                        className={`h-14 w-20 shrink-0 border-2 ${idx === currentSlide ? "border-brand-blue" : "border-transparent hover:border-slate-400"}`}
                      >
                        <img loading="lazy" decoding="async" src={photoUrl} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                      </button>
                    ))}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button type="button" onClick={() => showSlide(-1)} className="flex h-11 w-11 items-center justify-center rounded border border-slate-400 hover:border-brand-blue hover:text-brand-blue" aria-label={t("pagesMisc.common.prevImage")}>
                      <ChevronLeft size={22} />
                    </button>
                    <button type="button" onClick={() => showSlide(1)} className="flex h-11 w-11 items-center justify-center rounded border border-slate-400 hover:border-brand-blue hover:text-brand-blue" aria-label={t("pagesMisc.common.nextImage")}>
                      <ChevronRight size={22} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="font-serif max-w-3xl space-y-5 text-lg leading-[1.75] text-brand-ink md:text-xl">
            {(() => {
              if (!dContent) return null;
              // Split by double line breaks or single line breaks
              const rawBlocks = withoutIcons(dContent).split(/\r?\n/);
              // Group text into logical paragraphs
              const blocks: string[] = [];
              let currentBlock = "";

              rawBlocks.forEach((line: string) => {
                const trimmed = line.trim();
                if (!trimmed) {
                  if (currentBlock) {
                    blocks.push(currentBlock);
                    currentBlock = "";
                  }
                } else if (trimmed.startsWith('#') || trimmed.startsWith('"') || trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
                  if (currentBlock) {
                    blocks.push(currentBlock);
                    currentBlock = "";
                  }
                  blocks.push(trimmed);
                } else {
                  if (currentBlock) {
                    currentBlock += " " + trimmed;
                  } else {
                    currentBlock = trimmed;
                  }
                }
              });
              if (currentBlock) blocks.push(currentBlock);

              // If splitting yielded only 1 huge block, fall back to line by line so spacing is enforced
              const paragraphs = blocks.length > 0 ? blocks : [dContent];

              return paragraphs.map((text: string, pIdx: number) => {
                // Pull Quote
                if (
                  (text.startsWith('"') && text.endsWith('"') && text.length > 10) ||
                  text.startsWith('>')
                ) {
                  return (
                    <blockquote
                      key={pIdx}
                      className="my-8 border-l-4 border-brand-blue pl-6 font-serif text-xl md:text-2xl"
                    >
                      {renderInline(text.replace(/(^"|"$|^>\s*)/g, ""))}
                    </blockquote>
                  );
                }

                // Subheading
                const isMarkdownHeading = text.startsWith("#") && /^#{1,6}\s/.test(text);
                if (isMarkdownHeading) {
                  const headingText = text.replace(/^#+\s+/, "");
                  return (
                    <h2
                      key={pIdx}
                      className="mt-10 font-serif text-2xl md:text-3xl"
                    >
                      {renderInline(headingText)}
                    </h2>
                  );
                }

                // Bullet points
                if (text.startsWith('- ') || text.startsWith('• ')) {
                  return (
                    <div key={pIdx} className="flex items-start gap-3 pl-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-3 shrink-0" />
                      <p className="text-slate-900 font-serif text-lg md:text-xl leading-relaxed">
                        {renderInline(text.replace(/^[-•]\s*/, ""))}
                      </p>
                    </div>
                  );
                }

                // Paragraph
                return (
                  <p
                    key={pIdx}
                    className="whitespace-pre-line"
                  >
                    {renderInline(text)}
                  </p>
                );
              });
            })()}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 border-t border-slate-300 pt-3">
            <span className="font-semibold">{t("pagesMisc.newsDetails.shareArticle")}</span>
            <button type="button" onClick={() => handleShare("facebook")} className={`min-h-11 ${TEXT_LINK}`}>Facebook</button>
            <button type="button" onClick={() => handleShare("linkedin")} className={`min-h-11 ${TEXT_LINK}`}>LinkedIn</button>
            <button type="button" onClick={handleCopyLink} className={`min-h-11 ${TEXT_LINK}`}>{copied ? t("siteUi.plain.copied") : t("pagesMisc.common.copyLink")}</button>
          </div>
        </article>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-16 md:pb-20 lg:px-8"><MoreNews id={post.id} /></div>

      {/* Full Picture Lightbox Modal (Fixed overlay outside transformed containers) */}
      <AnimatePresence>
        {isLightboxOpen && uniquePhotos.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[9999] bg-slate-950/95 flex flex-col justify-between p-2 sm:p-4 md:p-6 select-none"
            onClick={() => setIsLightboxOpen(false)}
          >
            {/* Lightbox Top Header */}
            <div 
              className="flex items-center justify-between z-10 max-w-[98vw] mx-auto w-full text-white/90 px-2 pt-1"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <UlziiSymbol className="w-5 h-5 text-brand-gold shrink-0" />
                <div>
                  <span className="text-sm font-sans font-semibold text-amber-300 block">
                    {t("pagesMisc.newsDetails.lightboxHeader")}
                  </span>
                  <span className="text-xs text-white/70 font-serif truncate max-w-[240px] sm:max-w-md block">
                    {dTitle}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {uniquePhotos.length > 1 && (
                  <span className="text-xs font-sans font-bold bg-white/10 px-3 py-1 rounded text-amber-200">
                    {currentSlide + 1} / {uniquePhotos.length}
                  </span>
                )}
                <button
                  onClick={() => setIsLightboxOpen(false)}
                  className="p-2.5 rounded-full bg-white/15 hover:bg-brand-gold hover:text-slate-950 text-white transition-colors flex items-center justify-center border border-white/10"
                  aria-label={t("pagesMisc.newsDetails.closeFull")}
                >
                  <X size={22} />
                </button>
              </div>
            </div>

            {/* Main Full Image View Area (Autoresponsive maximum size) */}
            <div 
              className="relative flex-1 flex items-center justify-center max-w-[98vw] w-full my-1 sm:my-2 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  src={uniquePhotos[currentSlide]}
                  alt={t("pagesMisc.newsDetails.photoAlt", { title: dTitle, n: currentSlide + 1 })}
                  className="max-h-[84vh] sm:max-h-[88vh] max-w-[98vw] sm:max-w-[96vw] w-auto h-auto object-contain rounded-sm"
                  referrerPolicy="no-referrer"
                  drag={uniquePhotos.length > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, { offset }) => {
                    if (offset.x < -40) {
                      setCurrentSlide((prev) => (prev + 1) % uniquePhotos.length);
                    } else if (offset.x > 40) {
                      setCurrentSlide((prev) => (prev - 1 + uniquePhotos.length) % uniquePhotos.length);
                    }
                  }}
                />
              </AnimatePresence>

              {/* Navigation Arrows in Lightbox */}
              {uniquePhotos.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentSlide((prev) => (prev - 1 + uniquePhotos.length) % uniquePhotos.length);
                    }}
                    className="absolute left-2 sm:left-6 p-3 sm:p-4 rounded-full bg-black/60 hover:bg-brand-gold text-white hover:text-slate-950 z-20"
                    aria-label={t("pagesMisc.common.prevImage")}
                  >
                    <ChevronLeft size={28} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentSlide((prev) => (prev + 1) % uniquePhotos.length);
                    }}
                    className="absolute right-2 sm:right-6 p-3 sm:p-4 rounded-full bg-black/60 hover:bg-brand-gold text-white hover:text-slate-950 z-20"
                    aria-label={t("pagesMisc.common.nextImage")}
                  >
                    <ChevronRight size={28} />
                  </button>
                </>
              )}
            </div>

            {/* Lightbox Footer & Thumbnails */}
            <div 
              className="z-10 max-w-[98vw] mx-auto w-full text-center flex flex-col items-center gap-2 pb-1"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-serif text-xs sm:text-sm text-slate-300">
                {t("pagesMisc.newsDetails.caption")}
              </p>

              {uniquePhotos.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1">
                  {uniquePhotos.map((photoUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`relative flex-shrink-0 w-12 h-9 sm:w-14 sm:h-10 rounded overflow-hidden border-2 ${
                        idx === currentSlide
                          ? "border-brand-gold ring-2 ring-brand-gold scale-105"
                          : "border-transparent opacity-50 hover:opacity-100"
                      }`}
                    >
                      <img loading="lazy" decoding="async"
                        src={photoUrl}
                        alt={t("pagesMisc.newsDetails.thumb", { n: idx + 1 })}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
