import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db, logOut, doc, updateDoc, serverTimestamp } from '../firebase';
import { toast } from 'sonner';
import { Award, Calendar, LogOut, Shield, User as UserIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { longDate } from '../lib/dates';
import { cn } from '../lib/utils';
import { DETAIL_TITLE } from '../components/DetailParts';
import { KeyLine } from '../components/MongolianDesign';
import { BUTTON_LINE, BUTTON_MAIN, FIELD, LABEL, PAGE_TOP, Part, Waiting, WRAP } from '../components/PageParts';

export default function Profile() {
  const { t } = useTranslation();
  const { user, profile, loading, isAdmin, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const tierName = (tier: string) => t(`pagesMisc.tiers.${tier}`, { defaultValue: tier });
  const formatDate = (value: any) => longDate(value, t('common.locale'));

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || '');
    }
  }, [profile]);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/');
    }
  }, [user, loading, navigate]);

  if (loading) return <Waiting className="on-black min-h-screen items-center" />;

  if (!user) {
    return null;
  }

  // "user" means no membership. Only staff can start a membership, by approving an application.
  const isMember = profile?.membershipTier && profile.membershipTier !== 'user' && ['active', 'canceled'].includes(profile.membershipStatus);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        displayName,
        updatedAt: serverTimestamp()
      });
      await refreshProfile();
      toast.success(t('pagesMisc.profile.updated'));
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error(t('pagesMisc.profile.updateFailed'));
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logOut();
      navigate('/');
      toast.success(t('pagesMisc.profile.loggedOut'));
    } catch (error) {
      toast.error(t('pagesMisc.profile.logoutFailed'));
    }
  };

  return (
    <>
      <section className="on-black">
        <div className={cn(WRAP, PAGE_TOP, 'pb-11 md:pb-16')}>
          <div className="mt-5 flex items-center gap-5 md:mt-10 md:gap-10">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden bg-fg text-bg md:h-44 md:w-44">
              {user.photoURL ? <img src={user.photoURL} alt="" className="bw h-full w-full object-cover" referrerPolicy="no-referrer" /> : <UserIcon size={54} aria-hidden="true" />}
            </div>
            <div className="min-w-0">
              <h1 className={cn(DETAIL_TITLE, '[overflow-wrap:anywhere]')}>{profile?.displayName || t('pagesMisc.profile.welcome')}</h1>
              <p className="mt-1.5 text-fg/80 [overflow-wrap:anywhere]">{user.email}</p>
              {(isAdmin || profile?.role === 'moderator') && (
                <p className="mt-2 flex items-center gap-2.5 font-semibold"><Shield size={19} aria-hidden="true" /> {isAdmin ? t('pagesMisc.profile.admin') : t('pagesMisc.profile.moderator')}</p>
              )}
              {isMember && profile.membershipStatus === 'active' && (
                <p className="mt-2 flex items-center gap-2.5 font-semibold"><Award size={19} aria-hidden="true" /> {t('pagesMisc.profile.memberBadge', { tier: tierName(profile.membershipTier) })}</p>
              )}
            </div>
          </div>
        </div>
      </section>
      <KeyLine />

      <Part>
        <div className="max-w-[46rem]">
          <form onSubmit={handleUpdateProfile}>
            <label htmlFor="profile-name" className={LABEL}>{t('pagesMisc.profile.fullName')}</label>
            <input
              id="profile-name"
              type="text"
              required
              autoComplete="name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className={FIELD}
              placeholder={t('pagesMisc.profile.fullNamePlaceholder')}
            />
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button type="submit" disabled={isSaving} className={BUTTON_MAIN}>{isSaving ? t('pagesMisc.profile.saving') : t('pagesMisc.profile.save')}</button>
              <button type="button" onClick={handleLogout} className={BUTTON_LINE}><LogOut size={20} aria-hidden="true" /> {t('pagesMisc.profile.logOut')}</button>
            </div>
          </form>

          {isMember && (
            <div className="mt-12 border-t-2 border-fg pt-7">
              <h2 className="title-3">{t('pagesMisc.profile.subscription')}</h2>
              <p className="mt-3 text-lg font-semibold">{t('pagesMisc.profile.memberBadge', { tier: tierName(profile.membershipTier) })}</p>
              <p className="mt-1">
                {t('pagesMisc.profile.status')}{' '}
                <span className="font-semibold">{profile.membershipStatus === 'canceled' ? t('pagesMisc.profile.canceled') : t('pagesMisc.profile.active')}</span>
              </p>
              {profile.membershipTier !== 'student' && <p className="mt-3 text-fg/80">{t('pagesMisc.profile.refundNote')}</p>}
            </div>
          )}

          <p className="mt-12 flex items-center gap-3 border-t-2 border-fg pt-6">
            <Calendar size={20} aria-hidden="true" className="shrink-0" />
            {profile?.createdAt ? t('pagesMisc.profile.memberSince', { date: formatDate(profile.createdAt) }) : t('pagesMisc.profile.memberSinceRecent')}
          </p>
        </div>
      </Part>
    </>
  );
}
