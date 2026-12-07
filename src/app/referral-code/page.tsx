'use client';

import React, { useState, useEffect } from 'react';
import { AffiliateLayout } from '@/components/layout/AffiliateLayout';
import { useAuth } from '@/context/AuthContext';
import { affiliateService } from '@/services/affiliate.service';
import { AffiliateDashboardResponse } from '@/types/affiliate.types';
import { formatNaira } from '@/utils/formatters';
import {
  Copy,
  Check,
  Share2,
  Mail,
  MessageCircle,
  Smartphone,
  UserPlus,
  Coins,
  Link2,
  Sparkles,
} from 'lucide-react';

export default function ReferralCodePage() {
  const { affiliate } = useAuth();
  const [dashboard, setDashboard] = useState<AffiliateDashboardResponse | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  useEffect(() => {
    affiliateService
      .getDashboard()
      .then(setDashboard)
      .catch((err) => console.error('Failed to fetch dashboard stats', err));
  }, []);

  const referralCode = affiliate?.referralCode || '-----';
  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/register?ref=${referralCode}`
      : `https://affiliate.kschoolmate.com/register?ref=${referralCode}`;

  const shareText = `Join KSCHOOLMATE to study smarter with structured notes, audio lessons, and practice quizzes! Use my affiliate referral code ${referralCode} when signing up in the KSCHOOLMATE mobile app.`;

  const handleCopy = (text: string, which: 'code' | 'link' | 'msg') => {
    navigator.clipboard.writeText(text);
    if (which === 'code') {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } else if (which === 'link') {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } else {
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2000);
    }
  };

  return (
    <AffiliateLayout>
      <div className="max-w-[1100px] mx-auto space-y-6">
        <div>
          <h1 className="font-heading text-[24px] sm:text-[28px] font-bold text-[#092f2d] tracking-tight">
            My Referral Code
          </h1>
          <p className="text-[14px] text-[#5e716d] mt-1">
            Share your unique referral code or link with students, parents, and schools to earn commissions.
          </p>
        </div>

        {/* Hero Referral Code Card */}
        <div className="bg-[#092f2d] rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#103d38]/70 pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest bg-[#103d38] text-[#b6f0da] px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                Your Unique Affiliate Code
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <div className="bg-[#103d38] border border-[#1d5852] rounded-2xl px-6 py-4">
                  <span className="font-heading text-[32px] sm:text-[40px] font-bold tracking-[0.18em] text-[#b6f0da]">
                    {referralCode}
                  </span>
                </div>
                <button
                  onClick={() => handleCopy(referralCode, 'code')}
                  className="inline-flex items-center gap-2 bg-[#b6f0da] hover:bg-[#9fe8cc] text-[#092f2d] font-semibold text-[14px] px-5 py-3.5 rounded-xl transition-colors"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-4 h-4" />
                      Code Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Code
                    </>
                  )}
                </button>
              </div>
              <p className="text-[13px] text-[#cbe2dc] max-w-xl leading-relaxed">
                Ask students or school administrators to enter{' '}
                <strong className="text-white">{referralCode}</strong> in the{' '}
                <strong className="text-white">Referral Code (optional)</strong> field when registering on the KSCHOOLMATE mobile app.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#103d38]/90 border border-[#1c524c] rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[#b6f0da]">Commission Rate</span>
                <span className="font-heading font-bold text-[18px] text-white">
                  {affiliate?.commissionRate ?? (affiliate?.affiliateType === 'school' ? 15 : 10)}%
                </span>
              </div>
              <div className="h-px bg-[#1c524c]" />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#9cc6bc]">
                    Total Referrals
                  </p>
                  <p className="font-heading text-[22px] font-bold text-white mt-0.5">
                    {dashboard?.kpis.totalReferrals ?? 0}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#9cc6bc]">
                    Total Earned
                  </p>
                  <p className="font-heading text-[22px] font-bold text-[#b6f0da] mt-0.5">
                    {formatNaira(dashboard?.kpis.totalEarnings ?? 0)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Shareable Link & Quick Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-[#dfe9e3] rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#eaf5ef] text-[#0f766e] flex items-center justify-center">
                <Link2 className="w-4 h-4" />
              </span>
              <div>
                <h2 className="font-heading text-[16px] font-bold text-[#092f2d]">
                  Shareable Affiliate Link
                </h2>
                <p className="text-[12px] text-[#5e716d]">
                  Invite other educators or schools to join under your referral
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={shareUrl}
                className="flex-1 h-11 px-3.5 rounded-xl border border-[#dfe9e3] bg-[#f8faf7] text-[13px] text-[#092f2d] font-medium truncate"
              />
              <button
                onClick={() => handleCopy(shareUrl, 'link')}
                className="h-11 px-4 rounded-xl bg-[#0f655e] hover:bg-[#0d5751] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors"
              >
                {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedLink ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="pt-2">
              <p className="text-[12px] font-semibold text-[#5e716d] mb-2.5 flex items-center gap-1.5">
                <Share2 className="w-3.5 h-3.5" />
                Share directly via
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#eaf5ef] hover:bg-[#d7ede2] text-[#092f2d] text-[13px] font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#0f766e]" />
                  WhatsApp
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f3f8f5] hover:bg-[#e5f0ea] text-[#092f2d] text-[13px] font-semibold transition-colors"
                >
                  <svg className="w-4 h-4 text-[#0f766e]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
                  </svg>
                  Facebook
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent('Join KSCHOOLMATE with my referral code')}&body=${encodeURIComponent(shareText)}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f3f8f5] hover:bg-[#e5f0ea] text-[#092f2d] text-[13px] font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#0f766e]" />
                  Email
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#dfe9e3] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-heading text-[16px] font-bold text-[#092f2d]">
                  Ready-to-Send Invite Message
                </h2>
                <p className="text-[12px] text-[#5e716d]">
                  Copy and paste into parent groups, chats, or classrooms
                </p>
              </div>
              <button
                onClick={() => handleCopy(shareText, 'msg')}
                className="text-[12px] font-semibold text-[#0f766e] hover:text-[#092f2d] inline-flex items-center gap-1"
              >
                {copiedMsg ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedMsg ? 'Copied' : 'Copy text'}
              </button>
            </div>
            <div className="p-4 rounded-xl bg-[#f8faf7] border border-[#dfe9e3] text-[13px] text-[#354c48] leading-relaxed">
              {shareText}
            </div>
          </div>
        </div>

        {/* How Referrals Work on Mobile App */}
        <div className="bg-white border border-[#dfe9e3] rounded-2xl p-6">
          <h2 className="font-heading text-[17px] font-bold text-[#092f2d] mb-4">
            How students use your referral code
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-[#f8faf7] border border-[#eaf0ec]">
              <span className="w-9 h-9 rounded-xl bg-[#eaf5ef] text-[#0f766e] flex items-center justify-center mb-3">
                <Smartphone className="w-4 h-4" />
              </span>
              <h3 className="font-heading text-[15px] font-bold text-[#092f2d]">
                1. Download KSCHOOLMATE
              </h3>
              <p className="text-[13px] text-[#5e716d] mt-1">
                Your referred student or parent installs the KSCHOOLMATE app and taps Create Account.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#f8faf7] border border-[#eaf0ec]">
              <span className="w-9 h-9 rounded-xl bg-[#eaf5ef] text-[#0f766e] flex items-center justify-center mb-3">
                <UserPlus className="w-4 h-4" />
              </span>
              <h3 className="font-heading text-[15px] font-bold text-[#092f2d]">
                2. Enter Code {referralCode}
              </h3>
              <p className="text-[13px] text-[#5e716d] mt-1">
                They type <strong>{referralCode}</strong> into the Referral Code (optional) box on the sign-up screen.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#f8faf7] border border-[#eaf0ec]">
              <span className="w-9 h-9 rounded-xl bg-[#f8f1de] text-[#674f22] flex items-center justify-center mb-3">
                <Coins className="w-4 h-4" />
              </span>
              <h3 className="font-heading text-[15px] font-bold text-[#092f2d]">
                3. Earn Automatically
              </h3>
              <p className="text-[13px] text-[#5e716d] mt-1">
                As soon as they complete an eligible subscription payment, your commission is credited automatically.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AffiliateLayout>
  );
}
