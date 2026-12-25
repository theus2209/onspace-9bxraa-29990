import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowDownLeft, ArrowUpRight, Check } from 'lucide-react';
import RecurringExpenseFields from '@/components/forms/RecurringExpenseFields';
import InstallmentExpenseFields from '@/components/forms/InstallmentExpenseFields';
import CategorySelectField from '@/components/forms/CategorySelectField';
import { useFinance } from '@/components/features/FinanceProvider';
import Modal from '@/components/features/Modal';
import FormField from '@/components/forms/FormField';
import { transactionSchema, type TransactionValues } from '@/lib/validations';
import { currentDate, monthKey } from '@/lib/finance';
import { ACCOUNTS } from '@/constants/finance';

export default function TransactionForm() {
  const { editing, save, setFormOpen, hydrated, storageReady, newType, month, saving, categoryOptions } = useFinance();
  const [installmentRequestId] = useState(() => crypto.randomUUID());
  const lockedMonth = editing?.installmentId ? editing.date.slice(0, 7) : editing?.recurrenceId ? editing.recurrenceMonth : undefined;
  const schema = transactionSchema.refine(values => categoryOptions[values.type].includes(values.category), { message: 'Selecione uma categoria para este tipo de lançamento.', path: ['category'] }).refine(values => !lockedMonth || values.date.slice(0, 7) === lockedMonth, { message: 'Mantenha o lançamento no mesmo mês da parcela ou repetição.', path: ['date'] });
  const { register, handleSubmit, watch, setValue, clearErrors, formState: { errors, isSubmitting } } = useForm<TransactionValues>({ resolver: zodResolver(schema), defaultValues: editing ? { ...editing, stopFuture: false, installments: false, installmentCount: editing.installmentCount ?? 2, installmentValueMode: 'per-installment' } : { installments: false, installmentCount: 2, installmentValueMode: 'per-installment', description: '', amount: undefined, type: newType, category: categoryOptions[newType][0], date: month === monthKey() ? currentDate() : `${month}-01`, account: ACCOUNTS[0], paid: false, recurring: false } });
  const type = watch('type');
  const installments = !!watch('installments');
  const installmentValueMode = watch('installmentValueMode') || 'per-installment';
  const amountLabel = editing?.installmentId ? 'Valor desta parcela (R$)' : installments ? installmentValueMode === 'total' ? 'Valor total da compra (R$)' : 'Valor de cada parcela (R$)' : 'Valor (R$)';
  const accessibility = (name: keyof TransactionValues) => ({ 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `${name}-error` : undefined });
  return <Modal title={editing ? editing.type === 'income' ? 'Editar receita' : 'Editar despesa' : newType === 'income' ? 'Nova receita' : 'Nova despesa'} onClose={() => { if (!saving) setFormOpen(false); }}>
    <form onSubmit={handleSubmit(values => save({ ...values, installmentRequestId }))} className="space-y-5" noValidate>

      <fieldset><legend className="mb-2 text-sm font-semibold">Tipo de lançamento</legend><div className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-1">
        {(['expense', 'income'] as const).map(value => <button key={value} type="button" aria-pressed={type === value} disabled={!!lockedMonth || saving} className={`flex min-h-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold ${type === value ? 'bg-card shadow-sm ' + (value === 'income' ? 'text-income' : 'text-expense') : 'text-muted-foreground hover:text-foreground'}`} onClick={() => { setValue('type', value); if (value === 'income') { setValue('installments', false); setValue('recurring', false); } setValue('category', categoryOptions[value][0], { shouldValidate: true }); }}>{value === 'income' ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}{value === 'income' ? 'Receita' : 'Despesa'}</button>)}
      </div></fieldset>
      <FormField id="description" label="Descrição" error={errors.description?.message}><input id="description" className="field" placeholder={type === 'income' ? 'Ex.: Salário mensal' : 'Ex.: Compras no supermercado'} maxLength={100} {...register('description')} {...accessibility('description')} /></FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="amount" label={amountLabel} error={errors.amount?.message}><input id="amount" type="number" inputMode="decimal" step="0.01" min="0.01" className="field" placeholder="0,00" {...register('amount')} {...accessibility('amount')} /></FormField>
        <FormField id="date" label="Data" error={errors.date?.message}><input id="date" type="date" min={lockedMonth ? `${lockedMonth}-01` : undefined} max={lockedMonth ? `${lockedMonth}-${new Date(Number(lockedMonth.slice(0, 4)), Number(lockedMonth.slice(5)), 0).getDate()}` : undefined} className="field" {...register('date')} {...accessibility('date')} /></FormField>
        <CategorySelectField type={type} register={register} error={errors.category?.message} disabled={saving || isSubmitting} onCreated={name => { setValue('category', name, { shouldDirty: true }); clearErrors('category'); }} />
        <FormField id="account" label="Conta" error={errors.account?.message}><select id="account" className="field" {...register('account')} {...accessibility('account')}>{ACCOUNTS.map(account => <option key={account}>{account}</option>)}</select></FormField>
      </div>
      {type === 'expense' && <InstallmentExpenseFields register={register} editing={editing} enabled={installments} recurring={!!watch('recurring')} count={Number(watch('installmentCount'))} amount={Number(watch('amount'))} mode={installmentValueMode} date={watch('date')} disabled={saving || isSubmitting} errors={errors} />}
      {type === 'expense' && !editing?.installmentId && <RecurringExpenseFields register={register} editing={editing} date={watch('date')} stopFuture={watch('stopFuture')} disabled={saving || isSubmitting || installments} />}
      <div className="flex justify-end gap-3 border-t border-border pt-5"><button type="button" className="secondary-button" disabled={saving || isSubmitting} onClick={() => setFormOpen(false)}>Cancelar</button><button type="submit" disabled={!hydrated || !storageReady || saving || isSubmitting} className="primary-button"><Check size={18} />{saving || isSubmitting ? 'Salvando…' : type === 'income' ? 'Salvar receita' : 'Salvar despesa'}</button></div>
    </form>
  </Modal>;
}
