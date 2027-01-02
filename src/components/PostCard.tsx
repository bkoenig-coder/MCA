import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { plain } from '../lib/utils';
import { inLanguage } from '../lib/categories';
import { longDate } from '../lib/dates';
import Photo from './Photo';

/** One news story as a newspaper card. */
export default function PostCard({ post }: { post: any }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const title = plain(inLanguage(post, 'title', lang));
  return (
    <article className="flex h-full flex-col">
      <Link to={`/news/${post.slug || post.id}`} className="group flex h-full flex-col">
        <span className="mb-4 block aspect-[16/10] overflow-hidden border border-slate-300 bg-slate-100">
          {!post.photoPending && <Photo src={post.imageUrl} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
        </span>
        <span className="mb-2 text-sm font-medium text-slate-600">{longDate(post.createdAt, t('common.locale'))}</span>
        <h3 className="font-serif text-xl md:text-2xl font-bold leading-snug text-slate-900 group-hover:text-[#0066B3] transition-colors line-clamp-3">{title}</h3>
        <p className="mt-3 flex-1 font-serif text-base leading-relaxed text-slate-700 line-clamp-3">{plain(inLanguage(post, 'content', lang))}</p>
        <span className="mt-4 inline-flex items-center gap-2 font-semibold text-slate-900 group-hover:text-brand-blue transition-colors">
          {t('news.readMore')} <ArrowRight size={15} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
        </span>
      </Link>
    </article>
  );
}
