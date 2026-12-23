import { getSupabaseClient } from '@/lib/api';
import type { Transaction } from '@/types/finance';

export async function reorderTransactions(transactions: Transaction[], id: string, targetId: string) {
  const ordered = [...transactions];
  const from = ordered.findIndex(transaction => transaction.id === id);
  const to = ordered.findIndex(transaction => transaction.id === targetId);
  if (from < 0 || to < 0 || from === to) return;
  ordered.splice(to, 0, ordered.splice(from, 1)[0]);
  const { error } = await getSupabaseClient().rpc('finance_reorder', { p_items: ordered.map((transaction, position) => ({ id: transaction.id, position, version: transaction.updatedAt })) });
  if (error) throw error;
}
