import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Photo from './Photo';

/** List of PictureCards: three beside each other on computers, rows between lines on phones. */
export const CARDS = 'grid max-sm:divide-y-2 max-sm:divide-fg max-sm:border-y-2 max-sm:border-fg sm:grid-cols-2 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-3 lg:gap-x-8';

/** A picture with its title, for news, events and albums. The whole card is a link; on phones it is a row with a small picture. */
export default function PictureCard({ to, src, bw, waiting, corner, above, title, children }: {
  to: string;
  src: unknown;
  /** Shows the picture in black and white */
  bw?: boolean;
  /** True while the address of the picture is still loading */
  waiting?: boolean;
  /** Shown in the corner of the picture, on computers only */
  corner?: ReactNode;
  /** Small line above the title */
  above?: ReactNode;
  title: string;
  /** Below the title, on computers only */
  children?: ReactNode;
}) {
  return (
    <article className="min-w-0">
      <Link to={to} className="group max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_7.5rem] max-sm:gap-4 max-sm:py-5 sm:block">
        <span className="relative block overflow-hidden bg-black max-sm:order-2 max-sm:aspect-square sm:aspect-[4/3]">
          {!waiting && <Photo bw={bw} src={src} sizes="(max-width: 639px) 120px, (max-width: 1023px) 50vw, 460px" alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />}
          {corner && <span className="max-sm:hidden">{corner}</span>}
        </span>
        <span className="block min-w-0 sm:mt-4">
          {above && <span className="block leading-snug text-fg/80">{above}</span>}
          <h3 className="long-words mt-1 line-clamp-5 text-[1.3rem] leading-[1.24] tracking-normal underline-offset-4 group-hover:underline sm:text-[1.6rem]">{title}</h3>
          {children && <span className="mt-2.5 block text-fg/85 max-sm:hidden">{children}</span>}
        </span>
      </Link>
    </article>
  );
}
