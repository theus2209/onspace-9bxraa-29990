import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import FormField from '@/components/forms/FormField';
import { credentialsSchema, emailSchema } from '@/lib/authValidations';
import type { AuthCredentials } from '@/types/auth';

interface AuthCredentialsFormProps { mode: 'login' | 'register'; busy: boolean; onSubmit: (values: AuthCredentials) => Promise<void> }
export default function AuthCredentialsForm({ mode, busy, onSubmit }: AuthCredentialsFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<AuthCredentials>({ resolver: zodResolver(mode === 'login' ? credentialsSchema : emailSchema), defaultValues: { email: '', password: '' } });
  return <form className="space-y-5" noValidate onSubmit={handleSubmit(onSubmit)}>
    <FormField id="email" label="E-mail" error={errors.email?.message}><input id="email" type="email" autoComplete="email" className="field" placeholder="voce@exemplo.com" disabled={busy} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} {...register('email')} /></FormField>
    {mode === 'login' && <FormField id="password" label="Senha" error={errors.password?.message}><input id="password" type="password" autoComplete="current-password" className="field" disabled={busy} aria-invalid={!!errors.password} aria-describedby={errors.password ? 'password-error' : undefined} {...register('password')} /></FormField>}
    <button className="primary-button w-full" type="submit" disabled={busy}>{busy ? 'Aguarde…' : mode === 'login' ? 'Entrar na minha conta' : 'Enviar código de confirmação'}<ArrowRight size={18} /></button>
  </form>;
}
