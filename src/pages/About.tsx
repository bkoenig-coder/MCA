import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeader from '../components/PageHeader';
import { BUTTON, LinkList, PAGE_TOP, TextList } from '../components/PageParts';
import margadPic from '../assets/media/margadpic.jpg';
import berniPic from '../assets/media/bernipic.jpg';
import chinggisPic from '../assets/media/chinggiskhan1.png';
import delgerPic from '../assets/media/delgerpic.jpg';

const OFFERS = ['events', 'networking', 'mentorship', 'visibility', 'insights'] as const;

const inputClass = 'w-full rounded border border-slate-400 bg-white px-4 py-3 text-base text-brand-ink focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue';
const labelClass = 'mb-1.5 block font-semibold text-brand-ink';

export default function About() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '', reason: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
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
    { label: t('siteUi.impact.zvrLabel'), value: '1673049268' },
    { label: t('siteUi.about.factSeat'), value: t('contact.info.vienna') },
    { label: t('siteUi.about.factLanguages'), value: 'Монгол, Deutsch, English, Türkçe' },
  ];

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

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      <PageHeader photo="falcon" title={t('nav.about')} subtitle={t('about.hubDesc1')} />

      <section className="mx-auto grid max-w-7xl gap-x-12 gap-y-10 px-6 py-12 md:py-16 lg:grid-cols-12 lg:px-8">
        <div className="space-y-5 text-lg leading-relaxed text-slate-800 lg:col-span-7">
          <p>{t('about.founded')}</p>
          <p>{t('about.hubDesc2')}</p>
        </div>
        <dl className="self-start border-t border-slate-300 lg:col-span-5">
          {facts.map((f) => (
            <div key={f.label} className="grid grid-cols-[9.5rem_1fr] gap-x-4 border-b border-slate-300 py-2.5">
              <dt className="text-slate-700">{f.label}</dt>
              <dd className="font-semibold text-brand-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-14 md:pb-20 lg:px-8">
        <h2 className="text-2xl md:text-3xl">{t('about.team.title')}</h2>
        <ul className="mt-7 grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-4 lg:gap-x-8">
          {team.map((m) => (
            <li key={m.id}>
              <img src={m.image} alt={m.name} loading="lazy" decoding="async" className="aspect-[4/5] w-full bg-brand-mist object-cover object-top" />
              <h3 className="mt-4 text-lg md:text-xl">
                {m.company ? m.name : <Link to={`/team/${m.id}`} className="text-brand-blue underline decoration-1 underline-offset-4 hover:decoration-2">{m.name}</Link>}
              </h3>
              <p className="mt-1 leading-snug text-slate-700">{m.role}</p>
              {m.company && (
                <a href={m.company.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block leading-snug text-brand-blue underline decoration-1 underline-offset-4 hover:decoration-2">{m.company.name}</a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-brand-mist py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="mb-7 text-2xl md:text-3xl">{t('partnersPage.do.title')}</h2>
          <TextList items={OFFERS.map((k) => ({ title: t(`about.benefitsSection.items.${k}.title`), text: t(`about.benefitsSection.items.${k}.desc`) }))} />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-x-16 gap-y-14 px-6 py-14 md:py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-2xl md:text-3xl">{t('siteUi.plain.about.join')}</h2>
          <p className="mt-3 mb-7 text-lg leading-relaxed text-slate-700">{t('siteUi.plain.about.joinText')}</p>
          {isSuccess ? (
            <div role="status" className="border-l-4 border-brand-blue bg-brand-mist p-6">
              <h3 className="text-xl">{t('siteUi.about.submittedTitle')}</h3>
              <p className="mt-1 text-slate-700">{t('siteUi.about.submittedText')}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="join-name" className={labelClass}>{t('about.join.form.name')}</label>
                <input id="join-name" type="text" required autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label htmlFor="join-email" className={labelClass}>{t('about.join.form.email')}</label>
                <input id="join-email" type="email" required autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label htmlFor="join-reason" className={labelClass}>{t('siteUi.plain.about.reason')}</label>
                <textarea id="join-reason" required rows={5} value={formData.reason} onChange={(e) => setFormData({ ...formData, reason: e.target.value })} className={inputClass} />
              </div>
              {hasError && <p role="alert" className="font-medium text-brand-red">{t('contactPage.error')}</p>}
              <button type="submit" disabled={isSubmitting} className={`${BUTTON} disabled:opacity-60`}>
                {isSubmitting ? t('siteUi.about.submitting') : t('siteUi.plain.send')}
              </button>
            </form>
          )}
        </div>
        <div>
          <h2 className="mb-7 text-2xl md:text-3xl">{t('siteUi.plain.about.more')}</h2>
          <LinkList
            items={[
              { to: '/membership', title: t('nav.membership'), text: t('siteUi.pages.membershipText') },
              { to: '/governance', title: t('siteUi.about.govGovernance'), text: t('siteUi.about.govGovernanceText') },
              { to: '/imprint', title: t('siteUi.about.govImprint'), text: t('siteUi.about.govImprintText') },
              { to: '/partners', title: t('partnersPage.navLabel'), text: t('siteUi.pages.partnersText') },
              { to: '/contact', title: t('nav.contact'), text: t('siteUi.pages.contactText') },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
