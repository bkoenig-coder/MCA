import { useEffect, useState, type CSSProperties } from 'react';
import { cn } from '../lib/utils';
import { PHOTOS, type PhotoId } from '../data/photos';
import { UlziiSymbol } from './MongolianDesign';

/** Cuts off anything that was pasted in behind the address of a picture by mistake (for example forum code). */
export function cleanImageUrl(url: unknown): string {
  if (typeof url !== 'string') return '';
  const text = url.trim();
  if (/^data:image\//i.test(text)) return text;
  return text.match(/^(?:https?:\/\/|\/)[^\s"'<>[\]]+/i)?.[0] ?? '';
}

/** Imgur and Unsplash offer smaller copies of their pictures: a list of them for the browser to choose from. Other hosts: nothing. */
function smallerCopies(url: string): string | undefined {
  const imgur = url.match(/^(https:\/\/i\.imgur\.com\/(?:\w{5}|\w{7}))(\.(?:jpe?g|png))$/i);
  if (imgur) return `${imgur[1]}l${imgur[2]} 640w, ${imgur[1]}h${imgur[2]} 1024w, ${url} 1900w`;
  if (/^https:\/\/(images|plus)\.unsplash\.com\//.test(url)) {
    return [400, 800, 1200]
      .map((width) => {
        const copy = new URL(url);
        copy.searchParams.set('w', String(width));
        return `${copy} ${width}w`;
      })
      .join(', ');
  }
  return undefined;
}

/**
 * A picture from the admin area, in its own colours, or with `bw` in black and white. If it is missing or cannot be loaded, visitors see an
 * ornament and not a broken picture.
 * `sizes` says how wide it is shown, so that the browser can load a smaller copy where there is one. For pictures as wide
 * as a phone, 60vw is still sharp and saves most of the download.
 */
export default function Photo({ src, alt, className = '', eager = false, bw = false, sizes, style }: { src: unknown; alt: string; className?: string; eager?: boolean; bw?: boolean; sizes?: string; style?: CSSProperties }) {
  const url = cleanImageUrl(src);
  const [failed, setFailed] = useState<'no' | 'copy' | 'picture'>('no');
  useEffect(() => setFailed('no'), [url]);
  const copies = sizes && failed === 'no' ? smallerCopies(url) : undefined;

  if (!url || failed === 'picture') {
    return (
      <div role="img" aria-label={alt} className="on-black flex h-full w-full items-center justify-center">
        <UlziiSymbol className="h-16 w-16" />
      </div>
    );
  }
  return (
    <img
      src={url}
      srcSet={copies}
      sizes={copies && sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(copies ? 'copy' : 'picture')}
      style={style}
      className={cn(bw && 'bw', className)}
    />
  );
}

/**
 * One of the website's own photos (see data/photos.ts). The browser chooses among three sizes by `sizes`, the width at
 * which the photo is shown. `eager` is for the photo at the top of a page, which should appear at once.
 */
export function SitePhoto({ id, alt = '', sizes = '100vw', focus, eager = false, className = '' }: { id: PhotoId; alt?: string; sizes?: string; focus?: string; eager?: boolean; className?: string }) {
  const { size: [width, height], focus: middle } = PHOTOS[id];
  const address = `/media/photos/${id}`;
  const medium = Math.min(960, width);
  return (
    <img
      src={`${address}-medium.webp`}
      srcSet={`${address}-small.webp 480w, ${address}-medium.webp ${medium}w${width > medium ? `, ${address}-large.webp ${width}w` : ''}`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      style={{ objectPosition: focus ?? middle }}
      className={cn('object-cover', className)}
    />
  );
}
