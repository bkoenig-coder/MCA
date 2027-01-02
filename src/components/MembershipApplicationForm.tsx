import React, { useState, useEffect, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, CircleAlert, Clock, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { signInWithGoogle, db, collection, addDoc, serverTimestamp, query, where, getDocs, OperationType, handleFirestoreError } from '../firebase';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import SEO from './SEO';
import { BANK_TRANSFER_READY } from '../config/donations';
import { useTranslation } from 'react-i18next';
import { longDate } from '../lib/dates';
import { BackLink, BUTTON_BLUE, BUTTON_GOLD, MoreLink, PAGE_TOP } from './PageParts';

interface MembershipApplicationFormProps {
  tier: 'student' | 'professional' | 'institutional';
  title: string;
}

const FIELD =
  'min-h-[3.25rem] w-full rounded-lg border border-slate-400 bg-white px-4 text-base text-brand-ink placeholder:text-slate-500 focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue';

/** The label wraps its field, so a tap on the words selects the field. */
function Field({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return (
    <label className={`block min-w-0 ${wide ? 'md:col-span-2' : ''}`}>
      <span className="mb-1.5 block text-base font-semibold text-slate-700">{label}</span>
      {children}
    </label>
  );
}

function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-brand-ink/15 pt-6">
      <h2 className="mb-4 text-[1.65rem] leading-tight text-brand-ink md:text-3xl">{title}</h2>
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">{children}</div>
    </section>
  );
}

