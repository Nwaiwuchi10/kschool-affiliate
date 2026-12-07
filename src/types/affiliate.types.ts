export type AffiliateType = 'individual' | 'school';

export type AffiliateApprovalStatus = 'Approved' | 'Pending' | 'Suspended' | 'Deactivated';

export interface AffiliateBankDetails {
  bankName: string;
  accountName: string;
  accountNumber: string;
  isVerified: boolean;
}

export interface AffiliateNotificationPrefs {
  newReferrals: boolean;
  successfulPayments: boolean;
  commissionUpdates: boolean;
  withdrawalUpdates: boolean;
  announcements: boolean;
}

export interface AffiliateProfile {
  _id: string;
  id?: string;
  affiliateId: string;
  referralCode: string;
  affiliateType: AffiliateType;
  fullName: string;
  email: string;
  phoneNumber: string;
  username: string;
  country: string;
  state: string;
  city: string;
  avatar?: string;
  schoolName?: string;
  schoolType?: string;
  schoolAddress?: string;
  schoolOfficialEmail?: string;
  schoolWebsite?: string;
  contactPersonName?: string;
  contactPersonPosition?: string;
  numberOfStudents?: number;
  referredByCode?: string;
  approvalStatus: AffiliateApprovalStatus;
  commissionRate: number;
  bankDetails?: AffiliateBankDetails;
  notificationPreferences?: AffiliateNotificationPrefs;
  createdAt?: string;
}

export interface ReferralPaymentEntry {
  date: string;
  amount: number;
  status: string;
  description: string;
  reference?: string;
}

export interface AffiliateReferralItem {
  _id: string;
  referralId: string;
  affiliateCodeUsed: string;
  referredName: string;
  referredEmail?: string;
  accountType: 'Student' | 'School';
  schoolName?: string;
  subscriptionStatus: 'Registered' | 'Pending Payment' | 'Active Subscriber' | 'Inactive' | 'Cancelled';
  paymentStatus: 'Not Paid' | 'Pending' | 'Paid';
  commissionStatus: 'Not Earned' | 'Pending' | 'Approved' | 'Paid' | 'Reversed';
  totalPaymentsAmount: number;
  totalCommissionEarned: number;
  paymentHistory: ReferralPaymentEntry[];
  createdAt: string;
}

export interface AffiliateCommissionItem {
  _id: string;
  referralId: string;
  referredName: string;
  paymentReference?: string;
  transactionAmount: number;
  commissionRate: number;
  commissionEarned: number;
  status: 'Pending' | 'Approved' | 'Paid' | 'Reversed';
  createdAt: string;
}

export interface AffiliateWithdrawalItem {
  _id: string;
  reference: string;
  amount: number;
  bankName: string;
  accountName: string;
  accountNumber: string;
  status: 'Pending' | 'Approved' | 'Processing' | 'Paid' | 'Rejected';
  payoutMethod?: string;
  paymentReference?: string;
  adminNote?: string;
  approvedAt?: string;
  processedAt?: string;
  createdAt: string;
}

export interface DashboardKPIs {
  totalReferrals: number;
  successfulReferrals: number;
  paidCommissionReferrals: number;
  pendingCommissions: number;
  availableBalance: number;
  totalEarnings: number;
  approvedEarnings: number;
  paidEarnings: number;
  reversedCommissions: number;
  totalWithdrawn: number;
  minWithdrawalAmount: number;
}

export interface MonthlyChartPoint {
  month: string;
  paid: number;
  approved: number;
  pending: number;
  total: number;
}

export interface AffiliateDashboardResponse {
  affiliate: AffiliateProfile;
  kpis: DashboardKPIs;
  monthlySeries: MonthlyChartPoint[];
  recentReferrals: AffiliateReferralItem[];
  recentTransactions: AffiliateCommissionItem[];
}
