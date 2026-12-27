import { NavLink, useLocation } from 'react-router-dom';
import { TrendingDown, TrendingUp, List, Tag, Scale } from 'lucide-react';
import AccountPanel from '@/components/layout/AccountPanel';

const NAVIGATION = [
  { to: '/receitas', label: 'Receitas', icon: TrendingUp },
  { to: '/', label: 'Despesas', icon: List },
  { to: '/balanco-mensal', label: 'Balanço mensal', icon: Scale },
  { to: '/categorias', label: 'Categorias', icon: Tag },
];
export default function Sidebar() {
  const { pathname } = useLocation();
  return <aside className="sidebar flex flex-col border-b border-border bg-card lg:fixed lg:inset-y-0 lg:left-0 lg:w-[218px] lg:border-b-0 lg:border-r">
    <NavLink to="/" className="flex min-h-16 items-center gap-3 border-b border-border px-3" aria-label="Finanças, página de despesas"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground"><TrendingDown size={20} strokeWidth={2} /></span><span><span className="display block text-lg font-bold tracking-tight">Finanças</span><span className="block text-sm text-muted-foreground">Controle financeiro</span></span></NavLink>
    <nav aria-label="Navegação principal" className="flex gap-1 overflow-x-auto px-2 py-3 lg:flex-col lg:gap-1 lg:px-2 lg:py-4">{NAVIGATION.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3 text-base font-medium transition-transform hover:translate-x-0.5 ${isActive || (to === '/' && ['/despesas', '/lancamentos'].includes(pathname)) ? 'bg-secondary text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}><Icon size={19} strokeWidth={1.8} />{label}</NavLink>)}</nav>
    <AccountPanel />
  </aside>;
}
