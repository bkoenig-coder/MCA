import { useTranslation } from 'react-i18next';
import LegalPage, { Inquiries, Point } from '../components/LegalPage';
import { Column } from '../components/PageParts';

export default function Governance() {
  const { t } = useTranslation();
  const g = (key: string) => t(`legalPages.governance.${key}`);
  return (
    <LegalPage name="governance" photo="shiveet">
      <div className="mb-8 grid gap-x-12 md:mb-16 md:grid-cols-2">
        <Column title={g('integrityTitle')} text={g('integrityText')} />
        <Column title={g('inclusivityTitle')} text={g('inclusivityText')} />
      </div>
      {['s1', 's2', 's3', 's4', 's5'].map((s) => <Point key={s} title={g(`${s}Title`)}><p>{g(`${s}Text`)}</p></Point>)}
      <Inquiries title={g('inquiriesTitle')} />
    </LegalPage>
  );
}
