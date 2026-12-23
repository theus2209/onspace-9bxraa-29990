import { z } from 'zod';
import type { CategoryOptions } from '@/types/category';

export const categoryKey = (name: string) => name.trim().replace(/\s+/g, ' ').toLocaleLowerCase('pt-BR');
export const categorySchema = z.object({
  name: z.string().trim().transform(name => name.replace(/\s+/g, ' ')).pipe(z.string().min(2, 'Informe pelo menos 2 caracteres.').max(60, 'Use até 60 caracteres.')),
  type: z.enum(['income', 'expense']),
});
export function createCategorySchema(options: CategoryOptions) {
  return categorySchema.refine(category => !options[category.type].some(name => categoryKey(name) === categoryKey(category.name)), { message: 'Esta categoria já existe para este tipo de lançamento.', path: ['name'] });
}
export type CategoryValues = z.infer<typeof categorySchema>;
