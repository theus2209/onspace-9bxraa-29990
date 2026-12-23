import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ShieldCheck } from 'lucide-react';
import FormField from '@/components/forms/FormField';
import { registrationSchema } from '@/lib/authValidations';
import type { RegistrationValues } from '@/types/auth';

interface OtpVerificationFormProps { busy: boolean; onSubmit: (values: RegistrationValues) => Promise<void>; onResend: () => Promise<void> }
export default function OtpVerificationForm({ busy, onSubmit, onResend }: OtpVerificationFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<RegistrationValues>({ resolver: zodResolver(registrationSchema) });
  return <form className="space-y-4" noValidate onSubmit={handleSubmit(onSubmit)}>
    <FormField id="token" label="Código de 4 dígitos" error={errors.token?.message}><input id="token" className="field tracking-[0.4em]" inputMode="numeric" autoComplete="one-time-code" maxLength={4} disabled={busy} aria-invalid={!!errors.token} aria-describedby={errors.token ? 'token-error' : undefined} {...register('token')} /></FormField>
    <FormField id="password" label="Crie uma senha (mínimo 6 caracteres)" error={errors.password?.message}><input id="password" className="field" type="password" autoComplete="new-password" disabled={busy} aria-invalid={!!errors.password} aria-describedby={errors.password ? 'password-error' : undefined} {...register('password')} /></FormField>
    <FormField id="confirmPassword" label="Confirme a senha" error={errors.confirmPassword?.message}><input id="confirmPassword" className="field" type="password" autoComplete="new-password" disabled={busy} aria-invalid={!!errors.confirmPassword} aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined} {...register('confirmPassword')} /></FormField>
    <button className="primary-button w-full" type="submit" disabled={busy}><ShieldCheck size={18} />{busy ? 'Confirmando…' : 'Confirmar e criar conta'}</button>
    <button className="secondary-button w-full" type="button" onClick={onResend} disabled={busy}>Reenviar código</button>
  </form>;
}
