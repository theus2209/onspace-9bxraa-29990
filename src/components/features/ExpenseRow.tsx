import { CreditCard, Repeat2 } from 'lucide-react';
import CategoryIcon from '@/components/features/CategoryIcon';
import ExpenseActions from '@/components/features/ExpenseActions';
import { currency, dateLabel } from '@/lib/finance';
import type { Transaction } from '@/types/finance';

interface ExpenseRowProps { transaction: Transaction }
export default function ExpenseRow({ transaction: t }: ExpenseRowProps) {
  return <li className="expense-row">
    <CategoryIcon category={t.category} />
    <div className="min-w-0 flex-1"><h2 className="truncate text-base font-semibold leading-tight" title={t.description}>{t.description}</h2><div className="flex flex-wrap items-center gap-x-2 gap-y-0 text-sm leading-5 text-muted-foreground"><span>{t.category} · {dateLabel(t.date)}</span>{t.recurring && <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-primary"><Repeat2 size={12} />{t.recurrenceEnd === t.recurrenceMonth ? 'Fixa · último mês' : 'Fixa'}</span>}{t.installmentId && <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-primary"><CreditCard size={12} />Parcela {t.installmentNumber}/{t.installmentCount}</span>}{t.paid && <span className="text-xs text-primary">Paga</span>}</div></div>
    <strong className="whitespace-nowrap text-base tabular-nums text-expense">− {currency(t.amount)}</strong>
    <div className="flex w-full items-center justify-end border-t border-border pt-1 sm:hidden"><ExpenseActions transaction={t} /></div>
    <div className="hidden sm:block"><ExpenseActions transaction={t} /></div>
  </li>;
}
