import { useTranslation } from 'react-i18next';
import { plain } from '../lib/utils';
import { inLanguage } from '../lib/categories';
import { longDate } from '../lib/dates';
import PictureCard from './PictureCard';

/** One news story as a card. */
export default function PostCard({ post }: { post: any }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const title = plain(inLanguage(post, 'title', lang));
  const text = plain(inLanguage(post, 'content', lang));
  return (
    <PictureCard to={`/news/${post.slug || post.id}`} src={post.imageUrl} waiting={post.photoPending} above={longDate(post.createdAt, t('common.locale'))} title={title}>
      {/* some stories open with their own title: then the text would only say it twice */}
      {text.slice(0, 30) !== title.slice(0, 30) && <span className="line-clamp-3">{text}</span>}
    </PictureCard>
  );
}