/** A short message in the place of the form: sign in first, already applied, sent. */
function Message({ children }: { children: ReactNode }) {
  return (
    <div className={`${PAGE_TOP} bg-white sm:min-h-screen sm:bg-[#FBF6EA]`}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-2xl px-5 py-10 sm:my-14 sm:rounded-2xl sm:border sm:border-brand-gold/40 sm:bg-white sm:p-12 sm:text-center"
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function MembershipApplicationForm(props: MembershipApplicationFormProps) {
  const { t } = useTranslation();
  const name = t(`pagesMisc.tiers.${props.tier}`, { defaultValue: props.title });
  return (
    <>
      <SEO title={t('membershipPage.form.applyTitle', { tier: name })} />
      <ApplicationForm {...props} />
    </>
  );
}

function ApplicationForm({ tier, title: titleProp }: MembershipApplicationFormProps) {
  const { t } = useTranslation();
  const title = t(`pagesMisc.tiers.${tier}`, { defaultValue: titleProp });
  const { user, loading: authLoading } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [checkingExisting, setCheckingExisting] = useState(true);
  const [existingApp, setExistingApp] = useState<any | null>(null);
  
  // Form values
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState('prefer-not-to-say');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [nationality, setNationality] = useState('');
  
  // Specific values
  const [school, setSchool] = useState('');
  const [studentId, setStudentId] = useState('');
  const [orgName, setOrgName] = useState('');
  const [position, setPosition] = useState('');
  const [website, setWebsite] = useState('');
  const [statement, setStatement] = useState('');
  
  const [submitted, setSubmitted] = useState(false);
  const [ageError, setAgeError] = useState('');

  // Pre-populate names from user object when logged in
  useEffect(() => {
    if (user) {
      const parts = user.displayName ? user.displayName.split(' ') : ['', ''];
      setFirstName(parts[0] || '');
      setLastName(parts.slice(1).join(' ') || '');
      
      // Check if user has an existing application
      const checkExistingApp = async () => {
        try {
          const q = query(
            collection(db, 'membership_applications'),
            where('userId', '==', user.uid),
            where('tier', '==', tier)
          );
          const snap = await getDocs(q);
          if (!snap.empty) {
            // Find if there is any pending or approved app
            const apps = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            // Prefer pending or approved
            const activeOrPending = apps.find((a: any) => a.status === 'pending' || a.status === 'approved');
            setExistingApp(activeOrPending || apps[0]);
          }
        } catch (err) {
          console.error("Error checking existing application: ", err);
        } finally {
          setCheckingExisting(false);
        }
      };
      checkExistingApp();
    } else {
      setCheckingExisting(false);
    }
  }, [user, tier]);

  // Calculate age when dob changes
  useEffect(() => {
    if (!dob) return;
    const birthDate = new Date(dob);
    const today = new Date();
    let calculatedAge = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      calculatedAge--;
    }
    
    if (tier === 'student' && calculatedAge >= 25) {
      setAgeError(t('membershipPage.form.errAge', { age: calculatedAge }));
    } else {
      setAgeError('');
    }
  }, [dob, tier]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    if (ageError) {
      toast.error(t('membershipPage.form.errSubmit'));
      return;
    }

    setLoading(true);
    
    // Calculate final age
    let finalAge = 0;
    if (dob) {
      const birthDate = new Date(dob);
      const today = new Date();
      finalAge = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        finalAge--;
      }
    }

    try {
      const docData: any = {
        userId: user.uid,
        userEmail: user.email || '',
        firstName,
        lastName,
        gender,
        dob,
        phone,
        nationality,
        tier,
        age: finalAge,
        statementOfPurpose: statement,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      if (tier === 'student') {
        docData.schoolOrUniversity = school;
        docData.studentIdNumber = studentId;
      } else if (tier === 'professional') {
        docData.organizationName = orgName;
        docData.position = position;
        docData.websiteOrLinkedin = website;
      } else if (tier === 'institutional') {
        docData.organizationName = orgName;
        docData.websiteOrLinkedin = website;
      }

      const path = 'membership_applications';
      await addDoc(collection(db, path), docData);
      
      // Update local profile representation optionally
      setSubmitted(true);
      toast.success(t('membershipPage.form.submittedTitle'));
    } catch (err: any) {
      console.error("Error submitting membership: ", err);
      toast.error(err.message || t('membershipPage.form.errGeneric'));
      handleFirestoreError(err, OperationType.CREATE, 'membership_applications');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      toast.error(t('pagesMisc.membership.googleFailed'));
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || checkingExisting) {
    return (
      <div className={`${PAGE_TOP} flex min-h-screen items-center justify-center bg-[#FBF6EA]`}>
        <Loader2 size={40} className="animate-spin text-brand-gold-deep" />
      </div>
    );
  }

  const messageTitle = 'text-[2.1rem] leading-[1.1] text-brand-ink md:text-5xl';
  const messageText = 'mt-3 text-[17px] leading-relaxed text-slate-700 md:text-lg';
  const plainLink = 'inline-flex min-h-12 items-center justify-center px-2 text-[17px] font-semibold text-brand-blue transition-colors hover:text-brand-ink';
  const messageLinks = 'mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-center sm:gap-7';

  if (!user) {
    return (
      <Message>
        <h1 className={messageTitle}>{t('membershipPage.form.signInRequired')}</h1>
        <p className={messageText}>{t('membershipPage.form.loginDesc', { tier: title })}</p>
        <div className={messageLinks}>
          <button type="button" onClick={handleLogin} disabled={loading} className={`${BUTTON_GOLD} disabled:opacity-50`}>
            {loading && <Loader2 size={19} className="animate-spin" />}
            {t('membershipPage.form.signInBtn')}
          </button>
          <Link to="/membership" className={plainLink}>{t('membershipPage.form.backBtn')}</Link>
        </div>
      </Message>
    );
  }

  if (existingApp) {
    const Icon = existingApp.status === 'pending' ? Clock : existingApp.status === 'approved' ? CheckCircle : CircleAlert;
    const tone = existingApp.status === 'pending' ? 'text-brand-gold-deep' : existingApp.status === 'approved' ? 'text-emerald-700' : 'text-red-700';
    return (
      <Message>
        <Icon size={40} strokeWidth={1.5} aria-hidden="true" className={`mb-4 sm:mx-auto ${tone}`} />
        <h1 className={messageTitle}>
          {existingApp.status === 'pending' ? t('membershipPage.form.statusPending') : existingApp.status === 'approved' ? t('membershipPage.form.statusApproved') : t('membershipPage.form.statusRejected')}
        </h1>
        <p className={messageText}>
          {existingApp.status === 'pending' && t('membershipPage.form.pendingDesc', { tier: title })}
          {existingApp.status === 'approved' && t('membershipPage.form.approvedDesc', { tier: title })}
          {existingApp.status === 'rejected' && t('membershipPage.form.rejectedDesc', { tier: title })}
        </p>

        <h2 className="mt-8 text-2xl leading-tight text-brand-ink">{t('membershipPage.form.appSummary')}</h2>
        <dl className="mt-3 divide-y divide-brand-ink/15 border-y border-brand-ink/15 text-left">
          {[
            [t('membershipPage.form.requestedTier'), t('pagesMisc.membership.tierMembership', { tier: t(`pagesMisc.tiers.${existingApp.tier}`, { defaultValue: existingApp.tier }) })],
            [t('membershipPage.form.submittedOn'), longDate(existingApp.createdAt, t('common.locale')) || t('pagesMisc.membership.notAvailable')],
            [t('membershipPage.form.applicantName'), `${existingApp.firstName} ${existingApp.lastName} (${existingApp.userEmail})`],
          ].map(([label, value]) => (
            <div key={label} className="py-3">
              <dt className="text-[15px] text-slate-600">{label}</dt>
              <dd className="text-[17px] font-semibold text-brand-ink [overflow-wrap:anywhere]">{value}</dd>
            </div>
          ))}
        </dl>

        <div className={messageLinks}>
          <Link to="/profile" className={BUTTON_BLUE}>{t('membershipPage.form.myProfile')}</Link>
          <MoreLink to="/membership" className="justify-center">{t('membershipPage.form.browseMemberships')}</MoreLink>
        </div>
      </Message>
    );
  }

  if (submitted) {
    return (
      <Message>
        <CheckCircle size={40} strokeWidth={1.5} aria-hidden="true" className="mb-4 text-emerald-700 sm:mx-auto" />
        <h1 className={messageTitle}>{t('membershipPage.form.submittedTitle')}</h1>
        <p className={messageText}>{t('membershipPage.form.submittedDesc')}</p>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{t('membershipPage.form.submittedStudentTip')}</p>
        <div className={messageLinks}>
          <Link to="/profile" className={BUTTON_BLUE}>{t('membershipPage.form.profileBtn')}</Link>
          <Link to="/membership" className={plainLink}>{t('membershipPage.form.tiersBtn')}</Link>
        </div>
      </Message>
    );
  }

  return (
    <div className={`${PAGE_TOP} min-h-screen bg-white pb-14 sm:bg-[#FBF6EA] md:pb-20`}>
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <BackLink to="/membership">{t('membershipPage.form.backToMemberships')}</BackLink>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="sm:rounded-2xl sm:border sm:border-brand-gold/40 sm:bg-white sm:p-8 md:p-12">
          <h1 className="text-[2.1rem] leading-[1.1] text-brand-ink md:text-5xl">{t('membershipPage.form.applyTitle', { tier: title })}</h1>
          <p className="mb-7 mt-2 text-[17px] leading-relaxed text-slate-700 md:text-lg">{t('membershipPage.form.subtitleText')}</p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <FormSection title={t('membershipPage.form.secContact')}>
              <Field label={t('membershipPage.form.labelFirstName')}>
                <input type="text" required autoComplete="given-name" value={firstName} onChange={e => setFirstName(e.target.value)} className={FIELD} />
              </Field>
              <Field label={t('membershipPage.form.labelLastName')}>
                <input type="text" required autoComplete="family-name" value={lastName} onChange={e => setLastName(e.target.value)} className={FIELD} />
              </Field>
              <Field label={t('membershipPage.form.labelEmail')} wide>
                <input type="email" disabled value={user.email || ''} className={`${FIELD} cursor-not-allowed border-slate-300 bg-slate-100 text-slate-600`} />
              </Field>
              <Field label={t('membershipPage.form.labelPhone')}>
                <input type="tel" required autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} className={FIELD} placeholder="+43 660..." />
              </Field>
              <Field label={t('membershipPage.form.labelGender')}>
                <select value={gender} onChange={e => setGender(e.target.value)} className={FIELD}>
                  <option value="male">{t('membershipPage.form.genderMale')}</option>
                  <option value="female">{t('membershipPage.form.genderFemale')}</option>
                  <option value="other">{t('membershipPage.form.genderOther')}</option>
                  <option value="prefer-not-to-say">{t('membershipPage.form.genderPreferNotToSay')}</option>
                </select>
              </Field>
              <Field label={t('membershipPage.form.labelDob')}>
                <input type="date" required autoComplete="bday" value={dob} onChange={e => setDob(e.target.value)} className={`${FIELD} appearance-none`} />
                {ageError && <span role="alert" className="mt-1.5 block text-base leading-relaxed text-red-700">{ageError}</span>}
              </Field>
              <Field label={t('membershipPage.form.labelNationality')}>
                <input type="text" required value={nationality} onChange={e => setNationality(e.target.value)} className={FIELD} placeholder={t('pagesMisc.membership.placeholderNationality')} />
              </Field>
            </FormSection>

            {/* What only this kind of membership asks for */}
            <FormSection title={t('membershipPage.form.secCredentials', { tier: title })}>
              {tier === 'student' && (
                <>
                  <Field label={t('membershipPage.form.labelSchool')}>
                    <input type="text" required value={school} onChange={e => setSchool(e.target.value)} className={FIELD} placeholder={t('pagesMisc.membership.placeholderSchool')} />
                  </Field>
                  <Field label={t('membershipPage.form.labelStudentId')}>
                    <input type="text" required value={studentId} onChange={e => setStudentId(e.target.value)} className={FIELD} placeholder={t('pagesMisc.membership.placeholderStudentId')} />
                  </Field>
                </>
              )}
              {tier === 'professional' && (
                <>
                  <Field label={t('membershipPage.form.labelOrgName')}>
                    <input type="text" required autoComplete="organization" value={orgName} onChange={e => setOrgName(e.target.value)} className={FIELD} placeholder={t('pagesMisc.membership.placeholderOrg')} />
                  </Field>
                  <Field label={t('membershipPage.form.labelPosition')}>
                    <input type="text" required autoComplete="organization-title" value={position} onChange={e => setPosition(e.target.value)} className={FIELD} placeholder={t('pagesMisc.membership.placeholderPosition')} />
                  </Field>
                  <Field label={t('membershipPage.form.labelLinkedin')} wide>
                    <input type="url" required value={website} onChange={e => setWebsite(e.target.value)} className={FIELD} placeholder="https://linkedin.com/in/username" />
                  </Field>
                </>
              )}
              {tier === 'institutional' && (
                <>
                  <Field label={t('membershipPage.form.labelInstName')} wide>
                    <input type="text" required autoComplete="organization" value={orgName} onChange={e => setOrgName(e.target.value)} className={FIELD} placeholder={t('pagesMisc.membership.placeholderInstitution')} />
                  </Field>
                  <Field label={t('membershipPage.form.labelWebsite')} wide>
                    <input type="url" required value={website} onChange={e => setWebsite(e.target.value)} className={FIELD} placeholder="https://www.example.org" />
                  </Field>
                </>
              )}
            </FormSection>

            <FormSection title={t('membershipPage.form.secMotivation')}>
              <Field label={t('membershipPage.form.labelMotivation')} wide>
                <textarea required value={statement} onChange={e => setStatement(e.target.value)} rows={5} className={`${FIELD} py-3 leading-relaxed`} placeholder={t('membershipPage.form.placeholderMotivation')} />
              </Field>
            </FormSection>

            {tier !== 'student' && !BANK_TRANSFER_READY && (
              <p className="rounded-xl border border-brand-gold/50 bg-brand-gold/10 p-4 text-[17px] leading-relaxed text-brand-ink md:p-5">{t('membershipPage.tiers.payLater')}</p>
            )}

            <button type="submit" disabled={loading || !!ageError} className={`${BUTTON_GOLD} w-full disabled:opacity-50`}>
              {loading && <Loader2 size={19} className="animate-spin" />}
              {t('membershipPage.form.submitBtn')}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
