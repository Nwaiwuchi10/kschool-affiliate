'use client';

import React, { useEffect, useState, useCallback } from 'react';
import {
  Coins,
  Wallet,
  Clock,
  ArrowUpRight,
  Calendar,
  Building2,
  ArrowRight,
  ChevronRight,
  Info,
  X,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { AffiliateLayout } from '@/components/layout/AffiliateLayout';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { affiliateService } from '@/services/affiliate.service';
import {
  AffiliateCommissionItem,
  AffiliateWithdrawalItem,
  DashboardKPIs,
  MonthlyChartPoint,
  AffiliateProfile,
} from '@/types/affiliate.types';
import { formatNaira, formatShortDate, maskAccountNumber } from '@/utils/formatters';
import { useResponseModal } from '@/context/ModalContext';

export default function EarningsWithdrawalsPage() {
  const { showError } = useResponseModal();
  const [affiliate, setAffiliate] = useState<AffiliateProfile | null>(null);
  const [kpis, setKpis] = useState<DashboardKPIs | null>(null);
  const [series, setSeries] = useState<MonthlyChartPoint[]>([]);
  const [withdrawals, setWithdrawals] = useState<AffiliateWithdrawalItem[]>([]);
  const [commissions, setCommissions] = useState<AffiliateCommissionItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [commDateRange, setCommDateRange] = useState('all');
  const [commStatus, setCommStatus] = useState('all');

  // 3-step Withdrawal Modal State (Figma 341:6208 -> 341:6248 -> 341:6281)
  const [withdrawStep, setWithdrawStep] = useState<null | 'form' | 'review' | 'submitted'>(null);
  const [amountInput, setAmountInput] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountName, setAccountName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<AffiliateWithdrawalItem | null>(null);

  // Withdrawal Details Modal (341:6307)
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<AffiliateWithdrawalItem | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await affiliateService.getEarnings({
        status: commStatus !== 'all' ? commStatus : undefined,
        dateRange: commDateRange !== 'all' ? commDateRange : undefined,
      });
      setAffiliate(res.affiliate);
      setKpis(res.kpis);
      setSeries(res.monthlySeries);
      setWithdrawals(res.withdrawals);
      setCommissions(res.commissions);
    } catch (err) {
      console.error('Failed to load earnings:', err);
    } finally {
      setLoading(false);
    }
  }, [commStatus, commDateRange]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openRequestModal = () => {
    setFormError('');
    setAmountInput(kpis && kpis.availableBalance >= 10000 ? String(kpis.availableBalance) : '');
    setBankName(affiliate?.bankDetails?.bankName || '');
    setAccountName(affiliate?.bankDetails?.accountName || affiliate?.fullName || '');
    setAccountNumber(affiliate?.bankDetails?.accountNumber || '');
    setWithdrawStep('form');
  };

  const handleProceedToReview = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const amt = Number(amountInput);
    const min = kpis?.minWithdrawalAmount || 10000;
    const avail = kpis?.availableBalance || 0;

    if (!amt || isNaN(amt) || amt < min) {
      setFormError(`Minimum withdrawal amount is ${formatNaira(min)}.`);
      return;
    }
    if (amt > avail) {
      setFormError(`Amount cannot exceed your available balance (${formatNaira(avail)}).`);
      return;
    }
    if (!bankName.trim() || !accountName.trim() || !accountNumber.trim()) {
      setFormError('Please enter your bank name, account name, and account number.');
      return;
    }
    setWithdrawStep('review');
  };

  const handleSubmitWithdrawal = async () => {
    try {
      setIsSubmitting(true);
      const res = await affiliateService.requestWithdrawal({
        amount: Number(amountInput),
        bankName: bankName.trim(),
        accountName: accountName.trim(),
        accountNumber: accountNumber.trim(),
      });
      setSubmittedReceipt(res.withdrawal);
      setWithdrawStep('submitted');
      loadData();
    } catch (err: any) {
      showError('Withdrawal Error', err?.message || 'Unable to submit withdrawal request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Build SVG smooth line chart points
  const maxVal = Math.max(10000, ...series.map((s) => s.total));
  const chartW = 540;
  const chartH = 150;
  const pts = series.map((s, idx) => {
    const x = series.length > 1 ? 24 + (idx * (chartW - 48)) / (series.length - 1) : chartW / 2;
    const y = chartH - 18 - (s.total / maxVal) * (chartH - 36);
    return { x, y, ...s };
  });
  const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaD =
    pts.length > 0
      ? `${lineD} L ${pts[pts.length - 1].x} ${chartH - 12} L ${pts[0].x} ${chartH - 12} Z`
      : '';

  return (
    <AffiliateLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0f655e] mb-1">
              AFFILIATE PORTAL / PAYOUTS
            </p>
            <h1 className="font-display text-3xl sm:text-[34px] font-extrabold text-[#112f2b] tracking-[-0.025em]">
              Earnings &amp; Withdrawals
            </h1>
            <p className="text-sm text-[#46615c] mt-0.5">
              Track your commissions and manage your affiliate payouts.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-white border border-[#dfe9e3] text-xs font-semibold text-[#234640] w-fit">
            <Calendar className="w-3.5 h-3.5 text-[#0f655e]" />
            <span>
              {series.length >= 2
                ? `${series[0].month}–${series[series.length - 1].month} ${new Date().getFullYear()}`
                : new Date().getFullYear()}
            </span>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white border border-[#dfe9e3] rounded-[16px] p-5">
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#eaf5ef] text-[#0f655e] flex items-center justify-center">
                <Coins className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-[#46615c]">Total Earnings</span>
            </div>
            <p className="font-display text-3xl font-extrabold text-[#112f2b]">
              {loading ? '—' : formatNaira(kpis?.totalEarnings)}
            </p>
            <p className="text-[11px] text-[#6b8983] mt-1">Excludes reversed commissions</p>
          </div>

          <div className="bg-[#ebf7f1] border border-[#cde6da] rounded-[16px] p-5">
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#d6f0e3] text-[#0f655e] flex items-center justify-center">
                <Wallet className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-[#2c5a51]">Available Balance</span>
            </div>
            <p className="font-display text-3xl font-extrabold text-[#112f2b]">
              {loading ? '—' : formatNaira(kpis?.availableBalance)}
            </p>
            <p className="text-[11px] text-[#3a6b60] mt-1">Approved, available to withdraw</p>
          </div>

          <div className="bg-white border border-[#dfe9e3] rounded-[16px] p-5">
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#f8f1de] text-[#8a651a] flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-[#46615c]">Pending Commissions</span>
            </div>
            <p className="font-display text-3xl font-extrabold text-[#112f2b]">
              {loading ? '—' : formatNaira(kpis?.pendingCommissions)}
            </p>
            <p className="text-[11px] text-[#6b8983] mt-1">Awaiting payment verification</p>
          </div>

          <div className="bg-white border border-[#dfe9e3] rounded-[16px] p-5">
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#eaf5ef] text-[#0f655e] flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-[#46615c]">Total Withdrawn</span>
            </div>
            <p className="font-display text-3xl font-extrabold text-[#112f2b]">
              {loading ? '—' : formatNaira(kpis?.totalWithdrawn)}
            </p>
            <p className="text-[11px] text-[#6b8983] mt-1">Completed payouts</p>
          </div>
        </div>

        {/* Earnings Breakdown + Dark Withdraw Funds Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Earnings Breakdown Card */}
          <div className="lg:col-span-8 bg-white border border-[#dfe9e3] rounded-[18px] p-6">
            <div className="mb-4">
              <h2 className="font-display text-xl font-bold text-[#112f2b]">Earnings Breakdown</h2>
              <p className="text-xs text-[#526b65]">Monthly commission performance · NGN</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              <div className="bg-[#ebf6f0] rounded-xl p-3">
                <p className="text-[11px] font-semibold text-[#0f655e]">Approved Commissions</p>
                <p className="font-display text-lg font-extrabold text-[#112f2b] mt-0.5">
                  {formatNaira(kpis?.approvedEarnings)}
                </p>
              </div>
              <div className="bg-[#f8f1de] rounded-xl p-3">
                <p className="text-[11px] font-semibold text-[#674f22]">Pending Commissions</p>
                <p className="font-display text-lg font-extrabold text-[#112f2b] mt-0.5">
                  {formatNaira(kpis?.pendingCommissions)}
                </p>
              </div>
              <div className="bg-[#f3f8f5] rounded-xl p-3">
                <p className="text-[11px] font-semibold text-[#46615c]">Paid Commissions</p>
                <p className="font-display text-lg font-extrabold text-[#112f2b] mt-0.5">
                  {formatNaira(kpis?.paidEarnings)}
                </p>
              </div>
              <div className="bg-[#fdeceb] rounded-xl p-3">
                <p className="text-[11px] font-semibold text-[#8b3330]">Reversed Commissions</p>
                <p className="font-display text-lg font-extrabold text-[#112f2b] mt-0.5">
                  {formatNaira(kpis?.reversedCommissions)}
                </p>
              </div>
            </div>

            {/* Area Line Chart */}
            <div className="w-full overflow-x-auto">
              <svg viewBox={`0 0 ${chartW} ${chartH + 22}`} className="w-full h-44 min-w-[360px]">
                <defs>
                  <linearGradient id="earnArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0f766e" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#0f766e" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                {[0.25, 0.5, 0.75, 1].map((r) => (
                  <line
                    key={r}
                    x1="16"
                    x2={chartW - 16}
                    y1={chartH - 18 - r * (chartH - 36)}
                    y2={chartH - 18 - r * (chartH - 36)}
                    stroke="#edf3f0"
                    strokeWidth="1"
                  />
                ))}
                {areaD && <path d={areaD} fill="url(#earnArea)" />}
                {lineD && (
                  <path d={lineD} fill="none" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />
                )}
                {pts.map((p) => (
                  <g key={p.month}>
                    <circle cx={p.x} cy={p.y} r="4.5" fill="#ffffff" stroke="#0f766e" strokeWidth="2.5" />
                    <text
                      x={p.x}
                      y={chartH + 10}
                      textAnchor="middle"
                      fill="#526b65"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {p.month}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
            <p className="text-[11px] text-[#526b65] mt-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#0f766e]" />
              <span>Monthly commissions, excluding reversals</span>
            </p>
          </div>

          {/* Dark Teal Withdraw Funds Card */}
          <div className="lg:col-span-4 bg-[#092f2d] text-white rounded-[18px] p-6 flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9ad9c5] mb-1">
                AFFILIATE PAYOUTS
              </p>
              <h2 className="font-display text-2xl font-extrabold mb-4">Withdraw funds</h2>

              <div className="bg-[#124540] border border-[#24665e] rounded-[12px] p-4 mb-3">
                <p className="text-[11px] text-[#b8d8d1]">Available Balance</p>
                <p className="font-display text-3xl font-extrabold text-white mt-0.5">
                  {formatNaira(kpis?.availableBalance)}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-[#b8d8d1] py-2 border-b border-[#194c47]">
                <span>Minimum withdrawal amount</span>
                <span className="font-bold text-[#f5d588]">
                  {formatNaira(kpis?.minWithdrawalAmount || 10000)}
                </span>
              </div>
            </div>

            <div className="pt-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#124540] text-[#b6f0da] flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#9ad9c5]">
                    PAYOUT ACCOUNT
                  </p>
                  <p className="text-xs font-semibold text-white truncate">
                    {affiliate?.bankDetails?.bankName
                      ? `${affiliate.bankDetails.bankName} · ${maskAccountNumber(affiliate.bankDetails.accountNumber)}`
                      : 'Add bank details when withdrawing'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={openRequestModal}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[10px] bg-[#b6f0da] hover:bg-[#9ee7cb] text-[#092f2d] text-xs font-bold transition-colors cursor-pointer"
              >
                <span>Request Withdrawal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Withdrawal History Table */}
        <div className="bg-white border border-[#dfe9e3] rounded-[18px] p-6">
          <div className="mb-4">
            <h2 className="font-display text-xl font-bold text-[#112f2b]">Withdrawal History</h2>
            <p className="text-xs text-[#526b65]">Track payout requests and their current status.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[660px]">
              <thead>
                <tr className="bg-[#f3f8f5] text-[11px] font-bold text-[#46615c]">
                  <th className="py-2.5 px-3 rounded-l-lg">Withdrawal Reference</th>
                  <th className="py-2.5 px-3">Request Date</th>
                  <th className="py-2.5 px-3">Amount</th>
                  <th className="py-2.5 px-3">Bank Account</th>
                  <th className="py-2.5 px-3">Withdrawal Status</th>
                  <th className="py-2.5 px-3 rounded-r-lg text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf3f0] text-xs">
                {withdrawals.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-[#526b65]">
                      No withdrawal requests submitted yet.
                    </td>
                  </tr>
                ) : (
                  withdrawals.map((w) => (
                    <tr key={w._id} className="hover:bg-[#f9fbf9]">
                      <td className="py-3.5 px-3 font-bold text-[#112f2b]">{w.reference}</td>
                      <td className="py-3.5 px-3 text-[#46615c]">{formatShortDate(w.createdAt)}</td>
                      <td className="py-3.5 px-3 font-bold text-[#112f2b]">{formatNaira(w.amount)}</td>
                      <td className="py-3.5 px-3 text-[#46615c]">
                        {w.bankName} · {maskAccountNumber(w.accountNumber)}
                      </td>
                      <td className="py-3.5 px-3">
                        <StatusBadge status={w.status} />
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedWithdrawal(w)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#eaf5ef] hover:bg-[#d8eee3] text-[#0f655e] text-[11px] font-bold cursor-pointer"
                        >
                          <span>View Details</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Commission History Table */}
        <div className="bg-white border border-[#dfe9e3] rounded-[18px] p-6">
          <div className="mb-4">
            <h2 className="font-display text-xl font-bold text-[#112f2b]">Commission History</h2>
            <p className="text-xs text-[#526b65]">Review commission activity linked to your referrals.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div>
              <label className="block text-[10.5px] font-semibold text-[#526b65] mb-1">Date range</label>
              <select
                value={commDateRange}
                onChange={(e) => setCommDateRange(e.target.value)}
                className="px-3 py-2 rounded-[9px] bg-white border border-[#c8dad2] text-xs font-medium text-[#112f2b] outline-none focus:border-[#0f766e]"
              >
                <option value="all">All time</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="180">Last 6 months</option>
              </select>
            </div>
            <div>
              <label className="block text-[10.5px] font-semibold text-[#526b65] mb-1">
                Commission status
              </label>
              <select
                value={commStatus}
                onChange={(e) => setCommStatus(e.target.value)}
                className="px-3 py-2 rounded-[9px] bg-white border border-[#c8dad2] text-xs font-medium text-[#112f2b] outline-none focus:border-[#0f766e]"
              >
                <option value="all">All statuses</option>
                <option value="Approved">Approved</option>
                <option value="Pending">Pending</option>
                <option value="Paid">Paid</option>
                <option value="Reversed">Reversed</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[660px]">
              <thead>
                <tr className="bg-[#f3f8f5] text-[11px] font-bold text-[#46615c]">
                  <th className="py-2.5 px-3 rounded-l-lg">Referral ID</th>
                  <th className="py-2.5 px-3">Commission Date</th>
                  <th className="py-2.5 px-3">Transaction Amount</th>
                  <th className="py-2.5 px-3">Commission Rate</th>
                  <th className="py-2.5 px-3">Commission Earned</th>
                  <th className="py-2.5 px-3 rounded-r-lg">Commission Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf3f0] text-xs">
                {commissions.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-[#526b65]">
                      No commissions recorded for the selected filters yet.
                    </td>
                  </tr>
                ) : (
                  commissions.map((c) => (
                    <tr key={c._id} className="hover:bg-[#f9fbf9]">
                      <td className="py-3.5 px-3 font-bold text-[#112f2b]">{c.referralId}</td>
                      <td className="py-3.5 px-3 text-[#46615c]">{formatShortDate(c.createdAt)}</td>
                      <td className="py-3.5 px-3 text-[#46615c]">{formatNaira(c.transactionAmount)}</td>
                      <td className="py-3.5 px-3 text-[#46615c]">{c.commissionRate}%</td>
                      <td
                        className={`py-3.5 px-3 font-bold ${
                          c.status === 'Reversed' ? 'text-[#a12c29]' : 'text-[#112f2b]'
                        }`}
                      >
                        {c.status === 'Reversed'
                          ? `-${formatNaira(c.commissionEarned)}`
                          : formatNaira(c.commissionEarned)}
                      </td>
                      <td className="py-3.5 px-3">
                        <StatusBadge status={c.status} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Important Information Amber Card */}
        <div className="bg-[#f8f1de] border border-[#ebdcb8] rounded-[16px] p-5 space-y-2 text-[#674f22]">
          <div className="flex items-center gap-2 font-display text-base font-bold text-[#112f2b]">
            <Info className="w-4 h-4 text-[#8a651a]" />
            <span>Important information</span>
          </div>
          <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed">
            <li>Commissions are earned from eligible successful payments.</li>
            <li>Pending commissions become available after the required verification period.</li>
            <li>Refunds or cancelled payments may result in commission reversal.</li>
            <li>Withdrawal requests are subject to administrator review and approval.</li>
            <li>Affiliates will be notified when withdrawal requests are processed.</li>
          </ul>
        </div>
      </div>

      {/* Withdrawal Multi-Step Modal (Step 1 Form -> Step 2 Review -> Step 3 Receipt) */}
      {withdrawStep && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white border border-[#dfe9e3] rounded-[18px] max-w-[390px] w-full p-5 space-y-4 shadow-2xl">
            {withdrawStep === 'form' && (
              <form onSubmit={handleProceedToReview} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0f655e]">
                      STEP 1 OF 2
                    </p>
                    <h3 className="font-display text-2xl font-extrabold text-[#112f2b]">
                      Request withdrawal
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setWithdrawStep(null)}
                    className="p-2 rounded-lg bg-[#edf6f0] text-[#0f655e] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-[#eaf5ef] rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <p className="text-[#46615c]">Available balance</p>
                    <p className="font-display text-base font-extrabold text-[#112f2b]">
                      {formatNaira(kpis?.availableBalance)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#46615c]">Minimum</p>
                    <p className="font-bold text-[#0f655e]">
                      {formatNaira(kpis?.minWithdrawalAmount || 10000)}
                    </p>
                  </div>
                </div>

                {formError && (
                  <div className="p-2.5 rounded-lg bg-[#fff8f7] border border-[#bc504b] text-[#a12c29] text-xs font-semibold">
                    {formError}
                  </div>
                )}

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-[#315b52] mb-1">Withdrawal Amount (₦)</label>
                    <input
                      type="number"
                      min={10000}
                      placeholder="e.g. 20000"
                      value={amountInput}
                      onChange={(e) => setAmountInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5] outline-none focus:border-[#0f766e]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#315b52] mb-1">Bank Name</label>
                    <input
                      type="text"
                      placeholder="e.g. GTBank / Access Bank"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5] outline-none focus:border-[#0f766e]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#315b52] mb-1">Account Name</label>
                    <input
                      type="text"
                      placeholder="Account holder name"
                      value={accountName}
                      onChange={(e) => setAccountName(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5] outline-none focus:border-[#0f766e]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#315b52] mb-1">Account Number</label>
                    <input
                      type="text"
                      placeholder="10-digit account number"
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#b9cdc5] outline-none focus:border-[#0f766e]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#0f766e] hover:bg-[#0f655e] text-white text-xs font-bold cursor-pointer"
                >
                  Confirm Withdrawal
                </button>
              </form>
            )}

            {withdrawStep === 'review' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0f655e]">
                      STEP 2 OF 2
                    </p>
                    <h3 className="font-display text-2xl font-extrabold text-[#112f2b]">
                      Review withdrawal
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setWithdrawStep(null)}
                    className="p-2 rounded-lg bg-[#edf6f0] text-[#0f655e] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-[#46615c]">
                  Check the withdrawal amount and destination before submitting your request.
                </p>

                <div className="bg-[#103d38] text-white rounded-xl p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#b6f0da]">
                    WITHDRAWAL AMOUNT
                  </p>
                  <p className="font-display text-3xl font-extrabold mt-0.5">
                    {formatNaira(Number(amountInput))}
                  </p>
                </div>

                <div className="divide-y divide-[#e4ece7] text-xs">
                  <div className="py-2 flex justify-between">
                    <span className="text-[#46615c]">Bank Name</span>
                    <span className="font-bold text-[#112f2b]">{bankName}</span>
                  </div>
                  <div className="py-2 flex justify-between">
                    <span className="text-[#46615c]">Account Name</span>
                    <span className="font-bold text-[#112f2b]">{accountName}</span>
                  </div>
                  <div className="py-2 flex justify-between">
                    <span className="text-[#46615c]">Account Number</span>
                    <span className="font-bold text-[#112f2b]">{maskAccountNumber(accountNumber)}</span>
                  </div>
                </div>

                <div className="bg-[#f8f1dd] rounded-lg px-3 py-2.5 flex items-center gap-2 text-xs text-[#674f22]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>
                    Payouts are processed manually: a KSCHOOLMATE administrator reviews, approves, and sends the bank transfer directly to your account.
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setWithdrawStep('form')}
                    className="flex-1 py-2.5 rounded-lg bg-[#eaf5ef] text-[#0f655e] text-xs font-bold cursor-pointer"
                  >
                    Edit details
                  </button>
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={handleSubmitWithdrawal}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#0f766e] hover:bg-[#0f655e] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
                  >
                    <span>{isSubmitting ? 'Submitting…' : 'Submit request'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {withdrawStep === 'submitted' && submittedReceipt && (
              <div className="space-y-4 text-center py-2">
                <div className="w-12 h-12 rounded-2xl bg-[#eaf5ef] text-[#0f766e] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#112f2b]">
                    Request Submitted
                  </h3>
                  <p className="text-xs text-[#46615c] mt-1">
                    Your withdrawal request has been received. A KSCHOOLMATE administrator will review, approve, and transfer the funds manually to your bank account.
                  </p>
                </div>
                <div className="bg-[#f3f8f5] rounded-xl p-3.5 text-xs space-y-1.5 text-left">
                  <div className="flex justify-between">
                    <span className="text-[#46615c]">Reference</span>
                    <span className="font-bold text-[#112f2b]">{submittedReceipt.reference}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#46615c]">Amount</span>
                    <span className="font-bold text-[#0f655e]">{formatNaira(submittedReceipt.amount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#46615c]">Status</span>
                    <StatusBadge status={submittedReceipt.status} />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setWithdrawStep(null)}
                  className="w-full py-2.5 rounded-lg bg-[#0f766e] text-white text-xs font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Withdrawal Details Modal (341:6307) */}
      {selectedWithdrawal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white border border-[#dfe9e3] rounded-[18px] max-w-[380px] w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0f655e]">
                  PAYOUT RECORD
                </p>
                <h3 className="font-display text-xl font-extrabold text-[#112f2b]">
                  Withdrawal Details
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedWithdrawal(null)}
                className="p-2 rounded-lg bg-[#edf6f0] text-[#0f655e] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="divide-y divide-[#e4ece7] text-xs">
              <div className="py-2 flex justify-between">
                <span className="text-[#46615c]">Reference</span>
                <span className="font-bold text-[#112f2b]">{selectedWithdrawal.reference}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#46615c]">Amount</span>
                <span className="font-bold text-[#0f655e]">{formatNaira(selectedWithdrawal.amount)}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#46615c]">Request Date</span>
                <span className="font-bold text-[#112f2b]">{formatShortDate(selectedWithdrawal.createdAt)}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#46615c]">Bank Name</span>
                <span className="font-bold text-[#112f2b]">{selectedWithdrawal.bankName}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#46615c]">Account Name</span>
                <span className="font-bold text-[#112f2b]">{selectedWithdrawal.accountName}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#46615c]">Account Number</span>
                <span className="font-bold text-[#112f2b]">
                  {maskAccountNumber(selectedWithdrawal.accountNumber)}
                </span>
              </div>
              <div className="py-2 flex justify-between items-center">
                <span className="text-[#46615c]">Status</span>
                <StatusBadge status={selectedWithdrawal.status} />
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#46615c]">Payout Method</span>
                <span className="font-bold text-[#112f2b]">
                  {selectedWithdrawal.payoutMethod || 'Manual Bank Transfer'}
                </span>
              </div>
              {selectedWithdrawal.paymentReference && (
                <div className="py-2 flex justify-between">
                  <span className="text-[#46615c]">Transfer Reference</span>
                  <span className="font-mono font-bold text-[#0f655e]">
                    {selectedWithdrawal.paymentReference}
                  </span>
                </div>
              )}
              {selectedWithdrawal.adminNote && (
                <div className="py-2">
                  <p className="text-[#46615c] mb-0.5">Administrator Note</p>
                  <p className="font-semibold text-[#112f2b]">{selectedWithdrawal.adminNote}</p>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSelectedWithdrawal(null)}
              className="w-full py-2.5 rounded-lg bg-[#eaf5ef] text-[#0f655e] text-xs font-bold cursor-pointer"
            >
              Close details
            </button>
          </div>
        </div>
      )}
    </AffiliateLayout>
  );
}
