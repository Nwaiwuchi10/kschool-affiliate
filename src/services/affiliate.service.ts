import { api } from './api';
import { storageService } from './storage.service';
import {
  AffiliateDashboardResponse,
  AffiliateProfile,
  AffiliateReferralItem,
  AffiliateWithdrawalItem,
  AffiliateCommissionItem,
} from '@/types/affiliate.types';

export interface RegisterAffiliatePayload {
  fullName: string;
  email: string;
  phoneNumber: string;
  country: string;
  state: string;
  city: string;
  affiliateType: 'individual' | 'school';
  username: string;
  password: string;
  referralCode?: string;
  schoolName?: string;
  schoolType?: string;
  schoolAddress?: string;
  schoolOfficialEmail?: string;
  schoolWebsite?: string;
  contactPersonName?: string;
  contactPersonPosition?: string;
  numberOfStudents?: string | number;
}

export const affiliateService = {
  async register(payload: RegisterAffiliatePayload): Promise<{ access_token: string; affiliate: AffiliateProfile }> {
    const res = await api.post('/affiliates/register', payload);
    if (res.data?.access_token) {
      storageService.setToken(res.data.access_token);
      storageService.setUser(res.data.affiliate);
    }
    return res.data;
  },

  async login(emailOrUsername: string, password: string): Promise<{ access_token: string; affiliate: AffiliateProfile }> {
    const res = await api.post('/affiliates/login', { emailOrUsername, password });
    if (res.data?.access_token) {
      storageService.setToken(res.data.access_token);
      storageService.setUser(res.data.affiliate);
    }
    return res.data;
  },

  async forgotPassword(email: string): Promise<{ message: string; email: string; devCode?: string }> {
    const res = await api.post('/affiliates/forgot-password', { email });
    return res.data;
  },

  async resetPassword(email: string, code: string, newPassword: string): Promise<{ message: string }> {
    const res = await api.post('/affiliates/reset-password', { email, code, newPassword });
    return res.data;
  },

  async validateCode(code: string): Promise<{ valid: boolean; affiliateName?: string; affiliateType?: string }> {
    const res = await api.get(`/affiliates/validate-code/${encodeURIComponent(code)}`);
    return res.data;
  },

  async getMe(): Promise<AffiliateProfile> {
    const res = await api.get<AffiliateProfile>('/affiliates/me');
    if (res.data) storageService.setUser(res.data);
    return res.data;
  },

  async updateMe(payload: Partial<AffiliateProfile>): Promise<{ message: string; affiliate: AffiliateProfile }> {
    const res = await api.patch('/affiliates/me', payload);
    if (res.data?.affiliate) storageService.setUser(res.data.affiliate);
    return res.data;
  },

  async changePassword(currentPassword: string, newPassword: string): Promise<{ message: string }> {
    const res = await api.post('/affiliates/me/change-password', { currentPassword, newPassword });
    return res.data;
  },

  async initiateBankUpdate(payload: {
    bankName: string;
    accountName: string;
    accountNumber: string;
  }): Promise<{ message: string; verificationCode?: string }> {
    const res = await api.post('/affiliates/me/bank/initiate', payload);
    return res.data;
  },

  async verifyBankUpdate(code: string): Promise<{ message: string; affiliate: AffiliateProfile }> {
    const res = await api.post('/affiliates/me/bank/verify', { code });
    if (res.data?.affiliate) storageService.setUser(res.data.affiliate);
    return res.data;
  },

  async requestDeactivation(): Promise<{ message: string }> {
    const res = await api.post('/affiliates/me/request-deactivation');
    return res.data;
  },

  async requestDeletion(): Promise<{ message: string }> {
    const res = await api.post('/affiliates/me/request-deletion');
    return res.data;
  },

  async getDashboard(): Promise<AffiliateDashboardResponse> {
    const res = await api.get<AffiliateDashboardResponse>('/affiliates/dashboard');
    if (res.data?.affiliate) storageService.setUser(res.data.affiliate);
    return res.data;
  },

  async getReferrals(params?: {
    search?: string;
    status?: string;
    paymentStatus?: string;
    dateRange?: string;
    page?: number;
    limit?: number;
  }): Promise<{
    summary: {
      totalReferrals: number;
      registered: number;
      activeSubscribers: number;
      pendingPayments: number;
      successfulPayments: number;
    };
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    items: AffiliateReferralItem[];
  }> {
    const res = await api.get('/affiliates/referrals', { params });
    return res.data;
  },

  async getReferralDetails(id: string): Promise<AffiliateReferralItem> {
    const res = await api.get<AffiliateReferralItem>(`/affiliates/referrals/${id}`);
    return res.data;
  },

  async getEarnings(params?: {
    status?: string;
    dateRange?: string;
  }): Promise<{
    affiliate: AffiliateProfile;
    kpis: AffiliateDashboardResponse['kpis'];
    monthlySeries: AffiliateDashboardResponse['monthlySeries'];
    withdrawals: AffiliateWithdrawalItem[];
    commissions: AffiliateCommissionItem[];
  }> {
    const res = await api.get('/affiliates/earnings', { params });
    return res.data;
  },

  async requestWithdrawal(payload: {
    amount: number;
    bankName: string;
    accountName: string;
    accountNumber: string;
  }): Promise<{ message: string; withdrawal: AffiliateWithdrawalItem }> {
    const res = await api.post('/affiliates/withdrawals', payload);
    return res.data;
  },
};
