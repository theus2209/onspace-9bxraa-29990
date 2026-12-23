import { CircleAlert, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { useFinance } from '@/components/features/FinanceProvider';

export default function CategorySyncStatus() {
  const { categoriesReady, categoryError, refreshCategories } = useFinance();
  if (categoriesReady) return null;
  return <div className={`mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-border p-3 ${categoryError ? 'bg-destructive/10 text-destructive' : 'bg-muted text-muted-foreground'}`} role={categoryError ? 'alert' : 'status'}>
    {categoryError && <CircleAlert size={18} aria-hidden="true" />}
    <p className="min-w-0 flex-1 text-sm">{categoryError ? `Não foi possível carregar as categorias personalizadas. ${categoryError}` : 'Carregando categorias da sua conta…'}</p>
    {categoryError && <button type="button" className="secondary-button" onClick={() => { void refreshCategories().then(result => { if (result.isError) toast.error('Não foi possível atualizar as categorias. Tente novamente.'); }); }}><RefreshCw size={16} />Atualizar categorias</button>}
  </div>;
}
