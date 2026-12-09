export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatCompactCount(count: number): string {
  if (!Number.isFinite(count) || count <= 0) return '0';
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, '')}M+`;
  }
  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(1).replace(/\.0$/, '')}K+`;
  }
  return count.toLocaleString('en-IN');
}

export function formatViewsCount(count: number, lang: 'en' | 'hi' | 'hinglish'): string {
  if (!Number.isFinite(count) || count <= 0) return '0';
  if (lang === 'hi' && count >= 100_000) {
    return `${(count / 100_000).toFixed(1).replace(/\.0$/, '')} लाख+`;
  }
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(2).replace(/0$/, '').replace(/\.$/, '')}M+`;
  }
  return formatCompactCount(count);
}

export function generateReferenceId(prefix: string): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${code}`;
}

export function isValidIndianMobile(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) return false;
  return /^[6-9]\d{9}$/.test(digits.slice(-10));
}
