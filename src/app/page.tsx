'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowDown,
  GraduationCap,
  Building2,
  Coins,
  User,
  Check,
  Plus,
  Minus,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { HeroBookIllustration } from '@/components/ui/AffiliateIllustrations';

const FAQS = [
  {
    q: 'Who can become an affiliate?',
    a: 'Individuals and schools can apply. The individual path is designed for people such as educators, creators, parents and community advocates. The school path is for schools and education organisations.',
  },
  {
    q: 'What counts as a qualifying referral?',
    a: 'A qualifying referral is attributed to you through your unique referral code during student or school sign-up and completes an eligible paid subscription plan.',
  },
  {
    q: 'When and how will commissions be paid?',
    a: 'Approved commissions become available in your affiliate balance. Once your available balance reaches the ₦10,000 minimum threshold, you can request a bank transfer withdrawal for administrator review and payout.',
  },
  {
    q: 'Where do I sign in as an affiliate?',
    a: 'Select Affiliate login in the top navigation bar to access the standalone KSCHOOLMATE Affiliate Portal.',
  },
];

export default function AffiliateLandingPage() {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8faf7] text-[#112f2b]">
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#dfe9e3]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <BrandLogo variant="light" href="/" />

          <nav className="hidden lg:flex items-center gap-7 text-[13.5px] font-semibold text-[#315b52]">
            <a href="#how-it-works" className="hover:text-[#0f766e] transition-colors">
              How it works
            </a>
            <a href="#affiliate-paths" className="hover:text-[#0f766e] transition-colors">
              Affiliate paths
            </a>
            <a href="#commissions" className="hover:text-[#0f766e] transition-colors">
              Commissions
            </a>
            <a href="#faqs" className="hover:text-[#0f766e] transition-colors">
              FAQs
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-[13.5px] font-semibold text-[#112f2b] hover:text-[#0f766e] transition-colors px-2 py-1.5"
            >
              Affiliate login
            </Link>
            <Link
              href="/account-type"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#0f766e] hover:bg-[#0f655e] text-white text-[13px] font-semibold transition-all shadow-xs"
            >
              <span>Become an Affiliate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="lg:hidden p-2 rounded-lg bg-[#eaf5ef] text-[#0f655e] cursor-pointer"
              aria-label="Toggle navigation"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileNavOpen && (
          <div className="lg:hidden bg-white border-t border-[#dfe9e3] px-4 py-4 space-y-2.5 shadow-lg">
            <a
              href="#how-it-works"
              onClick={() => setMobileNavOpen(false)}
              className="block py-2 text-sm font-semibold text-[#234640]"
            >
              How it works
            </a>
            <a
              href="#affiliate-paths"
              onClick={() => setMobileNavOpen(false)}
              className="block py-2 text-sm font-semibold text-[#234640]"
            >
              Affiliate paths
            </a>
            <a
              href="#commissions"
              onClick={() => setMobileNavOpen(false)}
              className="block py-2 text-sm font-semibold text-[#234640]"
            >
              Commissions
            </a>
            <a
              href="#faqs"
              onClick={() => setMobileNavOpen(false)}
              className="block py-2 text-sm font-semibold text-[#234640]"
            >
              FAQs
            </a>
            <Link
              href="/account-type"
              onClick={() => setMobileNavOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-[10px] bg-[#0f766e] text-white text-sm font-semibold mt-2"
            >
              <span>Become an Affiliate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </header>

      {/* Hero Section (#092f2d) */}
      <section className="bg-[#092f2d] text-white relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#124540] border border-[#24665e]">
                <Sparkles className="w-3.5 h-3.5 text-[#b6f0da]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b6f0da]">
                  AFFILIATE &amp; REFERRAL PROGRAMME
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.06] tracking-[-0.025em]">
                Earn with
                <br />
                <span className="text-[#b6f0da]">KSCHOOLMATE</span>
              </h1>

              <p className="text-[15px] sm:text-base text-[#b8d8d1] leading-relaxed max-w-lg">
                Help more students and schools discover KSCHOOLMATE. As an individual or school affiliate, you can earn commissions on qualifying referrals.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <Link
                  href="/account-type"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#b6f0da] hover:bg-[#9ee7cb] text-[#092f2d] text-sm font-bold transition-all shadow-sm"
                >
                  <span>Become an Affiliate</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#d3ece5] hover:text-white transition-colors"
                >
                  <span>See how it works</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0d3d39] border border-[#1a5650] rounded-[24px] p-6 sm:p-8 shadow-2xl">
                <HeroBookIllustration />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / REFERRAL BENEFITS */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f655e] mb-2">
              01 / REFERRAL BENEFITS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#112f2b] tracking-[-0.02em] mb-2.5">
              Three ways referrals pay off
            </h2>
            <p className="text-sm sm:text-[15px] text-[#46615c] max-w-xl">
              Connect the people you know with better learning tools and earn for the referrals that qualify.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Student referrals',
                desc: 'Share KSCHOOLMATE with learners and families. Earn when a student you refer completes an eligible sign-up or purchase.',
                icon: GraduationCap,
                iconBg: 'bg-[#e6f6ef] text-[#0f766e]',
              },
              {
                num: '02',
                title: 'School referrals',
                desc: 'Introduce school leaders to KSCHOOLMATE. Earn when a referred school takes up an eligible plan.',
                icon: Building2,
                iconBg: 'bg-[#e6f6ef] text-[#0f766e]',
              },
              {
                num: '03',
                title: 'Commission rewards',
                desc: 'Get rewarded for qualifying referrals. The amount you earn depends on the referral type and programme terms.',
                icon: Coins,
                iconBg: 'bg-[#f8f1de] text-[#8a651a]',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.num}
                  className="bg-white border border-[#dfe9e3] rounded-[18px] p-6 sm:p-7 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#9ab0a9]">{card.num}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#112f2b] mb-2">{card.title}</h3>
                  <p className="text-[13.5px] text-[#46615c] leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 / HOW IT WORKS */}
      <section id="how-it-works" className="pb-16 sm:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#e4f4ec] border border-[#cde6da] rounded-[24px] p-6 sm:p-10 lg:p-12">
            <div className="mb-8 sm:mb-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f655e] mb-2">
                02 / HOW IT WORKS
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#112f2b] tracking-[-0.02em] mb-2">
                From sign-up to commission
              </h2>
              <p className="text-sm sm:text-[15px] text-[#3a5c55] max-w-xl">
                Start with a referral code and share it with the people who would benefit from KSCHOOLMATE.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  num: '01',
                  title: 'Apply to join',
                  desc: 'Choose the individual or school affiliate path.',
                },
                {
                  num: '02',
                  title: 'Get your referral code',
                  desc: 'Use your unique code so referrals can be attributed to you.',
                },
                {
                  num: '03',
                  title: 'Share with your network',
                  desc: 'Introduce KSCHOOLMATE to students, families, or school leaders.',
                },
                {
                  num: '04',
                  title: 'Earn commissions',
                  desc: 'Earn when a referral meets the programme’s eligibility rules.',
                },
              ].map((step) => (
                <div key={step.num} className="space-y-3">
                  <div className="w-9 h-9 rounded-full bg-white border border-[#cde6da] flex items-center justify-center text-xs font-extrabold text-[#0f655e] shadow-2xs">
                    {step.num}
                  </div>
                  <h3 className="font-display text-base font-bold text-[#112f2b]">{step.title}</h3>
                  <p className="text-[13px] text-[#3a5c55] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 / AFFILIATE PATHS */}
      <section id="affiliate-paths" className="pb-16 sm:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f655e] mb-2">
              03 / AFFILIATE PATHS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#112f2b] tracking-[-0.02em] mb-2">
              Find your affiliate path
            </h2>
            <p className="text-sm sm:text-[15px] text-[#46615c]">
              Choose the path that matches how you’ll refer students and schools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Path A: Individual Affiliates */}
            <div className="bg-[#f1f9f5] border border-[#d5eadf] rounded-[20px] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#d9f1e5] text-[#0f655e] flex items-center justify-center">
                    <User className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#526b65]">
                    PATH A
                  </span>
                </div>
                <h3 className="font-display text-2xl font-extrabold text-[#112f2b] mb-2.5">
                  Individual Affiliates
                </h3>
                <p className="text-sm text-[#46615c] leading-relaxed mb-5">
                  For educators, creators, parents and community advocates who want to share KSCHOOLMATE with their network.
                </p>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#112f2b] mb-7">
                  <Check className="w-4 h-4 text-[#0f766e]" />
                  <span>Refer students, families, and schools.</span>
                </div>
              </div>
              <Link
                href="/register?type=individual"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0f655e] hover:text-[#092f2d] transition-colors"
              >
                <span>Apply as an individual</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Path B: School Affiliates */}
            <div className="bg-[#f9f4e9] border border-[#ece2cc] rounded-[20px] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#f3e5c4] text-[#7a5819] flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7a643d]">
                    PATH B
                  </span>
                </div>
                <h3 className="font-display text-2xl font-extrabold text-[#112f2b] mb-2.5">
                  School Affiliates
                </h3>
                <p className="text-sm text-[#46615c] leading-relaxed mb-5">
                  For schools and education organisations that want to introduce KSCHOOLMATE to their communities and partner schools.
                </p>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#112f2b] mb-7">
                  <Check className="w-4 h-4 text-[#8a651a]" />
                  <span>Refer families and peer institutions.</span>
                </div>
              </div>
              <Link
                href="/register?type=school"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#674f22] hover:text-[#112f2b] transition-colors"
              >
                <span>Apply as a school</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 04 / COMMISSION INFORMATION */}
      <section id="commissions" className="pb-16 sm:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0b3633] text-white rounded-[24px] p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9ad9c5] mb-2">
                  04 / COMMISSION INFORMATION
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] mb-3">
                  What you could earn
                </h2>
                <p className="text-sm text-[#b8d8d1] leading-relaxed">
                  Commissions depend on the type of referral and whether it qualifies under the programme terms.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#164943] border border-[#25665e] rounded-[16px] p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#b6f0da] mb-2">
                      ✦ INDIVIDUAL RATE
                    </p>
                    <p className="font-display text-4xl font-extrabold text-white mb-1">10%</p>
                    <p className="text-xs text-[#c5e2da]">Student referrals</p>
                  </div>
                  <div className="bg-[#164943] border border-[#25665e] rounded-[16px] p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#f5d588] mb-2">
                      ✦ SCHOOL RATE
                    </p>
                    <p className="font-display text-4xl font-extrabold text-white mb-1">10%</p>
                    <p className="text-xs text-[#c5e2da]">School referrals</p>
                  </div>
                </div>
                <p className="text-[11px] text-[#8ab6ac] mt-3">
                  Standard affiliate rates. Final rates and payout terms are governed by programme terms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 / GOOD TO KNOW (FAQs) */}
      <section id="faqs" className="pb-16 sm:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f655e] mb-2">
                05 / GOOD TO KNOW
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#112f2b] tracking-[-0.02em] mb-3">
                Frequently asked questions
              </h2>
              <p className="text-sm text-[#46615c] leading-relaxed">
                Answers to common questions about joining, referrals and commissions.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-[14px] border transition-colors ${
                      isOpen
                        ? 'bg-[#edf7f2] border-[#cbe5d8]'
                        : 'bg-white border-[#dfe9e3] hover:border-[#c3dcd0]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="font-display text-[15px] font-bold text-[#112f2b]">
                        {item.q}
                      </span>
                      <span className="w-7 h-7 rounded-lg bg-[#d9f1e5] text-[#0f655e] flex items-center justify-center shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-[13.5px] text-[#46615c] leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Mint CTA Banner */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#bfead9] border border-[#a5dfc9] rounded-[22px] p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f655e] mb-1.5">
                READY TO GET STARTED?
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#112f2b] mb-1">
                Help more learners get started
              </h2>
              <p className="text-sm text-[#285149]">
                Join the affiliate programme and earn on qualifying referrals.
              </p>
            </div>
            <Link
              href="/account-type"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#0f766e] hover:bg-[#0f655e] text-white text-sm font-bold shrink-0 transition-all shadow-xs"
            >
              <span>Become an Affiliate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Dark Forest Footer */}
      <footer className="bg-[#092f2d] text-white mt-auto">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#184b46]">
            <div className="md:col-span-5 space-y-3">
              <BrandLogo variant="dark" href="/" />
              <p className="text-xs text-[#9dc4bc] max-w-xs leading-relaxed">
                The KSCHOOLMATE Affiliate &amp; Referral Programme.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <p className="text-xs font-bold text-white uppercase tracking-wider mb-3">Programme</p>
              <a href="#how-it-works" className="block text-xs text-[#9dc4bc] hover:text-white">
                How it works
              </a>
              <a href="#commissions" className="block text-xs text-[#9dc4bc] hover:text-white">
                Commissions
              </a>
              <Link href="/login" className="block text-xs text-[#9dc4bc] hover:text-white">
                Affiliate login
              </Link>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <p className="text-xs font-bold text-white uppercase tracking-wider mb-3">Support</p>
              <a
                href="https://kschool-backend.vercel.app/privacy-policy"
                target="_blank"
                rel="noreferrer"
                className="block text-xs text-[#9dc4bc] hover:text-white"
              >
                Terms and Conditions
              </a>
              <a
                href="https://kschool-backend.vercel.app/privacy-policy"
                target="_blank"
                rel="noreferrer"
                className="block text-xs text-[#9dc4bc] hover:text-white"
              >
                Privacy Policy
              </a>
              <a
                href="mailto:support@kschoolmate.com"
                className="block text-xs text-[#9dc4bc] hover:text-white"
              >
                support@kschoolmate.com
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#7ea89f]">
            <p>© 2026 KSCHOOLMATE. All rights reserved.</p>
            <p className="font-semibold text-[#b6f0da]">affiliate.kschoolmate.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
