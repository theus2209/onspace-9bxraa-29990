import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useFinance } from '@/components/features/FinanceProvider';
import ExpenseOverview from '@/components/features/ExpenseOverview';
import ExpenseFilters from '@/components/features/ExpenseFilters';
import ExpenseList from '@/components/features/ExpenseList';
import BackupPanel from '@/components/features/BackupPanel';

export default function Transactions() {
  const { expenses, hydrated } = useFinance();
  const [params, setParams] = useSearchParams();
  const search = params.get('busca') || ''; const category = params.get('categoria') || '';
  const status = params.get('status') || ''; const recurring = params.get('fixa') || '';
  const hasFilters = !!(search || category || status || recurring);
  const filtered = useMemo(() => expenses.filter(t => (!category || t.category === category) && (!status || (status === 'paga' ? !!t.paid : !t.paid)) && (!recurring || (recurring === 'sim' ? !!t.recurring : !t.recurring)) && `${t.description} ${t.category} ${t.account}`.toLocaleLowerCase('pt-BR').includes(search.trim().toLocaleLowerCase('pt-BR'))), [expenses, category, status, recurring, search]);
  const changeFilter = useCallback((name: string, value: string) => { setParams(previous => { const next = new URLSearchParams(previous); if (value) next.set(name, value); else next.delete(name); return next; }, { replace: true }); }, [setParams]);
  return <div className="mx-auto max-w-[720px]">
    <ExpenseOverview />
    <ExpenseFilters search={search} category={category} status={status} recurring={recurring} onChange={changeFilter} onClear={() => setParams({}, { replace: true })} />
    {hasFilters && <p className="mb-3 text-sm text-muted-foreground" role="status">{filtered.length} de {expenses.length} despesas encontradas</p>}
    <p className="mb-3 text-sm text-muted-foreground">Ordem de criação · mais antigas primeiro</p>
    {hydrated ? <ExpenseList transactions={filtered} filtered={hasFilters} /> : <div role="status" className="panel p-8 text-center text-muted-foreground">Carregando despesas…</div>}
    <BackupPanel />
  </div>;
}
