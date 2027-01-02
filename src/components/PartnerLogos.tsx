import { partners } from '../data/partners';

/** Every partner once, in a calm grid. Each logo opens the partner's own website. */
export default function PartnerLogos() {
  return (
    <ul className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-5">
      {partners.map((partner) => (
        <li key={partner.name} className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.75rem)] lg:w-[calc(25%-1rem)]">
          <a
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:rounded-2xl text-center sm:p-5 transition-all duration-300 hover:border-brand-blue/40 hover:shadow-lg"
          >
            <span className="flex h-16 w-full items-center justify-center md:h-20">
              <img loading="lazy" decoding="async" src={partner.logo} alt="" className="max-h-full max-w-full object-contain" />
            </span>
            <span className="text-sm leading-snug text-slate-600 group-hover:text-brand-blue transition-colors">{partner.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
