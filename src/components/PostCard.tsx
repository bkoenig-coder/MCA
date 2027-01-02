import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { plain } from '../lib/utils';
import { inLanguage } from '../lib/categories';
import { longDate } from '../lib/dates';
import Photo from './Photo';

/** One news story as a newspaper card; on phones a short row with a small picture. */
export default function PostCard({ post }: { post: any }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const title = plain(inLanguage(post, 'title', lang));
  return (
    <article className="flex h-full flex-col">
      <Link to={`/news/${post.slug || post.id}`} className="group h-full max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_6.25rem] max-sm:gap-4 max-sm:py-4 sm:flex sm:flex-col">
        <span className="block overflow-hidden border border-slate-300 bg-slate-100 max-sm:order-2 max-sm:aspect-square sm:mb-4 sm:aspect-[16/10]">
          {!post.photoPending && <Photo src={post.imageUrl} sizes="(max-width: 639px) 100px, (max-width: 1023px) 50vw, 400px" alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
        </span>
        <span className="block min-w-0 sm:contents">
          <span className="block text-[15px] text-slate-600 sm:mb-2 sm:text-sm sm:font-medium">{longDate(post.createdAt, t('common.locale'))}</span>
          <h3 className="long-words mt-1 line-clamp-3 font-serif text-[1.25rem] leading-[1.2] text-slate-900 transition-colors group-hover:text-[#0066B3] sm:mt-0 sm:text-xl sm:leading-snug md:text-2xl">{title}</h3>
        </span>
        <p className="mt-3 flex-1 font-serif text-base leading-relaxed text-slate-700 line-clamp-3 max-sm:hidden">{plain(inLanguage(post, 'content', lang))}</p>
        <span className="mt-4 inline-flex items-center gap-2 max-sm:hidden font-semibold text-slate-900 group-hover:text-brand-blue transition-colors">
          {t('news.readMore')} <ArrowRight size={15} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
        </span>
      </Link>
    </article>
  );
}
