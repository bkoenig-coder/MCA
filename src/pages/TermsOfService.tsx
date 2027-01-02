import { useTranslation } from 'react-i18next';
import LegalPage, { Inquiries, Point } from '../components/LegalPage';
import { Column } from '../components/PageParts';

export default function TermsOfService() {
  const { t } = useTranslation();
  const m = (key: string) => t(`legalPages.terms.${key}`);
  return (
    <LegalPage name="terms">
      <div className="mb-8 grid gap-x-12 md:mb-16 md:grid-cols-2">
        <Column title={m('frameworkTitle')} text={m('frameworkText')} />
        <Column title={m('responsibilityTitle')} text={m('responsibilityText')} />
      </div>
      {['s1', 's2', 's3', 's4', 's5', 's6'].map((s) => <Point key={s} title={m(`${s}Title`)}><p>{m(`${s}Text`)}</p></Point>)}
      <Inquiries title={m('questionsTitle')} />
    </LegalPage>
  );
}
