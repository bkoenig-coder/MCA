import { partners } from '../data/partners';

/** Every partner once, side by side. Each logo opens the partner's own website. */
export default function PartnerLogos() {
  return (
    <ul className="grid grid-cols-2 gap-x-8 gap-y-9 sm:grid-cols-3 lg:grid-cols-4">
      {partners.map((partner) => (
        <li key={partner.name}>
          <a href={partner.url} target="_blank" rel="noopener noreferrer" className="group block">
            <span className="flex h-20 items-center">
              <img loading="lazy" decoding="async" src={partner.logo} alt="" className="max-h-full max-w-[10rem] object-contain" />
            </span>
            <span className="mt-3 block leading-snug text-brand-ink group-hover:text-brand-blue group-hover:underline underline-offset-4">{partner.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
