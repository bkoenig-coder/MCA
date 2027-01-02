import { Link } from 'react-router-dom';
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
    <article>
      <Link to={`/news/${post.slug || post.id}`} className="group block">
        <span className="mb-4 block aspect-[16/10] overflow-hidden bg-brand-mist">
          {!post.photoPending && <Photo src={post.imageUrl} alt="" className="h-full w-full object-cover" />}
        </span>
        <span className="mb-1.5 block text-slate-600">{longDate(post.createdAt, t('common.locale'))}</span>
        <h3 className="font-serif text-xl md:text-2xl font-bold leading-snug text-slate-900 group-hover:text-brand-blue group-hover:underline underline-offset-4 line-clamp-4">{title}</h3>
        <p className="mt-2 font-serif text-base leading-relaxed text-slate-700 line-clamp-3">{plain(inLanguage(post, 'content', lang))}</p>
      </Link>
    </article>
  );
}
