import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import TransactionList from '@/components/features/TransactionList';
import type { Transaction } from '@/types/finance';

interface MonthlyBalanceEntriesProps { title: string; transactions: Transaction[]; to: string; emptyMessage: string; emptyHint: string }
export default function MonthlyBalanceEntries({ title, transactions, to, emptyMessage, emptyHint }: MonthlyBalanceEntriesProps) {
  return <section className="panel min-w-0 p-4 sm:p-6" aria-label={title}>
    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-lg font-semibold">{title}</h2>
      <Link to={to} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-base font-semibold text-primary hover:opacity-70">Ver {to === '/receitas' ? 'receitas' : 'despesas'}<ArrowRight size={18} /></Link>
    </div>
    <TransactionList transactions={transactions} emptyMessage={emptyMessage} emptyHint={emptyHint} />
  </section>;
}
