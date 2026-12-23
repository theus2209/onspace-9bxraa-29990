import { Eye, Info, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DEMO_TRANSACTIONS } from '@/constants/finance';
import BalanceOverview from '@/components/features/BalanceOverview';
import TransactionList from '@/components/features/TransactionList';

export default function DemoConsultation() {
  return <main className="mx-auto min-h-screen max-w-5xl px-4 py-8 sm:px-8"><Link to="/" className="secondary-button mb-6"><ArrowLeft size={18} />Voltar à minha conta</Link>
    <div className="mb-6"><p className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary"><Eye size={18} />Somente leitura</p><h1 className="text-3xl font-bold tracking-tight">Consulta demonstrativa</h1><p className="mt-2 text-muted-foreground">Veja como uma consulta de lançamentos pode funcionar.</p></div>
    <div className="mb-6 flex items-start gap-3 rounded-xl border border-border bg-secondary p-4 text-sm leading-relaxed text-secondary-foreground"><Info size={20} className="mt-0.5 shrink-0" /><p>Esta página contém <strong>apenas dados fictícios</strong>. Seus lançamentos pessoais não são exibidos aqui. Os lançamentos da sua conta são salvos na nuvem e podem ser acessados após o login, mas não aparecem nesta consulta pública de exemplo.</p></div>
    <BalanceOverview transactions={DEMO_TRANSACTIONS} />
    <section className="panel mt-6 p-5 sm:p-6"><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-bold">Lançamentos de exemplo</h2><span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-primary">Dados fictícios</span></div><TransactionList transactions={[...DEMO_TRANSACTIONS].sort((a, b) => b.date.localeCompare(a.date))} /></section>
  </main>;
}
