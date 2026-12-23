import { ArrowDownLeft } from 'lucide-react';
import { currency, monthLabel } from '@/lib/finance';
import type { Transaction } from '@/types/finance';

interface IncomeOverviewProps { transactions: Transaction[]; month: string }
export default function IncomeOverview({ transactions, month }: IncomeOverviewProps) {
  const total = transactions.reduce((sum, transaction) => sum + transaction.amount, 0);
  return <section className="mb-6 flex flex-wrap items-end justify-between gap-4" aria-label="Resumo de receitas do mês">
    <div><p className="flex items-center gap-2 text-sm text-muted-foreground"><ArrowDownLeft size={18} className="text-income" />Total de receitas do mês</p><h1 className="display mt-2 text-3xl font-bold tracking-tight text-income sm:text-4xl">{currency(total)}</h1><p className="mt-2 text-sm text-muted-foreground">{monthLabel(month)}</p></div>
    <div className="text-sm text-muted-foreground"><p><strong className="font-semibold text-foreground">{transactions.length}</strong> {transactions.length === 1 ? 'receita registrada' : 'receitas registradas'}</p><p className="mt-1 text-income">Adicione e organize suas entradas.</p></div>
  </section>;
}
