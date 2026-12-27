import { useLocation } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';
import MonthPicker from '@/components/features/MonthPicker';

const TITLES: Record<string, string> = { '/': 'Despesas', '/despesas': 'Despesas', '/lancamentos': 'Despesas', '/receitas': 'Receitas', '/balanco-mensal': 'Balanço mensal', '/categorias': 'Categorias', '/visao-geral': 'Visão geral', '/relatorios': 'Relatórios', '/consulta': 'Consulta demonstrativa', '/sobre': 'Dados e privacidade' };
export default function Header() {
  const { pathname } = useLocation();
  const { month, setMonth, openNew, hydrated, storageReady } = useFinance();
  const expensePage = ['/', '/despesas', '/lancamentos'].includes(pathname);
  const incomePage = pathname === '/receitas';
  const balancePage = pathname === '/balanco-mensal';
  const dated = expensePage || incomePage || balancePage || pathname === '/categorias';
  const canAdd = expensePage || incomePage || balancePage || pathname === '/visao-geral' || pathname === '/relatorios';
  return <header className="app-header border-b border-border bg-card px-4 py-2 sm:px-6">
    <p className="text-lg font-semibold tracking-tight">{TITLES[pathname] || 'Página não encontrada'}</p>
    {dated && <div className="header-month"><MonthPicker month={month} onChange={setMonth} /></div>}
    {canAdd && <button type="button" onClick={() => openNew(incomePage ? 'income' : 'expense')} disabled={!hydrated || !storageReady} className="primary-button header-action !px-3 sm:!px-4"><Plus size={19} /><span>{incomePage ? 'Nova receita' : 'Nova despesa'}</span></button>}
  </header>;
}
