import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useFinance } from '@/components/features/FinanceProvider';
import IncomeOverview from '@/components/features/IncomeOverview';
import IncomeFilters from '@/components/features/IncomeFilters';
import TransactionList from '@/components/features/TransactionList';
import BackupPanel from '@/components/features/BackupPanel';

export default function Incomes() {
  const { monthly, month, hydrated, storageReady, openEdit, setDeleteTarget } = useFinance();
  const [params, setParams] = useSearchParams();
  const search = params.get('busca') || ''; const category = params.get('categoria') || '';
  const hasFilters = !!(search || category);
  const incomes = useMemo(() => monthly.filter(transaction => transaction.type === 'income').sort((a, b) => b.date.localeCompare(a.date) || a.description.localeCompare(b.description, 'pt-BR')), [monthly]);
  const filtered = useMemo(() => incomes.filter(transaction => (!category || transaction.category === category) && `${transaction.description} ${transaction.category} ${transaction.account}`.toLocaleLowerCase('pt-BR').includes(search.trim().toLocaleLowerCase('pt-BR'))), [incomes, search, category]);
  const changeFilter = useCallback((name: string, value: string) => { setParams(previous => { const next = new URLSearchParams(previous); if (value) next.set(name, value); else next.delete(name); return next; }, { replace: true }); }, [setParams]);
  return <div className="mx-auto max-w-[720px]">
    <IncomeOverview transactions={incomes} month={month} />
    <IncomeFilters search={search} category={category} onChange={changeFilter} onClear={() => setParams({}, { replace: true })} />
    {hasFilters && <p className="mb-3 text-sm text-muted-foreground" role="status">{filtered.length} de {incomes.length} receitas encontradas</p>}
    {hydrated ? <section className="panel px-4" aria-label="Receitas do mês"><TransactionList transactions={filtered} onEdit={storageReady ? openEdit : undefined} onDelete={storageReady ? setDeleteTarget : undefined} emptyMessage={hasFilters ? 'Nenhuma receita corresponde aos filtros.' : 'Nenhuma receita neste mês.'} emptyHint={hasFilters ? 'Limpe a busca ou selecione outra categoria para ver suas receitas.' : 'Use “Nova receita” no topo para registrar salários, trabalhos e outras entradas.'} /></section> : <div role="status" className="panel p-8 text-center text-muted-foreground">Carregando receitas…</div>}
    <BackupPanel />
  </div>;
}
