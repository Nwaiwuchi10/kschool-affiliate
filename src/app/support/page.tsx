'use client';

import React, { useState } from 'react';
import { AffiliateLayout } from '@/components/layout/AffiliateLayout';
import {
  HelpCircle,
  Mail,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Banknote,
  Users,
  ExternalLink,
} from 'lucide-react';

const FAQS = [
  {
    q: 'How are my referrals tracked?',
    a: 'Every affiliate receives a unique 5-character referral code (e.g., SKMDU). When a student enters your code during KSCHOOLMATE mobile app registration, or when a school joins using your code, they are automatically attributed to your account.',
  },
  {
    q: 'What are the commission rates?',
    a: 'Individual affiliates earn 10% on qualifying student subscriptions, and School affiliates earn 15% on qualifying school subscriptions. Custom rates may also be configured by the KSCHOOLMATE Admin team.',
  },
  {
    q: 'What is the minimum withdrawal amount?',
    a: 'You can request a withdrawal once your Available Balance reaches ₦10,000 or more and you have a verified bank account saved in Profile & Settings.',
  },
  {
    q: 'How long do payouts take to arrive?',
    a: 'Withdrawal requests are reviewed and processed by the KSCHOOLMATE finance team within 2–5 business days directly to your verified bank account.',
  },
  {
    q: 'Why is a commission marked as Pending?',
    a: 'New commissions may remain Pending briefly while payment verification or eligibility checks complete. Once approved, the amount automatically moves to your Available Balance.',
  },
  {
    q: 'Can I update my bank account details?',
    a: 'Yes. Go to Profile & Settings → Bank & Payout Settings, click Update Bank Details, and complete the verification step.',
  },
];

export default function SupportPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <AffiliateLayout>
      <div className="max-w-[1000px] mx-auto space-y-6">
        <div>
          <h1 className="font-heading text-[24px] sm:text-[28px] font-bold text-[#092f2d] tracking-tight">
            Help & Support
          </h1>
          <p className="text-[14px] text-[#5e716d] mt-1">
            Answers to common questions about referrals, commissions, payouts, and your affiliate account.
          </p>
        </div>

        {/* Quick Topic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-[#dfe9e3] rounded-2xl p-5">
            <span className="w-10 h-10 rounded-xl bg-[#eaf5ef] text-[#0f766e] flex items-center justify-center mb-3">
              <Users className="w-5 h-5" />
            </span>
            <h2 className="font-heading text-[15px] font-bold text-[#092f2d]">
              Referral Attribution
            </h2>
            <p className="text-[13px] text-[#5e716d] mt-1">
              Ensure learners enter your exact 5-character code during mobile app sign-up so referrals link instantly.
            </p>
          </div>
          <div className="bg-white border border-[#dfe9e3] rounded-2xl p-5">
            <span className="w-10 h-10 rounded-xl bg-[#f8f1de] text-[#674f22] flex items-center justify-center mb-3">
              <Banknote className="w-5 h-5" />
            </span>
            <h2 className="font-heading text-[15px] font-bold text-[#092f2d]">
              Payouts & Threshold
            </h2>
            <p className="text-[13px] text-[#5e716d] mt-1">
              Minimum withdrawal is ₦10,000. Keep your verified bank details up to date for faster disbursements.
            </p>
          </div>
          <div className="bg-white border border-[#dfe9e3] rounded-2xl p-5">
            <span className="w-10 h-10 rounded-xl bg-[#eaf5ef] text-[#0f766e] flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h2 className="font-heading text-[15px] font-bold text-[#092f2d]">
              Account Security
            </h2>
            <p className="text-[13px] text-[#5e716d] mt-1">
              Never share your password. You can rotate your credentials anytime from Profile & Settings.
            </p>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white border border-[#dfe9e3] rounded-2xl p-6">
          <div className="flex items-center gap-2.5 mb-5">
            <HelpCircle className="w-5 h-5 text-[#0f766e]" />
            <h2 className="font-heading text-[18px] font-bold text-[#092f2d]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-[#eaf5ef]/70 border-[#cde5d9]'
                      : 'bg-white border-[#dfe9e3] hover:bg-[#f8faf7]'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-heading text-[15px] font-semibold text-[#092f2d]">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#0f766e] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#647b75] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-[13.5px] text-[#455e59] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Support Banner */}
        <div className="bg-[#092f2d] rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-heading text-[20px] font-bold">Need further assistance?</h2>
            <p className="text-[13.5px] text-[#cbe2dc] mt-1 max-w-lg">
              Reach out to the KSCHOOLMATE Affiliate Support team for help with school partnerships, payout inquiries, or account updates.
            </p>
          </div>
          <a
            href="mailto:support@kschoolmate.com?subject=Affiliate%20Programme%20Support"
            className="inline-flex items-center justify-center gap-2 bg-[#b6f0da] hover:bg-[#9ee6cb] text-[#092f2d] font-semibold text-[13.5px] px-5 py-3 rounded-xl shrink-0 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Email Support
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </AffiliateLayout>
  );
}
