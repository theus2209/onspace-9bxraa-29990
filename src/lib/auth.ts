import type { User } from '@supabase/supabase-js';
import { getSupabaseClient } from '@/lib/api';
import type { AuthUser } from '@/types/auth';

export function mapSupabaseUser(user: User): AuthUser {
  return { id: user.id, email: user.email || '', username: user.user_metadata?.username || user.email?.split('@')[0] || 'Minha conta' };
}
export function authError(error: unknown): string {
  const message = error instanceof Error ? error.message : '';
  if (/invalid login credentials/i.test(message)) return 'E-mail ou senha incorretos.';
  if (/expired|invalid.*token|otp/i.test(message)) return 'Código inválido ou expirado. Solicite um novo código.';
  if (/rate limit|too many|security purposes/i.test(message)) return 'Aguarde um minuto antes de tentar novamente.';
  if (/email not confirmed/i.test(message)) return 'Confirme seu e-mail em “Criar conta” antes de entrar.';
  if (/fetch|network/i.test(message)) return 'Não foi possível conectar. Verifique sua internet e tente novamente.';
  return 'Não foi possível concluir o acesso. Verifique os dados e tente novamente.';
}
export const authService = {
  async signIn(email: string, password: string) {
    const { data, error } = await getSupabaseClient().auth.signInWithPassword({ email, password });
    if (error) throw error;
    return mapSupabaseUser(data.user);
  },
  async sendOtp(email: string) {
    const { error } = await getSupabaseClient().auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
    if (error) throw error;
  },
  async verifyRegistration(email: string, token: string, password: string) {
    const supabase = getSupabaseClient();
    const { error } = await supabase.auth.verifyOtp({ email, token, type: 'email' });
    if (error) throw error;
    const result = await supabase.auth.updateUser({ password, data: { username: email.split('@')[0] } });
    if (result.error) {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) console.error('Falha ao encerrar cadastro incompleto', signOutError.message);
      throw result.error;
    }
    return mapSupabaseUser(result.data.user);
  },
  async signOut() { const { error } = await getSupabaseClient().auth.signOut(); if (error) throw error; },
};
