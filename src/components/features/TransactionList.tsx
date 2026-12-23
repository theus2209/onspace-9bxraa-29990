import { ArrowLeftRight } from 'lucide-react';
import TransactionRow from '@/components/features/TransactionRow';
import type { Transaction } from '@/types/finance';

interface TransactionListProps { transactions: Transaction[]; onEdit?: (transaction: Transaction) => void; onDelete?: (transaction: Transaction) => void; emptyMessage?: string; emptyHint?: string }
export default function TransactionList({ transactions, onEdit, onDelete, emptyMessage = 'Nenhum lançamento neste período.', emptyHint = 'Altere os filtros ou registre uma receita ou despesa pelo botão no topo.' }: TransactionListProps) {
  return transactions.length ? <ul>{transactions.map(transaction => <TransactionRow key={transaction.id} transaction={transaction} onEdit={onEdit} onDelete={onDelete} />)}</ul> : <div className="flex min-h-56 flex-col items-center justify-center gap-3 p-6 text-center"><span className="rounded-2xl bg-secondary p-4 text-primary"><ArrowLeftRight size={28} strokeWidth={1.5} /></span><p className="font-semibold">{emptyMessage}</p><p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{emptyHint}</p></div>;
}
