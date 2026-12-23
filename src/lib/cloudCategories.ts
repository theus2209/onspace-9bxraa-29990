import { getSupabaseClient } from '@/lib/api';
import { CATEGORIES } from '@/constants/finance';
import { categoryKey, categorySchema } from '@/lib/categoryValidations';
import type { CategoryDraft, CategoryOptions, PersonalCategory } from '@/types/category';
import type { Transaction } from '@/types/finance';

export async function fetchCategories(userId: string): Promise<PersonalCategory[]> {
  const records: PersonalCategory[] = [];
  for (let start = 0; ; start += 500) {
    const { data, error } = await getSupabaseClient().from('finance_categories').select('id,name,type').eq('user_id', userId).order('name').order('id').range(start, start + 499);
    if (error) throw error;
    const rows = data as PersonalCategory[];
    records.push(...rows);
    if (rows.length < 500) return records;
  }
}
export function mergeCategoryOptions(categories: CategoryDraft[], transactions: Transaction[]): CategoryOptions {
  const names = (type: Transaction['type']) => [...new Set([...CATEGORIES[type], ...categories.filter(c => c.type === type).map(c => c.name), ...transactions.filter(t => t.type === type).map(t => t.category)])];
  return { income: names('income'), expense: names('expense') };
}
export async function createCategory(userId: string, draft: CategoryDraft): Promise<PersonalCategory> {
  const category = categorySchema.parse(draft);
  const { data, error } = await getSupabaseClient().from('finance_categories').insert({ ...category, user_id: userId }).select('id,name,type').single();
  if (error) throw error;
  return data as PersonalCategory;
}
export async function importCategories(userId: string, categories: CategoryDraft[]) {
  const options = mergeCategoryOptions(await fetchCategories(userId), []);
  for (const draft of categories) {
    const category = categorySchema.parse(draft);
    if (options[category.type].some(name => categoryKey(name) === categoryKey(category.name))) continue;
    const { error } = await getSupabaseClient().from('finance_categories').insert({ ...category, user_id: userId });
    if (error && error.code !== '23505') throw error;
    options[category.type].push(category.name);
  }
}
