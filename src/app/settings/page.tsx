'use client';

import React, { useState, useEffect } from 'react';
import {
  Pencil,
  User,
  Building2,
  ShieldCheck,
  Eye,
  EyeOff,
  Info,
  X,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { AffiliateLayout } from '@/components/layout/AffiliateLayout';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useAuth } from '@/context/AuthContext';
import { useResponseModal } from '@/context/ModalContext';
import { affiliateService } from '@/services/affiliate.service';
import { maskAccountNumber } from '@/utils/formatters';

export default function AffiliateSettingsPage() {
  const { affiliate, refreshProfile, setAffiliate, logout } = useAuth();
  const { showSuccess, showError } = useResponseModal();

  // Security password form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showCurr, setShowCurr] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  // Notification preferences
  const [prefs, setPrefs] = useState({
    newReferrals: true,
    successfulPayments: true,
    commissionUpdates: true,
    withdrawalUpdates: true,
    announcements: false,
  });
  const [savingPrefs, setSavingPrefs] = useState(false);

  // Active modals
  const [modal, setModal] = useState<
    null | 'edit-profile' | 'edit-affiliate' | 'bank-step1' | 'bank-step2' | 'bank-done' | 'deactivate' | 'delete'
  >(null);

  // Edit profile form
  const [editFullName, setEditFullName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editCountry, setEditCountry] = useState('');
  const [editState, setEditState] = useState('');
  const [editCity, setEditCity] = useState('');

  // Edit school info form
  const [editSchoolName, setEditSchoolName] = useState('');
  const [editSchoolType, setEditSchoolType] = useState('');
  const [editSchoolAddress, setEditSchoolAddress] = useState('');
  const [editSchoolEmail, setEditSchoolEmail] = useState('');
  const [editSchoolWebsite, setEditSchoolWebsite] = useState('');
  const [editContactName, setEditContactName] = useState('');
  const [editContactPosition, setEditContactPosition] = useState('');

  // Bank 2-step state
  const [bankName, setBankName] = useState('');
  const [accountName, setAccountName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [bankVerifyCode, setBankVerifyCode] = useState('');
  const [serverDevCode, setServerDevCode] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  useEffect(() => {
    if (affiliate?.notificationPreferences) {
      setPrefs({
        newReferrals: !!affiliate.notificationPreferences.newReferrals,
        successfulPayments: !!affiliate.notificationPreferences.successfulPayments,
        commissionUpdates: !!affiliate.notificationPreferences.commissionUpdates,
        withdrawalUpdates: !!affiliate.notificationPreferences.withdrawalUpdates,
        announcements: !!affiliate.notificationPreferences.announcements,
      });
    }
  }, [affiliate]);

  const openEditProfile = () => {
    setEditFullName(affiliate?.fullName || '');
    setEditPhone(affiliate?.phoneNumber || '');
    setEditCountry(affiliate?.country || 'Nigeria');
    setEditState(affiliate?.state || '');
    setEditCity(affiliate?.city || '');
    setModal('edit-profile');
  };

  const openEditAffiliateInfo = () => {
    setEditFullName(affiliate?.fullName || '');
    setEditPhone(affiliate?.phoneNumber || '');
    setEditCountry(affiliate?.country || 'Nigeria');
    setEditState(affiliate?.state || '');
    setEditCity(affiliate?.city || '');
    setEditSchoolName(affiliate?.schoolName || '');
    setEditSchoolType(affiliate?.schoolType || '');
    setEditSchoolAddress(affiliate?.schoolAddress || '');
    setEditSchoolEmail(affiliate?.schoolOfficialEmail || '');
    setEditSchoolWebsite(affiliate?.schoolWebsite || '');
    setEditContactName(affiliate?.contactPersonName || '');
    setEditContactPosition(affiliate?.contactPersonPosition || '');
    setModal('edit-affiliate');
  };

  const openBankUpdate = () => {
    setBankName(affiliate?.bankDetails?.bankName || '');
    setAccountName(affiliate?.bankDetails?.accountName || affiliate?.fullName || '');
    setAccountNumber(affiliate?.bankDetails?.accountNumber || '');
    setBankVerifyCode('');
    setServerDevCode('');
    setModal('bank-step1');
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsBusy(true);
      const res = await affiliateService.updateMe({
        fullName: editFullName,
        phoneNumber: editPhone,
        country: editCountry,
        state: editState,
        city: editCity,
      });
      setAffiliate(res.affiliate);
      setModal(null);
      showSuccess('Profile Updated', 'Your affiliate profile details have been saved.');
    } catch (err: any) {
      showError('Update Failed', err?.message || 'Could not save profile changes.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleSaveAffiliateInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsBusy(true);
      const payload: any =
        affiliate?.affiliateType === 'school'
          ? {
              schoolName: editSchoolName,
              schoolType: editSchoolType,
              schoolAddress: editSchoolAddress,
              schoolOfficialEmail: editSchoolEmail,
              schoolWebsite: editSchoolWebsite,
              contactPersonName: editContactName,
              contactPersonPosition: editContactPosition,
            }
          : {
              fullName: editFullName,
              phoneNumber: editPhone,
              country: editCountry,
              state: editState,
              city: editCity,
            };
      const res = await affiliateService.updateMe(payload);
      setAffiliate(res.affiliate);
      setModal(null);
      showSuccess('Information Updated', 'Your affiliate details have been saved.');
    } catch (err: any) {
      showError('Update Failed', err?.message || 'Could not save affiliate information.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleBankInitiate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsBusy(true);
      const res = await affiliateService.initiateBankUpdate({
        bankName,
        accountName,
        accountNumber,
      });
      setServerDevCode(res.verificationCode || '');
      setModal('bank-step2');
    } catch (err: any) {
      showError('Bank Update Failed', err?.message || 'Could not initiate bank verification.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleBankVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsBusy(true);
      const res = await affiliateService.verifyBankUpdate(bankVerifyCode);
      setAffiliate(res.affiliate);
      setModal('bank-done');
    } catch (err: any) {
      showError('Verification Failed', err?.message || 'Invalid verification code.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      showError('Validation Error', 'Please enter your current and new password.');
      return;
    }
    if (newPassword.length < 6) {
      showError('Weak Password', 'New password must be at least 6 characters long.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      showError('Password Mismatch', 'New password and confirmation must match.');
      return;
    }
    try {
      setSavingPassword(true);
      await affiliateService.changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      showSuccess('Password Changed', 'Your affiliate account password has been updated.');
    } catch (err: any) {
      showError('Change Failed', err?.message || 'Could not update password.');
    } finally {
      setSavingPassword(false);
    }
  };

  const handleSavePrefs = async () => {
    try {
      setSavingPrefs(true);
      const res = await affiliateService.updateMe({ notificationPreferences: prefs });
      setAffiliate(res.affiliate);
      showSuccess('Preferences Saved', 'Your email notification settings have been updated.');
    } catch (err: any) {
      showError('Save Failed', err?.message || 'Could not update preferences.');
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleAccountAction = async (kind: 'deactivate' | 'delete') => {
    try {
      setIsBusy(true);
      if (kind === 'deactivate') {
        await affiliateService.requestDeactivation();
      } else {
        await affiliateService.requestDeletion();
      }
      setModal(null);
      showSuccess(
        kind === 'deactivate' ? 'Account Deactivated' : 'Deletion Requested',
        kind === 'deactivate'
          ? 'Your affiliate account has been deactivated.'
          : 'Your account deletion request has been submitted.',
        () => logout(),
      );
    } catch (err: any) {
      showError('Request Failed', err?.message || 'Unable to process request.');
    } finally {
      setIsBusy(false);
    }
  };

  const initials = (affiliate?.fullName || 'AF')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('');

  return (
    <AffiliateLayout>
      <div className="space-y-6">
        {/* Page Heading */}
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0f655e] mb-1">
            AFFILIATE PORTAL / ACCOUNT
          </p>
          <h1 className="font-display text-3xl sm:text-[34px] font-extrabold text-[#112f2b] tracking-[-0.025em]">
            Profile &amp; Settings
          </h1>
          <p className="text-sm text-[#46615c] mt-0.5">
            Manage your affiliate account information and preferences.
          </p>
        </div>

        {/* 2x3 Settings Grid matching Figma 341:6335 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 1. Profile Information */}
          <div className="lg:col-span-7 bg-white border border-[#dfe9e3] rounded-[18px] p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-[#112f2b]">Profile Information</h2>
                <p className="text-xs text-[#526b65]">Your contact details and account identity.</p>
              </div>
              <button
                type="button"
                onClick={openEditProfile}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#eaf5ef] hover:bg-[#d8eee3] text-[#0f655e] text-xs font-bold cursor-pointer shrink-0"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>
            </div>

            <div className="bg-[#ebf6f0] rounded-[14px] p-4 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#0f766e] text-white font-display font-bold text-base flex items-center justify-center shrink-0">
                {initials}
              </div>
              <div>
                <p className="font-display text-lg font-extrabold text-[#112f2b]">
                  {affiliate?.fullName || '—'}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs text-[#46615c]">
                  <span>
                    {affiliate?.affiliateType === 'school' ? 'School Affiliate' : 'Individual Affiliate'}
                  </span>
                  <StatusBadge status={affiliate?.approvalStatus || 'Approved'} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              {[
                ['Full Name', affiliate?.fullName],
                ['Email Address', affiliate?.email],
                ['Phone Number', affiliate?.phoneNumber],
                ['Country', affiliate?.country],
                ['State', affiliate?.state],
                ['City', affiliate?.city],
                ['Username', affiliate?.username],
                ['Affiliate ID', affiliate?.affiliateId],
                [
                  'Affiliate Type',
                  affiliate?.affiliateType === 'school' ? 'School Affiliate' : 'Individual Affiliate',
                ],
              ].map(([label, val]) => (
                <div key={label} className="bg-[#f4f9f6] rounded-xl px-3.5 py-2.5">
                  <p className="text-[10.5px] text-[#526b65]">{label}</p>
                  <p className="font-bold text-[#112f2b] mt-0.5 truncate">{val || '—'}</p>
                </div>
              ))}
              <div className="sm:col-span-3 bg-[#f4f9f6] rounded-xl px-3.5 py-2.5">
                <p className="text-[10.5px] text-[#526b65]">Account Status</p>
                <p className="font-bold text-[#112f2b] mt-0.5">{affiliate?.approvalStatus || 'Approved'}</p>
              </div>
            </div>
          </div>

          {/* 2. Affiliate Information */}
          <div className="lg:col-span-5 bg-white border border-[#dfe9e3] rounded-[18px] p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-[#112f2b]">Affiliate Information</h2>
                <p className="text-xs text-[#526b65]">Information specific to your affiliate account type.</p>
              </div>
              <button
                type="button"
                onClick={openEditAffiliateInfo}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#eaf5ef] hover:bg-[#d8eee3] text-[#0f655e] text-xs font-bold cursor-pointer shrink-0"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Information</span>
              </button>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#eaf5ef] text-[#0f655e] text-xs font-bold w-full">
              {affiliate?.affiliateType === 'school' ? (
                <Building2 className="w-4 h-4" />
              ) : (
                <User className="w-4 h-4" />
              )}
              <span>
                {affiliate?.affiliateType === 'school' ? 'School Affiliate' : 'Individual Affiliate'}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              {affiliate?.affiliateType === 'school' ? (
                <>
                  <div className="bg-[#f4f9f6] rounded-xl px-3.5 py-2.5">
                    <p className="text-[10.5px] text-[#526b65]">School Name</p>
                    <p className="font-bold text-[#112f2b] mt-0.5">{affiliate.schoolName || '—'}</p>
                  </div>
                  <div className="bg-[#f4f9f6] rounded-xl px-3.5 py-2.5">
                    <p className="text-[10.5px] text-[#526b65]">School Type &amp; Official Email</p>
                    <p className="font-bold text-[#112f2b] mt-0.5">
                      {affiliate.schoolType || '—'} · {affiliate.schoolOfficialEmail || '—'}
                    </p>
                  </div>
                  <div className="bg-[#f4f9f6] rounded-xl px-3.5 py-2.5">
                    <p className="text-[10.5px] text-[#526b65]">Contact Person</p>
                    <p className="font-bold text-[#112f2b] mt-0.5">
                      {affiliate.contactPersonName || '—'} ({affiliate.contactPersonPosition || 'Representative'})
                    </p>
                  </div>
                  <div className="bg-[#f4f9f6] rounded-xl px-3.5 py-2.5">
                    <p className="text-[10.5px] text-[#526b65]">School Address</p>
                    <p className="font-bold text-[#112f2b] mt-0.5">{affiliate.schoolAddress || '—'}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-[#f4f9f6] rounded-xl px-3.5 py-2.5">
                    <p className="text-[10.5px] text-[#526b65]">Full Name</p>
                    <p className="font-bold text-[#112f2b] mt-0.5">{affiliate?.fullName || '—'}</p>
                  </div>
                  <div className="bg-[#f4f9f6] rounded-xl px-3.5 py-2.5">
                    <p className="text-[10.5px] text-[#526b65]">Contact Information</p>
                    <p className="font-bold text-[#112f2b] mt-0.5">
                      {affiliate?.email || '—'} · {affiliate?.phoneNumber || '—'}
                    </p>
                  </div>
                  <div className="bg-[#f4f9f6] rounded-xl px-3.5 py-2.5">
                    <p className="text-[10.5px] text-[#526b65]">Location</p>
                    <p className="font-bold text-[#112f2b] mt-0.5">
                      {[affiliate?.city, affiliate?.state, affiliate?.country].filter(Boolean).join(', ') || '—'}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* 3. Bank and Payout Settings */}
          <div className="lg:col-span-6 bg-white border border-[#dfe9e3] rounded-[18px] p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-[#112f2b]">Bank and Payout Settings</h2>
                <p className="text-xs text-[#526b65]">View the account used for affiliate withdrawals.</p>
              </div>
              <button
                type="button"
                onClick={openBankUpdate}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#eaf5ef] hover:bg-[#d8eee3] text-[#0f655e] text-xs font-bold cursor-pointer shrink-0"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Update Bank Details</span>
              </button>
            </div>

            <div className="bg-[#092f2d] text-white rounded-[14px] p-4 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#b8d8d1] mb-1">
                  <Building2 className="w-4 h-4 text-[#b6f0da]" />
                  <span>Saved bank account</span>
                </div>
                <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#9ad9c5]">
                  ACCOUNT VERIFICATION STATUS
                </p>
                <p className="font-display text-base font-bold mt-0.5">
                  {affiliate?.bankDetails?.isVerified ? 'Verified' : 'Not configured yet'}
                </p>
              </div>
              <StatusBadge status={affiliate?.bankDetails?.isVerified ? 'Verified' : 'Pending'} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-[#f4f9f6] rounded-xl px-3.5 py-2.5">
                <p className="text-[10.5px] text-[#526b65]">Bank Name</p>
                <p className="font-bold text-[#112f2b] mt-0.5">{affiliate?.bankDetails?.bankName || '—'}</p>
              </div>
              <div className="bg-[#f4f9f6] rounded-xl px-3.5 py-2.5">
                <p className="text-[10.5px] text-[#526b65]">Account Name</p>
                <p className="font-bold text-[#112f2b] mt-0.5">{affiliate?.bankDetails?.accountName || '—'}</p>
              </div>
              <div className="bg-[#f4f9f6] rounded-xl px-3.5 py-2.5">
                <p className="text-[10.5px] text-[#526b65]">Account Number</p>
                <p className="font-bold text-[#112f2b] mt-0.5">
                  {maskAccountNumber(affiliate?.bankDetails?.accountNumber)}
                </p>
              </div>
            </div>

            <div className="bg-[#f8f1de] rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-xs text-[#674f22]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Bank changes require verification before they&apos;re saved.</span>
            </div>
          </div>

          {/* 4. Security Settings */}
          <div className="lg:col-span-6 bg-white border border-[#dfe9e3] rounded-[18px] p-6 space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#112f2b]">Security Settings</h2>
              <p className="text-xs text-[#526b65]">Change the password you use to sign in.</p>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-[#234640] mb-1">Current Password</label>
                <div className="relative">
                  <input
                    type={showCurr ? 'text' : 'password'}
                    placeholder="Enter your current password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-3 py-2.5 pr-16 rounded-lg border border-[#c8dad2] outline-none focus:border-[#0f766e]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurr(!showCurr)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 text-[#0f655e] font-semibold cursor-pointer"
                  >
                    {showCurr ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showCurr ? 'Hide' : 'Show'}</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#234640] mb-1">New Password</label>
                <div className="relative">
                  <input
                    type={showNew ? 'text' : 'password'}
                    placeholder="Enter a new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-3 py-2.5 pr-16 rounded-lg border border-[#c8dad2] outline-none focus:border-[#0f766e]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 text-[#0f655e] font-semibold cursor-pointer"
                  >
                    {showNew ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showNew ? 'Hide' : 'Show'}</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#234640] mb-1">Confirm New Password</label>
                <div className="relative">
                  <input
                    type={showConf ? 'text' : 'password'}
                    placeholder="Re-enter your new password"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="w-full px-3 py-2.5 pr-16 rounded-lg border border-[#c8dad2] outline-none focus:border-[#0f766e]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConf(!showConf)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 text-[#0f655e] font-semibold cursor-pointer"
                  >
                    {showConf ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showConf ? 'Hide' : 'Show'}</span>
                  </button>
                </div>
              </div>

              <p className="text-[11px] text-[#526b65]">
                Use a strong, unique password and enter it the same way in both fields.
              </p>

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentPassword('');
                    setNewPassword('');
                    setConfirmNewPassword('');
                  }}
                  className="px-4 py-2 rounded-lg bg-[#eaf5ef] text-[#0f655e] font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingPassword}
                  className="px-4 py-2 rounded-lg bg-[#0f766e] hover:bg-[#0f655e] text-white font-bold cursor-pointer disabled:opacity-60"
                >
                  {savingPassword ? 'Updating…' : 'Change Password'}
                </button>
              </div>
            </form>
          </div>

          {/* 5. Notification Preferences */}
          <div className="lg:col-span-6 bg-white border border-[#dfe9e3] rounded-[18px] p-6 space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#112f2b]">Notification Preferences</h2>
              <p className="text-xs text-[#526b65]">Choose which affiliate updates you receive by email.</p>
            </div>

            <div className="divide-y divide-[#edf3f0]">
              {(
                [
                  ['newReferrals', 'New referral registrations', 'When someone registers with your referral code.'],
                  ['successfulPayments', 'Successful referral payments', 'When a referred account makes an eligible payment.'],
                  ['commissionUpdates', 'Commission updates', 'Changes to commission status or balances.'],
                  ['withdrawalUpdates', 'Withdrawal request updates', 'When a withdrawal request changes status.'],
                  ['announcements', 'Important account announcements', 'News about your account or programme changes.'],
                ] as const
              ).map(([key, title, desc]) => {
                const active = prefs[key];
                return (
                  <div key={key} className="py-3 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-[#112f2b]">{title}</p>
                      <p className="text-[11px] text-[#526b65]">{desc}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={active}
                      onClick={() => setPrefs((p) => ({ ...p, [key]: !p[key] }))}
                      className={`w-10 h-6 rounded-full p-0.5 transition-colors shrink-0 cursor-pointer ${
                        active ? 'bg-[#0f766e]' : 'bg-[#c5d4ce]'
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                          active ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 pt-2 text-xs">
              <button
                type="button"
                onClick={handleSavePrefs}
                disabled={savingPrefs}
                className="px-4 py-2 rounded-lg bg-[#0f766e] hover:bg-[#0f655e] text-white font-bold cursor-pointer disabled:opacity-60"
              >
                {savingPrefs ? 'Saving…' : 'Save Changes'}
              </button>
            </div>
          </div>

          {/* 6. Account Management */}
          <div className="lg:col-span-6 bg-white border border-[#dfe9e3] rounded-[18px] p-6 space-y-4 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-[#112f2b]">Account Management</h2>
              <p className="text-xs text-[#526b65] mb-4">
                Sign out or request a change to your account access.
              </p>

              <div className="divide-y divide-[#edf3f0]">
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-[#112f2b]">Logout</p>
                    <p className="text-[11px] text-[#526b65]">End your current portal session.</p>
                  </div>
                  <button
                    type="button"
                    onClick={logout}
                    className="px-3.5 py-2 rounded-lg bg-[#eaf5ef] hover:bg-[#d8eee3] text-[#0f655e] text-xs font-bold cursor-pointer"
                  >
                    Logout
                  </button>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-[#112f2b]">Account Deactivation</p>
                    <p className="text-[11px] text-[#526b65]">Request to pause access to your affiliate account.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModal('deactivate')}
                    className="px-3.5 py-2 rounded-lg bg-[#fdeceb] hover:bg-[#fadbd8] text-[#8c3831] text-xs font-bold cursor-pointer shrink-0"
                  >
                    Request Account Deactivation
                  </button>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-[#112f2b]">Account Deletion</p>
                    <p className="text-[11px] text-[#526b65]">Request permanent removal of your account.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModal('delete')}
                    className="px-3.5 py-2 rounded-lg bg-[#fdeceb] hover:bg-[#fadbd8] text-[#8c3831] text-xs font-bold cursor-pointer shrink-0"
                  >
                    Request Account Deletion
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-[#f8f1de] rounded-xl px-3.5 py-2.5 flex items-center gap-2 text-xs text-[#674f22]">
              <Info className="w-4 h-4 shrink-0" />
              <span>Deactivation and deletion requests require confirmation.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Modals for Edit Profile / Edit Affiliate / Bank Update & Verify / Deactivate / Delete */}
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white border border-[#dfe9e3] rounded-[18px] max-w-[400px] w-full p-5 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            {modal === 'edit-profile' && (
              <form onSubmit={handleSaveProfile} className="space-y-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-extrabold text-[#112f2b]">Edit Profile</h3>
                  <button type="button" onClick={() => setModal(null)} className="p-2 rounded-lg bg-[#eaf5ef] text-[#0f655e] cursor-pointer"><X className="w-4 h-4" /></button>
                </div>
                <div>
                  <label className="block font-semibold text-[#315b52] mb-1">Full Name</label>
                  <input value={editFullName} onChange={(e) => setEditFullName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" required />
                </div>
                <div>
                  <label className="block font-semibold text-[#315b52] mb-1">Phone Number</label>
                  <input value={editPhone} onChange={(e) => setEditPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" required />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block font-semibold text-[#315b52] mb-1">Country</label>
                    <input value={editCountry} onChange={(e) => setEditCountry(e.target.value)} className="w-full px-2.5 py-2 rounded-lg border border-[#b9cdc5]" />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#315b52] mb-1">State</label>
                    <input value={editState} onChange={(e) => setEditState(e.target.value)} className="w-full px-2.5 py-2 rounded-lg border border-[#b9cdc5]" />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#315b52] mb-1">City</label>
                    <input value={editCity} onChange={(e) => setEditCity(e.target.value)} className="w-full px-2.5 py-2 rounded-lg border border-[#b9cdc5]" />
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setModal(null)} className="flex-1 py-2.5 rounded-lg bg-[#eaf5ef] text-[#0f655e] font-bold cursor-pointer">Cancel</button>
                  <button type="submit" disabled={isBusy} className="flex-1 py-2.5 rounded-lg bg-[#0f766e] text-white font-bold cursor-pointer">{isBusy ? 'Saving…' : 'Save Changes'}</button>
                </div>
              </form>
            )}

            {modal === 'edit-affiliate' && (
              <form onSubmit={handleSaveAffiliateInfo} className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-extrabold text-[#112f2b]">
                    {affiliate?.affiliateType === 'school' ? 'Edit School Information' : 'Edit Individual Information'}
                  </h3>
                  <button type="button" onClick={() => setModal(null)} className="p-2 rounded-lg bg-[#eaf5ef] text-[#0f655e] cursor-pointer"><X className="w-4 h-4" /></button>
                </div>
                {affiliate?.affiliateType === 'school' ? (
                  <>
                    <div>
                      <label className="block font-semibold text-[#315b52] mb-1">School Name</label>
                      <input value={editSchoolName} onChange={(e) => setEditSchoolName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" required />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#315b52] mb-1">School Type</label>
                      <input value={editSchoolType} onChange={(e) => setEditSchoolType(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#315b52] mb-1">School Address</label>
                      <input value={editSchoolAddress} onChange={(e) => setEditSchoolAddress(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#315b52] mb-1">School Official Email</label>
                      <input value={editSchoolEmail} onChange={(e) => setEditSchoolEmail(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#315b52] mb-1">Contact Person&apos;s Name</label>
                      <input value={editContactName} onChange={(e) => setEditContactName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#315b52] mb-1">Contact Person&apos;s Position</label>
                      <input value={editContactPosition} onChange={(e) => setEditContactPosition(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block font-semibold text-[#315b52] mb-1">Full Name</label>
                      <input value={editFullName} onChange={(e) => setEditFullName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" required />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#315b52] mb-1">Phone Number</label>
                      <input value={editPhone} onChange={(e) => setEditPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" required />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block font-semibold text-[#315b52] mb-1">City</label>
                        <input value={editCity} onChange={(e) => setEditCity(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" />
                      </div>
                      <div>
                        <label className="block font-semibold text-[#315b52] mb-1">State</label>
                        <input value={editState} onChange={(e) => setEditState(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" />
                      </div>
                    </div>
                  </>
                )}
                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setModal(null)} className="flex-1 py-2.5 rounded-lg bg-[#eaf5ef] text-[#0f655e] font-bold cursor-pointer">Cancel</button>
                  <button type="submit" disabled={isBusy} className="flex-1 py-2.5 rounded-lg bg-[#0f766e] text-white font-bold cursor-pointer">{isBusy ? 'Saving…' : 'Save Changes'}</button>
                </div>
              </form>
            )}

            {modal === 'bank-step1' && (
              <form onSubmit={handleBankInitiate} className="space-y-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0f655e]">STEP 1 OF 2</p>
                    <h3 className="font-display text-xl font-extrabold text-[#112f2b]">Update Bank Details</h3>
                  </div>
                  <button type="button" onClick={() => setModal(null)} className="p-2 rounded-lg bg-[#eaf5ef] text-[#0f655e] cursor-pointer"><X className="w-4 h-4" /></button>
                </div>
                <p className="text-[#46615c]">Enter the new payout account. You&apos;ll verify the change before it is saved.</p>
                <div>
                  <label className="block font-semibold text-[#315b52] mb-1">Bank Name</label>
                  <input value={bankName} onChange={(e) => setBankName(e.target.value)} placeholder="e.g. GTBank" className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" required />
                </div>
                <div>
                  <label className="block font-semibold text-[#315b52] mb-1">Account Name</label>
                  <input value={accountName} onChange={(e) => setAccountName(e.target.value)} placeholder="Account holder name" className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" required />
                </div>
                <div>
                  <label className="block font-semibold text-[#315b52] mb-1">Account Number</label>
                  <input value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} placeholder="10-digit account number" className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5]" required />
                </div>
                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setModal(null)} className="flex-1 py-2.5 rounded-lg bg-[#eaf5ef] text-[#0f655e] font-bold cursor-pointer">Cancel</button>
                  <button type="submit" disabled={isBusy} className="flex-1 py-2.5 rounded-lg bg-[#0f766e] text-white font-bold cursor-pointer">{isBusy ? 'Please wait…' : 'Continue to Verification'}</button>
                </div>
              </form>
            )}

            {modal === 'bank-step2' && (
              <form onSubmit={handleBankVerify} className="space-y-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0f655e]">STEP 2 OF 2</p>
                    <h3 className="font-display text-xl font-extrabold text-[#112f2b]">Verify Bank Details</h3>
                  </div>
                  <button type="button" onClick={() => setModal(null)} className="p-2 rounded-lg bg-[#eaf5ef] text-[#0f655e] cursor-pointer"><X className="w-4 h-4" /></button>
                </div>
                <p className="text-[#46615c]">Enter the 6-digit verification code to confirm your payout bank account update.</p>
                {serverDevCode && (
                  <div className="bg-[#eaf5ef] border border-[#c8e4d6] rounded-lg px-3 py-2 text-[#0f655e] font-semibold">
                    Verification code: <strong className="tracking-widest">{serverDevCode}</strong>
                  </div>
                )}
                <div>
                  <label className="block font-semibold text-[#315b52] mb-1">Verification Code</label>
                  <input value={bankVerifyCode} onChange={(e) => setBankVerifyCode(e.target.value)} placeholder="Enter 6-digit code" className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5] tracking-widest" required />
                </div>
                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setModal('bank-step1')} className="flex-1 py-2.5 rounded-lg bg-[#eaf5ef] text-[#0f655e] font-bold cursor-pointer">Back</button>
                  <button type="submit" disabled={isBusy} className="flex-1 py-2.5 rounded-lg bg-[#0f766e] text-white font-bold cursor-pointer">{isBusy ? 'Verifying…' : 'Verify & Save'}</button>
                </div>
              </form>
            )}

            {modal === 'bank-done' && (
              <div className="text-center py-2 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#eaf5ef] text-[#0f766e] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-[#112f2b]">Bank Details Verified</h3>
                  <p className="text-xs text-[#46615c] mt-1">
                    Your payout bank account has been verified and saved for future withdrawals.
                  </p>
                </div>
                <button type="button" onClick={() => setModal(null)} className="w-full py-2.5 rounded-lg bg-[#0f766e] text-white text-xs font-bold cursor-pointer">Done</button>
              </div>
            )}

            {(modal === 'deactivate' || modal === 'delete') && (
              <div className="space-y-4 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#fdeceb] text-[#8c3831] flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[#112f2b]">
                      {modal === 'deactivate' ? 'Confirm Account Deactivation' : 'Confirm Account Deletion'}
                    </h3>
                  </div>
                  <button type="button" onClick={() => setModal(null)} className="p-1.5 rounded-lg bg-[#eaf5ef] text-[#0f655e] cursor-pointer"><X className="w-4 h-4" /></button>
                </div>
                <p className="text-[#46615c] leading-relaxed">
                  {modal === 'deactivate'
                    ? 'Deactivating your account pauses portal sign-in and disables referral attribution until reactivated by an administrator.'
                    : 'Requesting account deletion will deactivate your affiliate account and schedule permanent removal of your profile data.'}
                </p>
                <div className="flex gap-2.5">
                  <button type="button" onClick={() => setModal(null)} className="flex-1 py-2.5 rounded-lg bg-[#eaf5ef] text-[#0f655e] font-bold cursor-pointer">Cancel</button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleAccountAction(modal)}
                    className="flex-1 py-2.5 rounded-lg bg-[#a12c29] hover:bg-[#8b2522] text-white font-bold cursor-pointer"
                  >
                    {isBusy ? 'Processing…' : modal === 'deactivate' ? 'Confirm Deactivation' : 'Confirm Deletion'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </AffiliateLayout>
  );
}
