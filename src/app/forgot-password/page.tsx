'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { affiliateService } from '@/services/affiliate.service';

export default function AffiliateForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<'email' | 'reset' | 'done'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError('Please enter your registered affiliate email address.');
      return;
    }
    try {
      setIsLoading(true);
      const res = await affiliateService.forgotPassword(email.trim());
      setInfoMsg(
        res.devCode
          ? `${res.message} Verification code: ${res.devCode}`
          : res.message,
      );
      setStep('reset');
    } catch (err: any) {
      setError(err?.message || 'Could not send reset code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!code.trim()) {
      setError('Please enter the 6-digit verification code.');
      return;
    }
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords must match.');
      return;
    }
    try {
      setIsLoading(true);
      await affiliateService.resetPassword(email.trim(), code.trim(), newPassword);
      setStep('done');
    } catch (err: any) {
      setError(err?.message || 'Unable to reset password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8faf7] text-[#112f2b]">
      <header className="bg-white border-b border-[#dfe9e3]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between">
          <BrandLogo variant="light" href="/" />
          <Link href="/login" className="text-sm font-bold text-[#0f655e] hover:text-[#092f2d]">
            Back to Login
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="bg-white border border-[#dfe9e3] rounded-[20px] max-w-md w-full p-7 sm:p-9 shadow-xs">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f655e] mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Sign In</span>
          </Link>

          {step === 'email' && (
            <>
              <h1 className="font-display text-2xl font-extrabold text-[#112f2b] mb-1.5">
                Reset Your Password
              </h1>
              <p className="text-sm text-[#46615c] mb-6">
                Enter the email address linked to your affiliate account to receive a verification code.
              </p>
              {error && (
                <div className="mb-4 p-3 rounded-xl bg-[#fff8f7] border border-[#bc504b] text-[#a12c29] text-xs font-semibold">
                  {error}
                </div>
              )}
              <form onSubmit={handleRequestCode} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. amara@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#c8dad2] text-sm outline-none focus:border-[#0f766e]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-[10px] bg-[#0f766e] hover:bg-[#0f655e] text-white text-sm font-bold cursor-pointer disabled:opacity-60"
                >
                  <span>{isLoading ? 'Sending…' : 'Send Reset Code'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </>
          )}

          {step === 'reset' && (
            <>
              <h1 className="font-display text-2xl font-extrabold text-[#112f2b] mb-1.5">
                Create New Password
              </h1>
              {infoMsg && (
                <div className="mb-4 p-3 rounded-xl bg-[#eaf5ef] border border-[#c8e4d6] text-[#0f655e] text-xs font-semibold">
                  {infoMsg}
                </div>
              )}
              {error && (
                <div className="mb-4 p-3 rounded-xl bg-[#fff8f7] border border-[#bc504b] text-[#a12c29] text-xs font-semibold">
                  {error}
                </div>
              )}
              <form onSubmit={handleReset} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">Verification Code</label>
                  <input
                    type="text"
                    placeholder="6-digit code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#c8dad2] text-sm outline-none focus:border-[#0f766e]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">New Password</label>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#c8dad2] text-sm outline-none focus:border-[#0f766e]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">Confirm Password</label>
                  <input
                    type="password"
                    placeholder="Re-enter new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#c8dad2] text-sm outline-none focus:border-[#0f766e]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-[10px] bg-[#0f766e] hover:bg-[#0f655e] text-white text-sm font-bold cursor-pointer disabled:opacity-60"
                >
                  {isLoading ? 'Updating…' : 'Update Password'}
                </button>
              </form>
            </>
          )}

          {step === 'done' && (
            <div className="text-center py-4">
              <div className="w-12 h-12 rounded-2xl bg-[#eaf5ef] text-[#0f766e] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h1 className="font-display text-2xl font-extrabold text-[#112f2b] mb-2">
                Password Updated
              </h1>
              <p className="text-sm text-[#46615c] mb-6">
                Your affiliate account password has been reset. You can now sign in with your new password.
              </p>
              <button
                type="button"
                onClick={() => router.replace('/login')}
                className="w-full py-3 rounded-[10px] bg-[#0f766e] hover:bg-[#0f655e] text-white text-sm font-bold cursor-pointer"
              >
                Sign In Now
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
