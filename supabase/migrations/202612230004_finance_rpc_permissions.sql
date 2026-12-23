-- Corrigir erro 403 de execução das rotinas financeiras no gateway do OnSpace Cloud.
-- Apenas permissões: nenhum lançamento ou histórico é alterado.
-- As funções continuam security invoker e usam auth.uid() para limitar cada operação ao titular.
grant usage on schema public to authenticated, service_role;

-- Negar execução pública e anônima, preservando o acesso privado existente.
revoke all on function public.finance_ensure_recurring(date) from public, anon;
revoke all on function public.finance_save_transaction(jsonb, text, timestamptz, boolean) from public, anon;
revoke all on function public.finance_reorder(jsonb) from public, anon;

-- Autorizar contas autenticadas e o papel servidor do gateway; nunca enviar a chave service_role ao navegador.
grant execute on function public.finance_ensure_recurring(date) to authenticated, service_role;
grant execute on function public.finance_save_transaction(jsonb, text, timestamptz, boolean) to authenticated, service_role;
grant execute on function public.finance_reorder(jsonb) to authenticated, service_role;

notify pgrst, 'reload schema';
