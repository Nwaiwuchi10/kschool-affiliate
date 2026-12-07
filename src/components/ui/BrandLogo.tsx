'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  href?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light', href = '/' }) => {
  const isDark = variant === 'dark';

  return (
    <Link href={href} className="inline-flex items-center gap-2.5 group shrink-0">
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
          isDark ? 'bg-[#15524c] border border-[#2a6f66]' : 'bg-[#0f766e]'
        }`}
      >
        <GraduationCap className="w-5 h-5 text-white" />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[15px] font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-[#112f2b]'
          }`}
        >
          KSCHOOLMATE
        </span>
        <span
          className={`text-[9px] font-semibold uppercase tracking-[0.14em] mt-0.5 ${
            isDark ? 'text-[#9ad9c5]' : 'text-[#0f655e]'
          }`}
        >
          AFFILIATE PROGRAMME
        </span>
      </div>
    </Link>
  );
};
