import { useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';
import { cn } from '../../lib/utils';
import { KeyLine } from '../MongolianDesign';
import { TEXT_LINK } from '../PageParts';
import { PhotoSplit } from '../PhotoBand';
import SectionHeading from '../SectionHeading';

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

/** The seven places beside one tall photo of a deer stone. */
export default function WorldHeritage() {
  const { t } = useTranslation();
  const p = (k: string) => t(`heritagePage.places.${k}`);
  return (
    <div id="places" className="scroll-mt-16">
      <KeyLine />
      <PhotoSplit photo="deer-stones" alt={p('items.deer.name')} black>
        <SectionHeading title={p('title')} intro={p('intro')} />
        <ol className="mt-8 border-b border-fg/40 md:mt-12">
          {PLACES.map(({ id, year }) => (
            <li key={id} className="grid grid-cols-[5.2rem_minmax(0,1fr)] gap-x-3 border-t border-fg/40 py-4 sm:grid-cols-[8rem_minmax(0,1fr)] md:py-6">
              <span className="font-head text-[1.9rem] font-light leading-none tabular-nums sm:text-[2.7rem]">{year}</span>
              <div>
                <h3 className="long-words text-[1.5rem] leading-[1.2] md:text-[1.8rem]">{p(`items.${id}.name`)}</h3>
                <p className="mt-1 text-pretty text-fg/85">{p(`items.${id}.text`)}</p>
              </div>
            </li>
          ))}
        </ol>
        <a href="https://whc.unesco.org/en/statesparties/mn" target="_blank" rel="noopener noreferrer" className={cn(TEXT_LINK, 'mt-6 inline-flex min-h-11 items-center gap-2 self-start')}>
          {p('link')} <ExternalLink size={17} aria-hidden="true" />
        </a>
      </PhotoSplit>
      <KeyLine />
    </div>
  );
}
