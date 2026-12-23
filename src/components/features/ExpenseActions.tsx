import { Pencil, Trash2 } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';
import type { Transaction } from '@/types/finance';

interface ExpenseActionsProps { transaction: Transaction }
export default function ExpenseActions({ transaction: t }: ExpenseActionsProps) {
  const { hydrated, storageReady, togglePaid, openEdit, setDeleteTarget } = useFinance();
  const disabled = !hydrated || !storageReady;
  return <div className="ml-auto flex shrink-0 gap-1">
    <label className={`icon-button cursor-pointer border border-border ${disabled ? 'opacity-40' : ''}`} title={t.paid ? 'Marcar como não paga' : 'Marcar como paga'}><input type="checkbox" className="h-5 w-5 cursor-pointer rounded accent-primary" checked={!!t.paid} disabled={disabled} onChange={() => togglePaid(t.id)} /><span className="sr-only">{t.description}: despesa paga</span></label>
    <button type="button" className="icon-button" disabled={disabled} onClick={() => openEdit(t)} aria-label={`Editar ${t.description}`} title="Editar despesa"><Pencil size={18} /></button>
    <button type="button" className="icon-button hover:!text-destructive" disabled={disabled} onClick={() => setDeleteTarget(t)} aria-label={`Excluir ${t.description}`} title="Excluir despesa"><Trash2 size={18} /></button>
  </div>;
}
