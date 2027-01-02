import { partners } from '../data/partners';
import { cn } from '../lib/utils';

/** Every partner once. Each logo opens the partner's own website. With `names` their names stand below. */
export default function PartnerLogos({ names, className }: { names?: boolean; className?: string }) {
  return (
    <ul className={cn('-mx-2.5 flex flex-wrap justify-center gap-y-8 lg:-mx-4', className)}>
      {partners.map((partner) => (
        <li key={partner.name} className="w-1/3 px-2.5 sm:w-1/4 lg:w-[14.28%] lg:px-4">
          <a href={partner.url} target="_blank" rel="noopener noreferrer" title={partner.name} aria-label={partner.name} className="group block text-center">
            <span className="flex h-16 items-center justify-center md:h-[5.5rem]">
              <img src={partner.logo} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain mix-blend-multiply [filter:grayscale(1)_contrast(1.25)] transition-opacity group-hover:opacity-65" />
            </span>
            {names && <span className="mt-3 block text-pretty text-sm leading-snug underline-offset-4 group-hover:underline max-sm:text-xs">{partner.name}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
