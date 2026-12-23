import { useMemo } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { chartData, currency } from '@/lib/finance';
import type { Transaction } from '@/types/finance';

interface CashFlowChartProps { transactions: Transaction[]; month: string }
export default function CashFlowChart({ transactions, month }: CashFlowChartProps) {
  const points = useMemo(() => chartData(transactions, month), [transactions, month]);
  return <section className="panel min-w-0 p-5 sm:p-6" aria-label="Gráfico de receitas e despesas acumuladas">
    <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-bold">Seu dinheiro em movimento</h2><p className="mt-1 text-sm text-muted-foreground">Receitas e despesas acumuladas no mês</p></div><div className="flex items-center gap-4 text-xs"><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-income" />Receitas</span><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-expense" />Despesas</span></div></div>
    {transactions.length ? <div className="mt-6 h-64 w-full"><ResponsiveContainer width="100%" height="100%"><AreaChart data={points} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
      <defs><linearGradient id="income-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="hsl(var(--income))" stopOpacity={0.16} /><stop offset="100%" stopColor="hsl(var(--income))" stopOpacity={0} /></linearGradient></defs>
      <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 5" />
      <XAxis dataKey="day" axisLine={false} tickLine={false} minTickGap={24} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickMargin={12} />
      <YAxis axisLine={false} tickLine={false} width={56} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickFormatter={value => `${Number(value) / 1000} mil`} />
      <Tooltip formatter={value => currency(Number(value))} labelFormatter={label => `Dia ${label}`} contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12, color: 'hsl(var(--foreground))' }} />
      <Area type="monotone" dataKey="income" name="Receitas" stroke="hsl(var(--income))" strokeWidth={2.5} fill="url(#income-fill)" isAnimationActive={false} />
      <Area type="monotone" dataKey="expense" name="Despesas" stroke="hsl(var(--expense))" strokeWidth={2} fill="transparent" isAnimationActive={false} />
    </AreaChart></ResponsiveContainer></div> : <div className="flex h-64 flex-col items-center justify-center gap-2 text-center"><p className="font-medium">O próximo capítulo começa aqui.</p><p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Adicione receitas e despesas para acompanhar a evolução do seu mês.</p></div>}
    <p className="mt-2 text-xs text-muted-foreground">Os valores incluem todos os lançamentos do mês selecionado, inclusive datas futuras.</p>
  </section>;
}
