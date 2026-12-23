import { GripVertical, Repeat2 } from 'lucide-react';
import CategoryIcon from '@/components/features/CategoryIcon';
import ExpenseActions from '@/components/features/ExpenseActions';
import { useFinance } from '@/components/features/FinanceProvider';
import { currency, dateLabel } from '@/lib/finance';
import type { Transaction } from '@/types/finance';

interface ExpenseRowProps { transaction: Transaction; previousId?: string; nextId?: string }
export default function ExpenseRow({ transaction: t, previousId, nextId }: ExpenseRowProps) {
  const { reorderExpense, hydrated, storageReady } = useFinance();
  return <li className="expense-row" onDragOver={event => { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; }} onDrop={event => { event.preventDefault(); const id = event.dataTransfer.getData('text/plain'); if (id) reorderExpense(id, t.id); }}>
    <div className="hidden shrink-0 items-center sm:flex"><button type="button" draggable={hydrated && storageReady} disabled={!hydrated || !storageReady} className="icon-button !w-8 cursor-grab active:cursor-grabbing" aria-label={`Arrastar ${t.description}; use as setas para reordenar`} title="Arraste para reordenar" onDragStart={event => { event.dataTransfer.setData('text/plain', t.id); event.dataTransfer.effectAllowed = 'move'; }}><GripVertical size={18} /></button><ExpenseActions transaction={t} previousId={previousId} nextId={nextId} ordering /></div>
    <CategoryIcon category={t.category} />
    <div className="min-w-0 flex-1"><h2 className="truncate text-base font-semibold leading-tight" title={t.description}>{t.description}</h2><div className="flex flex-wrap items-center gap-x-2 gap-y-0 text-sm leading-5 text-muted-foreground"><span>{t.category} · {dateLabel(t.date)}</span>{t.recurring && <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-primary"><Repeat2 size={12} />{t.recurrenceEnd === t.recurrenceMonth ? 'Fixa · último mês' : 'Fixa'}</span>}{t.paid && <span className="text-xs text-primary">Paga</span>}</div></div>
    <strong className="whitespace-nowrap text-base tabular-nums text-expense">− {currency(t.amount)}</strong>
    <div className="flex w-full items-center justify-between border-t border-border pt-1 sm:hidden"><ExpenseActions transaction={t} previousId={previousId} nextId={nextId} ordering /><ExpenseActions transaction={t} /></div>
    <div className="hidden sm:block"><ExpenseActions transaction={t} /></div>
  </li>;
}
