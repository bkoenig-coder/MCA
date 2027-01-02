import { useEffect, useState, type ImgHTMLAttributes } from 'react';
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
 * A picture from the admin area. If it is missing or cannot be loaded, visitors see an ornament and not a broken picture.
 * `sizes` says how wide it is shown, so that the browser can load a smaller copy where there is one. For pictures as wide
 * as a phone, 60vw is still sharp and saves most of the download.
 */
export default function Photo({ src, alt, className = '', eager = false, sizes }: { src: unknown; alt: string; className?: string; eager?: boolean; sizes?: string }) {
  const url = cleanImageUrl(src);
  const [failed, setFailed] = useState<'no' | 'copy' | 'picture'>('no');
  useEffect(() => setFailed('no'), [url]);
  const copies = sizes && failed === 'no' ? smallerCopies(url) : undefined;

  if (!url || failed === 'picture') {
    return (
      <div role="img" aria-label={alt} className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#EAF3FC] to-[#FBF6EA]">
        <UlziiSymbol className="w-14 h-14 opacity-70" color="#B8902F" />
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
      className={className}
    />
  );
}

/** One of the site's own photos. Phones load a smaller copy: every photo shown this way needs one in public/media/phone (720 pixels wide). */
export function SitePhoto({ src, ...rest }: ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  const name = src.slice(src.lastIndexOf('/') + 1).replace(/\.\w+$/, '');
  return (
    <picture className="contents">
      <source media="(max-width: 639px)" srcSet={`/media/phone/${name}.webp`} />
      <img src={src} loading="lazy" decoding="async" {...rest} />
    </picture>
  );
}
