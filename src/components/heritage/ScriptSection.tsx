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
    <section id="script" className="scroll-mt-20 bg-white py-12 sm:scroll-mt-36 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading title={s('title1')} intro={s('body')} />
        </div>
        <div className="lg:col-span-7">
          <p className="mb-4 text-base text-slate-600">{t('heritagePage.words.title')}</p>
          <div className="grid grid-cols-3 gap-2 sm:gap-5">
            {WORDS.map(({ script, key }) => (
              <figure key={key} className="rounded-2xl border border-[#E6D9B5] bg-[#FBF6EA] px-1 pb-4 pt-5 sm:p-7 lg:px-4 xl:px-7 flex flex-col items-center text-center">
                <div className="h-52 sm:h-60 flex justify-center">
                  <span lang="mn-Mong" className="font-mongolian text-4xl sm:text-5xl leading-none text-brand-indigo whitespace-nowrap" style={{ writingMode: 'vertical-lr' }}>
                    {script}
                  </span>
                </div>
                <figcaption className="mt-5 pt-4 border-t border-[#E6D9B5] w-full">
                  <span lang="mn" className="block font-serif text-base min-[350px]:text-lg sm:text-2xl text-brand-ink leading-tight">{s(`${key}Mn`)}</span>
                  <span className="long-words [hyphenate-limit-chars:9_4_4] block mt-1.5 text-[13px] text-slate-600 leading-snug sm:text-sm">{s(`${key}Text`)}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
