import { useFinance } from '@/components/features/FinanceProvider';
import { currency } from '@/lib/finance';

export default function ExpenseOverview() {
  const { expenses, hydrated } = useFinance();
  const amount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const paid = expenses.filter(expense => expense.paid).length;
  return <section aria-label="Resumo das despesas do mês" className="mb-4 flex flex-wrap items-end justify-between gap-4">
    <div><p className="text-muted-foreground">Total do mês</p><h1 className="display mt-1 text-[32px] font-bold leading-tight tracking-tight text-primary">{hydrated ? currency(amount) : 'Carregando…'}</h1></div>
    <div className="pb-1 text-left sm:text-right"><p className="text-muted-foreground">{expenses.length} {expenses.length === 1 ? 'despesa no mês' : 'despesas no mês'}</p><p className="text-sm font-medium text-primary">{paid} de {expenses.length} pagas no mês</p></div>
  </section>;
}
