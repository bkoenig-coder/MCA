import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { collection, db, getDocs, getPostPhotos, getPostTexts, orderBy, query } from '../firebase';
import { inLanguage } from '../lib/categories';
import EventRow from './EventRow';
import Photo from './Photo';
import PostCard from './PostCard';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14 border-t border-slate-300 pt-10">
      <h2 className="mb-6 text-2xl">{title}</h2>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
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
  return events.length > 0 ? (
    <section className="mt-16">
      <h2 className="mb-5 text-2xl">{t('siteUi.events.more')}</h2>
      <ul className="border-t border-slate-300">{events.map((e) => <EventRow key={e.id} event={e} />)}</ul>
    </section>
  ) : null;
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
        <Link key={art.id} to={`/gallery/${art.id}`} className="group block">
          <span className="block aspect-[3/2] overflow-hidden">
            <Photo src={art.imageUrl} alt="" className="h-full w-full object-cover" />
          </span>
          <span className="mt-3 block text-lg font-semibold text-brand-ink group-hover:text-brand-blue group-hover:underline underline-offset-4">{inLanguage(art, 'title', i18n.language)}</span>
        </Link>
      ))}
    </Section>
  );
}
