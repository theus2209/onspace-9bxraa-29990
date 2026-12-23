export interface BudgetBucket { title: string; percent: number; description: string; categories: string[] }
export const BUDGET_BUCKETS: BudgetBucket[] = [
  { title: 'Necessidades', percent: 50, description: 'Moradia, alimentação, transporte, saúde e educação.', categories: ['Moradia', 'Alimentação', 'Transporte', 'Saúde', 'Educação'] },
  { title: 'Desejos', percent: 30, description: 'Lazer e outras despesas variáveis.', categories: ['Lazer', 'Outras despesas'] },
  { title: 'Reserva', percent: 20, description: 'Meta de saldo disponível para guardar ou investir.', categories: [] },
];
