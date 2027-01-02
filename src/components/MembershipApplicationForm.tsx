import React, { useState, useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import { BANK_TRANSFER_READY } from '../config/donations';
import { useAuth } from '../contexts/AuthContext';
import { signInWithGoogle, db, collection, addDoc, serverTimestamp, query, where, getDocs, OperationType, handleFirestoreError } from '../firebase';
import { longDate } from '../lib/dates';
import { cn } from '../lib/utils';
import { DetailTop } from './DetailParts';
import { ALERT, BUTTON_LINE, BUTTON_MAIN, FIELD, LABEL, PAGE_TOP, Part, Waiting, WRAP } from './PageParts';
import SEO from './SEO';

interface MembershipApplicationFormProps {
  tier: 'student' | 'professional' | 'institutional';
  title: string;
}

/** The label wraps its field, so a tap on the words selects the field. */
function Field({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return (
    <label className={cn('block min-w-0', wide && 'md:col-span-2')}>
      <span className={LABEL}>{label}</span>
      {children}
    </label>
  );
}

/** One group of fields: its title on the left, the fields on the right. */
function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-14 gap-y-5 border-t-2 border-fg py-8 md:py-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
      <h2 className="long-words text-[1.9rem] md:text-[2.3rem]">{title}</h2>
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">{children}</div>
    </section>
  );
}

/** A short message in the place of the form: sign in first, already applied, sent. */
function Message({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  return (
    <section className="on-black flex min-h-[86vh] items-center">
      <div className={cn(WRAP, PAGE_TOP, 'pb-16')}>
        <h1 className="title-2 mt-5 max-w-[14em] text-balance max-sm:long-words lg:mt-10">{title}</h1>
        {text && <p className="mt-5 max-w-[36em] text-pretty md:text-xl">{text}</p>}
        {children}
      </div>
    </section>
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

  if (authLoading || checkingExisting) return <Waiting className="on-black min-h-screen items-center" />;

  const messageLinks = 'mt-9 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap';

  if (!user) {
    return (
      <Message title={t('membershipPage.form.signInRequired')} text={t('membershipPage.form.loginDesc', { tier: title })}>
        <div className={messageLinks}>
          <button type="button" onClick={handleLogin} disabled={loading} className={BUTTON_MAIN}>
            {loading && <Loader2 size={21} className="animate-spin" />}
            {t('membershipPage.form.signInBtn')}
          </button>
          <Link to="/membership" className={BUTTON_LINE}>{t('membershipPage.form.backBtn')}</Link>
        </div>
      </Message>
    );
  }

  if (existingApp) {
    const state = existingApp.status === 'pending' ? 'Pending' : existingApp.status === 'approved' ? 'Approved' : 'Rejected';
    return (
      <Message title={t(`membershipPage.form.status${state}`)} text={t(`membershipPage.form.${state.toLowerCase()}Desc`, { tier: title })}>
        <h2 className="mt-11 text-[1.7rem]">{t('membershipPage.form.appSummary')}</h2>
        <dl className="mt-4 max-w-[46rem] border-b border-fg/40">
          {[
            [t('membershipPage.form.requestedTier'), t('pagesMisc.membership.tierMembership', { tier: t(`pagesMisc.tiers.${existingApp.tier}`, { defaultValue: existingApp.tier }) })],
            [t('membershipPage.form.submittedOn'), longDate(existingApp.createdAt, t('common.locale')) || t('pagesMisc.membership.notAvailable')],
            [t('membershipPage.form.applicantName'), `${existingApp.firstName} ${existingApp.lastName} (${existingApp.userEmail})`],
          ].map(([label, value]) => (
            <div key={label} className="border-t border-fg/40 py-3.5">
              <dt className="text-fg/80">{label}</dt>
              <dd className="font-semibold [overflow-wrap:anywhere]">{value}</dd>
            </div>
          ))}
        </dl>
        <div className={messageLinks}>
          <Link to="/profile" className={BUTTON_MAIN}>{t('membershipPage.form.myProfile')}</Link>
          <Link to="/membership" className={BUTTON_LINE}>{t('membershipPage.form.browseMemberships')}</Link>
        </div>
      </Message>
    );
  }

  if (submitted) {
    return (
      <Message title={t('membershipPage.form.submittedTitle')} text={t('membershipPage.form.submittedDesc')}>
        <p className="mt-4 max-w-[46em] text-fg/85">{t('membershipPage.form.submittedStudentTip')}</p>
        <div className={messageLinks}>
          <Link to="/profile" className={BUTTON_MAIN}>{t('membershipPage.form.profileBtn')}</Link>
          <Link to="/membership" className={BUTTON_LINE}>{t('membershipPage.form.tiersBtn')}</Link>
        </div>
      </Message>
    );
  }

  return (
    <>
      <DetailTop to="/membership" back={t('membershipPage.form.backToMemberships')}>
        <h1 className="title-2 max-w-[14em] text-balance max-sm:long-words">{t('membershipPage.form.applyTitle', { tier: title })}</h1>
        <p className="mt-5 max-w-[36em] text-pretty md:text-xl">{t('membershipPage.form.subtitleText')}</p>
      </DetailTop>

      <Part>
        <form onSubmit={handleSubmit}>
          <FormSection title={t('membershipPage.form.secContact')}>
            <Field label={t('membershipPage.form.labelFirstName')}>
              <input type="text" required autoComplete="given-name" value={firstName} onChange={e => setFirstName(e.target.value)} className={FIELD} />
            </Field>
            <Field label={t('membershipPage.form.labelLastName')}>
              <input type="text" required autoComplete="family-name" value={lastName} onChange={e => setLastName(e.target.value)} className={FIELD} />
            </Field>
            <Field label={t('membershipPage.form.labelEmail')} wide>
              <input type="email" disabled value={user.email || ''} className={cn(FIELD, 'cursor-not-allowed border-fg/40 bg-fg/10 text-fg/80')} />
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
              <input type="date" required autoComplete="bday" value={dob} onChange={e => setDob(e.target.value)} className={cn(FIELD, 'appearance-none')} />
              {ageError && <span role="alert" className={cn(ALERT, 'mt-2 block')}>{ageError}</span>}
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
              <textarea required value={statement} onChange={e => setStatement(e.target.value)} rows={5} className={FIELD} placeholder={t('membershipPage.form.placeholderMotivation')} />
            </Field>
          </FormSection>

          <div className="border-t-2 border-fg pt-8 md:pt-12 lg:pl-[calc(36.36%+2.2rem)]">
            {tier !== 'student' && !BANK_TRANSFER_READY && <p className="mb-6 border-2 border-fg p-4 md:p-5">{t('membershipPage.tiers.payLater')}</p>}
            <button type="submit" disabled={loading || !!ageError} className={cn(BUTTON_MAIN, 'w-full')}>
              {loading && <Loader2 size={21} className="animate-spin" />}
              {t('membershipPage.form.submitBtn')}
            </button>
          </div>
        </form>
      </Part>
    </>
  );
}
