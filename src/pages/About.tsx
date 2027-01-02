import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Mail, MapPin, Send } from 'lucide-react';
import { MeanderBand } from '../components/MongolianDesign';
import { BUTTON_BLUE, LinkCards, MoreLink, PAGE_TOP } from '../components/PageParts';
import SectionHeading from '../components/heritage/SectionHeading';
import margadPic from '../assets/media/margadpic.jpg';
import berniPic from '../assets/media/bernipic.jpg';
import chinggisPic from '../assets/media/chinggiskhan1.png';
import delgerPic from '../assets/media/delgerpic.jpg';
import { SitePhoto } from '../components/Photo';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
};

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

  const inputClass =
    'w-full px-4 py-3 bg-white border border-slate-400 rounded-lg text-brand-ink placeholder:text-slate-500 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors text-base';
  const labelClass = 'block mb-1.5 text-base font-semibold text-slate-700';

  return (
    <div className={`${PAGE_TOP} bg-white`}>
      <PageHeader photo="falcon" tag={t('about.tag')} title={t('about.bridging')} italic={t('about.cultures')} subtitle={t('siteUi.about.heroLead')} />

      {/* Facts */}
      <section className="border-b border-slate-200 bg-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-5 gap-y-5 px-5 py-6 sm:px-6 md:gap-x-6 md:py-9 lg:grid-cols-4 lg:px-8">
          {facts.map((f) => (
            <div key={f.label} className="border-l-2 border-brand-gold pl-3.5 md:pl-5">
              <dt className="long-words text-[15px] text-slate-600">{f.label}</dt>
              <dd className="mt-0.5 font-serif text-xl font-semibold leading-snug text-brand-ink md:text-2xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Who we are */}
      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <motion.div {...reveal} className="lg:col-span-7">
            <SectionHeading title={t('about.hubTitle')} />
            <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-slate-700 md:mt-6 md:space-y-5 md:text-lg">
              <p>{t('about.hubDesc1')}</p>
              <p>{t('about.hubDesc2')}</p>
              <p>{t('about.hubDesc3')}</p>
            </div>
          </motion.div>
          <motion.aside {...reveal} className="lg:col-span-5">
            <SitePhoto src="/media/heritage-stage.jpg" width={1500} height={946} alt={t('siteUi.home.impactAlt')} className="-mx-5 aspect-[4/3] w-[calc(100%+2.5rem)] max-w-none bg-slate-100 object-cover sm:mx-0 sm:w-full sm:rounded-2xl" />
            <div className="mt-7 border-l-2 border-brand-gold pl-5 sm:mt-6 sm:rounded-2xl sm:border sm:border-brand-gold/40 sm:bg-[#FBF6EA] sm:p-8">
              <h3 className="text-[1.65rem] leading-tight text-brand-ink md:text-3xl">{t('about.vision.title')}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-slate-700 md:text-lg">{t('about.vision.desc')}</p>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* Principles, on the blue of the opening carpet */}
      <MeanderBand className="relative z-10" />
      <section className="carpet-field py-12 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading dark title={t('siteUi.about.principlesTitle')} />
          <div className="mt-6 divide-y divide-white/20 border-t border-white/20 md:mt-12 md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
            {principles.map((p) => (
              <motion.div key={p.title} {...reveal} className="py-5 md:px-8 md:py-9 md:first:pl-0 md:last:pr-0">
                <h3 className="text-[1.65rem] leading-tight text-brand-gold md:text-3xl">{p.title}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-white/90 md:mt-3">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <MeanderBand className="relative z-10" />

      {/* What we offer */}
      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={t('about.benefitsSection.title')} intro={t('about.benefitsSection.desc')} />
          <div className="mt-6 grid gap-x-10 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
            {offers.map((o) => (
              <motion.div key={o.key} {...reveal} className="border-t border-brand-ink/15 py-4 md:py-7">
                <h3 className="text-2xl leading-tight text-brand-ink">{o.title}</h3>
                <p className="mt-1 text-base leading-relaxed text-slate-700 md:mt-2 md:text-[17px]">{o.desc}</p>
              </motion.div>
            ))}
          </div>
          <Link to="/membership" className={`${BUTTON_BLUE} mt-5 w-full sm:w-auto md:mt-8`}>{t('siteUi.about.seeMembership')}</Link>
        </div>
      </section>

      {/* The people */}
      <section className="bg-[#FBF6EA] py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={t('about.team.title')} intro={t('about.team.quote').replace(/^"|"$/g, '')} />
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-12 md:gap-x-6 lg:grid-cols-4 xl:gap-x-8">
            {team.map((m) => {
              const portrait = (
                <span className="block aspect-[4/5] overflow-hidden rounded-xl bg-slate-200">
                  <img src={m.image} alt={m.name} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                </span>
              );
              const name = 'mt-3 text-[1.35rem] leading-[1.15] text-brand-ink md:mt-4 md:text-[1.7rem]';
              const role = 'long-words mt-1 block text-[15px] font-semibold leading-snug text-brand-gold-deep';
              return (
                <motion.div key={m.id} {...reveal} className="min-w-0">
                  {m.company ? (
                    <>
                      {portrait}
                      <h3 className={name}>{m.name}</h3>
                      <a href={m.company.url} target="_blank" rel="noopener noreferrer" className="group/job inline-block">
                        <span className={`${role} transition-colors group-hover/job:text-brand-blue`}>{m.role}</span>
                        <span className="mt-1 inline-block text-[15px] leading-snug text-slate-700 underline decoration-brand-gold/60 underline-offset-4 transition-colors group-hover/job:text-brand-blue">
                          {m.company.name} <ArrowUpRight size={14} aria-hidden="true" className="inline" />
                        </span>
                      </a>
                    </>
                  ) : (
                    <Link to={`/team/${m.id}`} className="group block">
                      {portrait}
                      <h3 className={`${name} transition-colors group-hover:text-brand-blue`}>{m.name}</h3>
                      <span className={role}>{m.role}</span>
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Governance and contact */}
      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={t('siteUi.about.govTitle')} className="mb-6 md:mb-10" />
          <LinkCards items={governance} />
          <div className="mt-7 flex flex-col gap-4 rounded-2xl bg-[#FBF6EA] p-5 md:mt-8 md:flex-row md:items-center md:justify-between md:gap-10 md:p-8">
            <div>
              <h3 className="text-2xl leading-tight text-brand-ink">{t('siteUi.org.name')}</h3>
              <p className="mt-1 text-base text-slate-600">{t('siteUi.org.legalLine')}</p>
            </div>
            <ul className="space-y-2 text-base text-brand-ink md:space-y-1.5">
              <li className="flex items-start gap-3"><MapPin size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold-deep" /> {t('contact.info.vienna')}</li>
              <li className="flex items-start gap-3">
                <Mail size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold-deep" />
                <a href="mailto:info@mongoliancenter.org" className="transition-colors hover:text-brand-blue">info@mongoliancenter.org</a>
              </li>
            </ul>
            <MoreLink to="/contact">{t('siteUi.about.govContact')}</MoreLink>
          </div>
        </div>
      </section>

      {/* Join */}
      <section className="bg-[#FBF6EA] py-12 md:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <SectionHeading title={`${t('about.join.title')} ${t('about.join.titleItalic')}`} intro={t('about.join.desc')} className="mb-6 md:mx-auto md:mb-10 md:text-center" />
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-10">
            {isSuccess ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                <h3 className="text-3xl font-serif mb-3 text-brand-ink">{t('siteUi.about.submittedTitle')}</h3>
                <p className="text-slate-600">{t('siteUi.about.submittedText')}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="grid gap-4 md:grid-cols-2 md:gap-6">
                  <div>
                    <label htmlFor="join-name" className={labelClass}>{t('about.join.form.name')}</label>
                    <input
                      id="join-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={inputClass}
                      placeholder={t('siteUi.about.phName')}
                    />
                  </div>
                  <div>
                    <label htmlFor="join-email" className={labelClass}>{t('about.join.form.email')}</label>
                    <input
                      id="join-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={inputClass}
                      placeholder={t('siteUi.about.phEmail')}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="join-reason" className={labelClass}>{t('about.join.form.reason')}</label>
                  <textarea
                    id="join-reason"
                    required
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    rows={4}
                    className={`${inputClass} resize-none`}
                    placeholder={t('siteUi.about.phReason')}
                  />
                </div>
                {hasError && <p role="alert" className="text-base font-medium text-red-600">{t('contactPage.error')}</p>}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`${BUTTON_BLUE} group w-full disabled:opacity-50`}
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">{t('siteUi.about.submitting')}</span>
                  ) : (
                    <>
                      <span>{t('about.join.form.submit')}</span>
                      <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
