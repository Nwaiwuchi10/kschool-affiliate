'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Hash,
  Users,
  Coins,
  Wallet,
  UserCog,
  HelpCircle,
  LogOut,
  Bell,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { useAuth } from '@/context/AuthContext';
import { useResponseModal } from '@/context/ModalContext';

interface AffiliateLayoutProps {
  children: React.ReactNode;
}

const WORKSPACE_LINKS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Referral Code', href: '/referral-code', icon: Hash },
  { label: 'Referrals', href: '/referrals', icon: Users },
  { label: 'Commissions', href: '/commissions', icon: Coins },
  { label: 'Withdrawals', href: '/withdrawals', icon: Wallet },
];

const ACCOUNT_LINKS = [
  { label: 'Profile Settings', href: '/settings', icon: UserCog },
  { label: 'Help & Support', href: '/support', icon: HelpCircle },
];

export const AffiliateLayout: React.FC<AffiliateLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { affiliate, token, isLoading, logout } = useAuth();
  const { showModal } = useResponseModal();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !token) {
      router.replace('/login');
    }
  }, [isLoading, token, router]);

  const handleLogout = () => {
    showModal({
      type: 'warning',
      title: 'Confirm Logout',
      message: 'Are you sure you want to end your KSCHOOLMATE Affiliate portal session?',
      confirmText: 'Logout',
      cancelText: 'Cancel',
      onConfirm: () => logout(),
    });
  };

  const displayName =
    affiliate?.affiliateType === 'school'
      ? affiliate?.schoolName || affiliate?.fullName || 'Affiliate'
      : affiliate?.fullName || 'Affiliate';

  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join('');

  if (isLoading || !token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8faf7]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-9 h-9 border-3 border-[#0f766e] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium text-[#46615c]">Loading Affiliate Workspace…</p>
        </div>
      </div>
    );
  }

  const renderSidebarLinks = (onNavigate?: () => void) => (
    <div className="flex flex-col h-full px-3.5 py-5">
      <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7ea89f] mb-5">
        AFFILIATE WORKSPACE
      </p>

      <div className="mb-6">
        <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5e8a81] mb-2">
          WORKSPACE
        </p>
        <nav className="space-y-1">
          {WORKSPACE_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href === '/withdrawals' && pathname === '/earnings');
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center justify-between px-3 py-2.5 rounded-[10px] text-[13px] font-semibold transition-all ${
                  isActive
                    ? 'bg-[#174843] text-white shadow-xs'
                    : 'text-[#b5d3cb] hover:bg-[#123d39] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#b6f0da]' : 'text-[#89b5ab]'}`} />
                  <span>{item.label}</span>
                </span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#b6f0da]" />}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mb-6">
        <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5e8a81] mb-2">
          ACCOUNT
        </p>
        <nav className="space-y-1">
          {ACCOUNT_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center justify-between px-3 py-2.5 rounded-[10px] text-[13px] font-semibold transition-all ${
                  isActive
                    ? 'bg-[#174843] text-white shadow-xs'
                    : 'text-[#b5d3cb] hover:bg-[#123d39] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#b6f0da]' : 'text-[#89b5ab]'}`} />
                  <span>{item.label}</span>
                </span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#b6f0da]" />}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => {
              onNavigate?.();
              handleLogout();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] text-[13px] font-semibold text-[#b5d3cb] hover:bg-[#3a1f21] hover:text-[#fca5a5] transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-[#89b5ab]" />
            <span>Logout</span>
          </button>
        </nav>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#f8faf7] text-[#112f2b]">
      {/* Top Portal Navigation Bar (matches Figma 65px white bar) */}
      <header className="sticky top-0 z-40 h-16 bg-white border-b border-[#dfe9e3] px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-lg bg-[#eaf5ef] text-[#0f655e] hover:bg-[#d9ece3] transition-colors cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <BrandLogo variant="light" href="/dashboard" />
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-block text-[13px] font-semibold text-[#234640]">
            Welcome, {displayName}
          </span>
          <Link
            href="/settings"
            aria-label="Notifications"
            className="w-9 h-9 rounded-full bg-[#eef6f2] border border-[#dfe9e3] flex items-center justify-center text-[#0f655e] hover:bg-[#dfeee7] transition-colors relative"
          >
            <Bell className="w-4 h-4" />
          </Link>
          <Link
            href="/settings"
            className="inline-flex items-center gap-1.5 group"
            title="Profile Settings"
          >
            <div className="w-9 h-9 rounded-full bg-[#0f766e] text-white font-display font-bold text-xs flex items-center justify-center ring-2 ring-[#eaf5ef]">
              {initials || 'AF'}
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#6b8983] hidden sm:block group-hover:text-[#112f2b]" />
          </Link>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Desktop Dark Forest-Teal Sidebar (#092f2d) */}
        <aside className="hidden lg:block w-[228px] shrink-0 bg-[#092f2d] text-white">
          <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
            {renderSidebarLinks()}
          </div>
        </aside>

        {/* Mobile / Tablet Slide-over Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-72 max-w-[82vw] bg-[#092f2d] text-white h-full flex flex-col shadow-2xl z-10">
              <div className="flex items-center justify-between px-4 py-4 border-b border-[#164943]">
                <BrandLogo variant="dark" href="/dashboard" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg bg-[#164943] text-[#b6f0da] hover:bg-[#1e5c55] cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                {renderSidebarLinks(() => setMobileMenuOpen(false))}
              </div>
            </div>
          </div>
        )}

        {/* Main Workspace Content */}
        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <div className="max-w-[1160px] mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};
