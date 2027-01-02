import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import PartnerLogos from '../components/PartnerLogos';
import { BUTTON, PAGE_TOP, TextList } from '../components/PageParts';

const WAYS = ['funding', 'sponsor', 'inkind', 'partner'] as const;

export default function Partners() {
  const { t } = useTranslation();
  const p = (k: string) => t(`partnersPage.${k}`);
  return (
    <div className={`bg-white ${PAGE_TOP}`}>
      <PageHeader title={p('navLabel')} subtitle={t('siteUi.plain.partners')} />

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16 lg:px-8">
        <h2 className="mb-7 text-2xl md:text-3xl">{t('membershipPage.partners.title')}</h2>
        <PartnerLogos />
      </section>

      <section className="bg-brand-mist py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="mb-7 text-2xl md:text-3xl">{p('ways.title')}</h2>
          <TextList items={WAYS.map((k) => ({ title: p(`ways.${k}.title`), text: p(`ways.${k}.text`) }))} />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-6 py-14 md:py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-2xl md:text-3xl">{p('offer.title')}</h2>
          <ul className="mt-5 list-disc space-y-2.5 pl-5 text-lg leading-relaxed text-slate-800 marker:text-brand-blue">
            {[1, 2, 3, 4].map((n) => <li key={n}>{p(`offer.${n}`)}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl">{p('cta.contact')}</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-800">{p('cta.text')}</p>
          <Link to="/contact" className={`mt-6 ${BUTTON}`}>{t('siteUi.team.write')}</Link>
          <p className="mt-7 text-slate-700">{p('facts')}</p>
        </div>
      </section>
    </div>
  );
}
