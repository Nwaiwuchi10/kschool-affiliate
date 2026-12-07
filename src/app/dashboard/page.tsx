'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  Users,
  CheckCircle2,
  Clock,
  Wallet,
  Copy,
  Check,
  Share2,
  Mail,
  MessageCircle,
  Calendar,
  ArrowRight,
  UserCheck,
  Info,
  Building2,
} from 'lucide-react';
import { AffiliateLayout } from '@/components/layout/AffiliateLayout';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { affiliateService } from '@/services/affiliate.service';
import { AffiliateDashboardResponse } from '@/types/affiliate.types';
import { formatNaira, formatShortDate } from '@/utils/formatters';
import { useAuth } from '@/context/AuthContext';

export default function AffiliateDashboardPage() {
  const { affiliate: authAffiliate } = useAuth();
  const [data, setData] = useState<AffiliateDashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      const res = await affiliateService.getDashboard();
      setData(res);
    } catch (err) {
      console.error('Failed to load affiliate dashboard:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const affiliate = data?.affiliate || authAffiliate;
  const kpis = data?.kpis;
  const series = data?.monthlySeries || [];
  const referralCode = affiliate?.referralCode || '-----';

  const handleCopy = () => {
    if (!referralCode || referralCode === '-----') return;
    navigator.clipboard?.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareMessage = `Join KSCHOOLMATE — Your School in Your Pocket! Use my affiliate referral code ${referralCode} when signing up.`;

  const maxMonthly = Math.max(10000, ...series.map((s) => s.total));

  const dateRangeLabel =
    series.length >= 2
      ? `${series[0].month}–${series[series.length - 1].month} ${new Date().getFullYear()}`
      : `${new Date().getFullYear()}`;

  return (
    <AffiliateLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0f655e] mb-1">
              AFFILIATE PORTAL / OVERVIEW
            </p>
            <h1 className="font-display text-3xl sm:text-[34px] font-extrabold text-[#112f2b] tracking-[-0.025em]">
              Affiliate Dashboard
            </h1>
            <p className="text-sm text-[#46615c] mt-0.5">
              Track referrals, commissions, and payouts in one place.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-white border border-[#dfe9e3] text-xs font-semibold text-[#234640] w-fit">
            <Calendar className="w-3.5 h-3.5 text-[#0f655e]" />
            <span>{dateRangeLabel}</span>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white border border-[#dfe9e3] rounded-[16px] p-5">
            <div className="w-9 h-9 rounded-xl bg-[#eaf5ef] text-[#0f655e] flex items-center justify-center mb-3">
              <Users className="w-4 h-4" />
            </div>
            <p className="text-xs font-medium text-[#46615c]">Total Referrals</p>
            <p className="font-display text-3xl font-extrabold text-[#112f2b] mt-1">
              {loading ? '—' : kpis?.totalReferrals ?? 0}
            </p>
            <p className="text-[11px] text-[#6b8983] mt-1">All tracked referrals</p>
          </div>

          <div className="bg-white border border-[#dfe9e3] rounded-[16px] p-5">
            <div className="w-9 h-9 rounded-xl bg-[#eaf5ef] text-[#0f655e] flex items-center justify-center mb-3">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <p className="text-xs font-medium text-[#46615c]">Successful Referrals</p>
            <p className="font-display text-3xl font-extrabold text-[#112f2b] mt-1">
              {loading ? '—' : kpis?.successfulReferrals ?? 0}
            </p>
            <p className="text-[11px] text-[#6b8983] mt-1">Qualified referrals</p>
          </div>

          <div className="bg-white border border-[#dfe9e3] rounded-[16px] p-5">
            <div className="w-9 h-9 rounded-xl bg-[#f8f1de] text-[#8a651a] flex items-center justify-center mb-3">
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-xs font-medium text-[#46615c]">Pending Commissions</p>
            <p className="font-display text-3xl font-extrabold text-[#112f2b] mt-1">
              {loading ? '—' : formatNaira(kpis?.pendingCommissions)}
            </p>
            <p className="text-[11px] text-[#6b8983] mt-1">Awaiting approval</p>
          </div>

          <div className="bg-[#ebf7f1] border border-[#cde6da] rounded-[16px] p-5">
            <div className="w-9 h-9 rounded-xl bg-[#d6f0e3] text-[#0f655e] flex items-center justify-center mb-3">
              <Wallet className="w-4 h-4" />
            </div>
            <p className="text-xs font-medium text-[#2c5a51]">Available Balance</p>
            <p className="font-display text-3xl font-extrabold text-[#112f2b] mt-1">
              {loading ? '—' : formatNaira(kpis?.availableBalance)}
            </p>
            <p className="text-[11px] text-[#3a6b60] mt-1">Approved, not yet paid</p>
          </div>
        </div>

        {/* Dark Teal My Referral Code Card */}
        <div className="bg-[#092f2d] text-white rounded-[20px] p-6 sm:p-7 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#9ad9c5] mb-1">
                  # AFFILIATE REFERRALS
                </p>
                <h2 className="font-display text-2xl sm:text-[28px] font-extrabold tracking-[-0.02em]">
                  My Referral Code
                </h2>
                <p className="text-xs sm:text-[13.5px] text-[#b8d8d1] mt-1 max-w-lg">
                  Share your referral code with students and schools. They can enter it during registration to connect their account to you.
                </p>
              </div>

              <div className="inline-flex flex-wrap items-center gap-4 bg-[#113f3b] border border-[#24635c] rounded-[14px] px-4 py-3 w-full sm:w-auto">
                <div>
                  <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#9ad9c5]">
                    YOUR UNIQUE CODE
                  </p>
                  <p className="font-display text-2xl sm:text-[26px] font-extrabold tracking-[0.1em] text-white leading-tight">
                    {referralCode}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="ml-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#b6f0da] hover:bg-[#9ee7cb] text-[#092f2d] text-xs font-bold transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareMessage)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] bg-[#124540] border border-[#24665e] hover:bg-[#195750] text-xs font-semibold text-[#d3ece5] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#b6f0da]" />
                  <span>Share on WhatsApp</span>
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(shareMessage)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] bg-[#124540] border border-[#24665e] hover:bg-[#195750] text-xs font-semibold text-[#d3ece5] transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#b6f0da]" />
                  <span>Share on Facebook</span>
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent('Join KSCHOOLMATE')}&body=${encodeURIComponent(shareMessage)}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] bg-[#124540] border border-[#24665e] hover:bg-[#195750] text-xs font-semibold text-[#d3ece5] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#b6f0da]" />
                  <span>Share via Email</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9ad9c5] mb-2.5">
                CODE PERFORMANCE
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#eaf5ef] text-[#112f2b] rounded-[14px] p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-display text-2xl font-extrabold">
                      {kpis?.totalReferrals ?? 0}
                    </span>
                    <UserCheck className="w-4 h-4 text-[#0f655e]" />
                  </div>
                  <p className="text-xs font-bold text-[#0f655e]">Total registrations</p>
                  <p className="text-[11px] text-[#46615c] mt-0.5">Using your code</p>
                </div>
                <div className="bg-[#f8f1de] text-[#112f2b] rounded-[14px] p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-display text-2xl font-extrabold">
                      {kpis?.successfulReferrals ?? 0}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#8a651a]" />
                  </div>
                  <p className="text-xs font-bold text-[#674f22]">Successful paid referrals</p>
                  <p className="text-[11px] text-[#674f22]/80 mt-0.5">Commission qualified</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Earnings Overview + Affiliate Account Information */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Earnings Overview Chart Card */}
          <div className="lg:col-span-8 bg-white border border-[#dfe9e3] rounded-[18px] p-6">
            <div className="mb-5">
              <h2 className="font-display text-xl font-bold text-[#112f2b]">Earnings overview</h2>
              <p className="text-xs text-[#526b65]">Monthly commissions by status · NGN</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <div className="bg-[#ebf6f0] rounded-xl p-3.5">
                <p className="text-[11px] font-semibold text-[#0f655e]">Total Earnings</p>
                <p className="font-display text-lg font-extrabold text-[#112f2b] mt-0.5">
                  {formatNaira(kpis?.totalEarnings)}
                </p>
              </div>
              <div className="bg-[#f8f1de] rounded-xl p-3.5">
                <p className="text-[11px] font-semibold text-[#674f22]">Pending Earnings</p>
                <p className="font-display text-lg font-extrabold text-[#112f2b] mt-0.5">
                  {formatNaira(kpis?.pendingCommissions)}
                </p>
              </div>
              <div className="bg-[#f3f8f5] rounded-xl p-3.5">
                <p className="text-[11px] font-semibold text-[#0f655e]">Approved Earnings</p>
                <p className="font-display text-lg font-extrabold text-[#112f2b] mt-0.5">
                  {formatNaira(kpis?.approvedEarnings)}
                </p>
              </div>
              <div className="bg-[#f3f6f4] rounded-xl p-3.5">
                <p className="text-[11px] font-semibold text-[#46615c]">Paid Earnings</p>
                <p className="font-display text-lg font-extrabold text-[#112f2b] mt-0.5">
                  {formatNaira(kpis?.paidEarnings)}
                </p>
              </div>
            </div>

            {/* Stacked Monthly Bar Chart */}
            <div className="h-[200px] flex items-end justify-between gap-3 sm:gap-6 px-2 pt-4 pb-2 border-b border-[#edf3f0]">
              {series.map((pt) => {
                const paidH = Math.round((pt.paid / maxMonthly) * 150);
                const appH = Math.round((pt.approved / maxMonthly) * 150);
                const pendH = Math.round((pt.pending / maxMonthly) * 150);
                const hasAny = paidH + appH + pendH > 0;
                return (
                  <div key={pt.month} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-8 sm:w-10 flex flex-col justify-end h-[155px] rounded-t-md overflow-hidden"
                      title={`${pt.month}: Paid ${formatNaira(pt.paid)}, Approved ${formatNaira(pt.approved)}, Pending ${formatNaira(pt.pending)}`}
                    >
                      {hasAny ? (
                        <>
                          {pendH > 0 && <div style={{ height: `${Math.max(4, pendH)}px` }} className="bg-[#e8c66b] w-full" />}
                          {appH > 0 && <div style={{ height: `${Math.max(4, appH)}px` }} className="bg-[#7ccfb7] w-full" />}
                          {paidH > 0 && <div style={{ height: `${Math.max(4, paidH)}px` }} className="bg-[#0f766e] w-full" />}
                        </>
                      ) : (
                        <div className="h-1.5 w-full bg-[#e8f0ec] rounded-full" />
                      )}
                    </div>
                    <span className="text-[11px] font-medium text-[#526b65]">{pt.month}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-5 mt-3.5 text-[11px] font-semibold text-[#46615c]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#0f766e]" /> Paid
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#7ccfb7]" /> Approved
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#e8c66b]" /> Pending
              </span>
            </div>
          </div>

          {/* Affiliate Account Information Card */}
          <div className="lg:col-span-4 bg-white border border-[#dfe9e3] rounded-[18px] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-[#eaf5ef] text-[#0f655e] flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <h2 className="font-display text-lg font-bold text-[#112f2b] leading-tight">
                  Affiliate Account Information
                </h2>
              </div>

              <div className="divide-y divide-[#edf3f0] text-xs">
                <div className="py-3 flex items-center justify-between gap-2">
                  <span className="text-[#526b65]">Affiliate ID</span>
                  <span className="font-bold text-[#112f2b]">{affiliate?.affiliateId || '—'}</span>
                </div>
                <div className="py-3 flex items-center justify-between gap-2">
                  <span className="text-[#526b65]">Affiliate Type</span>
                  <span className="font-bold text-[#112f2b]">
                    {affiliate?.affiliateType === 'school' ? 'School Affiliate' : 'Individual Affiliate'}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-2">
                  <span className="text-[#526b65]">Account Approval Status</span>
                  <StatusBadge status={affiliate?.approvalStatus || 'Approved'} />
                </div>
                <div className="py-3 flex items-center justify-between gap-2">
                  <span className="text-[#526b65]">Commission Rate</span>
                  <span className="font-bold text-[#112f2b]">{affiliate?.commissionRate ?? 10}%</span>
                </div>
              </div>
            </div>

            <div className="mt-5 p-3 rounded-xl bg-[#f8f1de] text-[#674f22] text-[11.5px] flex items-center gap-2">
              <Info className="w-4 h-4 shrink-0" />
              <span>
                Active commission rate applied automatically to qualifying referrals.
              </span>
            </div>
          </div>
        </div>

        {/* Recent Referrals Table */}
        <div className="bg-white border border-[#dfe9e3] rounded-[18px] p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="font-display text-xl font-bold text-[#112f2b]">Recent Referrals</h2>
            <Link
              href="/referrals"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0f655e] hover:text-[#092f2d]"
            >
              <span>View All Referrals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#f3f8f5] text-[11px] font-bold text-[#46615c]">
                  <th className="py-2.5 px-3 rounded-l-lg">Name</th>
                  <th className="py-2.5 px-3">Referral Date</th>
                  <th className="py-2.5 px-3">Account Type</th>
                  <th className="py-2.5 px-3">Referral Status</th>
                  <th className="py-2.5 px-3 rounded-r-lg">Commission Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf3f0] text-xs">
                {(data?.recentReferrals || []).length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-[#526b65]">
                      No referrals yet. Share your code <strong className="text-[#0f655e]">{referralCode}</strong> to track your first student or school referral!
                    </td>
                  </tr>
                ) : (
                  (data?.recentReferrals || []).map((ref) => (
                    <tr key={ref._id} className="hover:bg-[#f9fbf9]">
                      <td className="py-3.5 px-3 font-bold text-[#112f2b]">{ref.referredName}</td>
                      <td className="py-3.5 px-3 text-[#46615c]">{formatShortDate(ref.createdAt)}</td>
                      <td className="py-3.5 px-3 text-[#46615c]">{ref.accountType}</td>
                      <td className="py-3.5 px-3">
                        <StatusBadge
                          status={
                            ref.paymentStatus === 'Paid' ? 'Successful' : ref.subscriptionStatus
                          }
                        />
                      </td>
                      <td className="py-3.5 px-3">
                        <StatusBadge status={ref.commissionStatus} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Transactions Table */}
        <div className="bg-white border border-[#dfe9e3] rounded-[18px] p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="font-display text-xl font-bold text-[#112f2b]">Recent Transactions</h2>
            <Link
              href="/withdrawals"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0f655e] hover:text-[#092f2d]"
            >
              <span>View All Transactions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-[#f3f8f5] text-[11px] font-bold text-[#46615c]">
                  <th className="py-2.5 px-3 rounded-l-lg">Referral</th>
                  <th className="py-2.5 px-3">Transaction Date</th>
                  <th className="py-2.5 px-3">Commission Amount</th>
                  <th className="py-2.5 px-3 rounded-r-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf3f0] text-xs">
                {(data?.recentTransactions || []).length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-[#526b65]">
                      No commission transactions yet. Commissions appear here automatically once referred students subscribe.
                    </td>
                  </tr>
                ) : (
                  (data?.recentTransactions || []).map((tx) => (
                    <tr key={tx._id} className="hover:bg-[#f9fbf9]">
                      <td className="py-3.5 px-3 font-bold text-[#112f2b]">{tx.referredName}</td>
                      <td className="py-3.5 px-3 text-[#46615c]">{formatShortDate(tx.createdAt)}</td>
                      <td className="py-3.5 px-3 font-bold text-[#112f2b]">
                        {formatNaira(tx.commissionEarned)}
                      </td>
                      <td className="py-3.5 px-3">
                        <StatusBadge status={tx.status} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AffiliateLayout>
  );
}
