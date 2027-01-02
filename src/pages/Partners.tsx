import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Building2, Gift, Handshake, Landmark, Palette, Users } from 'lucide-react';
import { KeyLine } from '../components/MongolianDesign';
import PageHeader from '../components/PageHeader';
import { BUTTON_LINE, BUTTON_MAIN, Column, COLUMNS, Part } from '../components/PageParts';
import PartnerLogos from '../components/PartnerLogos';
import { PhotoBand } from '../components/PhotoBand';
import SectionHeading from '../components/SectionHeading';

const WHAT = [
  { key: 'culture', icon: Palette },
  { key: 'community', icon: Users },
  { key: 'exchange', icon: Handshake },
] as const;

const WAYS = [
  { key: 'funding', icon: Landmark },
  { key: 'sponsor', icon: Building2 },
  { key: 'inkind', icon: Gift },
  { key: 'partner', icon: Handshake },
] as const;

export default function Partners() {
  const { t } = useTranslation();
  const p = (k: string) => t(`partnersPage.${k}`);

  return (
    <>
      <PageHeader photo="mongolian-ger" tag={p('tag')} title={`${p('title')} ${p('titleItalic')}`} subtitle={p('intro')} />

      {/* What we do */}
      <Part>
        <SectionHeading title={p('do.title')} className="mb-8 md:mb-14" />
        <div className={COLUMNS}>{WHAT.map(({ key, icon: Icon }) => <Column key={key} icon={<Icon size={40} strokeWidth={1.5} />} title={p(`do.${key}.title`)} text={p(`do.${key}.text`)} />)}</div>
      </Part>

      {/* Ways to work together: one row each, in very large letters */}
      <KeyLine />
      <Part black>
        <SectionHeading title={p('ways.title')} className="mb-8 md:mb-14" />
        <ul className="border-b-2 border-fg">
          {WAYS.map(({ key, icon: Icon }) => (
            <li key={key} className="grid grid-cols-[2.4rem_minmax(0,1fr)] gap-x-4 border-t-2 border-fg py-6 md:grid-cols-[4.5rem_minmax(0,6fr)_minmax(0,5fr)] md:items-center md:gap-x-8 md:py-9">
              <Icon strokeWidth={1.4} aria-hidden="true" className="h-9 w-9 md:h-14 md:w-14" />
              <h3 className="long-words text-[1.8rem] leading-[1.15] md:text-[2.9rem]">{p(`ways.${key}.title`)}</h3>
              <p className="mt-2 text-pretty text-fg/85 max-md:col-start-2 md:mt-0">{p(`ways.${key}.text`)}</p>
            </li>
          ))}
        </ul>
      </Part>
      <KeyLine />

      {/* What partners receive */}
      <Part>
        <SectionHeading title={p('offer.title')} className="mb-8 md:mb-14" />
        <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
          {[1, 2, 3, 4].map((n) => (
            <li key={n} className="border-t-2 border-fg pb-8 pt-5 md:pb-10">
              <span aria-hidden="true" className="block font-head text-[3.4rem] font-light leading-none md:text-[5rem]">{n}</span>
              <p className="mt-3 text-pretty md:mt-6 md:text-xl">{p(`offer.${n}`)}</p>
            </li>
          ))}
        </ol>
      </Part>

      {/* Who already works with us */}
      <Part className="pt-0 md:pt-0">
        <SectionHeading title={t('membershipPage.partners.title')} className="mb-9 md:mb-16" />
        <PartnerLogos names />
      </Part>

      {/* Call to action */}
      <PhotoBand photo="shiveet" title={p('cta.title')} text={p('cta.text')}>
        <Link to="/contact" className={BUTTON_MAIN}>{p('cta.contact')}</Link>
        <Link to="/impact" className={BUTTON_LINE}>{p('cta.donate')}</Link>
        <p className="mt-5 w-full text-sm text-fg/85">{p('facts')}</p>
      </PhotoBand>
    </>
  );
}
