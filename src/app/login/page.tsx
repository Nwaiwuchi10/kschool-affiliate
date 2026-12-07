'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Sparkles } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { LoginStackIllustration } from '@/components/ui/AffiliateIllustrations';
import { useAuth } from '@/context/AuthContext';

export default function AffiliateLoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!emailOrUsername.trim()) {
      setError('Please enter your email address or username.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    try {
      setIsLoading(true);
      await login(emailOrUsername.trim(), password);
      router.replace('/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Invalid credentials. Please check your details and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8faf7] text-[#112f2b]">
      {/* Portal Navigation */}
      <header className="bg-white border-b border-[#dfe9e3]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between">
          <BrandLogo variant="light" href="/" />
          <div className="flex items-center gap-6 text-[13.5px] font-semibold text-[#315b52]">
            <Link href="/" className="hover:text-[#0f766e]">
              Home
            </Link>
            <Link href="/#how-it-works" className="hover:text-[#0f766e]">
              How It Works
            </Link>
          </div>
        </div>
      </header>

      {/* Main Two-Column Sign-In + Illustration */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-[1040px] w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Login Form Card */}
          <div className="lg:col-span-6 bg-white border border-[#dfe9e3] rounded-[22px] p-7 sm:p-10 shadow-xs flex flex-col justify-between">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f655e] hover:text-[#092f2d] mb-6"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </Link>

              <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0f655e] mb-1.5">
                AFFILIATE PORTAL
              </p>
              <h1 className="font-display text-3xl sm:text-[38px] font-extrabold text-[#112f2b] tracking-[-0.025em] mb-2">
                Welcome Back
              </h1>
              <p className="text-sm text-[#46615c] leading-relaxed mb-7">
                Sign in to your KSCHOOLMATE Affiliate Account and manage your referrals and earnings.
              </p>

              {error && (
                <div className="mb-5 p-3.5 rounded-xl bg-[#fff8f7] border border-[#bc504b] text-[#a12c29] text-xs font-semibold">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">
                    Email Address or Username
                  </label>
                  <input
                    type="text"
                    placeholder="Enter email address or username"
                    value={emailOrUsername}
                    onChange={(e) => setEmailOrUsername(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-[10px] border border-[#c8dad2] text-sm text-[#112f2b] placeholder:text-[#8ea59f] focus:border-[#0f766e] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#234640] mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3.5 py-3 pr-16 rounded-[10px] border border-[#c8dad2] text-sm text-[#112f2b] placeholder:text-[#8ea59f] focus:border-[#0f766e] outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 text-xs font-semibold text-[#0f655e] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{showPassword ? 'Hide' : 'Show'}</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="inline-flex items-center gap-2 text-xs text-[#46615c] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 accent-[#0f766e] rounded"
                    />
                    <span>Remember Me</span>
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-xs font-bold text-[#0f655e] hover:text-[#092f2d]"
                  >
                    Forgot Password
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-[10px] bg-[#0f766e] hover:bg-[#0f655e] text-white text-sm font-bold transition-colors disabled:opacity-60 cursor-pointer mt-2"
                >
                  <span>{isLoading ? 'Signing In…' : 'Sign In'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            <div className="border-t border-[#edf3f0] mt-8 pt-6 text-center text-xs text-[#46615c]">
              Don&apos;t have an affiliate account yet?{' '}
              <Link
                href="/account-type"
                className="font-bold text-[#0f655e] underline underline-offset-2 hover:text-[#092f2d]"
              >
                Become an Affiliate
              </Link>
            </div>
          </div>

          {/* Right Dark Forest Illustration Card */}
          <div className="lg:col-span-6 bg-[#092f2d] text-white rounded-[22px] p-8 sm:p-10 flex flex-col justify-between shadow-lg">
            <div className="my-auto py-4">
              <LoginStackIllustration />
            </div>

            <div className="space-y-3 pt-4">
              <div className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#b6f0da]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>THE AFFILIATE PROGRAMME</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-[1.1] tracking-[-0.025em]">
                Share learning.
                <br />
                Earn rewards.
              </h2>
              <p className="text-sm text-[#b8d8d1]">
                Track referrals and earnings together in your affiliate dashboard.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Portal Footer */}
      <footer className="bg-white border-t border-[#dfe9e3] py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6b8983]">
          <p>© 2026 KSCHOOLMATE. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5 font-semibold text-[#0f655e]">
            <a href="https://kschool-backend.vercel.app/privacy-policy" target="_blank" rel="noreferrer">
              Affiliate Terms and Conditions
            </a>
            <a href="https://kschool-backend.vercel.app/privacy-policy" target="_blank" rel="noreferrer">
              Privacy Policy
            </a>
            <a href="mailto:support@kschoolmate.com">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
