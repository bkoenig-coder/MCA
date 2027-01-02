import { useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';
import { MeanderBand } from '../MongolianDesign';
import SectionHeading from './SectionHeading';
import { Credit } from './PhotoCredits';
import { photoSrc } from './photos';
import { SitePhoto } from '../Photo';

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
    <section id="places" className="carpet-field relative scroll-mt-20 text-white sm:scroll-mt-36">
      <MeanderBand />
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5 self-start">
          <SectionHeading dark title={p('title')} intro={p('intro')} />
          <a href="https://whc.unesco.org/en/statesparties/mn" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-7 min-h-11 font-semibold text-brand-gold hover:text-white transition-colors">
            {p('link')} <ExternalLink size={16} aria-hidden="true" />
          </a>
          <figure className="mt-6 sm:max-w-sm md:mt-8">
            <SitePhoto src={photoSrc('deer-stones')} alt={p('items.deer.name')} className="-mx-5 aspect-square w-[calc(100%+2.5rem)] max-w-none object-cover object-[50%_35%] sm:mx-0 sm:object-center sm:aspect-[4/3] sm:w-full sm:rounded-2xl lg:aspect-[4/5]" />
            <figcaption className="mt-3 text-sm text-white/80">
              {p('items.deer.name')}. <Credit id="deer-stones" />
            </figcaption>
          </figure>
        </div>
        <ol className="lg:col-span-7">
          {PLACES.map(({ id, year }) => (
            <li key={id} className="grid grid-cols-[3.75rem_1fr] gap-3 border-t border-white/20 py-4 last:border-b sm:grid-cols-[6.5rem_1fr] sm:gap-4 sm:py-6">
              <span className="font-serif text-[1.5rem] font-semibold leading-tight text-brand-gold sm:text-3xl">{year}</span>
              <div>
                <h3 className="text-[1.5rem] leading-tight sm:text-3xl">{p(`items.${id}.name`)}</h3>
                <p className="mt-1 text-base leading-relaxed text-white/85 sm:mt-2 sm:text-[17px]">{p(`items.${id}.text`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <MeanderBand />
    </section>
  );
}
