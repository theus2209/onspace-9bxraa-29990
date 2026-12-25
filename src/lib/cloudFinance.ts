import { getSupabaseClient } from '@/lib/api';
import type { Transaction, TransactionDraft } from '@/types/finance';
import type { CloudSaveInput, CloudTransactionRow } from '@/types/cloud';
import { ensureRecurrences, fetchRecurrences } from '@/lib/cloudRecurrences';
import type { CloudFinanceData } from '@/types/recurrence';

const TABLE = 'finance_transactions';
function mapRow(row: CloudTransactionRow): Transaction {
  return { id: row.id, description: row.description, amount: Number(row.amount), type: row.type, category: row.category, date: row.date, account: row.account, paid: row.paid, recurring: row.recurring, order: row.sort_order ?? undefined, updatedAt: row.updated_at, createdAt: row.created_at, recurrenceId: row.recurrence_id ?? undefined, recurrenceMonth: row.recurrence_month?.slice(0, 7), recurrenceExcluded: row.recurrence_excluded, installmentId: row.installment_id ?? undefined, installmentNumber: row.installment_number ?? undefined, installmentCount: row.installment_count ?? undefined, installmentCreatedAt: row.installment_created_at ?? undefined };
}
function toRow(userId: string, id: string, draft: TransactionDraft) {
  return { user_id: userId, id, description: draft.description, amount: draft.amount, type: draft.type, category: draft.category, date: draft.date, account: draft.account, paid: !!draft.paid, recurring: !!draft.recurring, sort_order: draft.order ?? null };
}
export async function fetchTransactions(userId: string, month: string): Promise<CloudFinanceData> {
  await ensureRecurrences(month);
  const recurrences = await fetchRecurrences(userId);
  const recurrenceMap = new Map(recurrences.map(r => [r.id, r]));
  const supabase = getSupabaseClient();
  const transactions: Transaction[] = [];
  for (let start = 0; ; start += 500) {
    const { data, error } = await supabase.from(TABLE).select('*').eq('user_id', userId).order('created_at', { ascending: true }).order('id', { ascending: true }).range(start, start + 499);
    if (error) throw error;
    const rows = data as CloudTransactionRow[];
    transactions.push(...rows.map(mapRow));
    if (rows.length < 500) break;
  }
  // O registro original determina a posição da série, mesmo quando está excluído de um mês.
  const originals = new Map(transactions.map(t => [t.id, t]));
  return { transactions: transactions.map(t => {
    const recurrence = t.recurrenceId ? recurrenceMap.get(t.recurrenceId) : undefined;
    return { ...t, recurrenceEnd: recurrence?.endMonth, recurrenceCreatedAt: t.recurrenceId ? originals.get(t.recurrenceId)?.createdAt ?? recurrence?.createdAt : undefined };
  }), recurrences };
}
export async function saveTransaction(userId: string, { draft, id, version }: CloudSaveInput) {
  const supabase = getSupabaseClient();
  const row = toRow(userId, id || '', draft);
  const operation = !id && draft.installments
    ? supabase.rpc('finance_create_installments', { p_draft: { ...row, installment_count: draft.installmentCount, installment_value_mode: draft.installmentValueMode }, p_request_id: draft.installmentRequestId })
    : id && draft.installmentId
      ? supabase.rpc('finance_save_installment', { p_draft: row, p_id: id, p_version: version ?? null })
      : supabase.rpc('finance_save_transaction', { p_draft: row, p_id: id ?? null, p_version: version ?? null, p_stop_future: !!draft.stopFuture });
  const { error } = await operation;
  if (error) throw error;
}
export async function deleteTransaction(userId: string, transaction: Transaction) {
  const supabase = getSupabaseClient();
  const operation = transaction.recurrenceId ? supabase.from(TABLE).update({ recurrence_excluded: true }) : supabase.from(TABLE).delete();
  const { data, error } = await operation.eq('user_id', userId).eq('id', transaction.id).eq('updated_at', transaction.updatedAt || '').select('id');
  if (error) throw error;
  if (!data?.length) throw new Error('Este lançamento mudou em outro dispositivo. Atualize os dados antes de excluir.');
}
export async function importTransactions(userId: string, transactions: Transaction[]) {
  const supabase = getSupabaseClient();
  const rows = transactions.map(transaction => ({ ...toRow(userId, transaction.id, transaction), ...(transaction.createdAt ? { created_at: transaction.createdAt } : {}), recurrence_id: transaction.recurrenceId ?? null, recurrence_month: transaction.recurrenceMonth ? `${transaction.recurrenceMonth}-01` : null, recurrence_excluded: !!transaction.recurrenceExcluded, installment_id: transaction.installmentId ?? null, installment_number: transaction.installmentNumber ?? null, installment_count: transaction.installmentCount ?? null, installment_created_at: transaction.installmentCreatedAt ?? null }));
  let imported = 0;
  for (let start = 0; start < rows.length; start += 100) {
    const { data, error } = await supabase.from(TABLE).upsert(rows.slice(start, start + 100), { onConflict: 'user_id,id', ignoreDuplicates: true }).select('id');
    if (error) throw error;
    imported += data?.length || 0;
  }
  return imported;
}
