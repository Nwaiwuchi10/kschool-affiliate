'use client';

import React from 'react';

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const norm = (status || '').toLowerCase();

  let styles = 'bg-[#f3f6f4] text-[#46615c]';
  let dot = 'bg-[#6b8983]';

  if (
    norm === 'approved' ||
    norm === 'active subscriber' ||
    norm === 'successful' ||
    norm === 'verified'
  ) {
    styles = 'bg-[#e6f6ef] text-[#0f655e]';
    dot = 'bg-[#0f766e]';
  } else if (norm === 'paid') {
    styles = 'bg-[#eaf5ef] text-[#175d4c]';
    dot = 'bg-[#175d4c]';
  } else if (norm === 'pending' || norm === 'pending payment' || norm === 'in progress') {
    styles = 'bg-[#f8f1de] text-[#674f22]';
    dot = 'bg-[#c59a2d]';
  } else if (norm === 'processing') {
    styles = 'bg-[#e7f1f8] text-[#285374]';
    dot = 'bg-[#285374]';
  } else if (norm === 'reversed' || norm === 'rejected' || norm === 'cancelled' || norm === 'suspended') {
    styles = 'bg-[#fdeceb] text-[#8b3330]';
    dot = 'bg-[#a12c29]';
  } else if (norm === 'registered' || norm === 'not paid' || norm === 'not earned' || norm === 'inactive') {
    styles = 'bg-[#eef3f0] text-[#46615c]';
    dot = 'bg-[#7d9791]';
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap ${styles}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} />
      <span>{status}</span>
    </span>
  );
};
