import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';

interface TransactionFiltersProps { search: string; type: string; category: string; onChange: (name: string, value: string) => void; onClear: () => void }
export default function TransactionFilters({ search, type, category, onChange, onClear }: TransactionFiltersProps) {
  const { categoryOptions } = useFinance();
  const categories = type === 'income' ? categoryOptions.income : type === 'expense' ? categoryOptions.expense : [...new Set([...categoryOptions.income, ...categoryOptions.expense])];
  return <div className="mb-5 grid gap-4 border-b border-border pb-5 sm:grid-cols-2 xl:grid-cols-[1fr_180px_190px_auto]">
    <div><label htmlFor="search" className="mb-2 block text-sm font-medium">Buscar lançamentos</label><div className="relative"><Search size={17} className="pointer-events-none absolute left-3 top-3.5 text-muted-foreground" /><input id="search" type="search" className="field !pl-10" value={search} placeholder="Descrição ou conta" onChange={event => onChange('busca', event.target.value)} /></div></div>
    <div><label htmlFor="type-filter" className="mb-2 block text-sm font-medium">Tipo</label><select id="type-filter" className="field" value={type} onChange={event => onChange('tipo', event.target.value)}><option value="">Todos os tipos</option><option value="income">Receitas</option><option value="expense">Despesas</option></select></div>
    <div><label htmlFor="category-filter" className="mb-2 block text-sm font-medium">Categoria</label><select id="category-filter" className="field" value={category} onChange={event => onChange('categoria', event.target.value)}><option value="">Todas as categorias</option>{categories.map(value => <option key={value}>{value}</option>)}</select></div>
    <button className="secondary-button self-end" disabled={!search && !type && !category} onClick={onClear}>{search || type || category ? <X size={17} /> : <SlidersHorizontal size={17} />}Limpar filtros</button>
  </div>;
}
