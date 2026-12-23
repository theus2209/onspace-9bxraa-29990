import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowDownLeft, ArrowUpRight, Check, Repeat2 } from 'lucide-react';
import { useFinance } from '@/components/features/FinanceProvider';
import Modal from '@/components/features/Modal';
import FormField from '@/components/forms/FormField';
import { transactionSchema, type TransactionValues } from '@/lib/validations';
import { currentDate, monthKey } from '@/lib/finance';
import { ACCOUNTS, CATEGORIES } from '@/constants/finance';

export default function TransactionForm() {
  const { editing, save, setFormOpen, hydrated, storageReady, newType, month, saving } = useFinance();
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<TransactionValues>({ resolver: zodResolver(transactionSchema), defaultValues: editing || { description: '', amount: undefined, type: newType, category: CATEGORIES[newType][0], date: month === monthKey() ? currentDate() : `${month}-01`, account: ACCOUNTS[0], paid: false, recurring: false } });
  const type = watch('type');
  const accessibility = (name: keyof TransactionValues) => ({ 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `${name}-error` : undefined });
  return <Modal title={editing ? editing.type === 'income' ? 'Editar receita' : 'Editar despesa' : newType === 'income' ? 'Nova receita' : 'Nova despesa'} onClose={() => { if (!saving) setFormOpen(false); }}>
    <form onSubmit={handleSubmit(save)} className="space-y-5" noValidate>

      <fieldset><legend className="mb-2 text-sm font-semibold">Tipo de lançamento</legend><div className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-1">
        {(['expense', 'income'] as const).map(value => <button key={value} type="button" aria-pressed={type === value} className={`flex min-h-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold ${type === value ? 'bg-card shadow-sm ' + (value === 'income' ? 'text-income' : 'text-expense') : 'text-muted-foreground hover:text-foreground'}`} onClick={() => { setValue('type', value); setValue('category', CATEGORIES[value][0], { shouldValidate: true }); }}>{value === 'income' ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}{value === 'income' ? 'Receita' : 'Despesa'}</button>)}
      </div></fieldset>
      <FormField id="description" label="Descrição" error={errors.description?.message}><input id="description" className="field" placeholder={type === 'income' ? 'Ex.: Salário mensal' : 'Ex.: Compras no supermercado'} maxLength={100} {...register('description')} {...accessibility('description')} /></FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="amount" label="Valor (R$)" error={errors.amount?.message}><input id="amount" type="number" inputMode="decimal" step="0.01" min="0.01" className="field" placeholder="0,00" {...register('amount')} {...accessibility('amount')} /></FormField>
        <FormField id="date" label="Data" error={errors.date?.message}><input id="date" type="date" className="field" {...register('date')} {...accessibility('date')} /></FormField>
        <FormField id="category" label="Categoria" error={errors.category?.message}><select id="category" className="field" {...register('category')} {...accessibility('category')}>{CATEGORIES[type].map(category => <option key={category}>{category}</option>)}</select></FormField>
        <FormField id="account" label="Conta" error={errors.account?.message}><select id="account" className="field" {...register('account')} {...accessibility('account')}>{ACCOUNTS.map(account => <option key={account}>{account}</option>)}</select></FormField>
      </div>
      {type === 'expense' && <div className="rounded-xl border border-border p-4"><label className="flex min-h-11 cursor-pointer items-center gap-3 font-medium"><input type="checkbox" className="h-5 w-5 accent-primary" {...register('recurring')} /><Repeat2 size={18} className="text-primary" />Despesa fixa</label><p className="text-sm text-muted-foreground">Identifica um gasto recorrente; não cria lançamentos automaticamente.</p></div>}
      <div className="flex justify-end gap-3 border-t border-border pt-5"><button type="button" className="secondary-button" disabled={saving || isSubmitting} onClick={() => setFormOpen(false)}>Cancelar</button><button type="submit" disabled={!hydrated || !storageReady || isSubmitting} className="primary-button"><Check size={18} />{saving || isSubmitting ? 'Salvando…' : type === 'income' ? 'Salvar receita' : 'Salvar despesa'}</button></div>
    </form>
  </Modal>;
}
