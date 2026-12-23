import { useMemo } from 'react';
import { Download, TrendingUp, CircleCheck } from 'lucide-react';
import { toast } from 'sonner';
import { useFinance } from '@/components/features/FinanceProvider';
import MonthPicker from '@/components/features/MonthPicker';
import LocalNotice from '@/components/features/LocalNotice';
import CashFlowChart from '@/components/features/CashFlowChart';
import CategoryBreakdown from '@/components/features/CategoryBreakdown';
import BalanceOverview from '@/components/features/BalanceOverview';
import { categoryTotals, currency, exportCsv, totals } from '@/lib/finance';

export default function Reports() {
  const { month, setMonth, monthly, storageReady } = useFinance();
  const categories = useMemo(() => categoryTotals(monthly), [monthly]);
  const { income, expense, balance } = totals(monthly);
  return <>
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h1 className="text-3xl font-bold tracking-tight">Entenda suas escolhas.</h1><p className="mt-2 text-muted-foreground">Transforme os lançamentos do mês em uma visão útil.</p></div><MonthPicker month={month} onChange={setMonth} /></div>
    <LocalNotice /><BalanceOverview transactions={monthly} />
    <div className="mt-6 grid gap-6 xl:grid-cols-[1.7fr_1fr]"><CashFlowChart transactions={monthly} month={month} /><CategoryBreakdown transactions={monthly} /></div>
    <section className="panel mt-6 p-6"><div className="flex flex-wrap items-center justify-between gap-4"><h2 className="text-lg font-bold">Leitura do mês</h2><button className="secondary-button" disabled={!storageReady || !monthly.length} onClick={() => { exportCsv(monthly); toast.success('Relatório CSV preparado para download.'); }}><Download size={18} />Exportar mês</button></div>
      <div className="mt-5 grid gap-6 md:grid-cols-2"><div className="flex gap-3"><TrendingUp size={23} className="shrink-0 text-primary" /><div><h3 className="font-semibold">Equilíbrio financeiro</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{monthly.length ? balance >= 0 ? `As receitas superam as despesas em ${currency(balance)} neste período.` : `As despesas superam as receitas em ${currency(-balance)} neste período. Revise as categorias com maior peso.` : 'Registre seus primeiros lançamentos para analisar o equilíbrio do mês.'}{income > 0 && ` As despesas representam ${Math.round(expense / income * 100)}% das receitas.`}</p></div></div>
      <div className="flex gap-3"><CircleCheck size={23} className="shrink-0 text-primary" /><div><h3 className="font-semibold">Maior categoria de despesa</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{categories[0] ? `${categories[0].name} concentra ${Math.round(categories[0].percent)}% das despesas, totalizando ${currency(categories[0].amount)}. Esse é um bom ponto de partida para revisar seu orçamento.` : 'Nenhuma despesa registrada neste período.'}</p></div></div></div>
    </section>
  </>;
}
