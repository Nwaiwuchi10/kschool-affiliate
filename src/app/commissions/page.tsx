'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { AffiliateLayout } from '@/components/layout/AffiliateLayout';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { affiliateService } from '@/services/affiliate.service';
import { AffiliateCommissionItem, DashboardKPIs } from '@/types/affiliate.types';
import { formatNaira, formatShortDate } from '@/utils/formatters';
import {
  Coins,
  Clock,
  CheckCircle2,
  TrendingUp,
  Search,
  ArrowRight,
  Loader2,
  Percent,
} from 'lucide-react';

export default function CommissionsPage() {
  const [kpis, setKpis] = useState<DashboardKPIs | null>(null);
  const [commissions, setCommissions] = useState<AffiliateCommissionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await affiliateService.getEarnings(
        statusFilter !== 'All' ? { status: statusFilter } : undefined
      );
      setKpis(res.kpis);
      setCommissions(res.commissions || []);
    } catch (error) {
      console.error('Failed to load commissions', error);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredCommissions = commissions.filter((c) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      c.referredName.toLowerCase().includes(q) ||
      c.referralId.toLowerCase().includes(q) ||
      (c.paymentReference || '').toLowerCase().includes(q) ||
      c.status.toLowerCase().includes(q)
    );
  });

  return (
    <AffiliateLayout>
      <div className="max-w-[1200px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-[24px] sm:text-[28px] font-bold text-[#092f2d] tracking-tight">
              Commissions
            </h1>
            <p className="text-[14px] text-[#5e716d] mt-1">
              Track every commission earned from student and school referrals.
            </p>
          </div>
          <Link
            href="/withdrawals"
            className="inline-flex items-center justify-center gap-2 bg-[#0f655e] hover:bg-[#0d5751] text-white text-[13px] font-semibold px-4 py-2.5 rounded-xl transition-colors"
          >
            Withdraw Earnings
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Summary KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#dfe9e3] rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#647b75]">
                Total Earned
              </span>
              <span className="w-9 h-9 rounded-xl bg-[#eaf5ef] text-[#0f766e] flex items-center justify-center">
                <Coins className="w-4 h-4" />
              </span>
            </div>
            <p className="font-heading text-[26px] font-bold text-[#092f2d] mt-3">
              {formatNaira(kpis?.totalEarnings ?? 0)}
            </p>
            <p className="text-[12px] text-[#5e716d] mt-1">All-time gross commission</p>
          </div>

          <div className="bg-white border border-[#dfe9e3] rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#647b75]">
                Available Balance
              </span>
              <span className="w-9 h-9 rounded-xl bg-[#eaf5ef] text-[#0f766e] flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            </div>
            <p className="font-heading text-[26px] font-bold text-[#092f2d] mt-3">
              {formatNaira(kpis?.availableBalance ?? 0)}
            </p>
            <p className="text-[12px] text-[#5e716d] mt-1">Ready for withdrawal</p>
          </div>

          <div className="bg-white border border-[#dfe9e3] rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#647b75]">
                Pending Approval
              </span>
              <span className="w-9 h-9 rounded-xl bg-[#f8f1de] text-[#674f22] flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </span>
            </div>
            <p className="font-heading text-[26px] font-bold text-[#092f2d] mt-3">
              {formatNaira(kpis?.pendingCommissions ?? 0)}
            </p>
            <p className="text-[12px] text-[#5e716d] mt-1">Awaiting verification</p>
          </div>

          <div className="bg-[#092f2d] border border-[#103d38] rounded-2xl p-5 text-white">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#b6f0da]">
                Total Withdrawn
              </span>
              <span className="w-9 h-9 rounded-xl bg-[#103d38] text-[#b6f0da] flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </span>
            </div>
            <p className="font-heading text-[26px] font-bold mt-3">
              {formatNaira(kpis?.totalWithdrawn ?? 0)}
            </p>
            <p className="text-[12px] text-[#b6f0da]/80 mt-1">Paid to bank account</p>
          </div>
        </div>

        {/* Commission Rates Banner */}
        <div className="bg-[#eaf5ef] border border-[#d1e7dc] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#0f766e] flex items-center justify-center shrink-0 border border-[#d1e7dc]">
              <Percent className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading text-[15px] font-bold text-[#092f2d]">
                How your commissions are calculated
              </h2>
              <p className="text-[13px] text-[#455e59] mt-0.5">
                Standard rates are <strong>10%</strong> on qualifying student subscriptions and{' '}
                <strong>15%</strong> on qualifying school plans. Commissions appear automatically once a referred payment is verified.
              </p>
            </div>
          </div>
        </div>

        {/* Filters & Table */}
        <div className="bg-white border border-[#dfe9e3] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-[#eaf0ec] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#7c908b] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by referral name, ID, or reference..."
                className="w-full h-10 pl-10 pr-4 rounded-xl border border-[#dfe9e3] bg-[#f8faf7] text-[13px] text-[#092f2d] placeholder:text-[#7c908b] focus:outline-none focus:border-[#0f766e] focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {['All', 'Approved', 'Pending', 'Paid', 'Reversed'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-2 rounded-xl text-[12px] font-semibold transition-colors ${
                    statusFilter === st
                      ? 'bg-[#092f2d] text-white'
                      : 'bg-[#f3f8f5] text-[#455e59] hover:bg-[#e5f1eb]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center text-[#5e716d]">
              <Loader2 className="w-6 h-6 animate-spin text-[#0f766e]" />
              <p className="text-[13px] mt-2">Loading commissions...</p>
            </div>
          ) : filteredCommissions.length === 0 ? (
            <div className="py-16 px-4 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#f3f8f5] text-[#0f766e] flex items-center justify-center mx-auto mb-3">
                <Coins className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-[16px] font-bold text-[#092f2d]">
                No commissions found
              </h3>
              <p className="text-[13px] text-[#5e716d] mt-1 max-w-sm mx-auto">
                Share your referral code with students and schools. Your earned commissions will show up here as soon as they subscribe.
              </p>
              <Link
                href="/referral-code"
                className="inline-flex items-center gap-2 mt-4 bg-[#0f655e] hover:bg-[#0d5751] text-white text-[13px] font-semibold px-4 py-2.5 rounded-xl transition-colors"
              >
                Share My Referral Code
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#f8faf7] border-b border-[#eaf0ec] text-[11px] font-semibold uppercase tracking-wider text-[#647b75]">
                    <th className="py-3.5 px-5">Date</th>
                    <th className="py-3.5 px-5">Referral ID</th>
                    <th className="py-3.5 px-5">Referred User / School</th>
                    <th className="py-3.5 px-5">Subscription Amount</th>
                    <th className="py-3.5 px-5">Rate</th>
                    <th className="py-3.5 px-5">Commission Earned</th>
                    <th className="py-3.5 px-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eef3f0] text-[13px]">
                  {filteredCommissions.map((item) => (
                    <tr key={item._id} className="hover:bg-[#fafcfb] transition-colors">
                      <td className="py-3.5 px-5 text-[#5e716d] whitespace-nowrap">
                        {formatShortDate(item.createdAt)}
                      </td>
                      <td className="py-3.5 px-5 font-mono text-[12px] text-[#455e59] whitespace-nowrap">
                        {item.referralId}
                      </td>
                      <td className="py-3.5 px-5 font-semibold text-[#092f2d]">
                        {item.referredName}
                      </td>
                      <td className="py-3.5 px-5 text-[#455e59] whitespace-nowrap">
                        {formatNaira(item.transactionAmount)}
                      </td>
                      <td className="py-3.5 px-5 font-medium text-[#0f766e]">
                        {item.commissionRate}%
                      </td>
                      <td className="py-3.5 px-5 font-bold text-[#092f2d] whitespace-nowrap">
                        {formatNaira(item.commissionEarned)}
                      </td>
                      <td className="py-3.5 px-5">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AffiliateLayout>
  );
}
