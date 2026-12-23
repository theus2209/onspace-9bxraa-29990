import { ListChecks } from 'lucide-react';
import ExpenseRow from '@/components/features/ExpenseRow';
import type { Transaction } from '@/types/finance';

interface ExpenseListProps { transactions: Transaction[]; allExpenses: Transaction[]; filtered: boolean }
export default function ExpenseList({ transactions, allExpenses, filtered }: ExpenseListProps) {
  return transactions.length ? <ul aria-label="Despesas do mês" className="space-y-3">{transactions.map(transaction => {
    const index = allExpenses.findIndex(expense => expense.id === transaction.id);
    return <ExpenseRow key={transaction.id} transaction={transaction} previousId={allExpenses[index - 1]?.id} nextId={allExpenses[index + 1]?.id} />;
  })}</ul> : <section className="panel flex min-h-52 flex-col items-center justify-center gap-3 p-6 text-center">
    <span className="rounded-xl bg-secondary p-3 text-primary"><ListChecks size={25} /></span><h2 className="text-lg font-semibold">{filtered ? 'Nenhuma despesa encontrada' : 'Nenhuma despesa neste mês'}</h2><p className="max-w-sm text-muted-foreground">{filtered ? 'Ajuste a busca ou limpe os filtros para ver seus lançamentos.' : 'Use “Nova despesa” para registrar um gasto e acompanhar os pagamentos do mês.'}</p>
  </section>;
}
