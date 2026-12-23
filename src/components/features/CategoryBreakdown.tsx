import { useMemo } from 'react';
import { ArrowUpRight, ChartPie } from 'lucide-react';
import { categoryTotals, currency, totals } from '@/lib/finance';
import type { Transaction } from '@/types/finance';

interface CategoryBreakdownProps { transactions: Transaction[] }
export default function CategoryBreakdown({ transactions }: CategoryBreakdownProps) {
  const categories = useMemo(() => categoryTotals(transactions), [transactions]);
  const expense = totals(transactions).expense;
  return <section className="panel p-5 sm:p-6" aria-label="Despesas por categoria"><div className="flex items-center justify-between"><h2 className="text-lg font-bold">Para onde vai seu dinheiro</h2><ArrowUpRight size={18} className="text-muted-foreground" /></div><p className="mt-1 text-sm text-muted-foreground">Despesas por categoria</p>
    {categories.length ? <><div className="my-6 flex items-center gap-4"><div className="category-ring relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full" style={{ background: `conic-gradient(${categories.map((c, i) => `${c.color} ${categories.slice(0, i).reduce((s, p) => s + p.percent, 0)}% ${categories.slice(0, i + 1).reduce((s, p) => s + p.percent, 0)}%`).join(',')})` }}><div className="flex h-20 w-20 items-center justify-center rounded-full bg-card text-primary"><ChartPie size={24} strokeWidth={1.5} /></div></div><div><p className="text-xs text-muted-foreground">Total de despesas</p><p className="display mt-1 text-xl font-bold">{currency(expense)}</p><p className="mt-2 text-xs text-muted-foreground">{categories.length} categorias</p></div></div>
      <ul className="space-y-3">{categories.map(category => <li key={category.name} className="flex items-center gap-2.5 text-sm"><span className="h-2 w-2 shrink-0 rounded-full" style={{ background: category.color }} /><span className="min-w-0 flex-1 truncate">{category.name}</span><span className="font-medium">{currency(category.amount)}</span><span className="w-9 text-right text-xs text-muted-foreground">{Math.round(category.percent)}%</span></li>)}</ul>
    </> : <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-center"><ChartPie size={32} strokeWidth={1.5} className="text-primary" /><p className="text-sm leading-relaxed text-muted-foreground">Nenhuma despesa neste mês.<br />As categorias aparecerão aqui.</p></div>}
  </section>;
}
