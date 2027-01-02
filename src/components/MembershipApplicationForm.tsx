import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { signInWithGoogle, db, collection, addDoc, serverTimestamp, query, where, getDocs, OperationType, handleFirestoreError } from '../firebase';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import SEO from './SEO';
import { BANK_TRANSFER_READY } from '../config/donations';
import { useTranslation } from 'react-i18next';
import { BackLink, BUTTON, BUTTON_PLAIN, PAGE_TOP, TEXT_LINK } from './PageParts';
import { longDate } from '../lib/dates';

const inputClass = 'w-full min-h-12 px-4 bg-white rounded border border-slate-400 text-base text-brand-ink focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue';

interface MembershipApplicationFormProps {
  tier: 'student' | 'professional' | 'institutional';
  title: string;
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
  const { user, profile, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  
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
      <div className={`${PAGE_TOP} min-h-[75vh] bg-white`}>
        <Loader2 size={36} className="mx-auto mt-24 animate-spin text-brand-blue" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className={`${PAGE_TOP} min-h-[75vh] bg-white`}>
        <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
          <h1 className="mb-3 text-3xl md:text-4xl">{t('membershipPage.form.signInRequired')}</h1>
          <p className="mb-7 text-lg leading-relaxed text-slate-800">
            {t('membershipPage.form.loginDesc', { tier: title })}
          </p>
          <button type="button" onClick={handleLogin} disabled={loading} className={`${BUTTON} disabled:opacity-60`}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : null}
            {t('membershipPage.form.signInBtn')}
          </button>
          <p className="mt-5"><Link to="/membership" className={TEXT_LINK}>{t('membershipPage.form.backBtn')}</Link></p>
        </div>
      </div>
    );
  }

  if (existingApp) {
    return (
      <div className={`${PAGE_TOP} min-h-[75vh] bg-white`}>
        <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
          <div>
            <h1 className="mb-3 text-3xl md:text-4xl">
              {existingApp.status === 'pending' ? t('membershipPage.form.statusPending') : existingApp.status === 'approved' ? t('membershipPage.form.statusApproved') : t('membershipPage.form.statusRejected')}
            </h1>
            <p className="mb-7 text-lg leading-relaxed text-slate-800">
              {existingApp.status === 'pending' && t('membershipPage.form.pendingDesc', { tier: title })}
              {existingApp.status === 'approved' && t('membershipPage.form.approvedDesc', { tier: title })}
              {existingApp.status === 'rejected' && t('membershipPage.form.rejectedDesc', { tier: title })}
            </p>
          </div>

          <div className="mb-8 space-y-4 bg-brand-mist p-6">
            <h2 className="text-xl">{t('membershipPage.form.appSummary')}</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="block text-slate-700">{t('membershipPage.form.requestedTier')}</span>
                <span className="text-brand-ink">{t('pagesMisc.membership.tierMembership', { tier: t(`pagesMisc.tiers.${existingApp.tier}`, { defaultValue: existingApp.tier }) })}</span>
              </div>
              <div>
                <span className="block text-slate-700">{t('membershipPage.form.submittedOn')}</span>
                <span className="text-brand-ink">
                  {longDate(existingApp.createdAt, t('common.locale')) || t('pagesMisc.membership.notAvailable')}
                </span>
              </div>
              <div className="md:col-span-2">
                <span className="block text-slate-700">{t('membershipPage.form.applicantName')}</span>
                <span className="text-brand-ink">{existingApp.firstName} {existingApp.lastName} ({existingApp.userEmail})</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to="/profile" className={BUTTON}>
              {t('membershipPage.form.myProfile')}
            </Link>
            <Link to="/membership" className={BUTTON_PLAIN}>
              {t('membershipPage.form.browseMemberships')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className={`${PAGE_TOP} min-h-[75vh] bg-white`}>
        <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
          <h1 className="mb-3 text-3xl md:text-4xl">{t('membershipPage.form.submittedTitle')}</h1>
          <p className="mb-7 text-lg leading-relaxed text-slate-800">
            {t('membershipPage.form.submittedDesc')}
          </p>
          <p className="mb-7 text-lg leading-relaxed text-slate-800">
            {t('membershipPage.form.submittedStudentTip')}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/profile" className={BUTTON}>
              {t('membershipPage.form.profileBtn')}
            </Link>
            <Link to="/membership" className={BUTTON_PLAIN}>
              {t('membershipPage.form.tiersBtn')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${PAGE_TOP} min-h-[75vh] bg-white`}>
      <div className="mx-auto max-w-3xl px-6 pb-16 md:pb-20">
        <BackLink to="/membership">{t('membershipPage.form.backToMemberships')}</BackLink>
        
        <div>
          <div className="mb-9">
            <div>
              <h1 className="text-3xl md:text-4xl">{t('membershipPage.form.applyTitle', { tier: title })}</h1>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-9">
            <div className="space-y-5 border-t border-slate-300 pt-6">
              <h2 className="text-xl">{t('membershipPage.form.secContact')}</h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="apply-1" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelFirstName')}</label>
                  <input id="apply-1" type="text" required value={firstName} onChange={e => setFirstName(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="apply-2" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelLastName')}</label>
                  <input id="apply-2" type="text" required value={lastName} onChange={e => setLastName(e.target.value)} className={inputClass} />
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label htmlFor="apply-3" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelEmail')}</label>
                  <input id="apply-3" type="email" disabled value={user.email || ''} className="w-full min-h-12 px-4 rounded border border-slate-300 bg-brand-mist text-base text-slate-700 cursor-not-allowed" />
                </div>
                <div>
                  <label htmlFor="apply-4" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelPhone')}</label>
                  <input id="apply-4" type="text" required value={phone} onChange={e => setPhone(e.target.value)} className={inputClass} placeholder="+43 660..." />
                </div>
                <div>
                  <label htmlFor="apply-5" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelGender')}</label>
                  <select id="apply-5" value={gender} onChange={e => setGender(e.target.value)} className={inputClass}>
                    <option value="male">{t('membershipPage.form.genderMale')}</option>
                    <option value="female">{t('membershipPage.form.genderFemale')}</option>
                    <option value="other">{t('membershipPage.form.genderOther')}</option>
                    <option value="prefer-not-to-say">{t('membershipPage.form.genderPreferNotToSay')}</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="apply-6" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelDob')}</label>
                  <input id="apply-6" type="date" required value={dob} onChange={e => setDob(e.target.value)} className={inputClass} />
                  {ageError && <span className="block mt-1.5 leading-relaxed font-medium text-brand-red">{ageError}</span>}
                </div>
                <div>
                  <label htmlFor="apply-7" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelNationality')}</label>
                  <input id="apply-7" type="text" required value={nationality} onChange={e => setNationality(e.target.value)} className={inputClass} placeholder={t('pagesMisc.membership.placeholderNationality')} />
                </div>
              </div>
            </div>

            {/* Tier Specific Information */}
            <div className="space-y-5 border-t border-slate-300 pt-6">
              <h2 className="text-xl">{t('membershipPage.form.secCredentials', { tier: title })}</h2>
              
              {tier === 'student' && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="apply-8" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelSchool')}</label>
                    <input id="apply-8" type="text" required value={school} onChange={e => setSchool(e.target.value)} className={inputClass} placeholder={t('pagesMisc.membership.placeholderSchool')} />
                  </div>
                  <div>
                    <label htmlFor="apply-9" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelStudentId')}</label>
                    <input id="apply-9" type="text" required value={studentId} onChange={e => setStudentId(e.target.value)} className={inputClass} placeholder={t('pagesMisc.membership.placeholderStudentId')} />
                  </div>
                </div>
              )}

              {tier === 'professional' && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="apply-10" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelOrgName')}</label>
                    <input id="apply-10" type="text" required value={orgName} onChange={e => setOrgName(e.target.value)} className={inputClass} placeholder={t('pagesMisc.membership.placeholderOrg')} />
                  </div>
                  <div>
                    <label htmlFor="apply-11" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelPosition')}</label>
                    <input id="apply-11" type="text" required value={position} onChange={e => setPosition(e.target.value)} className={inputClass} placeholder={t('pagesMisc.membership.placeholderPosition')} />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="apply-12" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelLinkedin')}</label>
                    <input id="apply-12" type="url" required value={website} onChange={e => setWebsite(e.target.value)} className={inputClass} placeholder="https://linkedin.com/in/username" />
                  </div>
                </div>
              )}

              {tier === 'institutional' && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <label htmlFor="apply-13" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelInstName')}</label>
                    <input id="apply-13" type="text" required value={orgName} onChange={e => setOrgName(e.target.value)} className={inputClass} placeholder={t('pagesMisc.membership.placeholderInstitution')} />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="apply-14" className="mb-1.5 block font-semibold text-brand-ink">{t('membershipPage.form.labelWebsite')}</label>
                    <input id="apply-14" type="url" required value={website} onChange={e => setWebsite(e.target.value)} className={inputClass} placeholder="https://www.example.org" />
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-5 border-t border-slate-300 pt-6">
              <h2 className="text-xl">{t('membershipPage.form.secMotivation')}</h2>
              <div>
                <label htmlFor="apply-15" className="mb-1.5 block font-semibold text-brand-ink">
                  {t('membershipPage.form.labelMotivation')}
                </label>
                <textarea id="apply-15" required value={statement} onChange={e => setStatement(e.target.value)} rows={5} className={`${inputClass} py-3`} placeholder={t('membershipPage.form.placeholderMotivation')} />
              </div>
            </div>

            {tier !== 'student' && !BANK_TRANSFER_READY && (
              <p className="border-l-4 border-brand-red bg-brand-mist p-5 leading-relaxed text-brand-ink">{t('membershipPage.tiers.payLater')}</p>
            )}

            <button type="submit" disabled={loading || !!ageError} className={`${BUTTON} disabled:opacity-60`}>
              {loading && <Loader2 size={16} className="animate-spin" />}
              {t('membershipPage.form.submitBtn')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
