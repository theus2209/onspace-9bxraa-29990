import { ListChecks } from 'lucide-react';
import ExpenseRow from '@/components/features/ExpenseRow';
import type { Transaction } from '@/types/finance';

interface ExpenseListProps { transactions: Transaction[]; filtered: boolean }
export default function ExpenseList({ transactions, filtered }: ExpenseListProps) {
  return transactions.length ? <ul aria-label="Despesas do mês em ordem de criação" className="space-y-2">{transactions.map(transaction => <ExpenseRow key={transaction.id} transaction={transaction} />)}</ul> : <section className="panel flex min-h-52 flex-col items-center justify-center gap-3 p-6 text-center">
    <span className="rounded-xl bg-secondary p-3 text-primary"><ListChecks size={25} /></span><h2 className="text-lg font-semibold">{filtered ? 'Nenhuma despesa encontrada' : 'Nenhuma despesa neste mês'}</h2><p className="max-w-sm text-muted-foreground">{filtered ? 'Ajuste a busca ou limpe os filtros para ver seus lançamentos.' : 'Use “Nova despesa” para registrar um gasto e acompanhar os pagamentos do mês.'}</p>
  </section>;
}
