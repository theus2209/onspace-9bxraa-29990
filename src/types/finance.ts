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
}
export interface FinanceData { transactions: Transaction[]; isDemo: boolean }
export interface TransactionDraft extends Omit<Transaction, 'id' | 'updatedAt'> {}
export interface ChartPoint { day: string; income: number; expense: number }
export interface CategoryTotal { name: string; amount: number; percent: number; color: string }
