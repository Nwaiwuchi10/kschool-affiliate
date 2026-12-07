export function formatNaira(amount: number | undefined | null): string {
  const num = Number(amount || 0);
  const abs = Math.abs(num).toLocaleString('en-NG');
  return num < 0 ? `-₦${abs}` : `₦${abs}`;
}

export function formatShortDate(dateStr?: string | Date): string {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function maskAccountNumber(num?: string): string {
  if (!num) return 'Not set';
  const clean = num.replace(/\s+/g, '');
  if (clean.length <= 4) return clean;
  return `•••• ••${clean.slice(-4)}`;
}
