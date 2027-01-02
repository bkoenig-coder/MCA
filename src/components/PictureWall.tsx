import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { inLanguage } from '../lib/categories';
import { cn, plain } from '../lib/utils';
import Photo from './Photo';

/** A name low on a photo. The photo runs out into black there, so the white letters stay readable. */
export const ON_PHOTO = 'absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent font-head font-semibold leading-[1.14] text-white';
/** A photo that fills its place and grows a little under the mouse */
export const ZOOM = 'absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]';

/** Groups of pictures that fill their rows completely, on two columns (phones) as well as on twelve (computers) */
const GROUPS: Record<number, string[][]> = {
  1: [['col-span-2 row-span-2 lg:col-span-12']],
  2: [['col-span-2 lg:col-span-6 lg:row-span-2', 'col-span-2 lg:col-span-6 lg:row-span-2']],
  3: [['col-span-2 lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4']],
  4: [
    ['col-span-2 row-span-2 lg:col-span-6', 'lg:col-span-3', 'lg:col-span-3', 'col-span-2 lg:col-span-6'],
    ['col-span-2 row-span-2 lg:col-span-6 lg:col-start-7', 'lg:col-span-3', 'lg:col-span-3', 'col-span-2 lg:col-span-6'],
  ],
};

/** The place of each picture, so that the wall has no holes however many pictures there are. */
export function places(count: number): string[] {
  const out: string[] = [];
  for (let left = count, turn = 0; left > 0; turn++) {
    let size = Math.min(left, turn % 2 ? 3 : 4);
    if (left - size === 1) size -= 1; // no single picture at the end
    const kinds = GROUPS[size];
    out.push(...kinds[Math.floor(turn / 2) % kinds.length]);
    left -= size;
  }
  return out;
}

/** The grid that `places` is made for */
export const WALL = 'grid auto-rows-[11.5rem] grid-cols-2 gap-1 sm:auto-rows-[17rem] lg:auto-rows-[20rem] lg:grid-flow-row-dense lg:grid-cols-12';
export const isLarge = (place: string) => place.includes('row-span-2');
/** Size of the browser window's part that a picture on the wall takes up */
export const wallSizes = (large: boolean) => (large ? '(max-width: 1023px) 100vw, 50vw' : '(max-width: 1023px) 60vw, 34vw');

/** The gallery's pictures as a wall from edge to edge, with their names on them. With `details` also the artist and the year. */
export default function PictureWall({ art, details }: { art: any[]; details?: boolean }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const place = places(art.length);
  return (
    <div className={WALL}>
      {art.map((item, i) => {
        const large = isLarge(place[i]);
        const artist = inLanguage(item, 'artist', lang);
        const line = details ? [artist && `${t('gallery.by')} ${artist}`, item.year].filter(Boolean).join(' · ') : '';
        return (
          <Link key={item.id} to={`/gallery/${item.id}`} className={cn('group relative overflow-hidden', place[i])}>
            <Photo src={item.imageUrl} sizes={wallSizes(large)} alt="" className={ZOOM} />
            <span className={cn(ON_PHOTO, 'px-3.5 pb-3 pt-16 md:px-6 md:pb-5', large ? 'text-[1.7rem] md:text-[2.5rem]' : 'text-[1.25rem] md:text-[1.6rem]')}>
              <span className="long-words max-sm:line-clamp-3">{plain(inLanguage(item, 'title', lang))}</span>
              {line && <span className={cn('mt-1 block font-sans text-sm font-normal md:text-base', !large && 'max-sm:hidden')}>{line}</span>}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
