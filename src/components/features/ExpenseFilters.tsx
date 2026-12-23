import { useState } from 'react';
import { Search, SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';

interface ExpenseFiltersProps { search: string; category: string; status: string; recurring: string; onChange: (name: string, value: string) => void; onClear: () => void }
export default function ExpenseFilters({ search, category, status, recurring, onChange, onClear }: ExpenseFiltersProps) {
  const [open, setOpen] = useState(false);
  const { categoryOptions } = useFinance();
  const count = [category, status, recurring].filter(Boolean).length;
  return <section className="mb-4" aria-label="Busca e filtros de despesas">
    <div className="flex items-end gap-3"><div className="min-w-0 flex-1"><label htmlFor="expense-search" className="mb-1 block text-sm text-muted-foreground">Buscar despesa</label><div className="relative"><Search size={18} className="pointer-events-none absolute left-3 top-3.5 text-muted-foreground" /><input id="expense-search" type="search" className="field !pl-10" placeholder="Buscar despesa…" value={search} onChange={event => onChange('busca', event.target.value)} /></div></div><button type="button" className="secondary-button" aria-expanded={open} aria-controls="expense-filters" onClick={() => setOpen(value => !value)}><SlidersHorizontal size={18} /><span>Filtros{count ? ` (${count})` : ''}</span><ChevronDown size={15} className={open ? 'rotate-180' : ''} /></button></div>
    {open && <div id="expense-filters" className="panel mt-3 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
      <div><label htmlFor="expense-category" className="mb-1 block text-sm font-medium">Categoria</label><select id="expense-category" className="field" value={category} onChange={event => onChange('categoria', event.target.value)}><option value="">Todas as categorias</option>{categoryOptions.expense.map(name => <option key={name}>{name}</option>)}</select></div>
      <div><label htmlFor="expense-status" className="mb-1 block text-sm font-medium">Pagamento</label><select id="expense-status" className="field" value={status} onChange={event => onChange('status', event.target.value)}><option value="">Todas as despesas</option><option value="paga">Pagas</option><option value="pendente">Não pagas</option></select></div>
      <div><label htmlFor="expense-recurring" className="mb-1 block text-sm font-medium">Tipo de despesa</label><select id="expense-recurring" className="field" value={recurring} onChange={event => onChange('fixa', event.target.value)}><option value="">Todas</option><option value="sim">Fixas</option><option value="nao">Variáveis</option></select></div>
    </div>}
    {(search || count > 0) && <button type="button" className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground" onClick={onClear}><X size={15} />Limpar busca e filtros</button>}
  </section>;
}
