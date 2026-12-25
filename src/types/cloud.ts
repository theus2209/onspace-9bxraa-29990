import type { TransactionDraft } from '@/types/finance';

export interface CloudTransactionRow {
  user_id: string; id: string; description: string; amount: number | string;
  type: 'income' | 'expense'; category: string; date: string; account: string;
  paid: boolean; recurring: boolean; sort_order: number | null; updated_at: string; created_at: string;
  recurrence_id: string | null; recurrence_month: string | null; recurrence_excluded: boolean;
  installment_id: string | null; installment_number: number | null; installment_count: number | null; installment_created_at: string | null;
}
export interface CloudSaveInput { draft: TransactionDraft; id?: string; version?: string }
