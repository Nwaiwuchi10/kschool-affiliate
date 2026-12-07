'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  User,
  Building2,
  Eye,
  EyeOff,
  ListChecks,
  Info,
  Sparkles,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useAuth } from '@/context/AuthContext';

const SCHOOL_TYPES = [
  'Primary School',
  'Junior Secondary School',
  'Senior Secondary School',
  'Primary & Secondary School',
  'Tutorial / Exam Prep Center',
  'Education Organisation',
];

function RegisterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register } = useAuth();

  const initialType = searchParams.get('type') === 'school' ? 'school' : 'individual';
  const initialRefCode = searchParams.get('ref') || '';

  const [affiliateType, setAffiliateType] = useState<'individual' | 'school'>(initialType);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [country, setCountry] = useState('Nigeria');
  const [stateVal, setStateVal] = useState('');
  const [city, setCity] = useState('');

  // School specific fields (Figma 341:2020)
  const [schoolName, setSchoolName] = useState('');
  const [schoolType, setSchoolType] = useState('');
  const [schoolAddress, setSchoolAddress] = useState('');
  const [schoolOfficialEmail, setSchoolOfficialEmail] = useState('');
  const [schoolWebsite, setSchoolWebsite] = useState('');
  const [contactPersonName, setContactPersonName] = useState('');
  const [contactPersonPosition, setContactPersonPosition] = useState('');
  const [numberOfStudents, setNumberOfStudents] = useState('');

  // Account security
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Additional info
  const [referralCode, setReferralCode] = useState(initialRefCode);

  // Agreements
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [confirmAccuracy, setConfirmAccuracy] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successProfile, setSuccessProfile] = useState<{ referralCode: string; affiliateId: string } | null>(null);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!fullName.trim()) e.fullName = 'Please enter your full name.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      e.email = 'Enter a valid email address, such as name@example.com.';
    }
    if (!phoneNumber.trim()) e.phoneNumber = 'Please enter your phone number.';
    if (!country.trim()) e.country = 'Please enter your country.';
    if (!stateVal.trim()) e.state = 'Please enter your state.';
    if (!city.trim()) e.city = 'Please enter your city.';

    if (affiliateType === 'school') {
      if (!schoolName.trim()) e.schoolName = 'Please enter the school name.';
      if (!schoolType.trim()) e.schoolType = 'Please select a school type.';
      if (!schoolAddress.trim()) e.schoolAddress = 'Please enter the full school address.';
      if (!schoolOfficialEmail.trim() || !emailRegex.test(schoolOfficialEmail.trim())) {
        e.schoolOfficialEmail = 'Enter a valid official school email address.';
      }
      if (!contactPersonName.trim()) e.contactPersonName = 'Please enter the contact person’s name.';
      if (!contactPersonPosition.trim()) e.contactPersonPosition = 'Please enter the contact person’s position.';
    }

    if (!username.trim() || username.trim().length < 3) {
      e.username = 'Username must be at least 3 characters.';
    }
    if (!password || password.length < 6) {
      e.password = 'Password must be at least 6 characters.';
    }
    if (password !== confirmPassword) {
      e.confirmPassword = 'Passwords must match.';
    }
    if (!agreeTerms || !agreePrivacy || !confirmAccuracy) {
      e.agreements = 'Please check all three agreement boxes before creating your account.';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    try {
      setIsSubmitting(true);
      const profile = await register({
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phoneNumber: phoneNumber.trim(),
        country: country.trim(),
        state: stateVal.trim(),
        city: city.trim(),
        affiliateType,
        username: username.trim().toLowerCase(),
        password,
        referralCode: referralCode.trim().toUpperCase() || undefined,
        ...(affiliateType === 'school'
          ? {
              schoolName: schoolName.trim(),
              schoolType: schoolType.trim(),
              schoolAddress: schoolAddress.trim(),
              schoolOfficialEmail: schoolOfficialEmail.trim().toLowerCase(),
              schoolWebsite: schoolWebsite.trim() || undefined,
              contactPersonName: contactPersonName.trim(),
              contactPersonPosition: contactPersonPosition.trim(),
              numberOfStudents: numberOfStudents ? Number(numberOfStudents) : undefined,
            }
          : {}),
      });

      setSuccessProfile({
        referralCode: profile.referralCode,
        affiliateId: profile.affiliateId,
      });
    } catch (err: any) {
      setSubmitError(err?.message || 'Unable to create your affiliate account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field?: string) =>
    `w-full px-3.5 py-2.5 rounded-[9px] border text-[13.5px] transition-colors outline-none ${
      field && errors[field]
        ? 'bg-[#fff8f7] border-[#bc504b] text-[#112f2b] focus:border-[#a12c29]'
        : 'bg-white border-[#c8dad2] text-[#112f2b] placeholder:text-[#8ea59f] focus:border-[#0f766e]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#f8faf7] text-[#112f2b]">
      {/* Portal Navigation */}
      <header className="bg-white border-b border-[#dfe9e3] sticky top-0 z-40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between">
          <BrandLogo variant="light" href="/" />
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[9px] bg-[#eaf5ef] hover:bg-[#d8eee3] text-[#0f655e] text-[13px] font-bold transition-colors"
          >
            <span>Affiliate Login</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Dark Registration Hero */}
      <section className="bg-[#092f2d] text-white py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1060px] mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9ad9c5] hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#b6f0da] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AFFILIATE REGISTRATION</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] mb-1.5">
            Create Your Affiliate Account
          </h1>
          <p className="text-sm text-[#b8d8d1]">
            Register as an individual or a school using the same form.
          </p>
        </div>
      </section>

      {/* Form + Sidebar Layout */}
      <main className="flex-1 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1060px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Main Registration Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-8 bg-white border border-[#dfe9e3] rounded-[18px] p-6 sm:p-8 space-y-8 shadow-2xs"
          >
            {submitError && (
              <div className="p-3.5 rounded-xl bg-[#fff8f7] border border-[#bc504b] text-[#a12c29] text-sm font-medium">
                {submitError}
              </div>
            )}

            {/* 1. Personal / Contact Information */}
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#112f2b]">
                  Personal / Contact Information
                </h2>
                <p className="text-xs text-[#526b65] mt-0.5">Fields are required unless marked optional.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Amara Okafor"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={inputClass('fullName')}
                  />
                  {errors.fullName && <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. amara@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass('email')}
                  />
                  {errors.email && <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="e.g. +234 800 000 0000"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className={inputClass('phoneNumber')}
                  />
                  {errors.phoneNumber && <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.phoneNumber}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">Country</label>
                  <input
                    type="text"
                    placeholder="Enter your country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className={inputClass('country')}
                  />
                  {errors.country && <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.country}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">State</label>
                  <input
                    type="text"
                    placeholder="Enter your state"
                    value={stateVal}
                    onChange={(e) => setStateVal(e.target.value)}
                    className={inputClass('state')}
                  />
                  {errors.state && <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.state}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">City</label>
                  <input
                    type="text"
                    placeholder="Enter your city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={inputClass('city')}
                  />
                  {errors.city && <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.city}</p>}
                </div>
              </div>
            </div>

            {/* 2. Affiliate Type */}
            <div className="space-y-3 pt-2 border-t border-[#edf3f0]">
              <div>
                <h2 className="font-display text-xl font-bold text-[#112f2b]">Affiliate Type</h2>
                <p className="text-xs text-[#526b65] mt-0.5">Choose who will be registered for this account.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => setAffiliateType('individual')}
                  className={`flex items-center justify-between p-4 rounded-[12px] border text-left transition-all cursor-pointer ${
                    affiliateType === 'individual'
                      ? 'bg-[#ebf6f0] border-[#0f766e] ring-1 ring-[#0f766e]'
                      : 'bg-white border-[#d9e7e0] hover:border-[#0f766e]/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#d9f1e5] text-[#0f655e] flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#112f2b]">Individual Affiliate</p>
                      <p className="text-[11.5px] text-[#46615c]">Register for yourself.</p>
                    </div>
                  </div>
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      affiliateType === 'individual' ? 'border-[#0f766e]' : 'border-[#a5b9b2]'
                    }`}
                  >
                    {affiliateType === 'individual' && <span className="w-2 h-2 rounded-full bg-[#0f766e]" />}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setAffiliateType('school')}
                  className={`flex items-center justify-between p-4 rounded-[12px] border text-left transition-all cursor-pointer ${
                    affiliateType === 'school'
                      ? 'bg-[#f8f2e4] border-[#b48938] ring-1 ring-[#b48938]'
                      : 'bg-[#fdfaf3] border-[#ece2cc] hover:border-[#b48938]/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#f1e1bc] text-[#7a5819] flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#112f2b]">School Affiliate</p>
                      <p className="text-[11.5px] text-[#46615c]">Register on behalf of a school.</p>
                    </div>
                  </div>
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      affiliateType === 'school' ? 'border-[#8a651a]' : 'border-[#a5b9b2]'
                    }`}
                  >
                    {affiliateType === 'school' && <span className="w-2 h-2 rounded-full bg-[#8a651a]" />}
                  </span>
                </button>
              </div>
            </div>

            {/* Conditional School Information (Exact Figma node 341:2020) */}
            {affiliateType === 'school' && (
              <div className="space-y-4 pt-2 border-t border-[#edf3f0] animate-in fade-in duration-150">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#112f2b]">School Information</h2>
                  <p className="text-xs text-[#526b65] mt-0.5">Use your school&apos;s official details.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#234640] mb-1.5">School Name</label>
                    <input
                      type="text"
                      placeholder="Enter school name"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      className={inputClass('schoolName')}
                    />
                    {errors.schoolName && <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.schoolName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#234640] mb-1.5">School Type</label>
                    <select
                      value={schoolType}
                      onChange={(e) => setSchoolType(e.target.value)}
                      className={inputClass('schoolType')}
                    >
                      <option value="">Select school type</option>
                      {SCHOOL_TYPES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    {errors.schoolType && <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.schoolType}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#234640] mb-1.5">School Address</label>
                    <textarea
                      rows={2}
                      placeholder="Enter the full school address"
                      value={schoolAddress}
                      onChange={(e) => setSchoolAddress(e.target.value)}
                      className={inputClass('schoolAddress')}
                    />
                    {errors.schoolAddress && (
                      <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.schoolAddress}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#234640] mb-1.5">
                      School Official Email
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. office@example.edu"
                      value={schoolOfficialEmail}
                      onChange={(e) => setSchoolOfficialEmail(e.target.value)}
                      className={inputClass('schoolOfficialEmail')}
                    />
                    {errors.schoolOfficialEmail && (
                      <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.schoolOfficialEmail}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#234640] mb-1.5">
                      School Website (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="e.g. https://example.edu"
                      value={schoolWebsite}
                      onChange={(e) => setSchoolWebsite(e.target.value)}
                      className={inputClass()}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#234640] mb-1.5">
                      Contact Person&apos;s Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter full name"
                      value={contactPersonName}
                      onChange={(e) => setContactPersonName(e.target.value)}
                      className={inputClass('contactPersonName')}
                    />
                    {errors.contactPersonName && (
                      <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.contactPersonName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#234640] mb-1.5">
                      Contact Person&apos;s Position
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Principal"
                      value={contactPersonPosition}
                      onChange={(e) => setContactPersonPosition(e.target.value)}
                      className={inputClass('contactPersonPosition')}
                    />
                    {errors.contactPersonPosition && (
                      <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.contactPersonPosition}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#234640] mb-1.5">
                      Number of Students (Optional)
                    </label>
                    <input
                      type="number"
                      min={1}
                      placeholder="e.g. 350"
                      value={numberOfStudents}
                      onChange={(e) => setNumberOfStudents(e.target.value)}
                      className={inputClass()}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 3. Account Security */}
            <div className="space-y-4 pt-2 border-t border-[#edf3f0]">
              <div>
                <h2 className="font-display text-xl font-bold text-[#112f2b]">Account Security</h2>
                <p className="text-xs text-[#526b65] mt-0.5">
                  Your sign-in details are the same for either affiliate type.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#234640] mb-1.5">Username</label>
                <input
                  type="text"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={inputClass('username')}
                />
                {errors.username && <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.username}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`${inputClass('password')} pr-16`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 text-xs font-semibold text-[#0f655e] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{showPassword ? 'Hide' : 'Show'}</span>
                    </button>
                  </div>
                  {errors.password && <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.password}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">Confirm Password</label>
                  <div className="relative">
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      placeholder="Re-enter password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={`${inputClass('confirmPassword')} pr-16`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 text-xs font-semibold text-[#0f655e] cursor-pointer"
                    >
                      {showConfirm ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{showConfirm ? 'Hide' : 'Show'}</span>
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-[11.5px] text-[#a12c29] mt-1">{errors.confirmPassword}</p>
                  )}
                </div>
              </div>
            </div>

            {/* 4. Additional Information */}
            <div className="space-y-3 pt-2 border-t border-[#edf3f0]">
              <h2 className="font-display text-xl font-bold text-[#112f2b]">Additional Information</h2>
              <div>
                <label className="block text-xs font-semibold text-[#234640] mb-1.5">
                  Referral Code (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Enter a referral code"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                  className={inputClass()}
                />
              </div>
            </div>

            {/* 5. Agreement and Submission */}
            <div className="space-y-4 pt-2 border-t border-[#edf3f0]">
              <div>
                <h2 className="font-display text-xl font-bold text-[#112f2b]">Agreement and Submission</h2>
                <p className="text-xs text-[#526b65] mt-0.5">Review each item before creating your account.</p>
              </div>

              <div className="space-y-2.5 text-xs text-[#315b52]">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 accent-[#0f766e] rounded"
                  />
                  <span>
                    I agree to the{' '}
                    <a
                      href="https://kschool-backend.vercel.app/privacy-policy"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#0f766e] font-semibold underline"
                    >
                      Affiliate Terms and Conditions
                    </a>
                    .
                  </span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreePrivacy}
                    onChange={(e) => setAgreePrivacy(e.target.checked)}
                    className="w-4 h-4 accent-[#0f766e] rounded"
                  />
                  <span>
                    I agree to the{' '}
                    <a
                      href="https://kschool-backend.vercel.app/privacy-policy"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#0f766e] font-semibold underline"
                    >
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={confirmAccuracy}
                    onChange={(e) => setConfirmAccuracy(e.target.checked)}
                    className="w-4 h-4 accent-[#0f766e] rounded"
                  />
                  <span>I confirm that the information I provided is accurate.</span>
                </label>
                {errors.agreements && <p className="text-[11.5px] text-[#a12c29]">{errors.agreements}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-[11px] bg-[#0f766e] hover:bg-[#0f655e] text-white text-sm font-bold transition-colors disabled:opacity-60 cursor-pointer"
              >
                <span>{isSubmitting ? 'Creating Account…' : 'Create Affiliate Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-center text-xs text-[#46615c]">
                Already an affiliate?{' '}
                <Link href="/login" className="font-bold text-[#0f766e] underline">
                  Login
                </Link>
              </p>
            </div>
          </form>

          {/* Right Sidebar: Before you start */}
          <aside className="lg:col-span-4 bg-[#e9f5ef] border border-[#d1e7df] rounded-[18px] p-6 space-y-5 lg:sticky lg:top-24">
            <div className="w-10 h-10 rounded-xl bg-[#d3eee1] text-[#0f655e] flex items-center justify-center">
              <ListChecks className="w-5 h-5" />
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-[#112f2b]">Before you start</h3>
              <p className="text-xs text-[#46615c] mt-1">
                Here&apos;s what you&apos;ll need to complete your registration.
              </p>
            </div>

            <div className="space-y-3.5 text-xs text-[#234640]">
              <div className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-white text-[#0f655e] font-bold flex items-center justify-center shrink-0 text-[10px]">
                  01
                </span>
                <p className="pt-0.5 leading-relaxed">A contact email and phone number</p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-white text-[#0f655e] font-bold flex items-center justify-center shrink-0 text-[10px]">
                  02
                </span>
                <p className="pt-0.5 leading-relaxed">Official school details, if registering for a school</p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-white text-[#0f655e] font-bold flex items-center justify-center shrink-0 text-[10px]">
                  03
                </span>
                <p className="pt-0.5 leading-relaxed">A username and password for your affiliate account</p>
              </div>
            </div>

            <div className="bg-[#f8f1de] border border-[#ebdcb8] rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-[#674f22]">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>No referral code? Leave that field blank.</span>
            </div>
          </aside>
        </div>
      </main>

      {/* Legal Footer */}
      <footer className="bg-white border-t border-[#dfe9e3] py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6b8983]">
          <p>© 2026 KSCHOOLMATE. All rights reserved.</p>
          <div className="flex items-center gap-5 font-semibold text-[#0f655e]">
            <a href="https://kschool-backend.vercel.app/privacy-policy" target="_blank" rel="noreferrer">
              Affiliate Terms and Conditions
            </a>
            <a href="https://kschool-backend.vercel.app/privacy-policy" target="_blank" rel="noreferrer">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>

      {/* Registration Loading Modal (341:2004) */}
      {isSubmitting && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#dfe9e3] rounded-[18px] max-w-sm w-full p-7 text-center shadow-2xl">
            <Loader2 className="w-10 h-10 text-[#0f766e] animate-spin mx-auto mb-4" />
            <h3 className="font-display text-xl font-bold text-[#112f2b] mb-1.5">
              Creating Your Account…
            </h3>
            <p className="text-xs text-[#46615c]">
              Setting up your unique KSCHOOLMATE affiliate code and dashboard.
            </p>
          </div>
        </div>
      )}

      {/* Registration Success Modal (341:2011) */}
      {successProfile && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#dfe9e3] rounded-[18px] max-w-sm w-full p-7 text-center shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-[#eaf5ef] text-[#0f766e] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#112f2b] mb-1.5">
              Affiliate Account Ready!
            </h3>
            <p className="text-xs text-[#46615c] mb-5">
              Your affiliate account ({successProfile.affiliateId}) has been created. Share your referral code below to start earning:
            </p>
            <div className="bg-[#103d38] text-white rounded-xl py-3 px-4 mb-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#b6f0da]">
                YOUR UNIQUE REFERRAL CODE
              </p>
              <p className="font-display text-2xl font-extrabold tracking-widest mt-0.5">
                {successProfile.referralCode}
              </p>
            </div>
            <button
              type="button"
              onClick={() => router.replace('/dashboard')}
              className="w-full py-3 rounded-[10px] bg-[#0f766e] hover:bg-[#0f655e] text-white text-sm font-bold cursor-pointer"
            >
              Go to Affiliate Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AffiliateRegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f8faf7]" />}>
      <RegisterContent />
    </Suspense>
  );
}
