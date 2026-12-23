import { CircleAlert, Check } from 'lucide-react';
import { currency } from '@/lib/finance';
import type { BudgetBucket } from '@/constants/budget';

interface BudgetBucketRowProps { bucket: BudgetBucket; income: number; amount: number }
export default function BudgetBucketRow({ bucket, income, amount }: BudgetBucketRowProps) {
  const target = income * bucket.percent / 100;
  const reserve = bucket.percent === 20;
  const exceeded = income > 0 && (reserve ? amount < target : amount > target);
  const progress = target > 0 ? Math.max(0, Math.min(100, amount / target * 100)) : 0;
  return <li className="grid items-center gap-4 border-b border-border p-5 last:border-0 sm:grid-cols-[auto_1fr_auto]">
    <span className="display flex h-14 w-14 items-center justify-center rounded-xl bg-secondary text-xl font-bold text-primary">{bucket.percent}%</span>
    <div><h2 className="text-lg font-semibold">{bucket.title}</h2><p className="mt-1 text-sm text-muted-foreground">{bucket.description}</p><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label={`${bucket.title}: proporção da meta`} aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}><div className={`h-full rounded-full ${exceeded ? 'bg-expense' : 'bg-primary'}`} style={{ width: `${progress}%` }} /></div></div>
    <div className="sm:text-right"><p className={`text-lg font-semibold tabular-nums ${exceeded ? 'text-expense' : 'text-primary'}`}>{currency(amount)}</p><p className="text-sm text-muted-foreground">{reserve ? 'Meta' : 'Limite'}: {currency(target)}</p>{income > 0 && <p className={`mt-1 flex items-center gap-1 text-sm sm:justify-end ${exceeded ? 'text-expense' : 'text-primary'}`}>{exceeded ? <CircleAlert size={14} /> : <Check size={14} />}{exceeded ? (reserve ? 'Abaixo da meta' : 'Acima do limite') : (reserve ? 'Meta alcançada' : 'Dentro do limite')}</p>}</div>
  </li>;
}
