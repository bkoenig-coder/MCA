import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { KeyLine } from '../components/MongolianDesign';
import PageHeader from '../components/PageHeader';
import { ALERT, BUTTON_MAIN, Column, COLUMNS, FIELD, LABEL, LinkRows, MoreLink, Part, PART, TEXT_LINK, WRAP } from '../components/PageParts';
import { PhotoSplit } from '../components/PhotoBand';
import { ZOOM } from '../components/PictureWall';
import SectionHeading from '../components/SectionHeading';
import { cn } from '../lib/utils';
import margadPic from '../assets/media/margadpic.jpg';
import berniPic from '../assets/media/bernipic.jpg';
import chinggisPic from '../assets/media/chinggiskhan1.png';
import delgerPic from '../assets/media/delgerpic.jpg';

export default function About() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '', reason: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setHasError(false);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: formData.name,
          lastName: '',
          email: formData.email,
          subject: 'Join Us Application',
          message: formData.reason
        })
      });
      if (!response.ok) throw new Error('Submission failed');
      setIsSuccess(true);
      setFormData({ name: '', email: '', reason: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error(error);
      setHasError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const facts = [
    { label: t('siteUi.about.factEstablished'), value: '2026' },
    { label: t('siteUi.about.factForm'), value: t('siteUi.about.factFormValue') },
    { label: t('siteUi.about.factSeat'), value: t('contact.info.vienna') },
    { label: t('siteUi.about.factLanguages'), value: 'Монгол · Deutsch · English · Türkçe' },
  ];

  const principles = [
    { title: t('about.values.title'), desc: t('about.values.desc') },
    { title: t('about.impact.title'), desc: t('about.impact.desc') },
    { title: t('about.heritage'), desc: t('about.founded') },
  ];

  const offers = ['networking', 'events', 'visibility', 'insights', 'advocacy', 'mentorship'].map((k) => ({
    key: k,
    title: t(`about.benefitsSection.items.${k}.title`),
    desc: t(`about.benefitsSection.items.${k}.desc`),
  }));

  // Members with a `company` have no profile page here: their job line links out to their company's website instead
  const team: { id: string; name: string; role: string; image: string; company?: { name: string; url: string } }[] = [
    { id: 'margad-erdene-ganbold', name: 'Margad-Erdene Ganbold', role: t('about.team.roles.director'), image: margadPic },
    { id: 'bernadette-konig', name: 'Bernadette König', role: t('about.team.roles.manager'), image: berniPic },
    { id: 'batmunkh-unenbaatar', name: 'Batmunkh Unenbaatar', role: t('about.team.roles.outreach'), image: chinggisPic },
    {
      id: 'delger-bold-erdene',
      name: 'Delger Bold-Erdene',
      role: t('about.team.roles.delger'),
      image: delgerPic,
      company: { name: 'Delger Mongolian Placement', url: 'https://www.delger-placement.at/' },
    },
  ];

  const governance = [
    { to: '/governance', title: t('siteUi.about.govGovernance'), text: t('siteUi.about.govGovernanceText') },
    { to: '/imprint', title: t('siteUi.about.govImprint'), text: t('siteUi.about.govImprintText') },
    { to: '/privacy', title: t('siteUi.about.govPrivacy'), text: t('siteUi.about.govPrivacyText') },
  ];

  return (
    <>
      <PageHeader photo="falconry" tag={t('about.tag')} title={`${t('about.bridging')} ${t('about.cultures')}`} subtitle={t('siteUi.about.heroLead')} />

      {/* Facts */}
      <section className="on-white">
        <dl className={cn(WRAP, 'grid grid-cols-2 gap-x-5 gap-y-6 py-9 md:py-14 lg:grid-cols-4 lg:gap-x-9')}>
          {facts.map((f) => (
            <div key={f.label} className="border-l-4 border-fg pl-3.5 md:pl-5">
              <dt className="long-words leading-snug text-fg/80">{f.label}</dt>
              <dd className="mt-1 font-head text-[1.45rem] font-semibold leading-[1.25] md:text-[1.85rem]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Who we are */}
      <PhotoSplit photo="stage" focus="44% 40%" alt={t('siteUi.home.impactAlt')}>
        <SectionHeading title={t('about.hubTitle')} small />
        <div className="mt-5 space-y-4 text-pretty md:mt-8 md:space-y-5 md:text-xl">
          <p>{t('about.hubDesc1')}</p>
          <p>{t('about.hubDesc2')}</p>
          <p>{t('about.hubDesc3')}</p>
        </div>
      </PhotoSplit>

      {/* What we want to achieve, and the principles behind it */}
      <KeyLine />
      <Part black>
        <h2 className="text-lg font-semibold normal-case tracking-normal md:text-xl">{t('about.vision.title')}</h2>
        <p className="mt-3 max-w-[27em] text-pretty font-head text-[1.85rem] font-medium leading-[1.28] sm:text-[2.6rem] lg:mt-5 lg:text-[3.5rem] lg:leading-[1.22]">{t('about.vision.desc')}</p>
        <h2 className="title-3 mb-6 mt-16 md:mb-10 md:mt-28">{t('siteUi.about.principlesTitle')}</h2>
        <div className={COLUMNS}>{principles.map((p) => <Column key={p.title} title={p.title} text={p.desc} />)}</div>
      </Part>
      <KeyLine />

      {/* What we offer: the title stays in view while the list passes by */}
      <Part>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading title={t('about.benefitsSection.title')} intro={t('about.benefitsSection.desc')} />
            <Link to="/membership" className={cn(BUTTON_MAIN, 'mt-8 max-lg:hidden')}>{t('siteUi.about.seeMembership')}</Link>
          </div>
          <div className="border-b-2 border-fg">
            {offers.map((o) => (
              <div key={o.key} className="border-t-2 border-fg py-5 md:py-8">
                <h3 className="long-words text-[1.7rem] leading-tight md:text-[2.2rem]">{o.title}</h3>
                <p className="mt-1.5 text-pretty text-fg/85 md:mt-2.5 md:text-xl">{o.desc}</p>
              </div>
            ))}
          </div>
          <Link to="/membership" className={cn(BUTTON_MAIN, 'lg:hidden')}>{t('siteUi.about.seeMembership')}</Link>
        </div>
      </Part>

      {/* The people: portraits from edge to edge */}
      <section className={cn('on-black', PART)}>
        <div className={WRAP}><SectionHeading title={t('about.team.title')} intro={t('about.team.quote').replace(/^"|"$/g, '')} className="mb-8 md:mb-14" /></div>
        <div className="grid grid-cols-2 gap-x-1 gap-y-9 lg:grid-cols-4">
          {team.map((m) => {
            const portrait = <span className="relative block aspect-[4/5] overflow-hidden"><img src={m.image} alt={m.name} loading="lazy" className={cn('bw object-top', ZOOM)} /></span>;
            const words = 'block px-3.5 pt-4 md:px-6 md:pt-5';
            const name = <h3 className="text-[1.35rem] leading-[1.18] underline-offset-4 group-hover:underline md:text-[1.8rem]">{m.name}</h3>;
            const role = <span className="long-words mt-1.5 block leading-snug text-fg/85">{m.role}</span>;
            return m.company ? (
              <div key={m.id} className="min-w-0">
                {portrait}
                <a href={m.company.url} target="_blank" rel="noopener noreferrer" className={cn('group', words)}>
                  {name}
                  {role}
                  <span className="mt-1.5 inline-block leading-snug underline underline-offset-4">{m.company.name} <ArrowUpRight size={16} aria-hidden="true" className="inline" /></span>
                </a>
              </div>
            ) : (
              <Link key={m.id} to={`/team/${m.id}`} className="group block min-w-0">
                {portrait}
                <span className={words}>{name}{role}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Governance and contact */}
      <Part>
        <SectionHeading title={t('siteUi.about.govTitle')} className="mb-7 md:mb-12" />
        <LinkRows items={governance} />
        <div className="mt-9 grid gap-x-16 gap-y-3 md:mt-14 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <h3 className="text-[1.6rem] leading-tight md:text-[1.9rem]">{t('siteUi.org.name')}</h3>
            <p className="mt-1.5 text-fg/85">{t('siteUi.org.legalLine')}</p>
            <p className="mt-3">{t('contact.info.vienna')} · <a href="mailto:info@mongoliancenter.org" className={TEXT_LINK}>info@mongoliancenter.org</a></p>
          </div>
          <MoreLink to="/contact">{t('siteUi.about.govContact')}</MoreLink>
        </div>
      </Part>

      {/* Join */}
      <PhotoSplit photo="nauryz" focus="50% 78%" black right>
        <SectionHeading title={`${t('about.join.title')} ${t('about.join.titleItalic')}`} intro={t('about.join.desc')} />
        {isSuccess ? (
          <div role="status" className="mt-8">
            <h3 className="text-[1.9rem]">{t('siteUi.about.submittedTitle')}</h3>
            <p className="mt-2">{t('siteUi.about.submittedText')}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="join-name" className={LABEL}>{t('about.join.form.name')}</label>
                <input id="join-name" type="text" required autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={FIELD} placeholder={t('siteUi.about.phName')} />
              </div>
              <div>
                <label htmlFor="join-email" className={LABEL}>{t('about.join.form.email')}</label>
                <input id="join-email" type="email" required autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={FIELD} placeholder={t('siteUi.about.phEmail')} />
              </div>
            </div>
            <div>
              <label htmlFor="join-reason" className={LABEL}>{t('about.join.form.reason')}</label>
              <textarea id="join-reason" required rows={4} value={formData.reason} onChange={(e) => setFormData({ ...formData, reason: e.target.value })} className={cn(FIELD, 'resize-none')} placeholder={t('siteUi.about.phReason')} />
            </div>
            {hasError && <p role="alert" className={ALERT}>{t('contactPage.error')}</p>}
            <button type="submit" disabled={isSubmitting} className={cn(BUTTON_MAIN, 'w-full')}>{isSubmitting ? t('siteUi.about.submitting') : t('about.join.form.submit')}</button>
          </form>
        )}
      </PhotoSplit>
    </>
  );
}
