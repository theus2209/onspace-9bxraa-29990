import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { UseFormRegister } from 'react-hook-form';
import { useFinance } from '@/components/features/FinanceProvider';
import FormField from '@/components/forms/FormField';
import CategoryCreateForm from '@/components/forms/CategoryCreateForm';
import CategorySyncStatus from '@/components/features/CategorySyncStatus';
import type { TransactionValues } from '@/lib/validations';
import type { TransactionType } from '@/types/finance';

interface CategorySelectFieldProps { type: TransactionType; register: UseFormRegister<TransactionValues>; error?: string; disabled: boolean; onCreated: (name: string) => void }
export default function CategorySelectField({ type, register, error, disabled, onCreated }: CategorySelectFieldProps) {
  const { categoryOptions, categoriesReady, categorySaving } = useFinance();
  const [open, setOpen] = useState(false);
  return <FormField id="category" label="Categoria" error={error}>
    <select id="category" className="field" disabled={disabled} {...register('category')} aria-invalid={!!error} aria-describedby={error ? 'category-error' : undefined}>{categoryOptions[type].map(name => <option key={name}>{name}</option>)}</select>
    <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium text-primary hover:bg-secondary disabled:opacity-40" disabled={disabled || !categoriesReady || categorySaving} onClick={() => setOpen(true)}><Plus size={16} />Adicionar categoria</button>
    <CategorySyncStatus />
    {open && <CategoryCreateForm initialType={type} lockType onClose={() => setOpen(false)} onCreated={onCreated} />}
  </FormField>;
}
