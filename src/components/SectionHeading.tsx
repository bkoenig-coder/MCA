import { cn } from '../lib/utils';

/** Large title of a page section, with an optional intro. `small` is for sections beside or below a larger one. */
export default function SectionHeading({ title, intro, small, className }: { title: string; intro?: string; small?: boolean; className?: string }) {
  return (
    <div className={className}>
      <h2 className={cn('max-w-[14em] text-balance max-sm:long-words', small ? 'title-3' : 'title-2')}>{title}</h2>
      {intro && <p className="mt-4 max-w-[36em] text-pretty text-fg/85 md:mt-6 md:text-xl">{intro}</p>}
    </div>
  );
}
