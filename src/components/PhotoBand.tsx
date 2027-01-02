import type { ReactNode } from 'react';
import type { PhotoId } from '../data/photos';
import { cn } from '../lib/utils';
import { WRAP } from './PageParts';
import { SitePhoto } from './Photo';
import { PhotoCredit } from './PhotoCredit';
import SectionHeading from './SectionHeading';

interface Props {
  photo: PhotoId;
  /** Which part of the photo stays visible, if not the usual one */
  focus?: string;
  alt?: string;
  children?: ReactNode;
}

/** Words on one wide photo, from edge to edge. On phones the photo stands above the words and runs out into black. */
export function PhotoBand({ photo, focus, alt, title, text, children }: Props & { title: string; text?: string }) {
  return (
    <section className="on-black relative overflow-hidden">
      <SitePhoto id={photo} focus={focus} alt={alt} className="h-[19rem] w-full sm:absolute sm:inset-0 sm:h-full" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[19.1rem] bg-[linear-gradient(#0000_50%,#000)] sm:h-full sm:bg-[linear-gradient(90deg,#000d,#0009_48%,#0000_88%)]" />
      <div className={cn(WRAP, 'relative pb-12 pt-3 sm:flex sm:min-h-[36rem] sm:flex-col sm:justify-center sm:py-24 lg:min-h-[44rem]')}>
        <SectionHeading title={title} intro={text} className="lg:max-w-[46rem]" />
        {children && <div className="mt-7 flex flex-wrap items-center gap-2.5">{children}</div>}
        <p className="mt-8 text-xs text-white/75 empty:hidden sm:absolute sm:bottom-6 sm:mt-0"><PhotoCredit id={photo} /></p>
      </div>
    </section>
  );
}

/** Half photo, half words, from edge to edge. On phones the photo stands above the words. */
export function PhotoSplit({ photo, focus, alt, black, right, className, children }: Props & { black?: boolean; right?: boolean; className?: string }) {
  return (
    <section className={cn(black ? 'on-black' : 'on-white', 'grid lg:grid-cols-2', className)}>
      <div className={cn('relative h-[24rem] overflow-hidden bg-black sm:h-[36rem] lg:h-auto lg:min-h-[46rem]', right && 'lg:order-2')}>
        <SitePhoto id={photo} focus={focus} alt={alt} sizes="(max-width: 1023px) 100vw, 50vw" className="absolute inset-0 h-full w-full" />
        <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-[1.15rem] pb-3 pt-16 text-xs text-white empty:hidden sm:px-8 lg:px-12"><PhotoCredit id={photo} /></p>
      </div>
      <div className={cn('flex min-w-0 flex-col justify-center px-[1.15rem] py-12 sm:px-8 md:py-24', right ? 'lg:pl-[max(3rem,calc(50vw-42rem))] lg:pr-16' : 'lg:pl-16 lg:pr-[max(3rem,calc(50vw-42rem))]')}>{children}</div>
    </section>
  );
}
