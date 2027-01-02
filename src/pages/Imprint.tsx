import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import LegalPage, { MailLink, Point } from '../components/LegalPage';
import { TEXT_LINK } from '../components/PageParts';

/** One of the four facts about the association */
function Fact({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t-2 border-fg pb-8 pt-5 md:pb-12 md:pt-6 [&>p]:mt-1.5">
      <h2 className="long-words mb-3 text-[1.6rem] leading-tight md:text-[1.9rem]">{title}</h2>
      {children}
    </section>
  );
}

export default function Imprint() {
  const { t } = useTranslation();
  const i = (key: string) => t(`legalPages.imprint.${key}`);
  return (
    <LegalPage name="imprint">
      <div className="mb-8 grid gap-x-12 md:mb-16 md:grid-cols-2">
        <Fact title={i('operatorTitle')}><p className="font-semibold">{t('legalPages.orgName')}</p><p>{i('registry')}</p><p>{i('nonprofit')}</p></Fact>
        <Fact title={i('addressTitle')}><p>{i('address')}</p></Fact>
        <Fact title={i('contactTitle')}>
          <p>{i('phoneLabel')}: <a href="tel:+4367761160389" className={TEXT_LINK}>+43 677 611 603 89</a></p>
          <p>{t('legalPages.emailLabel')}: <MailLink /></p>
          <p>{i('webLabel')}: www.mongoliancenter.org</p>
        </Fact>
        <Fact title={i('authorityTitle')}><p>{i('authority1')}</p><p>{i('authority2')}</p></Fact>
      </div>
      <Point title={i('liabilityContentTitle')}><p>{i('liabilityContent')}</p></Point>
      <Point title={i('liabilityLinksTitle')}><p>{i('liabilityLinks')}</p></Point>
      <Point title={i('copyrightTitle')}><p>{i('copyright')}</p></Point>
      <div className="mt-8 max-w-[60em] space-y-3 text-sm md:mt-12">
        <p>{i('disclosure')}</p>
        <p>{i('mediaOwner')}</p>
        <p>{i('purpose')}</p>
      </div>
    </LegalPage>
  );
}
