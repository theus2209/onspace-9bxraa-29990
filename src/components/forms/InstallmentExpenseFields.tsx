import { CircleAlert, CreditCard } from 'lucide-react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import FormField from '@/components/forms/FormField';
import { currency, monthLabel, shiftMonth } from '@/lib/finance';
import { estimateInstallments, type InstallmentValueMode } from '@/lib/installments';
import type { TransactionValues } from '@/lib/validations';
import type { Transaction } from '@/types/finance';

interface InstallmentExpenseFieldsProps {
  register: UseFormRegister<TransactionValues>; editing: Transaction | null;
  enabled: boolean; recurring: boolean; count: number; amount: number;
  mode: InstallmentValueMode; date: string; disabled: boolean; errors: FieldErrors<TransactionValues>;
}
export default function InstallmentExpenseFields({ register, editing, enabled, recurring, count, amount, mode, date, disabled, errors }: InstallmentExpenseFieldsProps) {
  if (editing) return editing.installmentId ? <section className="space-y-2 rounded-xl border border-border p-4" aria-label="Compra parcelada"><h3 className="flex items-center gap-2 font-semibold"><CreditCard size={18} className="text-primary" />Parcela {editing.installmentNumber}/{editing.installmentCount}</h3><p className="text-sm leading-relaxed text-muted-foreground">Alterações e pagamentos valem somente para esta parcela. A quantidade original e as outras parcelas serão preservadas.</p></section> : null;
  const estimate = enabled ? estimateInstallments(Number(amount), Number(count), mode) : null;
  const validMonth = /^\d{4}-(0[1-9]|1[0-2])-\d{2}$/.test(date);
  return <section className="space-y-3 rounded-xl border border-border p-4" aria-label="Compra parcelada">
    <label className="flex min-h-11 cursor-pointer items-center gap-3 font-medium"><input type="checkbox" className="h-5 w-5 accent-primary" disabled={disabled || recurring} {...register('installments')} aria-describedby="installments-help" aria-invalid={!!errors.installments} /><CreditCard size={18} className="text-primary" />Compra parcelada</label>
    <p id="installments-help" className="text-sm leading-relaxed text-muted-foreground">{recurring ? 'Desmarque “Despesa fixa” para cadastrar uma compra parcelada.' : 'Gera uma parcela por mês, começando na data informada e terminando na quantidade escolhida.'}</p>
    {errors.installments && <p className="flex items-start gap-2 text-sm text-destructive" role="alert"><CircleAlert size={16} className="shrink-0" />{errors.installments.message}</p>}
    {enabled && <>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="installmentCount" label="Quantidade de parcelas" error={errors.installmentCount?.message}><input id="installmentCount" className="field" type="number" inputMode="numeric" min={2} max={120} step={1} disabled={disabled} {...register('installmentCount')} aria-invalid={!!errors.installmentCount} aria-describedby={errors.installmentCount ? 'installmentCount-error' : undefined} /></FormField>
        <FormField id="installmentValueMode" label="Como informar o valor" error={errors.installmentValueMode?.message}><select id="installmentValueMode" className="field" disabled={disabled} {...register('installmentValueMode')}><option value="per-installment">Valor de cada parcela</option><option value="total">Valor total da compra</option></select></FormField>
      </div>
      {estimate && <div role="status" className="space-y-1 rounded-lg bg-secondary p-3 text-sm leading-relaxed text-secondary-foreground"><p className="font-semibold">{Number(count)} parcelas de {estimate.minimum === estimate.maximum ? currency(estimate.minimum) : `${currency(estimate.minimum)} a ${currency(estimate.maximum)}`}</p><p>Total da compra: {currency(estimate.total)}.</p>{estimate.higherCount > 0 && <p>As primeiras {estimate.higherCount} parcelas recebem R$ 0,01 a mais para preservar o total.</p>}{validMonth && <p>De {monthLabel(date.slice(0, 7))} a {monthLabel(shiftMonth(date.slice(0, 7), Number(count) - 1))}.</p>}</div>}
      <p className="text-sm leading-relaxed text-muted-foreground">Em meses sem o dia informado, usa o último dia do mês. Cada parcela tem pagamento independente.</p>
    </>}
  </section>;
}
