import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Tag } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';
import CategoryIcon from '@/components/features/CategoryIcon';
import BackupPanel from '@/components/features/BackupPanel';
import { CATEGORIES } from '@/constants/finance';
import { currency } from '@/lib/finance';

export default function Categories() {
  const { expenses } = useFinance();
  const grouped = useMemo(() => CATEGORIES.expense.map(name => { const entries = expenses.filter(t => t.category === name); return { name, amount: entries.reduce((sum, t) => sum + t.amount, 0), count: entries.length }; }), [expenses]);
  const total = grouped.reduce((sum, category) => sum + category.amount, 0);
  return <div className="mx-auto max-w-[960px]">
    <section className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-2xl font-semibold tracking-tight">Despesas por categoria</h1><p className="mt-2 text-muted-foreground">Veja onde seu dinheiro está sendo utilizado no mês.</p></div><div><p className="text-sm text-muted-foreground">Total de despesas</p><p className="display text-3xl font-bold text-primary">{currency(total)}</p></div></section>
    <div className="grid items-start gap-6 lg:grid-cols-[1.8fr_1fr]"><section className="panel overflow-hidden" aria-label="Categorias de despesas"><ul>{grouped.map(category => <li key={category.name} className="flex items-center gap-3 border-b border-border p-4 last:border-0"><CategoryIcon category={category.name} /><div className="min-w-0 flex-1"><h2 className="text-base font-semibold">{category.name}</h2><p className="text-sm text-muted-foreground">{category.count} {category.count === 1 ? 'despesa' : 'despesas'} · {total ? Math.round(category.amount / total * 100) : 0}% do total</p></div><strong className="text-base tabular-nums text-foreground">{currency(category.amount)}</strong><Link className="icon-button" to={`/?categoria=${encodeURIComponent(category.name)}`} aria-label={`Ver despesas de ${category.name}`}><ArrowRight size={18} /></Link></li>)}</ul></section>
    <aside className="panel p-5"><Tag size={24} className="text-primary" /><h2 className="mt-4 text-lg font-semibold">Cada gasto em seu lugar</h2><p className="mt-3 leading-relaxed text-muted-foreground">Escolha uma categoria ao registrar uma despesa. Os valores incluem todos os gastos do mês, mesmo os que ainda não foram pagos.</p><Link to="/receitas" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:opacity-70">Consultar receitas do mês<ArrowRight size={16} /></Link></aside></div>
    <BackupPanel />
  </div>;
}
