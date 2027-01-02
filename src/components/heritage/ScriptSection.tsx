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
    <section id="script" className="scroll-mt-36 bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={s('badge')} title={s('title1')} intro={s('body')} />
        </div>
        <div className="lg:col-span-7">
          <p className="mb-4 text-base text-slate-600">{t('heritagePage.words.title')}</p>
          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {WORDS.map(({ script, key }) => (
              <figure key={key} className="rounded-2xl border border-[#E6D9B5] bg-brand-paper px-3 py-6 sm:p-7 flex flex-col items-center text-center">
                <div className="h-52 sm:h-60 flex justify-center">
                  <span lang="mn-Mong" className="font-mongolian text-4xl sm:text-5xl leading-none text-brand-indigo whitespace-nowrap" style={{ writingMode: 'vertical-lr' }}>
                    {script}
                  </span>
                </div>
                <figcaption className="mt-5 pt-4 border-t border-[#E6D9B5] w-full">
                  <span lang="mn" className="block font-serif text-lg sm:text-2xl text-brand-ink leading-tight">{s(`${key}Mn`)}</span>
                  <span className="block mt-1.5 text-sm text-slate-600 leading-snug">{s(`${key}Text`)}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
