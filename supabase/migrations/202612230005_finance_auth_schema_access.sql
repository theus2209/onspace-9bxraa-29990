-- Corrigir a dependência de autenticação das rotinas financeiras.
-- Causa reproduzida com set local role authenticated:
-- permission denied for schema auth ao resolver auth.uid() nas funções security invoker.
-- Nenhum lançamento ou modelo é alterado por esta migração.

grant usage on schema public, auth to authenticated, service_role;
grant execute on function auth.uid() to authenticated, service_role;

-- As funções permanecem privadas; visitantes não podem executá-las.
revoke all on function public.finance_ensure_recurring(date) from public, anon;
revoke all on function public.finance_save_transaction(jsonb, text, timestamptz, boolean) from public, anon;
revoke all on function public.finance_reorder(jsonb) from public, anon;
grant execute on function public.finance_ensure_recurring(date) to authenticated, service_role;
grant execute on function public.finance_save_transaction(jsonb, text, timestamptz, boolean) to authenticated, service_role;
grant execute on function public.finance_reorder(jsonb) to authenticated, service_role;

-- RLS, security invoker e os filtros por auth.uid() continuam intactos.
-- Regressão verificada sem identidade ou dados pessoais:
-- authenticated resolve auth.uid() e as três rotinas rejeitam identidade ausente;
-- anon não executa rotinas e vê zero registros em ambas as tabelas.
notify pgrst, 'reload schema';
