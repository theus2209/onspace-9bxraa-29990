import { Repeat2, CircleStop } from 'lucide-react';
import type { UseFormRegister } from 'react-hook-form';
import type { TransactionValues } from '@/lib/validations';
import type { Transaction } from '@/types/finance';
import { monthLabel, shiftMonth } from '@/lib/finance';

interface RecurringExpenseFieldsProps { register: UseFormRegister<TransactionValues>; editing: Transaction | null; date: string; stopFuture?: boolean; disabled: boolean }
export default function RecurringExpenseFields({ register, editing, date, stopFuture, disabled }: RecurringExpenseFieldsProps) {
  const linked = !!editing?.recurrenceId;
  const occurrenceMonth = editing?.recurrenceMonth || date.slice(0, 7);
  const ended = !!editing?.recurrenceEnd && editing.recurrenceEnd <= occurrenceMonth;
  return <section className="space-y-3 rounded-xl border border-border p-4" aria-label="Repetição mensal">
    <label className="flex min-h-11 cursor-pointer items-center gap-3 font-medium"><input type="checkbox" className="h-5 w-5" disabled={disabled || linked} {...register('recurring')} /><Repeat2 size={18} className="text-primary" />Despesa fixa</label>
    <p className="text-sm leading-relaxed text-muted-foreground">Repete automaticamente em todos os meses seguintes, com pagamento independente. Em meses sem esse dia, usa o último dia do mês.</p>
    {linked && <p className="text-sm leading-relaxed text-muted-foreground">Alterações de valor, descrição e data valem somente para este mês.</p>}
    {linked && !ended && <div className="border-t border-border pt-3"><label className="flex min-h-11 cursor-pointer items-center gap-3 font-medium"><input type="checkbox" className="h-5 w-5" disabled={disabled} {...register('stopFuture')} /><CircleStop size={18} className="shrink-0 text-expense" />Interromper lançamentos futuros</label><p className="text-sm leading-relaxed text-muted-foreground">Ao salvar, mantém este mês e os anteriores e interrompe a repetição a partir do próximo mês.{editing?.recurrenceEnd && ` Término atual: ${monthLabel(editing.recurrenceEnd)}.`}</p></div>}
    {linked && ended && <p role="status" className="flex items-start gap-2 text-sm text-primary"><CircleStop size={18} className="mt-1 shrink-0" />Repetição encerrada após {monthLabel(editing!.recurrenceEnd!)}. O histórico foi preservado.</p>}
    {stopFuture && !ended && /^\d{4}-(0[1-9]|1[0-2])$/.test(occurrenceMonth) && <p role="status" className="rounded-lg bg-secondary p-3 text-sm text-secondary-foreground">Não haverá novos lançamentos a partir de {monthLabel(shiftMonth(occurrenceMonth, 1))}, mesmo em meses futuros já consultados.</p>}
  </section>;
}
