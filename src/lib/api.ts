import { createClient } from '@supabase/supabase-js';

export const cloudConfigured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);
let client: ReturnType<typeof createClient> | undefined;

export function getSupabaseClient() {
  if (!cloudConfigured) throw new Error('A configuração do OnSpace Cloud não está disponível.');
  client ??= createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY,
    { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, flowType: 'pkce' } },
  );
  return client;
}
