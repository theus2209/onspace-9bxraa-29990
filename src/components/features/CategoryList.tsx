import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CategoryIcon from '@/components/features/CategoryIcon';
import { currency } from '@/lib/finance';
import type { TransactionType } from '@/types/finance';

interface CategorySummary { name: string; amount: number; count: number }
interface CategoryListProps { categories: CategorySummary[]; total: number; type: TransactionType }
export default function CategoryList({ categories, total, type }: CategoryListProps) {
  return <section className="panel overflow-hidden" aria-label={type === 'expense' ? 'Categorias de despesas' : 'Categorias de receitas'}><ul>{categories.map(category => <li key={category.name} className="grid grid-cols-[40px_minmax(0,1fr)_44px] items-center gap-x-3 gap-y-1 border-b border-border p-4 last:border-0 sm:grid-cols-[40px_minmax(0,1fr)_auto_44px]">
    <div className="row-span-2 sm:row-span-1"><CategoryIcon category={category.name} /></div>
    <div className="min-w-0 flex-1"><h2 className="break-words text-base font-semibold">{category.name}</h2><p className="text-sm text-muted-foreground">{category.count} {category.count === 1 ? 'lançamento' : 'lançamentos'} · {total ? Math.round(category.amount / total * 100) : 0}% do total</p></div>
    <strong className="col-start-2 row-start-2 whitespace-nowrap text-base tabular-nums text-foreground sm:col-start-3 sm:row-start-1">{currency(category.amount)}</strong>
    <Link className="icon-button col-start-3 row-span-2 row-start-1 sm:col-start-4 sm:row-span-1" to={`${type === 'expense' ? '/' : '/receitas'}?categoria=${encodeURIComponent(category.name)}`} aria-label={`Ver lançamentos de ${category.name}`}><ArrowRight size={18} /></Link>
  </li>)}</ul></section>;
}
