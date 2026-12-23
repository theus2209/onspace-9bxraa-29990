import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';
import Modal from '@/components/features/Modal';
import CategorySyncStatus from '@/components/features/CategorySyncStatus';
import FormField from '@/components/forms/FormField';
import { createCategorySchema, type CategoryValues } from '@/lib/categoryValidations';
import type { TransactionType } from '@/types/finance';

interface CategoryCreateFormProps { initialType?: TransactionType; lockType?: boolean; onClose: () => void; onCreated?: (name: string) => void }
export default function CategoryCreateForm({ initialType = 'expense', lockType = false, onClose, onCreated }: CategoryCreateFormProps) {
  const { categoryOptions, addCategory, categoriesReady, categorySaving } = useFinance();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CategoryValues>({ resolver: zodResolver(createCategorySchema(categoryOptions)), defaultValues: { name: '', type: initialType } });
  const pending = categorySaving || isSubmitting;
  const submit = async (values: CategoryValues) => { const name = await addCategory(values); if (name) { onCreated?.(name); onClose(); } };
  return <Modal title="Nova categoria" onClose={() => { if (!pending) onClose(); }}>
    <p className="mb-5 leading-relaxed text-muted-foreground">Crie uma categoria para organizar seus lançamentos. Ela ficará disponível na sua conta em todos os dispositivos.</p>
    <CategorySyncStatus />
    <form noValidate className="space-y-5" onSubmit={event => { event.stopPropagation(); void handleSubmit(submit)(event); }}>
      <FormField id="category-type" label="Tipo de lançamento" error={errors.type?.message}>{lockType ? <><input type="hidden" {...register('type')} /><input id="category-type" className="field" value={initialType === 'income' ? 'Receita' : 'Despesa'} readOnly /></> : <select id="category-type" className="field" disabled={pending} {...register('type')}><option value="expense">Despesa</option><option value="income">Receita</option></select>}</FormField>
      <FormField id="category-name" label="Nome da categoria" error={errors.name?.message}><input id="category-name" className="field" placeholder={initialType === 'income' ? 'Ex.: Aluguéis recebidos' : 'Ex.: Animais de estimação'} maxLength={60} autoFocus disabled={pending} {...register('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'category-name-error' : undefined} /></FormField>
      <div className="flex justify-end gap-3 border-t border-border pt-5"><button type="button" className="secondary-button" disabled={pending} onClick={onClose}>Cancelar</button><button type="submit" className="primary-button" disabled={!categoriesReady || pending}><Check size={18} />{pending ? 'Salvando…' : 'Salvar categoria'}</button></div>
    </form>
  </Modal>;
}
