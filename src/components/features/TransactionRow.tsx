import { ArrowDownLeft, ArrowUpRight, Pencil, Trash2 } from 'lucide-react';
import { currency, dateLabel } from '@/lib/finance';
import type { Transaction } from '@/types/finance';

interface TransactionRowProps { transaction: Transaction; onEdit?: (transaction: Transaction) => void; onDelete?: (transaction: Transaction) => void }
export default function TransactionRow({ transaction: t, onEdit, onDelete }: TransactionRowProps) {
  const income = t.type === 'income';
  return <li className="flex flex-wrap items-center gap-3 border-b border-border py-4 last:border-0 sm:flex-nowrap sm:gap-4">
    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${income ? 'bg-secondary text-income' : 'bg-expense/10 text-expense'}`}>{income ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}</span>
    <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold" title={t.description}>{t.description}</p><p className="mt-1 text-xs text-muted-foreground">{t.installmentId && <span className="font-medium text-primary">Parcela {t.installmentNumber}/{t.installmentCount} · </span>}{t.category} <span aria-hidden="true">·</span> {dateLabel(t.date)}<span className="hidden lg:inline"> · {t.account}</span></p></div>
    <span className={`whitespace-nowrap text-sm font-bold tabular-nums ${income ? 'text-income' : 'text-expense'}`}>{income ? '+' : '−'} {currency(t.amount)}</span>
    {(onEdit || onDelete) && <div className="ml-auto flex gap-1">{onEdit && <button className="icon-button" onClick={() => onEdit(t)} aria-label={`Editar ${t.description}`}><Pencil size={16} /></button>}{onDelete && <button className="icon-button hover:!text-destructive" onClick={() => onDelete(t)} aria-label={`Excluir ${t.description}`}><Trash2 size={16} /></button>}</div>}
  </li>;
}
