import { ArrowUp, ArrowDown, Pencil, Trash2 } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';
import type { Transaction } from '@/types/finance';

interface ExpenseActionsProps { transaction: Transaction; previousId?: string; nextId?: string; ordering?: boolean }
export default function ExpenseActions({ transaction: t, previousId, nextId, ordering = false }: ExpenseActionsProps) {
  const { hydrated, storageReady, reorderExpense, togglePaid, openEdit, setDeleteTarget } = useFinance();
  const disabled = !hydrated || !storageReady;
  if (ordering) return <div className="flex shrink-0"><button type="button" className="icon-button" disabled={disabled || !previousId} onClick={() => previousId && reorderExpense(t.id, previousId)} aria-label={`Mover ${t.description} para cima`} title="Mover para cima"><ArrowUp size={17} /></button><button type="button" className="icon-button" disabled={disabled || !nextId} onClick={() => nextId && reorderExpense(t.id, nextId)} aria-label={`Mover ${t.description} para baixo`} title="Mover para baixo"><ArrowDown size={17} /></button></div>;
  return <div className="ml-auto flex shrink-0 gap-1">
    <label className={`icon-button cursor-pointer border border-border ${disabled ? 'opacity-40' : ''}`} title={t.paid ? 'Marcar como não paga' : 'Marcar como paga'}><input type="checkbox" className="h-5 w-5 cursor-pointer rounded accent-primary" checked={!!t.paid} disabled={disabled} onChange={() => togglePaid(t.id)} /><span className="sr-only">{t.description}: despesa paga</span></label>
    <button type="button" className="icon-button" disabled={disabled} onClick={() => openEdit(t)} aria-label={`Editar ${t.description}`} title="Editar despesa"><Pencil size={18} /></button>
    <button type="button" className="icon-button hover:!text-destructive" disabled={disabled} onClick={() => setDeleteTarget(t)} aria-label={`Excluir ${t.description}`} title="Excluir despesa"><Trash2 size={18} /></button>
  </div>;
}
