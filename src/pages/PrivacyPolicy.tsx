import { useTranslation } from 'react-i18next';
import LegalPage, { Inquiries, Point } from '../components/LegalPage';
import { Column } from '../components/PageParts';

export default function PrivacyPolicy() {
  const { t } = useTranslation();
  const p = (key: string) => t(`legalPages.privacy.${key}`);
  return (
    <LegalPage name="privacy">
      <div className="mb-8 grid gap-x-12 md:mb-16 md:grid-cols-2">
        <Column title={p('securityTitle')} text={p('securityText')} />
        <Column title={p('transparencyTitle')} text={p('transparencyText')} />
      </div>
      <Point title={p('s1Title')}><p>{p('s1Text')}</p></Point>
      <Point title={p('s2Title')}><p>{p('s2Text')}</p></Point>
      <Point title={p('s3Title')}><p>{p('s3P1')}</p><p>{p('s3P2')}</p><p>{p('s3P3')}</p></Point>
      <Point title={p('s4Title')}><p>{p('s4P1')}</p><p>{p('s4P2')}</p></Point>
      <Point title={p('s5Title')}><p>{p('s5Text')}</p></Point>
      <Point title={p('providersTitle')}>
        <p>{p('providersIntro')}</p>
        <ul className="list-[square] space-y-3 pl-6">
          {['hosting', 'database', 'events', 'jobs', 'newsletter', 'chat'].map((k) => <li key={k}>{p(`providers.${k}`)}</li>)}
        </ul>
        <p>{p('providersUsa')}</p>
      </Point>
      <Point title={p('s6Title')}><p>{p('s6Text')}</p><p>{p('complaint')}</p></Point>
      <Inquiries title={p('contactTitle')}><p>{p('addressLabel')}: {p('addressValue')}</p></Inquiries>
    </LegalPage>
  );
}
