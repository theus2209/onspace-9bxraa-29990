export type InstallmentValueMode = 'per-installment' | 'total';
export interface InstallmentEstimate { minimum: number; maximum: number; total: number; higherCount: number }

export function estimateInstallments(amount: number, count: number, mode: InstallmentValueMode): InstallmentEstimate | null {
  if (!Number.isFinite(amount) || amount < 0.01 || amount > 999999999 || !Number.isInteger(count) || count < 2 || count > 120) return null;
  const cents = Math.round(amount * 100);
  if (mode === 'total' && cents < count) return null;
  const base = mode === 'total' ? Math.floor(cents / count) : cents;
  const remainder = mode === 'total' ? cents % count : 0;
  return { minimum: base / 100, maximum: (base + (remainder ? 1 : 0)) / 100, higherCount: remainder, total: (mode === 'total' ? cents : cents * count) / 100 };
}
