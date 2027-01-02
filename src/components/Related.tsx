import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { collection, db, getDocs, getPostPhotos, getPostTexts, orderBy, query } from '../firebase';
import { galleryCategory, inLanguage } from '../lib/categories';
import EventCard from './EventCard';
import Photo from './Photo';
import { PHONE_LIST } from './PageParts';
import PostCard from './PostCard';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="max-w-7xl mx-auto mt-12 md:mt-20 sm:border-t border-slate-200 sm:pt-12 md:pt-14">
      <h2 className="mb-4 sm:mb-8 font-serif text-[1.75rem] leading-tight md:text-3xl text-brand-ink">{title}</h2>
      <div className={`${PHONE_LIST} sm:gap-x-6 sm:gap-y-10 sm:grid-cols-2 lg:grid-cols-3`}>{children}</div>
    </section>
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
  return events.length > 0 ? <Section title={t('siteUi.events.more')}>{events.map((e) => <EventCard key={e.id} event={e} row />)}</Section> : null;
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
        <Link key={art.id} to={`/gallery/${art.id}`} className="group max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_6.25rem] max-sm:items-center max-sm:gap-4 max-sm:py-4">
          <span className="block overflow-hidden rounded-lg max-sm:order-2 max-sm:aspect-square sm:aspect-[16/10] sm:rounded-2xl">
            <Photo src={art.imageUrl} sizes="(max-width: 639px) 100px, (max-width: 1023px) 50vw, 400px" alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </span>
          <span className="block min-w-0">
            <span className="block text-[15px] font-semibold text-brand-gold-deep sm:mt-4">{galleryCategory(t, i18n.language, art)}</span>
            <span className="mt-1 block font-serif text-[1.35rem] font-semibold leading-tight text-brand-ink group-hover:text-brand-blue transition-colors">{inLanguage(art, 'title', i18n.language)}</span>
          </span>
        </Link>
      ))}
    </Section>
  );
}
