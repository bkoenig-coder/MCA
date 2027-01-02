import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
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
import { getFallbackPost } from "../data/fallbackContent";
import { longDate } from "../lib/dates";
import { renderInline } from '../lib/renderInline';
import { cn, plain } from '../lib/utils';
import { DetailTop, DETAIL_TITLE, Missing, ShareLinks } from "../components/DetailParts";
import { UlziiSymbol } from "../components/MongolianDesign";
import { Part, Waiting } from "../components/PageParts";
import { cleanImageUrl } from "../components/Photo";
import PhotoSlides from "../components/PhotoSlides";
import { MoreNews } from "../components/Related";
import SEO from '../components/SEO';

/** The text of a story, cut into titles, quotes, list points and paragraphs. */
function storyBlocks(content: string): string[] {
  const blocks: string[] = [];
  let current = "";
  const finish = () => {
    if (current) blocks.push(current);
    current = "";
  };
  content.split(/\r?\n/).forEach((line) => {
    const text = line.trim();
    if (!text) {
      finish();
    } else if (/^(#|"|>|- |• )/.test(text)) {
      finish();
      blocks.push(text);
    } else {
      current = current ? `${current} ${text}` : text;
    }
  });
  finish();
  return blocks;
}

export default function NewsDetails() {
  const { t, i18n } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  if (loading) return <Waiting className="on-black min-h-screen items-center" />;
  if (error || !post) return <Missing text={error || t("common.error.unexpected")} to="/news" back={t("news.details.back")} />;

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

  const blocks = storyBlocks(dContent || "");
  const firstParagraph = blocks.findIndex((text) => !/^(#|"|>|- |• )/.test(text));

  return (
    <>
      <SEO title={dTitle} description={plain(dContent).slice(0, 160)} type="article" />
      <DetailTop
        to="/news"
        back={t("news.details.back")}
        picture={uniquePhotos.length > 0 && <PhotoSlides photos={uniquePhotos} title={dTitle} caption={t("pagesMisc.newsDetails.caption")} />}
      >
        <p className="font-semibold">{longDate(post.createdAt, t("common.locale")) || t("pagesMisc.newsDetails.recent")}</p>
        <h1 className={cn(DETAIL_TITLE, "mt-2")}>{dTitle}</h1>
        <p className="mt-5 text-fg/80">{t("pagesMisc.newsDetails.byline")}</p>
      </DetailTop>

      <Part>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,48rem)_minmax(0,1fr)] xl:gap-x-28">
          <article className="space-y-5 leading-[1.65] [overflow-wrap:anywhere] sm:text-xl sm:leading-[1.65] md:space-y-6">
            {blocks.map((text, n) => {
              // Quote
              if ((text.startsWith('"') && text.endsWith('"') && text.length > 10) || text.startsWith(">")) {
                return (
                  <blockquote key={n} className="!my-9 border-l-8 border-fg py-1 pl-5 font-head text-[1.7rem] font-medium leading-[1.3] md:!my-12 md:pl-8 md:text-[2.3rem]">
                    {renderInline(text.replace(/(^"|"$|^>\s*)/g, ""))}
                  </blockquote>
                );
              }
              // Title inside the text
              if (/^#{1,6}\s/.test(text)) {
                return <h2 key={n} className="!mt-10 text-[1.9rem] md:!mt-14 md:text-[2.5rem]">{renderInline(text.replace(/^#+\s+/, ""))}</h2>;
              }
              // Point of a list
              if (/^[-•] /.test(text)) {
                return (
                  <p key={n} className="flex items-start gap-3.5 pl-1">
                    <span aria-hidden="true" className="mt-[0.62em] h-2 w-2 shrink-0 rotate-45 bg-fg" />
                    <span className="min-w-0">{renderInline(text.replace(/^[-•]\s*/, ""))}</span>
                  </p>
                );
              }
              // Paragraph; the first one begins with a large letter
              return (
                <p
                  key={n}
                  className={cn(
                    "whitespace-pre-line",
                    n === firstParagraph && "first-letter:float-left first-letter:mr-3 first-letter:mt-[0.06em] first-letter:font-head first-letter:text-[4.6rem] first-letter:font-semibold first-letter:uppercase first-letter:leading-[0.86] md:first-letter:text-[5.6rem]",
                  )}
                >
                  {renderInline(text)}
                </p>
              );
            })}
            <UlziiSymbol className="!mt-12 h-11 w-11" />
          </article>
          <ShareLinks label={t("pagesMisc.newsDetails.shareArticle")} title={dTitle} url={"https://mongoliancenter.org" + window.location.pathname + "?v=new"} />
        </div>
      </Part>

      <MoreNews id={post.id} />
    </>
  );
}
