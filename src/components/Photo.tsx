import { useEffect, useState } from 'react';
import { UlziiSymbol } from './MongolianDesign';

/** Cuts off anything that was pasted in behind the address of a picture by mistake (for example forum code). */
export function cleanImageUrl(url: unknown): string {
  if (typeof url !== 'string') return '';
  const text = url.trim();
  if (/^data:image\//i.test(text)) return text;
  return text.match(/^(?:https?:\/\/|\/)[^\s"'<>[\]]+/i)?.[0] ?? '';
}

/** A picture from the admin area. If it is missing or cannot be loaded, visitors see an ornament and not a broken picture. */
export default function Photo({ src, alt, className = '', eager = false }: { src: unknown; alt: string; className?: string; eager?: boolean }) {
  const url = cleanImageUrl(src);
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [url]);

  if (!url || failed) {
    return (
      <div role="img" aria-label={alt} className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#EAF3FC] to-[#FBF6EA]">
        <UlziiSymbol className="w-14 h-14 opacity-70" color="#B8902F" />
      </div>
    );
  }
  return (
    <img
      src={url}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
