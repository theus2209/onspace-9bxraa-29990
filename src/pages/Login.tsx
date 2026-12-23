import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CircleAlert } from 'lucide-react';
import { useAuth } from '@/components/features/AuthProvider';
import { useAuthForm } from '@/hooks/useAuthForm';
import AuthCredentialsForm from '@/components/forms/AuthCredentialsForm';
import OtpVerificationForm from '@/components/forms/OtpVerificationForm';
import LoginOverview from '@/components/features/LoginOverview';

export default function Login() {
  const { user, loading } = useAuth();
  const form = useAuthForm();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { from?: unknown } | null;
  const requested = typeof state?.from === 'string' ? state.from : '/';
  const destination = requested.startsWith('/') && !requested.startsWith('//') && !/^\/login(?:[/?#]|$)/.test(requested) ? requested : '/';
  useEffect(() => { if (!loading && user && !form.busy && !form.error && !form.codeSent) navigate(destination, { replace: true }); }, [user, loading, form.busy, form.error, form.codeSent, navigate, destination]);
  return <main className="flex min-h-screen items-center justify-center p-4 sm:p-8"><div className="panel grid w-full max-w-5xl overflow-hidden lg:grid-cols-[1.1fr_1fr]">
    <LoginOverview /><section className="flex flex-col justify-center p-6 sm:p-8 lg:p-12"><h2 className="text-2xl font-bold">{form.codeSent ? 'Confirme seu e-mail' : form.mode === 'login' ? 'Acesse sua conta' : 'Crie sua conta'}</h2><p className="mb-6 mt-3 leading-relaxed text-muted-foreground">{form.codeSent ? `Enviamos um código para ${form.email}. Ele é válido por 1 hora.` : form.mode === 'login' ? 'Entre com o mesmo e-mail em outro dispositivo para continuar de onde parou.' : 'Confirme seu e-mail e defina uma senha para proteger seus lançamentos.'}</p>
      {form.error && <p className="mb-5 flex gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-3" role="alert"><CircleAlert size={20} className="shrink-0 text-destructive" />{form.error}</p>}
      {form.codeSent ? <OtpVerificationForm busy={form.busy} onSubmit={form.submitVerification} onResend={form.resend} /> : <AuthCredentialsForm key={form.mode} mode={form.mode} busy={form.busy || loading} onSubmit={form.submitCredentials} />}
      <button type="button" className="mt-5 min-h-11 text-base font-medium text-primary hover:opacity-70" disabled={form.busy} onClick={form.changeMode}>{form.mode === 'login' ? 'Ainda não tenho conta — criar conta' : 'Já tenho conta — entrar'}</button>
      <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Seus dados antigos deste navegador não serão apagados. Você poderá importá-los após entrar.</p>
    </section></div></main>;
}
