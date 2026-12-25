import { useCallback, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { useAuth } from '@/components/features/AuthProvider';
import { useCloudFinance } from '@/hooks/useCloudFinance';
import { useFinanceCategories } from '@/hooks/useFinanceCategories';
import { importCategories } from '@/lib/cloudCategories';
import { deleteTransaction, importTransactions, saveTransaction } from '@/lib/cloudFinance';
import { importRecurrences } from '@/lib/cloudRecurrences';
import { monthKey, orderedExpenses } from '@/lib/finance';
import type { FinanceData, Transaction, TransactionDraft, TransactionType } from '@/types/finance';

export function useFinanceStore() {
  const { user } = useAuth();
  const userId = user?.id || '';
  const [month, setMonth] = useState(monthKey());
  const cloud = useCloudFinance(userId, month);
  const { run, storageReady, transactions } = cloud;
  const categories = useFinanceCategories(userId, cloud.rawTransactions);
  const [newType, setNewType] = useState<TransactionType>('expense');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Transaction | null>(null);
  const data = useMemo<FinanceData>(() => ({ transactions: cloud.rawTransactions, recurrences: cloud.recurrences, categories: categories.customCategories.map(({ name, type }) => ({ name, type })), isDemo: false }), [cloud.rawTransactions, cloud.recurrences, categories.customCategories]);
  const monthly = useMemo(() => transactions.filter(transaction => transaction.date.startsWith(month)), [transactions, month]);
  const expenses = useMemo(() => orderedExpenses(monthly), [monthly]);
  const openNew = useCallback((type: TransactionType = 'expense') => { if (!storageReady) return; setNewType(type); setEditing(null); setFormOpen(true); }, [storageReady]);
  const openEdit = useCallback((transaction: Transaction) => { if (!storageReady) return; setEditing(transaction); setFormOpen(true); }, [storageReady]);
  const save = useCallback(async (draft: TransactionDraft) => {
    if (!storageReady) return;
    const success = await run(async () => { await saveTransaction(userId, { draft: { ...draft, order: draft.order ?? editing?.order, installmentId: editing?.installmentId }, id: editing?.id, version: editing?.updatedAt }); });
    if (success) { setMonth(draft.date.slice(0, 7)); setFormOpen(false); toast.success(!editing && draft.installments ? `${draft.installmentCount} parcelas salvas nos meses correspondentes.` : editing?.installmentId ? 'Parcela atualizada. As outras parcelas foram preservadas.' : draft.stopFuture ? 'Repetição encerrada após este mês. Histórico preservado.' : editing ? 'Lançamento atualizado na nuvem.' : draft.recurring && draft.type === 'expense' ? 'Despesa fixa salva. A repetição mensal está ativa.' : 'Lançamento salvo na nuvem.'); }
  }, [storageReady, run, userId, editing]);
  const remove = useCallback(async () => {
    if (!deleteTarget || !storageReady) return;
    const success = await run(() => deleteTransaction(userId, deleteTarget));
    if (success) { setDeleteTarget(null); toast.success(deleteTarget.installmentId ? 'Parcela excluída. As outras parcelas foram preservadas.' : deleteTarget.recurrenceId ? 'Despesa removida somente deste mês. A repetição continua.' : 'Lançamento excluído da sua conta.'); }
  }, [deleteTarget, storageReady, run, userId]);
  const togglePaid = useCallback(async (id: string) => {
    const transaction = transactions.find(item => item.id === id);
    if (!transaction || !storageReady) return;
    const success = await run(async () => { await saveTransaction(userId, { id, version: transaction.updatedAt, draft: { ...transaction, paid: !transaction.paid } }); });
    if (success) toast.success('Pagamento atualizado na nuvem.');
  }, [transactions, storageReady, run, userId]);
  const restore = useCallback(async (backup: FinanceData) => {
    if (!storageReady) return false;
    let imported = 0;
    const success = await run(async () => { await importCategories(userId, backup.categories || []); await importRecurrences(userId, backup.recurrences || []); imported = await importTransactions(userId, backup.transactions); });
    void categories.refreshCategories();
    if (success) { if (backup.transactions[0]) setMonth(backup.transactions[0].date.slice(0, 7)); toast.success(`${imported} lançamentos adicionados à nuvem. Registros já existentes foram preservados.`); }
    return success;
  }, [storageReady, run, userId, categories.refreshCategories]);
  return { ...cloud, ...categories, data, month, setMonth, monthly, expenses, formOpen, setFormOpen, newType, editing, openNew, openEdit, save, deleteTarget, setDeleteTarget, remove, togglePaid, restore };
}
