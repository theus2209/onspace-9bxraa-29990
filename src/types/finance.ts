import type { Recurrence } from '@/types/recurrence';

export type TransactionType = 'income' | 'expense';
export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  account: string;
  paid?: boolean;
  recurring?: boolean;
  order?: number;
  updatedAt?: string;
  recurrenceId?: string;
  recurrenceMonth?: string;
  recurrenceEnd?: string;
  recurrenceExcluded?: boolean;
}
export interface FinanceData { transactions: Transaction[]; isDemo: boolean; recurrences?: Recurrence[] }
export interface TransactionDraft extends Omit<Transaction, 'id' | 'updatedAt'> { stopFuture?: boolean }
export interface ChartPoint { day: string; income: number; expense: number }
export interface CategoryTotal { name: string; amount: number; percent: number; color: string }
