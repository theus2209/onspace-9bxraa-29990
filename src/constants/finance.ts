import type { Transaction } from '@/types/finance';

export const STORAGE_KEY = 'clara-finance-v1';
export const CATEGORIES = {
  income: ['Salário', 'Freelance', 'Investimentos', 'Outras receitas'],
  expense: ['Moradia', 'Alimentação', 'Transporte', 'Lazer', 'Saúde', 'Educação', 'Outras despesas'],
};
export const ACCOUNTS = ['Conta principal', 'Carteira', 'Poupança'];
export const CATEGORY_COLORS = ['hsl(var(--primary))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];
const today = new Date();
const month = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
const entry = (id: string, description: string, amount: number, type: Transaction['type'], category: string, day: number): Transaction => ({ id, description, amount, type, category, date: `${month}-${String(day).padStart(2, '0')}`, account: 'Conta principal' });
export const DEMO_TRANSACTIONS: Transaction[] = [
  entry('demo-1', 'Salário mensal', 6200, 'income', 'Salário', 5),
  entry('demo-2', 'Aluguel do apartamento', 1450, 'expense', 'Moradia', 6),
  entry('demo-3', 'Compras do mês', 385.9, 'expense', 'Alimentação', 8),
  entry('demo-4', 'Projeto de design', 850, 'income', 'Freelance', 12),
  entry('demo-5', 'Internet de casa', 119.9, 'expense', 'Moradia', 10),
  entry('demo-6', 'Café com amigos', 48.5, 'expense', 'Lazer', 15),
  entry('demo-7', 'Abastecimento', 180, 'expense', 'Transporte', 16),
  entry('demo-8', 'Plano de saúde', 295, 'expense', 'Saúde', 18),
  entry('demo-9', 'Supermercado', 162.75, 'expense', 'Alimentação', 20),
  entry('demo-10', 'Jantar de sexta', 96, 'expense', 'Lazer', 21),
  entry('demo-11', 'Curso de fotografia', 129.9, 'expense', 'Educação', 22),
];
