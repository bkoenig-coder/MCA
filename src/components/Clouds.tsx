import type { CSSProperties } from 'react';
import { cn } from '../lib/utils';

/**
 * The association's clouds, embroidered in silk with a gold cord: scalloped banks with a curl in every lobe, as in old
 * Mongolian painting. Pictures with a transparent ground, so they sit on photos, white, cream and blue alike.
 */
const CLOUDS = {
  bank: { width: 840, height: 363 },
  drift: { width: 640, height: 283 },
  puff: { width: 480, height: 201 },
  sun: { width: 420, height: 176 },
} as const;

type CloudProps = {
  shape?: keyof typeof CLOUDS;
  /** Position and width, e.g. "left-[4%] top-6 w-56" */
  className?: string;
  flip?: boolean;
  /** Seconds for one slow pass; 0 keeps the cloud still */
  pace?: number;
};

/** One cloud. Decoration only: it never takes clicks and screen readers skip it. */
export function Cloud({ shape = 'bank', className, flip, pace = 15 }: CloudProps) {
  const style: CSSProperties = { scale: flip ? '-1 1' : undefined, animationDuration: pace ? `${pace}s` : undefined };
  return (
    <img
      src={`/media/clouds/${shape}.webp`}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      {...CLOUDS[shape]}
      style={style}
      className={cn('pointer-events-none absolute h-auto max-w-none select-none', pace && 'cloud-drift', className)}
    />
  );
}

/** Two banks of cloud along the edge between two sections, open in the middle. The clouds stand on the lower edge. */
export function CloudRow({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none relative h-28 overflow-x-clip md:h-44', className)}>
      <Cloud shape="puff" pace={17} className="bottom-3 left-[27%] hidden w-52 sm:block md:bottom-6 md:left-[17%] md:w-60" />
      <Cloud shape="bank" pace={23} className="-left-20 bottom-0 w-64 md:-left-12 md:w-[24rem]" />
      <Cloud shape="sun" pace={14} flip className="bottom-1 right-[31%] hidden w-44 md:block" />
      <Cloud shape="drift" pace={19} className="bottom-7 right-[14%] hidden w-64 md:block" />
      <Cloud shape="bank" pace={21} flip className="-right-24 bottom-0 w-64 md:-right-16 md:w-[25rem]" />
    </div>
  );
}
