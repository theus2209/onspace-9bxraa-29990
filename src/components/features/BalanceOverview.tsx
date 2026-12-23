import { ArrowDownLeft, ArrowUpRight, Wallet, TrendingUp } from 'lucide-react';
import { totals, currency } from '@/lib/finance';
import type { Transaction } from '@/types/finance';

interface BalanceOverviewProps { transactions: Transaction[] }
export default function BalanceOverview({ transactions }: BalanceOverviewProps) {
  const { income, expense, balance, savings } = totals(transactions);
  return <section aria-label="Resumo financeiro do mês" className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.15fr_1fr_1fr]">
    <div className="relative overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground md:col-span-2 xl:col-span-1">
      <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border-[32px] border-primary-foreground/10" aria-hidden="true" />
      <div className="relative"><div className="flex items-center justify-between"><span className="text-sm font-medium">Saldo do mês</span><Wallet size={21} strokeWidth={1.7} /></div>
        <p className="display mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{currency(balance)}</p>
        <p className="mt-5 flex items-center gap-2 text-sm"><TrendingUp size={16} />{income > 0 ? `${savings}% das receitas ${balance >= 0 ? 'disponíveis' : 'em déficit'}` : 'Receitas menos despesas do período'}</p>
      </div>
    </div>
    <div className="panel p-6"><div className="flex items-center justify-between"><span className="text-sm font-medium text-muted-foreground">Receitas</span><span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-income"><ArrowDownLeft size={20} /></span></div><p className="display mt-4 text-3xl font-bold tracking-tight text-income">{currency(income)}</p><p className="mt-4 text-sm text-muted-foreground">{transactions.filter(t => t.type === 'income').length} entradas no período</p></div>
    <div className="panel p-6"><div className="flex items-center justify-between"><span className="text-sm font-medium text-muted-foreground">Despesas</span><span className="flex h-10 w-10 items-center justify-center rounded-full bg-expense/10 text-expense"><ArrowUpRight size={20} /></span></div><p className="display mt-4 text-3xl font-bold tracking-tight text-expense">{currency(expense)}</p><p className="mt-4 text-sm text-muted-foreground">{transactions.filter(t => t.type === 'expense').length} saídas no período</p></div>
  </section>;
}
