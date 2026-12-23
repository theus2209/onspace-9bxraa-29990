import type { TransactionType } from '@/types/finance';

export interface CategoryDraft { name: string; type: TransactionType }
export interface PersonalCategory extends CategoryDraft { id: string }
export interface CategoryOptions { income: string[]; expense: string[] }
