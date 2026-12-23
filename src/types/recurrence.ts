import type { Transaction } from '@/types/finance';

export interface Recurrence {
  id: string;
  description: string;
  amount: number;
  category: string;
  account: string;
  startDate: string;
  endMonth?: string;
  createdAt?: string;
}
export interface CloudRecurrenceRow {
  id: string; description: string; amount: number | string; category: string;
  account: string; start_date: string; end_month: string | null; created_at: string;
}
export interface CloudFinanceData {
  transactions: Transaction[];
  recurrences: Recurrence[];
}
