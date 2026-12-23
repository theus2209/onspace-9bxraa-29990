import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';
import MonthPicker from '@/components/features/MonthPicker';
import LocalNotice from '@/components/features/LocalNotice';
import BalanceOverview from '@/components/features/BalanceOverview';
import CashFlowChart from '@/components/features/CashFlowChart';
import CategoryBreakdown from '@/components/features/CategoryBreakdown';
import TransactionList from '@/components/features/TransactionList';

export default function Dashboard() {
  const { month, setMonth, monthly, storageReady, openEdit, setDeleteTarget } = useFinance();
  const recent = useMemo(() => [...monthly].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5), [monthly]);
  return <>
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Uma visão mais leve</p><h1 className="text-3xl font-bold tracking-tight">Seu dinheiro, com clareza.</h1><p className="mt-2 text-base text-muted-foreground">Tudo o que você precisa saber sobre o seu mês.</p></div><MonthPicker month={month} onChange={setMonth} /></div>
    <LocalNotice />
    <BalanceOverview transactions={monthly} />
    <div className="mt-6 grid gap-6 xl:grid-cols-[1.7fr_1fr]"><CashFlowChart transactions={monthly} month={month} /><CategoryBreakdown transactions={monthly} /></div>
    <div className="mt-6 grid items-start gap-6 xl:grid-cols-[1.7fr_1fr]">
      <section className="panel min-w-0 px-5 py-6 sm:px-6"><div className="mb-2 flex items-center justify-between gap-2"><h2 className="text-lg font-bold">Últimos lançamentos</h2><Link className="flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:opacity-70" to="/lancamentos">Ver todos<ArrowRight size={16} /></Link></div><TransactionList transactions={recent} onEdit={storageReady ? openEdit : undefined} onDelete={storageReady ? setDeleteTarget : undefined} /></section>
      <aside className="rounded-2xl border border-primary/15 bg-secondary p-6"><Leaf size={27} strokeWidth={1.5} className="mb-4 text-primary" /><h2 className="text-xl font-bold text-secondary-foreground">Pequenos hábitos.<br />Grandes mudanças.</h2><p className="mt-3 text-sm leading-relaxed text-secondary-foreground">Registrar os gastos do dia ajuda a entender suas escolhas. Comece pelo café de hoje e acompanhe o que muda ao longo do mês.</p><Link to="/relatorios" className="mt-5 flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:opacity-70">Conhecer minhas despesas<ArrowRight size={16} /></Link></aside>
    </div>
  </>;
}
