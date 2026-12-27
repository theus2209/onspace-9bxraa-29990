import { useMemo } from 'react';
import { Scale } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';
import MonthlyBalanceOverview from '@/components/features/MonthlyBalanceOverview';
import MonthlyBalanceEntries from '@/components/features/MonthlyBalanceEntries';
import { monthLabel } from '@/lib/finance';

export default function MonthlyBalance() {
  const { month, monthly, expenses } = useFinance();
  const incomes = useMemo(() => monthly.filter(transaction => transaction.type === 'income'), [monthly]);
  return <>
    <div className="mb-6 flex items-start gap-4">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary"><Scale size={26} strokeWidth={1.8} /></span>
      <div><h1 className="text-2xl font-bold tracking-tight">Balanço mensal</h1><p className="mt-2 text-base leading-relaxed text-muted-foreground">Confira as receitas, despesas e o saldo restante de {monthLabel(month)}. Use o seletor no topo para consultar outro mês.</p></div>
    </div>
    <MonthlyBalanceOverview transactions={monthly} />
    <p className="my-6 rounded-xl border border-border bg-card p-4 text-base leading-relaxed text-muted-foreground">O saldo considera todas as receitas e despesas lançadas no mês selecionado, incluindo despesas pendentes, fixas e parcelas deste mês. Não inclui saldo de meses anteriores.</p>
    <div className="grid items-start gap-6 xl:grid-cols-2">
      <MonthlyBalanceEntries title="Receitas do mês" transactions={incomes} to="/receitas" emptyMessage="Nenhuma receita neste mês." emptyHint="Acesse Receitas para registrar suas entradas e atualizar o balanço." />
      <MonthlyBalanceEntries title="Despesas do mês" transactions={expenses} to="/despesas" emptyMessage="Nenhuma despesa neste mês." emptyHint="Use “Nova despesa” para registrar seus gastos e atualizar o balanço." />
    </div>
  </>;
}
