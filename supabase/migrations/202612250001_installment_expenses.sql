-- Compras parceladas: metadados privados e geração mensal atômica; nenhum lançamento existente é modificado.
alter table public.finance_transactions add column if not exists installment_id text;
alter table public.finance_transactions add column if not exists installment_number integer;
alter table public.finance_transactions add column if not exists installment_count integer;
alter table public.finance_transactions add column if not exists installment_created_at timestamptz;
alter table public.finance_transactions add constraint finance_transactions_installment_check check (
  (installment_id is null and installment_number is null and installment_count is null and installment_created_at is null)
  or (installment_id is not null and installment_number is not null and installment_count is not null and installment_created_at is not null
    and installment_count between 2 and 120 and installment_number between 1 and installment_count
    and type = 'expense' and not recurring and recurrence_id is null)
);
create unique index if not exists finance_transactions_installment_idx on public.finance_transactions (user_id, installment_id, installment_number);
create or replace function public.finance_create_installments(p_draft jsonb, p_request_id text)
returns void language plpgsql security invoker set search_path = public as $$
declare
  owner_id uuid := auth.uid();
  count_value integer := (p_draft->>'installment_count')::integer;
  mode_value text := p_draft->>'installment_value_mode';
  start_date date := (p_draft->>'date')::date;
  amount_value numeric := (p_draft->>'amount')::numeric;
  cents bigint;
  base_cents bigint;
  remainder_cents bigint;
  purchase_created_at timestamptz := clock_timestamp();
begin
  if owner_id is null then raise exception 'Autenticação necessária'; end if;
  if p_request_id is null or char_length(p_request_id) not between 1 and 100
    or count_value is null or count_value not between 2 and 120 or start_date is null
    or mode_value is null or mode_value not in ('per-installment', 'total')
    or amount_value is null or amount_value < 0.01 or amount_value > 999999999
    or p_draft->>'type' is distinct from 'expense' or coalesce((p_draft->>'recurring')::boolean, false)
    or char_length(trim(coalesce(p_draft->>'description', ''))) not between 2 and 100
    or coalesce(p_draft->>'category', '') = '' or coalesce(p_draft->>'account', '') = ''
    then raise exception 'Informe uma despesa válida e de 2 a 120 parcelas, sem marcar despesa fixa.'; end if;
  -- A mesma solicitação não cria parcelas duplicadas, mesmo em chamadas simultâneas.
  perform pg_advisory_xact_lock(hashtextextended(owner_id::text || ':' || p_request_id, 0));
  if exists (select 1 from public.finance_transactions where user_id = owner_id and installment_id = p_request_id) then return; end if;
  cents := round(amount_value * 100)::bigint;
  if mode_value = 'total' and cents < count_value then raise exception 'O valor total deve permitir pelo menos R$ 0,01 por parcela.'; end if;
  base_cents := case when mode_value = 'total' then cents / count_value else cents end;
  remainder_cents := case when mode_value = 'total' then cents % count_value else 0 end;
  insert into public.finance_transactions(user_id, id, description, amount, type, category, date, account, paid, recurring, installment_id, installment_number, installment_count, installment_created_at, created_at)
  select owner_id, gen_random_uuid()::text, trim(p_draft->>'description'),
    (base_cents + case when n <= remainder_cents then 1 else 0 end)::numeric / 100,
    'expense', p_draft->>'category',
    due_month::date + (least(extract(day from start_date)::integer, extract(day from (due_month + interval '1 month' - interval '1 day'))::integer) - 1),
    p_draft->>'account', case when n = 1 then coalesce((p_draft->>'paid')::boolean, false) else false end, false,
    p_request_id, n, count_value, purchase_created_at, purchase_created_at
  from generate_series(1, count_value) n
  cross join lateral (select date_trunc('month', start_date) + (n - 1) * interval '1 month' as due_month) schedule;
end;
$$;
create or replace function public.finance_save_installment(p_draft jsonb, p_id text, p_version timestamptz)
returns void language plpgsql security invoker set search_path = public as $$
declare
  owner_id uuid := auth.uid();
  item public.finance_transactions;
begin
  if owner_id is null then raise exception 'Autenticação necessária'; end if;
  select * into item from public.finance_transactions where user_id = owner_id and id = p_id for update;
  if not found or item.installment_id is null or item.updated_at is distinct from p_version then raise exception 'Este lançamento mudou em outro dispositivo. Atualize os dados e reabra a edição.'; end if;
  if p_draft->>'type' is distinct from 'expense' or coalesce((p_draft->>'recurring')::boolean, false)
    or date_trunc('month', (p_draft->>'date')::date)::date is distinct from date_trunc('month', item.date)::date
    then raise exception 'Mantenha a parcela como despesa no mesmo mês, sem marcar despesa fixa.'; end if;
  perform public.finance_save_transaction(p_draft, p_id, p_version, false);
end;
$$;
-- Reutilizar RLS e associação a user_profiles; nenhum acesso público ou privilégio adicional às tabelas.
revoke all on function public.finance_create_installments(jsonb, text) from public, anon;
revoke all on function public.finance_save_installment(jsonb, text, timestamptz) from public, anon;
grant execute on function public.finance_create_installments(jsonb, text) to authenticated, service_role;
grant execute on function public.finance_save_installment(jsonb, text, timestamptz) to authenticated, service_role;
notify pgrst, 'reload schema';
