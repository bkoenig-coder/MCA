import { useEffect, useState } from 'react';
import { afterIntro } from '../lib/intro';

/**
 * Background video for the home page. A small poster picture shows at once; the video itself
 * (a short, light copy) starts a moment later, once the opening carpet has finished so the two do not
 * compete on a small phone, and is skipped for visitors who asked for less motion or who are on a slow
 * or data-saving connection.
 */
export default function HeroVideo() {
  const [play, setPlay] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as any).connection;
    const slow = conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType || '');
    if (reduce || slow) return;
    let timer: number | undefined;
    const cancel = afterIntro(() => {
      timer = window.setTimeout(() => setPlay(true), 600);
    });
    return () => {
      cancel();
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <picture>
        <source media="(min-width: 768px)" srcSet="/media/hero-steppe.webp" />
        <img
          src="/media/hero-steppe-phone.webp"
          alt=""
          // @ts-ignore: fetchPriority is valid on img
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      </picture>
      {play && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onCanPlay={() => setReady(true)}
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
        >
          <source src="/media/hero-steppe-720.mp4" media="(max-width: 767px)" type="video/mp4" />
          <source src="/media/hero-steppe-1280.mp4" type="video/mp4" />
        </video>
      )}
    </>
  );
}
