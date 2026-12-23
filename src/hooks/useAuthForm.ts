import { useCallback, useState } from 'react';
import { toast } from 'sonner';
import { useAuth } from '@/components/features/AuthProvider';
import { authError } from '@/lib/auth';
import type { AuthCredentials, RegistrationValues } from '@/types/auth';

export function useAuthForm() {
  const auth = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const execute = useCallback(async (action: () => Promise<unknown>) => {
    setBusy(true); setError('');
    return action().then(() => true).catch(reason => { const message = authError(reason); setError(message); toast.error(message); return false; }).finally(() => setBusy(false));
  }, []);
  const submitCredentials = async (values: AuthCredentials) => {
    if (mode === 'login') { if (await execute(() => auth.signIn(values.email, values.password))) toast.success('Acesso realizado.'); }
    else { if (await execute(() => auth.sendOtp(values.email))) { setEmail(values.email); setCodeSent(true); toast.success('Código enviado. Verifique seu e-mail.'); } }
  };
  const submitVerification = async (values: RegistrationValues) => {
    if (await execute(() => auth.verifyRegistration(email, values.token, values.password))) { setCodeSent(false); toast.success('Conta criada. Seus dados serão salvos na nuvem.'); }
  };
  const resend = async () => { if (await execute(() => auth.sendOtp(email))) toast.success('Novo código enviado por e-mail.'); };
  const changeMode = () => { setMode(previous => previous === 'login' ? 'register' : 'login'); setCodeSent(false); setError(''); };
  return { mode, email, codeSent, busy, error, submitCredentials, submitVerification, resend, changeMode };
}
