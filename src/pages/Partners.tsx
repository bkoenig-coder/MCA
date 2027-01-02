import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Building2, Check, Gift, Handshake, Landmark, Palette, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { MeanderBand } from '../components/MongolianDesign';
import SectionHeading from '../components/heritage/SectionHeading';
import PartnerLogos from '../components/PartnerLogos';
import { BUTTON_GOLD, BUTTON_OUTLINE, PAGE_TOP } from '../components/PageParts';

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

const fade = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.5 } };

/** Icon beside the text on phones, above it on computers */
const ROW = 'grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 border-t border-brand-ink/15 py-4 md:block md:py-6';

export default function Partners() {
  const { t } = useTranslation();
  const p = (k: string) => t(`partnersPage.${k}`);

  return (
    <div className={`bg-white ${PAGE_TOP}`}>
      <PageHeader photo="shiveet" tag={p('tag')} title={p('title')} italic={p('titleItalic')} subtitle={p('intro')} />

      {/* What we do */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={p('do.title')} />
          <div className="mt-6 grid gap-x-10 md:mt-12 md:grid-cols-3">
            {WHAT.map(({ key, icon: Icon }) => (
              <motion.div key={key} {...fade} className={ROW}>
                <Icon size={28} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 text-brand-gold-deep" />
                <div>
                  <h3 className="text-2xl leading-tight text-brand-ink md:mt-4">{p(`do.${key}.title`)}</h3>
                  <p className="mt-1 text-base leading-relaxed text-slate-700 md:mt-2 md:text-[17px]">{p(`do.${key}.text`)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who already works with us */}
      <section className="bg-[#FBF6EA] py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={t('membershipPage.partners.title')} className="mb-7 md:mb-10" />
          <PartnerLogos />
        </div>
      </section>

      {/* Ways to work together, and what partners receive */}
      <section className="py-12 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-5 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading title={p('ways.title')} />
            <div className="mt-6 border-b border-brand-ink/15 md:mt-10">
              {WAYS.map(({ key, icon: Icon }) => (
                <motion.div key={key} {...fade} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 border-t border-brand-ink/15 py-4 md:py-5">
                  <Icon size={28} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 text-brand-gold-deep" />
                  <div>
                    <h3 className="text-2xl leading-tight text-brand-ink">{p(`ways.${key}.title`)}</h3>
                    <p className="mt-1 text-base leading-relaxed text-slate-700 md:text-[17px]">{p(`ways.${key}.text`)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading title={p('offer.title')} />
            <ul className="mt-6 border-b border-brand-ink/15 md:mt-10">
              {[1, 2, 3, 4].map((n) => (
                <motion.li key={n} {...fade} className="flex items-start gap-4 border-t border-brand-ink/15 py-4 text-[17px] leading-relaxed text-slate-800 md:py-5">
                  <Check size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold-deep" /> {p(`offer.${n}`)}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <MeanderBand className="relative z-10" />
      <section className="carpet-field py-12 text-white md:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 sm:text-center lg:px-8">
          <SectionHeading dark title={p('cta.title')} intro={p('cta.text')} className="sm:mx-auto" />
          <div className="mt-7 grid gap-3 sm:flex sm:justify-center">
            <Link to="/contact" className={BUTTON_GOLD}>{p('cta.contact')}</Link>
            <Link to="/impact" className={BUTTON_OUTLINE}>{p('cta.donate')}</Link>
          </div>
          <p className="mt-7 text-base leading-relaxed text-white/85 md:mt-10">{p('facts')}</p>
        </div>
      </section>
    </div>
  );
}
