import { Search, X } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';

interface IncomeFiltersProps { search: string; category: string; onChange: (name: string, value: string) => void; onClear: () => void }
export default function IncomeFilters({ search, category, onChange, onClear }: IncomeFiltersProps) {
  const { categoryOptions } = useFinance();
  return <section className="mb-4" aria-label="Busca e filtros de receitas">
    <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
      <div><label htmlFor="income-search" className="mb-1 block text-sm text-muted-foreground">Buscar receita</label><div className="relative"><Search size={18} className="pointer-events-none absolute left-3 top-3.5 text-muted-foreground" /><input id="income-search" type="search" className="field !pl-10" placeholder="Buscar receita…" value={search} onChange={event => onChange('busca', event.target.value)} /></div></div>
      <div><label htmlFor="income-category" className="mb-1 block text-sm text-muted-foreground">Categoria</label><select id="income-category" className="field" value={category} onChange={event => onChange('categoria', event.target.value)}><option value="">Todas as categorias</option>{categoryOptions.income.map(name => <option key={name}>{name}</option>)}</select></div>
    </div>
    {(search || category) && <button type="button" className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground" onClick={onClear}><X size={15} />Limpar busca e filtros</button>}
  </section>;
}
