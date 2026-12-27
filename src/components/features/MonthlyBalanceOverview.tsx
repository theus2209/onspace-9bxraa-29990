import { ArrowDownLeft, ArrowUpRight, CircleAlert, Wallet } from 'lucide-react';
import { currency, totals } from '@/lib/finance';
import type { Transaction } from '@/types/finance';

interface MonthlyBalanceOverviewProps { transactions: Transaction[] }
export default function MonthlyBalanceOverview({ transactions }: MonthlyBalanceOverviewProps) {
  const { income, expense, balance } = totals(transactions);
  const deficit = balance < 0;
  const incomeCount = transactions.filter(transaction => transaction.type === 'income').length;
  const expenseCount = transactions.length - incomeCount;
  return <section aria-label="Receitas, despesas e saldo restante do mês" className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
    <div className={`relative overflow-hidden rounded-2xl border p-6 sm:p-8 ${deficit ? 'border-expense/40 bg-card text-foreground' : 'border-primary bg-primary text-primary-foreground'}`}>
      <div aria-hidden="true" className={`pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[32px] ${deficit ? 'border-expense/10' : 'border-primary-foreground/10'}`} />
      <div className="relative">
        <div className="flex items-center justify-between gap-4"><h2 className="text-lg font-semibold">Saldo restante do mês</h2><Wallet size={24} strokeWidth={1.8} /></div>
        <p className={`display my-6 break-words text-4xl font-bold tracking-tight sm:text-5xl ${deficit ? 'text-expense' : ''}`} aria-live="polite" aria-atomic="true">{currency(balance)}</p>
        <p className="text-base font-medium">Receitas − despesas = saldo restante</p>
        <p className={`mt-3 flex items-start gap-2 text-base ${deficit ? 'text-expense' : ''}`}>{deficit && <CircleAlert size={20} className="mt-0.5 shrink-0" />}{!transactions.length ? 'Registre receitas e despesas para acompanhar seu saldo.' : deficit ? 'As despesas ultrapassam as receitas deste mês.' : balance === 0 ? 'As receitas e despesas deste mês estão equilibradas.' : 'Valor restante após todos os lançamentos deste mês.'}</p>
      </div>
    </div>
    <div className="grid gap-4">
      <div className="panel p-6"><div className="flex items-center justify-between gap-4"><h2 className="text-lg font-semibold">Total de receitas</h2><ArrowDownLeft size={24} className="text-income" /></div><p className="display mt-3 break-words text-3xl font-bold text-income">{currency(income)}</p><p className="mt-2 text-base text-muted-foreground">{incomeCount} {incomeCount === 1 ? 'receita registrada' : 'receitas registradas'}</p></div>
      <div className="panel p-6"><div className="flex items-center justify-between gap-4"><h2 className="text-lg font-semibold">Total de despesas</h2><ArrowUpRight size={24} className="text-expense" /></div><p className="display mt-3 break-words text-3xl font-bold text-expense">{currency(expense)}</p><p className="mt-2 text-base text-muted-foreground">{expenseCount} {expenseCount === 1 ? 'despesa registrada' : 'despesas registradas'}</p></div>
    </div>
  </section>;
}
