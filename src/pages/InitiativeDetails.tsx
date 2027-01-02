import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import { PROJECT_PHOTOS } from '../data/projects';
import { DetailTop, Missing } from '../components/DetailParts';
import { LinkRows, Part } from '../components/PageParts';
import { SitePhoto } from '../components/Photo';
import { PhotoCredit } from '../components/PhotoCredit';
import SectionHeading from '../components/SectionHeading';
import SEO from '../components/SEO';

export default function InitiativeDetails() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();

  const initiatives = (['preservation', 'bridge', 'exchange'] as const).map((key) => ({
    id: key as string,
    title: t(`impact.initiatives.${key}`),
    desc: t(`impact.initiatives.${key}Desc`),
    fullDesc: t(`pagesMisc.initiative.items.${key}.fullDesc`),
    goals: t(`pagesMisc.initiative.items.${key}.goals`, { returnObjects: true }) as unknown as string[],
    photo: PROJECT_PHOTOS[key],
  }));

  const initiative = initiatives.find(i => i.id === id);

  if (!initiative) return <Missing text={t('pagesMisc.initiative.notFound')} to="/impact" back={t('pagesMisc.initiative.back')} />;

  return (
    <>
      <SEO title={initiative.title} />
      <DetailTop
        to="/impact"
        back={t('pagesMisc.initiative.back')}
        picture={
          <>
            <SitePhoto {...initiative.photo} eager sizes="(max-width: 1023px) 100vw, 760px" className="h-[19rem] w-full sm:h-[30rem] lg:h-[38rem]" />
            <p className="mt-2 text-xs text-fg/75 max-sm:px-[1.15rem]"><PhotoCredit id={initiative.photo.id} /></p>
          </>
        }
      >
        <h1 className="title-2 max-sm:long-words">{initiative.title}</h1>
        <p className="mt-5 text-pretty md:mt-7 md:text-xl">{initiative.fullDesc}</p>
      </DetailTop>

      <Part>
        <SectionHeading title={t('pagesMisc.initiative.keyGoals')} />
        <ul className="mt-7 border-b-2 border-fg md:mt-12">
          {initiative.goals.map((goal) => (
            <li key={goal} className="flex items-start gap-4 border-t-2 border-fg py-5 font-head text-[1.5rem] leading-[1.28] md:gap-6 md:py-7 md:text-[2.1rem]">
              <Check size={30} aria-hidden="true" className="mt-1 shrink-0 md:mt-2" /> {goal}
            </li>
          ))}
        </ul>

        <SectionHeading title={t('siteUi.initiative.others')} small className="mb-6 mt-16 md:mb-10 md:mt-28" />
        <LinkRows
          items={[
            ...initiatives.filter((other) => other.id !== initiative.id).map((other) => ({ to: `/initiative/${other.id}`, title: other.title, text: other.desc })),
            { to: '/partners', title: t('partnersPage.navLabel'), text: t('siteUi.pages.partnersText') },
          ]}
        />
      </Part>
    </>
  );
}
