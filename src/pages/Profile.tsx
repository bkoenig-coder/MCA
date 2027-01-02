import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { db, logOut, doc, updateDoc, serverTimestamp } from '../firebase';
import { toast } from 'sonner';
import { Award, Calendar, LogOut, Save, Shield, User as UserIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { longDate } from '../lib/dates';
import { BUTTON_BLUE, PAGE_TOP } from '../components/PageParts';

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-brand-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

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
    <div className={`${PAGE_TOP} min-h-screen bg-white pb-14 sm:bg-[#FBF6EA] md:pb-20`}>
      <div className="mx-auto max-w-3xl px-5 pt-8 sm:px-6 sm:pt-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="sm:rounded-2xl sm:border sm:border-brand-gold/40 sm:bg-white sm:p-8 md:p-12">
          <div className="flex items-center gap-4 md:gap-8">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-indigo text-brand-gold md:h-28 md:w-28">
              {user.photoURL ? (
                <img src={user.photoURL} alt={displayName} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <UserIcon size={40} aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0">
              <h1 className="text-[1.9rem] leading-[1.1] text-brand-ink [overflow-wrap:anywhere] md:text-5xl">
                {profile?.displayName || t('pagesMisc.profile.welcome')}
              </h1>
              <p className="mt-1 text-base text-slate-600 [overflow-wrap:anywhere]">{user.email}</p>
              {(isAdmin || profile?.role === 'moderator') && (
                <p className="mt-1.5 flex items-center gap-2 text-[15px] font-semibold text-brand-blue">
                  <Shield size={17} aria-hidden="true" /> {isAdmin ? t('pagesMisc.profile.admin') : t('pagesMisc.profile.moderator')}
                </p>
              )}
              {isMember && profile.membershipStatus === 'active' && (
                <p className="mt-1.5 flex items-center gap-2 text-[15px] font-semibold text-brand-gold-deep">
                  <Award size={17} aria-hidden="true" /> {t('pagesMisc.profile.memberBadge', { tier: tierName(profile.membershipTier) })}
                </p>
              )}
            </div>
          </div>

          <form onSubmit={handleUpdateProfile} className="mt-8 border-t border-brand-ink/15 pt-6">
            <label htmlFor="profile-name" className="mb-1.5 block text-base font-semibold text-slate-700">{t('pagesMisc.profile.fullName')}</label>
            <input
              id="profile-name"
              type="text"
              required
              autoComplete="name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="min-h-[3.25rem] w-full rounded-lg border border-slate-400 bg-white px-4 text-base text-brand-ink placeholder:text-slate-500 focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
              placeholder={t('pagesMisc.profile.fullNamePlaceholder')}
            />
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:gap-5">
              <button type="submit" disabled={isSaving} className={`${BUTTON_BLUE} disabled:opacity-50`}>
                <Save size={19} aria-hidden="true" />
                {isSaving ? t('pagesMisc.profile.saving') : t('pagesMisc.profile.save')}
              </button>
              <button type="button" onClick={handleLogout} className="inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-lg px-4 text-[17px] font-semibold text-slate-700 transition-colors hover:text-red-700">
                <LogOut size={19} aria-hidden="true" />
                {t('pagesMisc.profile.logOut')}
              </button>
            </div>
          </form>

          {isMember && (
            <div className="mt-8 border-t border-brand-ink/15 pt-6">
              <h2 className="text-[1.65rem] leading-tight text-brand-ink md:text-3xl">{t('pagesMisc.profile.subscription')}</h2>
              <p className="mt-2 text-[17px] font-semibold text-brand-ink">{t('pagesMisc.profile.memberBadge', { tier: tierName(profile.membershipTier) })}</p>
              <p className="mt-1 text-[17px] text-slate-700">
                {t('pagesMisc.profile.status')}{' '}
                <span className={profile.membershipStatus === 'canceled' ? 'text-slate-600' : 'font-semibold text-emerald-700'}>
                  {profile.membershipStatus === 'canceled' ? t('pagesMisc.profile.canceled') : t('pagesMisc.profile.active')}
                </span>
              </p>
              {profile.membershipTier !== 'student' && <p className="mt-2 max-w-lg text-base leading-relaxed text-slate-600">{t('pagesMisc.profile.refundNote')}</p>}
            </div>
          )}

          <p className="mt-8 flex items-center gap-3 border-t border-brand-ink/15 pt-6 text-base text-slate-600">
            <Calendar size={18} aria-hidden="true" className="shrink-0 text-brand-gold-deep" />
            {profile?.createdAt ? t('pagesMisc.profile.memberSince', { date: formatDate(profile.createdAt) }) : t('pagesMisc.profile.memberSinceRecent')}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
