import { useTranslation } from 'react-i18next';
import SectionHeading from './SectionHeading';

// The same three words in the old script. Its letters join up, so they must never get extra letter spacing.
const WORDS = [
  { script: 'ᠨᠠᠶᠢᠷᠠᠮᠳᠠᠯ', key: 'phrase1' },
  { script: 'ᠥᠪ ᠰᠣᠶᠣᠯ', key: 'phrase2' },
  { script: 'ᠡᠪ ᠨᠢᠭᠡᠳᠦᠯ', key: 'phrase3' },
];

/** The old vertical script, with three words to read from top to bottom. */
export default function ScriptSection() {
  const { t } = useTranslation();
  const s = (k: string) => t(`heritagePage.script.${k}`);
  return (
    <section id="script" className="scroll-mt-32 bg-white py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-10 px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading title={s('title1')} intro={s('body')} />
        </div>
        <div className="lg:col-span-7">
          <p className="mb-6 text-lg text-slate-700">{t('heritagePage.words.title')}</p>
          <div className="grid grid-cols-3 border-y border-slate-300">
            {WORDS.map(({ script, key }, i) => (
              <figure key={key} className={`flex flex-col items-center px-2 py-7 text-center sm:px-5 ${i ? 'border-l border-slate-300' : ''}`}>
                <div className="flex h-56 justify-center sm:h-72">
                  <span lang="mn-Mong" className="font-mongolian text-5xl leading-none whitespace-nowrap text-brand-indigo sm:text-6xl" style={{ writingMode: 'vertical-lr' }}>
                    {script}
                  </span>
                </div>
                <figcaption className="mt-5">
                  <span lang="mn" className="block text-lg leading-tight font-semibold text-brand-ink">{s(`${key}Mn`)}</span>
                  <span className="mt-1.5 block text-sm leading-snug text-slate-700 sm:text-base">{s(`${key}Text`)}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
