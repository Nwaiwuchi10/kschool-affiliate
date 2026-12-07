'use client';

import React, { useEffect, useState, useCallback } from 'react';
import {
  Users,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Copy,
  Check,
  Search,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  X,
} from 'lucide-react';
import { AffiliateLayout } from '@/components/layout/AffiliateLayout';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { affiliateService } from '@/services/affiliate.service';
import { AffiliateReferralItem } from '@/types/affiliate.types';
import { formatNaira, formatShortDate } from '@/utils/formatters';
import { useAuth } from '@/context/AuthContext';

export default function AffiliateReferralsPage() {
  const { affiliate } = useAuth();
  const [search, setSearch] = useState('');
  const [dateRange, setDateRange] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [page, setPage] = useState(1);

  const [summary, setSummary] = useState({
    totalReferrals: 0,
    registered: 0,
    activeSubscribers: 0,
    pendingPayments: 0,
    successfulPayments: 0,
  });
  const [items, setItems] = useState<AffiliateReferralItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const [selectedReferral, setSelectedReferral] = useState<AffiliateReferralItem | null>(null);

  const fetchReferrals = useCallback(async () => {
    try {
      setLoading(true);
      const res = await affiliateService.getReferrals({
        search: search || undefined,
        dateRange: dateRange !== 'all' ? dateRange : undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined,
        paymentStatus: paymentFilter !== 'all' ? paymentFilter : undefined,
        page,
        limit: 8,
      });
      setSummary(res.summary);
      setItems(res.items);
      setTotal(res.total);
      setTotalPages(res.totalPages);
    } catch (err) {
      console.error('Failed to load referrals:', err);
    } finally {
      setLoading(false);
    }
  }, [search, dateRange, statusFilter, paymentFilter, page]);

  useEffect(() => {
    fetchReferrals();
  }, [fetchReferrals]);

  const referralCode = affiliate?.referralCode || '-----';

  const handleCopy = () => {
    if (!referralCode || referralCode === '-----') return;
    navigator.clipboard?.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearFilters = () => {
    setSearch('');
    setDateRange('all');
    setStatusFilter('all');
    setPaymentFilter('all');
    setPage(1);
  };

  return (
    <AffiliateLayout>
      <div className="space-y-6">
        {/* Header + Referral Code Quick Pill */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0f655e] mb-1">
              AFFILIATE PORTAL / REFERRALS
            </p>
            <h1 className="font-display text-3xl sm:text-[34px] font-extrabold text-[#112f2b] tracking-[-0.025em]">
              My Referrals
            </h1>
            <p className="text-sm text-[#46615c] mt-0.5">
              Track registrations made using your referral code.
            </p>
          </div>

          <div className="bg-[#092f2d] text-white rounded-[14px] px-4 py-3 flex items-center gap-4 w-fit">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#9ad9c5]">
                YOUR REFERRAL CODE
              </p>
              <p className="font-display text-xl font-extrabold tracking-[0.08em]">
                {referralCode}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] bg-[#b6f0da] hover:bg-[#9ee7cb] text-[#092f2d] text-xs font-bold cursor-pointer transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>
        </div>

        {/* 5 Summary Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3.5">
          {[
            { label: 'Total Referrals', value: summary.totalReferrals, icon: Users, bg: 'bg-white', iconBg: 'bg-[#eaf5ef] text-[#0f655e]' },
            { label: 'Registered', value: summary.registered, icon: Calendar, bg: 'bg-white', iconBg: 'bg-[#eaf5ef] text-[#0f655e]' },
            { label: 'Active Subscribers', value: summary.activeSubscribers, icon: CheckCircle2, bg: 'bg-white', iconBg: 'bg-[#eaf5ef] text-[#0f655e]' },
            { label: 'Pending Payments', value: summary.pendingPayments, icon: Clock, bg: 'bg-white', iconBg: 'bg-[#f8f1de] text-[#8a651a]' },
            { label: 'Successful Payments', value: summary.successfulPayments, icon: CreditCard, bg: 'bg-[#ebf7f1] border-[#cde6da]', iconBg: 'bg-[#d6f0e3] text-[#0f655e]' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`border border-[#dfe9e3] rounded-[15px] p-4 ${stat.bg}`}
              >
                <div className="flex items-center gap-2 mb-2.5">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${stat.iconBg}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[11.5px] font-semibold text-[#46615c]">{stat.label}</span>
                </div>
                <p className="font-display text-2xl sm:text-[28px] font-extrabold text-[#112f2b]">
                  {loading ? '—' : stat.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Referral Directory Card */}
        <div className="bg-white border border-[#dfe9e3] rounded-[18px] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="font-display text-xl font-bold text-[#112f2b]">Referral directory</h2>
            <span className="px-3 py-1 rounded-full bg-[#eaf5ef] text-[#0f655e] text-xs font-bold">
              {total} records
            </span>
          </div>

          {/* Search & Filters Bar */}
          <div className="bg-[#f6faf7] border border-[#e4ece7] rounded-[14px] p-3.5 mb-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-5">
              <label className="block text-[11px] font-semibold text-[#46615c] mb-1">Search</label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#6b8983] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by student name or referral ID"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="w-full pl-9 pr-3 py-2 rounded-[9px] bg-white border border-[#c8dad2] text-xs text-[#112f2b] outline-none focus:border-[#0f766e]"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold text-[#46615c] mb-1">
                Registration date
              </label>
              <select
                value={dateRange}
                onChange={(e) => {
                  setDateRange(e.target.value);
                  setPage(1);
                }}
                className="w-full px-2.5 py-2 rounded-[9px] bg-white border border-[#c8dad2] text-xs text-[#112f2b] outline-none focus:border-[#0f766e]"
              >
                <option value="all">Any date</option>
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold text-[#46615c] mb-1">
                Referral status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full px-2.5 py-2 rounded-[9px] bg-white border border-[#c8dad2] text-xs text-[#112f2b] outline-none focus:border-[#0f766e]"
              >
                <option value="all">All statuses</option>
                <option value="Active Subscriber">Active Subscriber</option>
                <option value="Registered">Registered</option>
                <option value="Pending Payment">Pending Payment</option>
                <option value="Inactive">Inactive</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold text-[#46615c] mb-1">
                Payment status
              </label>
              <select
                value={paymentFilter}
                onChange={(e) => {
                  setPaymentFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full px-2.5 py-2 rounded-[9px] bg-white border border-[#c8dad2] text-xs text-[#112f2b] outline-none focus:border-[#0f766e]"
              >
                <option value="all">All payments</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Not Paid">Not Paid</option>
              </select>
            </div>

            <div className="md:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0f655e] hover:text-[#092f2d] py-2 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          {/* Empty State (341:4972) */}
          {!loading && items.length === 0 ? (
            <div className="py-12 px-4 text-center rounded-[14px] bg-[#f8faf7] border border-dashed border-[#c8dad2]">
              <div className="w-12 h-12 rounded-2xl bg-[#eaf5ef] text-[#0f655e] flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#112f2b] mb-1">
                No referrals found
              </h3>
              <p className="text-xs text-[#526b65] max-w-md mx-auto mb-4">
                When students or schools register with your referral code ({referralCode}), they will appear right here with live subscription and commission statuses.
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[9px] bg-[#0f766e] text-white text-xs font-bold cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Referral Code ({referralCode})</span>
              </button>
            </div>
          ) : (
            <>
              {/* Desktop / Tablet Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[820px]">
                  <thead>
                    <tr className="bg-[#f3f8f5] text-[11px] font-bold text-[#46615c]">
                      <th className="py-2.5 px-3 rounded-l-lg">Student Name</th>
                      <th className="py-2.5 px-3">Referral ID</th>
                      <th className="py-2.5 px-3">Registration Date</th>
                      <th className="py-2.5 px-3">School Name</th>
                      <th className="py-2.5 px-3">Subscription Status</th>
                      <th className="py-2.5 px-3">Payment Status</th>
                      <th className="py-2.5 px-3">Commission Status</th>
                      <th className="py-2.5 px-3 rounded-r-lg text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#edf3f0] text-xs">
                    {items.map((item) => (
                      <tr key={item._id} className="hover:bg-[#f9fbf9]">
                        <td className="py-3.5 px-3 font-bold text-[#112f2b]">{item.referredName}</td>
                        <td className="py-3.5 px-3 text-[#46615c] font-semibold">{item.referralId}</td>
                        <td className="py-3.5 px-3 text-[#46615c]">{formatShortDate(item.createdAt)}</td>
                        <td className="py-3.5 px-3 text-[#46615c]">{item.schoolName || '—'}</td>
                        <td className="py-3.5 px-3">
                          <StatusBadge status={item.subscriptionStatus} />
                        </td>
                        <td className="py-3.5 px-3">
                          <StatusBadge status={item.paymentStatus} />
                        </td>
                        <td className="py-3.5 px-3">
                          <StatusBadge status={item.commissionStatus} />
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedReferral(item)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#eaf5ef] hover:bg-[#d8eee3] text-[#0f655e] text-[11px] font-bold cursor-pointer transition-colors"
                          >
                            <span>View Details</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 mt-2 border-t border-[#edf3f0] text-xs text-[#526b65]">
                <span>
                  Showing {items.length} of {total} referrals
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="w-8 h-8 rounded-lg border border-[#dfe9e3] flex items-center justify-center disabled:opacity-40 hover:bg-[#f3f8f5] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-3 py-1.5 rounded-lg bg-[#0f766e] text-white font-bold">
                    {page}
                  </span>
                  <span className="text-[#6b8983] px-1">of {totalPages}</span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="w-8 h-8 rounded-lg border border-[#dfe9e3] flex items-center justify-center disabled:opacity-40 hover:bg-[#f3f8f5] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Referral Details Modal (Exact Figma node 341:4939) */}
      {selectedReferral && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white border border-[#dfe9e3] rounded-[18px] max-w-[380px] w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0f655e]">
                  REFERRAL RECORD
                </p>
                <h3 className="font-display text-2xl font-extrabold text-[#112f2b]">
                  Referral Details
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReferral(null)}
                className="p-2.5 rounded-lg bg-[#eaf5ef] text-[#0f655e] hover:bg-[#d8eee3] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#103d38] text-white rounded-[12px] p-4">
              <p className="font-display text-xl font-bold">{selectedReferral.referredName}</p>
              <p className="text-xs font-semibold text-[#b6f0da] tracking-wider mt-0.5">
                {selectedReferral.referralId}
              </p>
            </div>

            <div className="divide-y divide-[#e4ece7] text-xs">
              <div className="py-2 flex justify-between">
                <span className="text-[#46615c]">Registration Date</span>
                <span className="font-bold text-[#112f2b]">
                  {formatShortDate(selectedReferral.createdAt)}
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#46615c]">Affiliate Code Used</span>
                <span className="font-bold text-[#0f655e]">{selectedReferral.affiliateCodeUsed}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#46615c]">School Name</span>
                <span className="font-bold text-[#112f2b]">{selectedReferral.schoolName || '—'}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#46615c]">Current Subscription Status</span>
                <span className="font-bold text-[#0f655e]">{selectedReferral.subscriptionStatus}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-display text-sm font-bold text-[#112f2b]">
                Eligible Payment History
              </h4>
              {selectedReferral.paymentHistory && selectedReferral.paymentHistory.length > 0 ? (
                <div className="space-y-2 max-h-36 overflow-y-auto">
                  {selectedReferral.paymentHistory.map((p, idx) => (
                    <div key={idx} className="bg-[#f3f8f5] rounded-lg px-3 py-2 text-xs">
                      <p className="font-bold text-[#234640]">
                        {formatShortDate(p.date)} · {formatNaira(p.amount)}
                      </p>
                      <p className="text-[11px] text-[#46615c]">
                        {p.status} · {p.description || 'Subscription payment'}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-[#f3f8f5] rounded-lg px-3 py-2.5 text-xs text-[#526b65]">
                  No qualifying subscription payments recorded yet.
                </div>
              )}
            </div>

            <div className="bg-[#f8f1de] rounded-xl px-3.5 py-3 flex items-center justify-between">
              <span className="text-xs font-bold text-[#674f22]">Commission Earned</span>
              <span className="font-display text-lg font-extrabold text-[#112f2b]">
                {formatNaira(selectedReferral.totalCommissionEarned)}
              </span>
            </div>
          </div>
        </div>
      )}
    </AffiliateLayout>
  );
}
