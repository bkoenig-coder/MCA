import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db, logOut, doc, updateDoc, serverTimestamp } from '../firebase';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BUTTON, BUTTON_PLAIN, PAGE_TOP } from '../components/PageParts';
import { longDate } from '../lib/dates';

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
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-blue border-t-transparent" />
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
    <div className={`${PAGE_TOP} min-h-[75vh] bg-white`}>
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <h1 className="text-3xl md:text-4xl">{profile?.displayName || t('pagesMisc.profile.welcome')}</h1>
        <div className="mt-6 border-t border-slate-300">
          <div className="border-b border-slate-300 py-3">{user.email}</div>
          {(isAdmin || profile?.role === 'moderator') && (
            <div className="border-b border-slate-300 py-3">{isAdmin ? t('pagesMisc.profile.admin') : t('pagesMisc.profile.moderator')}</div>
          )}
          <div className="border-b border-slate-300 py-3">
            {profile?.createdAt ? t('pagesMisc.profile.memberSince', { date: formatDate(profile.createdAt) }) : t('pagesMisc.profile.memberSinceRecent')}
          </div>
        </div>

        {isMember && (
          <section className="mt-10">
            <h2 className="text-2xl">{t('pagesMisc.profile.subscription')}</h2>
            <p className="mt-3 text-lg font-semibold">{t('pagesMisc.profile.memberBadge', { tier: tierName(profile.membershipTier) })}</p>
            <p className="mt-1 text-slate-800">{t('pagesMisc.profile.status')} <span className="font-semibold">{profile.membershipStatus === 'canceled' ? t('pagesMisc.profile.canceled') : t('pagesMisc.profile.active')}</span></p>
            {profile.membershipTier !== 'student' && <p className="mt-2 leading-relaxed text-slate-700">{t('pagesMisc.profile.refundNote')}</p>}
          </section>
        )}

        <form onSubmit={handleUpdateProfile} className="mt-10">
          <label htmlFor="profile-name" className="mb-1.5 block font-semibold">{t('pagesMisc.profile.fullName')}</label>
          <input
            id="profile-name"
            type="text"
            required
            autoComplete="name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder={t('pagesMisc.profile.fullNamePlaceholder')}
            className="min-h-12 w-full max-w-lg rounded border border-slate-400 bg-white px-4 text-base focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" disabled={isSaving} className={`${BUTTON} disabled:opacity-60`}>{isSaving ? t('pagesMisc.profile.saving') : t('pagesMisc.profile.save')}</button>
            <button type="button" onClick={handleLogout} className={BUTTON_PLAIN}>{t('pagesMisc.profile.logOut')}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
