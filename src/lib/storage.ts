import { STORAGE_KEY, DEMO_TRANSACTIONS } from '@/constants/finance';
import { storedFinanceSchema } from '@/lib/validations';
import type { FinanceData } from '@/types/finance';

export const initialFinance: FinanceData = { transactions: DEMO_TRANSACTIONS, isDemo: true };
export const loadFinance = (): Promise<FinanceData> => Promise.resolve().then(() => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return initialFinance;
  return storedFinanceSchema.parse(JSON.parse(raw)) as FinanceData;
});
export const saveFinance = (data: FinanceData) => Promise.resolve().then(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(data)));
