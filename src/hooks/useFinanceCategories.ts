import { useCallback, useMemo, useRef } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { createCategory, fetchCategories, mergeCategoryOptions } from '@/lib/cloudCategories';
import { cloudErrorMessage } from '@/lib/cloudErrors';
import { createCategorySchema } from '@/lib/categoryValidations';
import type { CategoryDraft, PersonalCategory } from '@/types/category';
import type { Transaction } from '@/types/finance';

export function useFinanceCategories(userId: string, transactions: Transaction[]) {
  const client = useQueryClient();
  const locked = useRef(false);
  const key = useMemo(() => ['finance-categories', userId], [userId]);
  const query = useQuery({ queryKey: key, queryFn: () => fetchCategories(userId), enabled: !!userId, staleTime: 5000, refetchInterval: 10000, refetchIntervalInBackground: false, refetchOnWindowFocus: true, retry: 1 });
  const categoryOptions = useMemo(() => mergeCategoryOptions(query.data || [], transactions), [query.data, transactions]);
  const mutation = useMutation({
    mutationFn: (draft: CategoryDraft) => createCategory(userId, createCategorySchema(categoryOptions).parse(draft)),
    onSuccess: category => { client.setQueryData<PersonalCategory[]>(key, current => [...(current || []).filter(c => c.id !== category.id), category]); void client.invalidateQueries({ queryKey: key }); toast.success('Categoria salva na sua conta.'); },
    onError: (error: unknown) => {
      console.error('Falha ao cadastrar categoria', error);
      const duplicate = typeof error === 'object' && error !== null && 'code' in error && error.code === '23505';
      toast.error(duplicate ? 'Esta categoria já existe. Atualize a lista e escolha outro nome.' : cloudErrorMessage(error));
      void client.invalidateQueries({ queryKey: key });
    },
  });
  const addCategory = useCallback(async (draft: CategoryDraft) => {
    if (!userId || !query.data || query.isError || locked.current) return null;
    locked.current = true;
    return mutation.mutateAsync(draft).then(category => category.name).catch(() => null).finally(() => { locked.current = false; });
  }, [userId, query.data, query.isError, mutation.mutateAsync]);
  return { categoryOptions, customCategories: query.data || [], addCategory, categoriesReady: !!query.data && !query.isError, categorySaving: mutation.isPending, categoryError: query.isError ? cloudErrorMessage(query.error) : undefined, refreshCategories: query.refetch };
}
