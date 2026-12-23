import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Plus, Tag } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';
import CategoryList from '@/components/features/CategoryList';
import CategorySyncStatus from '@/components/features/CategorySyncStatus';
import CategoryCreateForm from '@/components/forms/CategoryCreateForm';
import BackupPanel from '@/components/features/BackupPanel';
import { currency } from '@/lib/finance';

export default function Categories() {
  const { monthly, categoryOptions, categoriesReady, categorySaving } = useFinance();
  const [params, setParams] = useSearchParams();
  const [open, setOpen] = useState(false);
  const type = params.get('tipo') === 'income' ? 'income' : 'expense';
  const entries = useMemo(() => monthly.filter(t => t.type === type), [monthly, type]);
  const grouped = useMemo(() => categoryOptions[type].map(name => { const items = entries.filter(t => t.category === name); return { name, amount: items.reduce((sum, t) => sum + t.amount, 0), count: items.length }; }), [entries, categoryOptions, type]);
  const total = entries.reduce((sum, transaction) => sum + transaction.amount, 0);
  return <div className="mx-auto max-w-[960px]">
    <section className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="text-2xl font-semibold tracking-tight">Categorias</h1><p className="mt-2 text-muted-foreground">Organize suas receitas e despesas com categorias da sua conta.</p></div>
      <button type="button" className="primary-button" disabled={!categoriesReady || categorySaving} onClick={() => setOpen(true)}><Plus size={18} />Nova categoria</button>
    </section>
    <CategorySyncStatus />
    <section className="mb-5 flex flex-wrap items-end justify-between gap-4" aria-label="Resumo por categoria">
      <div role="group" aria-label="Tipo de categorias" className="inline-flex gap-1 rounded-xl bg-muted p-1">{(['expense', 'income'] as const).map(value => <button key={value} type="button" aria-pressed={type === value} className={`min-h-11 rounded-lg px-4 text-base font-semibold ${type === value ? 'bg-secondary text-secondary-foreground' : 'text-muted-foreground hover:bg-card hover:text-foreground'}`} onClick={() => setParams(current => { const next = new URLSearchParams(current); next.set('tipo', value); return next; })}>{value === 'expense' ? 'Despesas' : 'Receitas'}</button>)}</div>
      <div><p className="text-sm text-muted-foreground">{type === 'expense' ? 'Total de despesas do mês' : 'Total de receitas do mês'}</p><p className="display text-3xl font-bold text-primary">{currency(total)}</p></div>
    </section>
    <div className="grid items-start gap-6 lg:grid-cols-[1.8fr_1fr]">
      <CategoryList categories={grouped} total={total} type={type} />
      <aside className="panel p-5"><Tag size={24} className="text-primary" aria-hidden="true" /><h2 className="mt-4 text-lg font-semibold">Cada lançamento em seu lugar</h2><p className="mt-3 leading-relaxed text-muted-foreground">Use “Nova categoria” para cadastrar uma opção de despesa ou receita. Ela aparecerá nos lançamentos e nos filtros, mesmo quando ainda não tiver valores no mês.</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">As categorias padrão continuam disponíveis. Os totais incluem todos os lançamentos do mês, pagos ou não.</p><Link to={type === 'expense' ? '/' : '/receitas'} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:opacity-70">{type === 'expense' ? 'Consultar despesas do mês' : 'Consultar receitas do mês'}<ArrowRight size={16} /></Link></aside>
    </div>
    <BackupPanel />
    {open && <CategoryCreateForm initialType={type} onClose={() => setOpen(false)} />}
  </div>;
}
