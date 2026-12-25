import { z } from 'zod';
import { categorySchema } from '@/lib/categoryValidations';
import { recurrenceMonthSchema, recurrenceSchema } from '@/lib/recurrenceValidations';
import { installmentMetadataSchema } from '@/lib/installmentValidations';

export const transactionSchema = z.object({
  description: z.string().trim().min(2, 'Informe uma descrição com pelo menos 2 caracteres.').max(100, 'Use até 100 caracteres.'),
  amount: z.coerce.number().positive('Informe um valor maior que zero.').max(999999999, 'O valor é muito alto.'),
  type: z.enum(['income', 'expense']),
  category: z.string().trim().min(1, 'Selecione uma categoria.').max(60, 'Use até 60 caracteres na categoria.'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Informe uma data válida.').refine(value => { const date = new Date(`${value}T12:00:00`); return !Number.isNaN(date.getTime()) && `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}` === value; }, 'Informe uma data válida.'),
  account: z.string().min(1, 'Selecione uma conta.'),
  paid: z.boolean().optional(),
  recurring: z.boolean().optional(),
  stopFuture: z.boolean().optional(),
  installments: z.boolean().optional(),
  installmentCount: z.coerce.number().optional(),
  installmentValueMode: z.enum(['per-installment', 'total']).optional(),
}).superRefine((value, context) => {
  // Campos ocultos não bloqueiam o cadastro de uma despesa comum ou fixa.
  if (!value.installments) return;
  if (value.type !== 'expense' || value.recurring) context.addIssue({ code: 'custom', message: 'Compra parcelada não pode ser uma receita ou despesa fixa.', path: ['installments'] });
  const count = value.installmentCount;
  if (count === undefined || !Number.isInteger(count) || count < 2 || count > 120) context.addIssue({ code: 'custom', message: 'Informe uma quantidade inteira de 2 a 120 parcelas.', path: ['installmentCount'] });
  if (!value.installmentValueMode) context.addIssue({ code: 'custom', message: 'Selecione como informar o valor.', path: ['installmentValueMode'] });
  if (value.installmentValueMode === 'total' && count !== undefined && Math.round(value.amount * 100) < count) context.addIssue({ code: 'custom', message: 'O total deve permitir pelo menos R$ 0,01 por parcela.', path: ['amount'] });
  if (Math.abs(value.amount * 100 - Math.round(value.amount * 100)) >= 0.00001) context.addIssue({ code: 'custom', message: 'Use no máximo 2 casas decimais.', path: ['amount'] });
});
export type TransactionValues = z.infer<typeof transactionSchema>;

export const storedFinanceSchema = z.object({
  isDemo: z.boolean(),
  categories: z.array(categorySchema).optional(),
  recurrences: z.array(recurrenceSchema).optional(),
  transactions: z.array(transactionSchema.and(installmentMetadataSchema).and(z.object({
    id: z.string().min(1), order: z.number().finite().optional(), createdAt: z.string().datetime({ offset: true }).optional(),
    recurrenceId: z.string().min(1).optional(), recurrenceMonth: recurrenceMonthSchema.optional(), recurrenceEnd: recurrenceMonthSchema.optional(), recurrenceExcluded: z.boolean().optional(),
  }))),
}).refine(data => new Set(data.transactions.map(t => t.id)).size === data.transactions.length, {
  message: 'O arquivo contém lançamentos duplicados.',
}).refine(data => data.transactions.every(t => !t.installmentId || (t.type === 'expense' && !t.recurring && !t.recurrenceId)), {
  message: 'O arquivo contém parcelas incompatíveis com despesas fixas ou receitas.',
}).refine(data => {
  const installments = data.transactions.filter(t => t.installmentId);
  return new Set(installments.map(t => JSON.stringify([t.installmentId, t.installmentNumber]))).size === installments.length;
}, { message: 'O arquivo contém parcelas duplicadas.' }).refine(data => data.transactions.every(t => !t.recurrenceId || (t.recurrenceMonth && data.recurrences?.some(r => r.id === t.recurrenceId))), {
  message: 'O arquivo não contém os modelos das despesas fixas.',
}).refine(data => new Set((data.recurrences || []).map(r => r.id)).size === (data.recurrences || []).length, {
  message: 'O arquivo contém repetições duplicadas.',
});
