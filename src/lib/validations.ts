import { z } from 'zod';
import { CATEGORIES } from '@/constants/finance';
import { recurrenceMonthSchema, recurrenceSchema } from '@/lib/recurrenceValidations';

export const transactionSchema = z.object({
  description: z.string().trim().min(2, 'Informe uma descrição com pelo menos 2 caracteres.').max(100, 'Use até 100 caracteres.'),
  amount: z.coerce.number().positive('Informe um valor maior que zero.').max(999999999, 'O valor é muito alto.'),
  type: z.enum(['income', 'expense']),
  category: z.string().min(1, 'Selecione uma categoria.'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Informe uma data válida.').refine(value => { const date = new Date(`${value}T12:00:00`); return !Number.isNaN(date.getTime()) && `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}` === value; }, 'Informe uma data válida.'),
  account: z.string().min(1, 'Selecione uma conta.'),
  paid: z.boolean().optional(),
  recurring: z.boolean().optional(),
  stopFuture: z.boolean().optional(),
}).refine(data => CATEGORIES[data.type].includes(data.category), { message: 'Selecione uma categoria para este tipo de lançamento.', path: ['category'] });
export type TransactionValues = z.infer<typeof transactionSchema>;
export const storedFinanceSchema = z.object({
  isDemo: z.boolean(),
  recurrences: z.array(recurrenceSchema).optional(),
  transactions: z.array(transactionSchema.and(z.object({ id: z.string().min(1), order: z.number().finite().optional(), recurrenceId: z.string().min(1).optional(), recurrenceMonth: recurrenceMonthSchema.optional(), recurrenceEnd: recurrenceMonthSchema.optional(), recurrenceExcluded: z.boolean().optional() }))),
}).refine(data => new Set(data.transactions.map(t => t.id)).size === data.transactions.length, {
  message: 'O arquivo contém lançamentos duplicados.',
}).refine(data => data.transactions.every(t => !t.recurrenceId || (t.recurrenceMonth && data.recurrences?.some(r => r.id === t.recurrenceId))), { message: 'O arquivo não contém os modelos das despesas fixas.' }).refine(data => new Set((data.recurrences || []).map(r => r.id)).size === (data.recurrences || []).length, { message: 'O arquivo contém repetições duplicadas.' });
