import { getSupabaseClient } from '@/lib/api';
import type { CloudRecurrenceRow, Recurrence } from '@/types/recurrence';
import type { Transaction } from '@/types/finance';

export async function ensureRecurrences(month: string) {
  const { error } = await getSupabaseClient().rpc('finance_ensure_recurring', { p_month: `${month}-01` });
  if (error) throw error;
}
export async function fetchRecurrences(userId: string): Promise<Recurrence[]> {
  const records: Recurrence[] = [];
  for (let start = 0; ; start += 500) {
    const { data, error } = await getSupabaseClient().from('finance_recurrences').select('*').eq('user_id', userId).order('id').range(start, start + 499);
    if (error) throw error;
    const rows = data as CloudRecurrenceRow[];
    records.push(...rows.map(row => ({ id: row.id, description: row.description, amount: Number(row.amount), category: row.category, account: row.account, startDate: row.start_date, endMonth: row.end_month?.slice(0, 7), createdAt: row.created_at })));
    if (rows.length < 500) break;
  }
  return records;
}
export function visibleTransactions(transactions: Transaction[]) {
  return transactions.filter(t => !t.recurrenceExcluded && (!t.recurrenceEnd || !t.recurrenceMonth || t.recurrenceMonth <= t.recurrenceEnd));
}
export async function importRecurrences(userId: string, recurrences: Recurrence[]) {
  for (let start = 0; start < recurrences.length; start += 100) {
    const rows = recurrences.slice(start, start + 100).map(r => ({ user_id: userId, id: r.id, description: r.description, amount: r.amount, category: r.category, account: r.account, start_date: r.startDate, end_month: r.endMonth ? `${r.endMonth}-01` : null, ...(r.createdAt ? { created_at: r.createdAt } : {}) }));
    const { error } = await getSupabaseClient().from('finance_recurrences').upsert(rows, { onConflict: 'user_id,id', ignoreDuplicates: true });
    if (error) throw error;
  }
}
