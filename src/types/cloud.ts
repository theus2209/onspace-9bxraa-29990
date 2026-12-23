import type { TransactionDraft } from '@/types/finance';

export interface CloudTransactionRow {
  user_id: string; id: string; description: string; amount: number | string;
  type: 'income' | 'expense'; category: string; date: string; account: string;
  paid: boolean; recurring: boolean; sort_order: number | null; updated_at: string;
}
export interface CloudSaveInput { draft: TransactionDraft; id?: string; version?: string }
