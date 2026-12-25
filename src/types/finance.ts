import type { Recurrence } from '@/types/recurrence';
import type { CategoryDraft } from '@/types/category';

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
  createdAt?: string;
  recurrenceCreatedAt?: string;
  recurrenceId?: string;
  recurrenceMonth?: string;
  recurrenceEnd?: string;
  recurrenceExcluded?: boolean;
  installmentId?: string;
  installmentNumber?: number;
  installmentCount?: number;
  installmentCreatedAt?: string;
}
export interface FinanceData { transactions: Transaction[]; isDemo: boolean; recurrences?: Recurrence[]; categories?: CategoryDraft[] }
export interface TransactionDraft extends Omit<Transaction, 'id' | 'updatedAt'> {
  stopFuture?: boolean;
  installments?: boolean;
  installmentValueMode?: 'per-installment' | 'total';
  installmentRequestId?: string;
}
export interface ChartPoint { day: string; income: number; expense: number }
export interface CategoryTotal { name: string; amount: number; percent: number; color: string }
