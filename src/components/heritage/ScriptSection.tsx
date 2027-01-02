import { useTranslation } from 'react-i18next';
import { Part } from '../PageParts';
import SectionHeading from '../SectionHeading';

// The same three words in the old script. Its letters join up, so they must never get extra letter spacing.
const WORDS = [
  { script: 'ᠨᠠᠶᠢᠷᠠᠮᠳᠠᠯ', key: 'phrase1' },
  { script: 'ᠥᠪ ᠰᠣᠶᠣᠯ', key: 'phrase2' },
  { script: 'ᠡᠪ ᠨᠢᠭᠡᠳᠦᠯ', key: 'phrase3' },
];

/** The old vertical script: three words in very large letters, to read from top to bottom. */
export default function ScriptSection() {
  const { t } = useTranslation();
  const s = (k: string) => t(`heritagePage.script.${k}`);
  return (
    <Part id="script">
      <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <SectionHeading title={s('title1')} intro={s('body')} />
        <div>
          <p className="mb-5 font-semibold">{t('heritagePage.words.title')}</p>
          <div className="grid grid-cols-3 border-l-2 border-fg">
            {WORDS.map(({ script, key }) => (
              <figure key={key} className="flex min-w-0 flex-col items-center border-r-2 border-fg px-1.5 text-center md:px-5">
                <div className="flex h-[18.5rem] justify-center sm:h-[28rem] lg:h-[33rem]">
                  <span lang="mn-Mong" className="whitespace-nowrap font-mongolian text-[3.5rem] leading-none sm:text-[5.3rem] lg:text-[6.3rem]" style={{ writingMode: 'vertical-lr' }}>
                    {script}
                  </span>
                </div>
                <figcaption className="mt-5 w-full">
                  <span lang="mn" className="block font-head text-[1.15rem] font-semibold leading-tight sm:text-[1.9rem]">{s(`${key}Mn`)}</span>
                  <span className="long-words mt-1.5 block text-xs leading-snug [hyphenate-limit-chars:9_4_4] sm:text-base">{s(`${key}Text`)}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </Part>
  );
}
