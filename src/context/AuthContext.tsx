'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AffiliateProfile } from '@/types/affiliate.types';
import { storageService } from '@/services/storage.service';
import { affiliateService, RegisterAffiliatePayload } from '@/services/affiliate.service';

interface AuthContextType {
  affiliate: AffiliateProfile | null;
  token: string | null;
  isLoading: boolean;
  login: (emailOrUsername: string, password: string) => Promise<AffiliateProfile>;
  register: (payload: RegisterAffiliatePayload) => Promise<AffiliateProfile>;
  refreshProfile: () => Promise<AffiliateProfile | null>;
  setAffiliate: (profile: AffiliateProfile | null) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const [affiliate, setAffiliateState] = useState<AffiliateProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const setAffiliate = useCallback((profile: AffiliateProfile | null) => {
    setAffiliateState(profile);
    if (profile) storageService.setUser(profile);
  }, []);

  const refreshProfile = useCallback(async () => {
    const storedToken = storageService.getToken();
    if (!storedToken) return null;
    try {
      const fresh = await affiliateService.getMe();
      setAffiliateState(fresh);
      return fresh;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    const storedToken = storageService.getToken();
    const storedUser = storageService.getUser();
    if (storedToken) {
      setToken(storedToken);
      if (storedUser) setAffiliateState(storedUser);
      affiliateService
        .getMe()
        .then((fresh) => setAffiliateState(fresh))
        .catch(() => {})
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = async (emailOrUsername: string, password: string) => {
    const res = await affiliateService.login(emailOrUsername, password);
    setToken(res.access_token);
    setAffiliateState(res.affiliate);
    return res.affiliate;
  };

  const register = async (payload: RegisterAffiliatePayload) => {
    const res = await affiliateService.register(payload);
    setToken(res.access_token);
    setAffiliateState(res.affiliate);
    return res.affiliate;
  };

  const logout = () => {
    storageService.clearAuth();
    setToken(null);
    setAffiliateState(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider
      value={{ affiliate, token, isLoading, login, register, refreshProfile, setAffiliate, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
