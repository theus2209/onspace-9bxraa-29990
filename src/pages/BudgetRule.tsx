import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';
import BudgetBucketRow from '@/components/features/BudgetBucketRow';
import TransactionList from '@/components/features/TransactionList';
import BackupPanel from '@/components/features/BackupPanel';
import { totals, currency } from '@/lib/finance';
import { BUDGET_BUCKETS } from '@/constants/budget';

export default function BudgetRule() {
  const { monthly, openEdit, setDeleteTarget } = useFinance();
  const { income, expense, balance } = totals(monthly);
  const incomes = monthly.filter(t => t.type === 'income');
  return <div className="mx-auto max-w-[960px]">
    <section className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-2xl font-semibold tracking-tight">Planeje o seu mês</h1><p className="mt-2 text-muted-foreground">Divida as receitas entre necessidades, desejos e reserva.</p></div><div><p className="text-sm text-muted-foreground">Receitas do mês</p><p className="display text-3xl font-bold text-primary">{currency(income)}</p></div></section>
    <section className="panel overflow-hidden" aria-label="Distribuição do orçamento"><ul>{BUDGET_BUCKETS.map(bucket => <BudgetBucketRow key={bucket.title} bucket={bucket} income={income} amount={bucket.percent === 20 ? balance : monthly.filter(t => t.type === 'expense' && bucket.categories.includes(t.category)).reduce((sum, t) => sum + t.amount, 0)} />)}</ul></section>
    <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"><Info size={17} className="mt-1 shrink-0" />{income ? 'A reserva é o saldo calculado: receitas menos todas as despesas, pagas ou não. Não representa uma transferência para investimentos.' : 'Registre uma receita com “Nova receita” para calcular seus limites e a meta de reserva.'}</p>
    <section className="panel mt-6 p-5"><div className="mb-2 flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg font-semibold">Receitas registradas</h2><Link to="/relatorios" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:opacity-70">Ver relatório<ArrowRight size={16} /></Link></div><TransactionList transactions={incomes} onEdit={openEdit} onDelete={setDeleteTarget} emptyMessage="Nenhuma receita neste mês." /><p className="mt-4 border-t border-border pt-3 text-sm text-muted-foreground">Despesas totais do período: <strong className="text-foreground">{currency(expense)}</strong></p></section>
    <BackupPanel />
  </div>;
}
