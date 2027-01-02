import { useEffect, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { collection, db, getDocs, getPostPhotos, getPostTexts, orderBy, query } from '../firebase';
import { galleryCategory, inLanguage } from '../lib/categories';
import EventCard from './EventCard';
import { Part } from './PageParts';
import PictureCard, { CARDS } from './PictureCard';
import PostCard from './PostCard';
import SectionHeading from './SectionHeading';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Part className="pt-0 md:pt-0">
      <SectionHeading title={title} small className="mb-6 md:mb-10" />
      <div className={CARDS}>{children}</div>
    </Part>
  );
}

/** The up to three entries that follow the open one in the list, starting again at the top when the list ends. */
function following(list: any[], id: string): any[] {
  const at = list.findIndex((entry) => entry.id === id);
  return [...list.slice(at + 1), ...list.slice(0, Math.max(at, 0))].slice(0, 3);
}

/** Loads extra suggestions. If that fails, the page simply ends without them. */
function useFollowing(load: () => Promise<any[]>, id: string) {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    let alive = true;
    load().then((list) => alive && setItems(list)).catch((e) => console.warn('No suggestions:', e));
    return () => {
      alive = false;
    };
  }, [id]);
  return items;
}

const all = async (table: string, field: string) =>
  (await getDocs(query(collection(db, table), orderBy(field, 'desc')))).docs.map((d: any) => ({ id: d.id, ...d.data() }));

export function MoreEvents({ id }: { id: string }) {
  const { t } = useTranslation();
  const events = useFollowing(async () => following(await all('events', 'date'), id), id);
  return events.length > 0 ? <Section title={t('siteUi.events.more')}>{events.map((e) => <EventCard key={e.id} event={e} />)}</Section> : null;
}

export function MoreNews({ id }: { id: string }) {
  const { t } = useTranslation();
  const posts = useFollowing(async () => {
    const next = following(await getPostTexts(), id);
    const photos = await getPostPhotos(next.map((p) => p.id));
    return next.map((p) => ({ ...p, imageUrl: photos[p.id], photoPending: false }));
  }, id);
  return posts.length > 0 ? <Section title={t('news.moreNews')}>{posts.map((p) => <PostCard key={p.id} post={p} />)}</Section> : null;
}

export function MorePictures({ id }: { id: string }) {
  const { t, i18n } = useTranslation();
  const items = useFollowing(async () => following(await all('gallery', 'createdAt'), id), id);
  if (items.length === 0) return null;
  return (
    <Section title={t('siteUi.gallery.more')}>
      {items.map((art) => (
        <PictureCard key={art.id} to={`/gallery/${art.id}`} src={art.imageUrl} above={galleryCategory(t, i18n.language, art)} title={inLanguage(art, 'title', i18n.language)} />
      ))}
    </Section>
  );
}
