'use client';

import React from 'react';
import Link from 'next/link';
import { User, Building2, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';

export default function ChooseAccountTypePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8faf7] text-[#112f2b]">
      {/* Portal Navigation */}
      <header className="bg-white border-b border-[#dfe9e3] sticky top-0 z-40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between">
          <BrandLogo variant="light" href="/" />
          <div className="flex items-center gap-5 sm:gap-7">
            <Link href="/" className="text-[13.5px] font-semibold text-[#315b52] hover:text-[#0f766e]">
              Home
            </Link>
            <Link
              href="/#how-it-works"
              className="text-[13.5px] font-semibold text-[#315b52] hover:text-[#0f766e] hidden sm:inline-block"
            >
              How It Works
            </Link>
            <Link
              href="/login"
              className="px-4 py-2 rounded-[9px] bg-[#eaf5ef] hover:bg-[#d8eee3] text-[#0f655e] text-[13px] font-bold transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      </header>

      {/* Dark Hero Band */}
      <section className="bg-[#092f2d] text-white pt-12 pb-32 sm:pb-36 px-4 relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#134641] border border-[#24665e] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#b6f0da]" />
            <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#b6f0da]">
              AFFILIATE REGISTRATION
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] mb-3">
            Choose Your Affiliate Account
          </h1>
          <p className="text-sm sm:text-[15px] text-[#b8d8d1]">
            Select the account type that best describes you to get started.
          </p>
        </div>
      </section>

      {/* Overlapping Selection Cards */}
      <main className="flex-1 -mt-24 sm:-mt-28 px-4 sm:px-6 lg:px-8 pb-16 relative z-20">
        <div className="max-w-[920px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Individual Affiliate Card */}
            <div className="bg-white border border-[#dfe9e3] rounded-[22px] p-6 sm:p-7 shadow-[0_14px_35px_-12px_rgba(9,47,45,0.12)] flex flex-col justify-between">
              <div>
                <div className="h-[92px] rounded-[14px] bg-[#ebf6f0] border border-[#d7ebe1] p-4 flex items-center justify-between relative overflow-hidden mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#d5eee2] text-[#0f655e] flex items-center justify-center relative z-10">
                    <User className="w-5 h-5" />
                  </div>
                  <div className="w-28 h-28 rounded-full border border-[#bce0cf] absolute -right-6 -bottom-8" />
                  <div className="w-20 h-20 rounded-full border border-[#bce0cf] absolute -right-2 -bottom-4" />
                </div>

                <h2 className="font-display text-2xl font-extrabold text-[#112f2b] mb-2">
                  Individual Affiliate
                </h2>
                <p className="text-[13.5px] text-[#46615c] leading-relaxed mb-6">
                  Promote KSCHOOLMATE to students, parents, teachers, and schools. Earn commissions from successful referrals.
                </p>

                <div className="border-t border-[#e8f0ec] pt-5 mb-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6b8983] mb-3">
                    INCLUDED WITH YOUR ACCOUNT
                  </p>
                  <ul className="space-y-2.5 text-[13.5px] font-semibold text-[#112f2b]">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0" />
                      <span>Personal referral code &amp; link</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0" />
                      <span>Earnings dashboard</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0" />
                      <span>Referral tracking</span>
                    </li>
                  </ul>
                </div>
              </div>

              <Link
                href="/register?type=individual"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-[11px] bg-[#0f766e] hover:bg-[#0f655e] text-white text-sm font-bold transition-colors"
              >
                <span>Register as Individual</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* School Affiliate Card */}
            <div className="bg-white border border-[#dfe9e3] rounded-[22px] p-6 sm:p-7 shadow-[0_14px_35px_-12px_rgba(9,47,45,0.12)] flex flex-col justify-between">
              <div>
                <div className="h-[92px] rounded-[14px] bg-[#f8f2e4] border border-[#ece0c7] p-4 flex items-center justify-between relative overflow-hidden mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#f1e1bc] text-[#7a5819] flex items-center justify-center relative z-10">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="w-28 h-28 rounded-full border border-[#e3d2af] absolute -right-6 -bottom-8" />
                  <div className="w-20 h-20 rounded-full border border-[#e3d2af] absolute -right-2 -bottom-4" />
                </div>

                <h2 className="font-display text-2xl font-extrabold text-[#112f2b] mb-2">
                  School Affiliate
                </h2>
                <p className="text-[13.5px] text-[#46615c] leading-relaxed mb-6">
                  Partner with KSCHOOLMATE to introduce digital learning to your students and other schools while earning commissions.
                </p>

                <div className="border-t border-[#e8f0ec] pt-5 mb-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6b8983] mb-3">
                    INCLUDED WITH YOUR ACCOUNT
                  </p>
                  <ul className="space-y-2.5 text-[13.5px] font-semibold text-[#112f2b]">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0" />
                      <span>School referral code &amp; link</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0" />
                      <span>School affiliate dashboard</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0" />
                      <span>Referral performance tracking</span>
                    </li>
                  </ul>
                </div>
              </div>

              <Link
                href="/register?type=school"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-[11px] bg-[#0f766e] hover:bg-[#0f655e] text-white text-sm font-bold transition-colors"
              >
                <span>Register as School</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <p className="text-center text-sm text-[#46615c] mt-9">
            Already have an account?{' '}
            <Link href="/login" className="font-bold text-[#0f766e] underline underline-offset-2 hover:text-[#092f2d]">
              Login
            </Link>
          </p>
        </div>
      </main>

      {/* Legal Footer */}
      <footer className="bg-white border-t border-[#dfe9e3] py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6b8983]">
          <p>© 2026 KSCHOOLMATE. All rights reserved.</p>
          <div className="flex items-center gap-5 font-semibold text-[#0f655e]">
            <a href="https://kschool-backend.vercel.app/privacy-policy" target="_blank" rel="noreferrer">
              Terms and Conditions
            </a>
            <a href="https://kschool-backend.vercel.app/privacy-policy" target="_blank" rel="noreferrer">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
