import { CATEGORY_COLORS } from '@/constants/finance';
import type { CategoryTotal, ChartPoint, Transaction } from '@/types/finance';

export const currency = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
export const dateLabel = (date: string) => new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(new Date(`${date}T12:00:00`));
export const monthKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
export const monthLabel = (month: string) => new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(new Date(`${month}-01T12:00:00`));
export const shiftMonth = (month: string, delta: number) => { const date = new Date(`${month}-01T12:00:00`); date.setMonth(date.getMonth() + delta); return monthKey(date); };
export const currentDate = () => { const date = new Date(); return `${monthKey(date)}-${String(date.getDate()).padStart(2, '0')}`; };
export function totals(transactions: Transaction[]) {
  const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  return { income, expense, balance: income - expense, savings: income > 0 ? Math.round((income - expense) / income * 100) : 0 };
}
export function categoryTotals(transactions: Transaction[]): CategoryTotal[] {
  const expense = totals(transactions).expense;
  const grouped = transactions.filter(t => t.type === 'expense').reduce<Record<string, number>>((acc, t) => ({ ...acc, [t.category]: (acc[t.category] || 0) + t.amount }), {});
  return Object.entries(grouped).sort((a, b) => b[1] - a[1]).map(([name, amount], index) => ({ name, amount, percent: expense ? amount / expense * 100 : 0, color: CATEGORY_COLORS[index % CATEGORY_COLORS.length] }));
}
export function chartData(transactions: Transaction[], month: string): ChartPoint[] {
  const date = new Date(`${month}-01T12:00:00`);
  const days = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  let income = 0; let expense = 0;
  return Array.from({ length: days }, (_, i) => {
    const daily = transactions.filter(t => Number(t.date.slice(-2)) === i + 1);
    income += daily.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    expense += daily.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    return { day: String(i + 1).padStart(2, '0'), income, expense };
  });
}
export function orderedExpenses(transactions: Transaction[]) {
  const creationTime = (transaction: Transaction) => {
    const timestamp = Date.parse(transaction.installmentCreatedAt ?? transaction.recurrenceCreatedAt ?? transaction.createdAt ?? '');
    return Number.isFinite(timestamp) ? timestamp : 0;
  };
  // Vencimento, pagamento e edição não alteram a posição; a série usa a criação original.
  return transactions.filter(t => t.type === 'expense').sort((a, b) => creationTime(a) - creationTime(b) || (a.installmentId ?? a.recurrenceId ?? a.id).localeCompare(b.installmentId ?? b.recurrenceId ?? b.id) || (a.installmentNumber ?? 0) - (b.installmentNumber ?? 0));
}
export function exportCsv(transactions: Transaction[]) {
  const cell = (value: string | number) => `"${String(value).replace(/^[=+@-]/, "'$&").replace(/"/g, '""')}"`;
  const rows = [['Data', 'Descrição', 'Tipo', 'Categoria', 'Conta', 'Valor', 'Parcela'], ...transactions.map(t => [t.date, t.description, t.type === 'income' ? 'Receita' : 'Despesa', t.category, t.account, t.amount.toFixed(2).replace('.', ','), t.installmentId ? `${t.installmentNumber}/${t.installmentCount}` : ''])];
  const url = URL.createObjectURL(new Blob(['\ufeff' + rows.map(row => row.map(cell).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8;' }));
  const link = document.createElement('a'); link.href = url; link.download = 'clara-lancamentos.csv'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
