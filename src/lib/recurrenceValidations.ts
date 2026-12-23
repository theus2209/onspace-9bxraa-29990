import { z } from 'zod';

export const recurrenceMonthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Informe um mês válido.');
export const recurrenceSchema = z.object({
  id: z.string().min(1),
  description: z.string().trim().min(2).max(100),
  amount: z.number().positive().max(999999999),
  category: z.string().min(1),
  account: z.string().min(1),
  startDate: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/).refine(value => new Date(`${value}T12:00:00Z`).toISOString().slice(0, 10) === value, 'Data inicial inválida.'),
  endMonth: recurrenceMonthSchema.optional(),
  createdAt: z.string().datetime({ offset: true }).optional(),
}).refine(r => !r.endMonth || r.endMonth >= r.startDate.slice(0, 7), 'O término deve ser posterior ao início.');
