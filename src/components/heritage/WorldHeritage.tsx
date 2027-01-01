import { useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';
import { MeanderBand } from '../MongolianDesign';
import SectionHeading from './SectionHeading';
import { Credit } from './PhotoCredits';
import { photoSrc } from './photos';

/** Mongolia's World Heritage places, in the order in which UNESCO added them. */
const PLACES = [
  { id: 'uvs', year: 2003 },
  { id: 'orkhon', year: 2004 },
  { id: 'altai', year: 2011 },
  { id: 'khaldun', year: 2015 },
  { id: 'dauria', year: 2017 },
  { id: 'deer', year: 2023 },
  { id: 'xiongnu', year: 2026 },
];

export default function WorldHeritage() {
  const { t } = useTranslation();
  const p = (k: string) => t(`heritagePage.places.${k}`);
  return (
    <section id="places" className="scroll-mt-36 relative bg-brand-indigo text-white">
      <MeanderBand />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-24 grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 self-start">
          <SectionHeading dark eyebrow={p('eyebrow')} title={p('title')} intro={p('intro')} />
          <a href="https://whc.unesco.org/en/statesparties/mn" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-7 min-h-11 font-semibold text-brand-gold hover:text-white transition-colors">
            {p('link')} <ExternalLink size={16} aria-hidden="true" />
          </a>
          <figure className="mt-8 max-w-sm">
            <img src={photoSrc('deer-stones')} alt={p('items.deer.name')} loading="lazy" className="w-full aspect-[4/3] lg:aspect-[4/5] object-cover rounded-2xl" />
            <figcaption className="mt-3 text-sm text-white/70">
              {p('items.deer.name')}. <Credit id="deer-stones" />
            </figcaption>
          </figure>
        </div>
        <ol className="lg:col-span-7">
          {PLACES.map(({ id, year }) => (
            <li key={id} className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[6.5rem_1fr] gap-4 py-6 border-t border-white/15 last:border-b">
              <span className="font-serif text-2xl sm:text-3xl text-brand-gold leading-tight">{year}</span>
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl leading-tight">{p(`items.${id}.name`)}</h3>
                <p className="mt-2 text-base text-white/75 leading-relaxed">{p(`items.${id}.text`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <MeanderBand />
    </section>
  );
}
