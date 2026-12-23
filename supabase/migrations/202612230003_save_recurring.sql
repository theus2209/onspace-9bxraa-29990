-- Salvar o mês e interromper os seguintes atomicamente, com controle de versão.
create or replace function public.finance_save_transaction(p_draft jsonb, p_id text default null, p_version timestamptz default null, p_stop_future boolean default false)
returns void language plpgsql security invoker set search_path = public as $$
declare
  owner_id uuid := auth.uid();
  item public.finance_transactions;
  series public.finance_recurrences;
  transaction_id text := coalesce(p_id, gen_random_uuid()::text);
  series_id text;
  occurrence_month date;
  draft_date date := (p_draft->>'date')::date;
  draft_type text := p_draft->>'type';
  is_fixed boolean := coalesce((p_draft->>'recurring')::boolean, false) and draft_type = 'expense';
begin
  if owner_id is null then raise exception 'Autenticação necessária'; end if;
  if draft_date is null or draft_type not in ('income', 'expense') or coalesce((p_draft->>'amount')::numeric, 0) <= 0 or length(trim(coalesce(p_draft->>'description', ''))) < 2 then raise exception 'Dados do lançamento inválidos'; end if;
  if p_id is not null then
    select * into item from public.finance_transactions where user_id = owner_id and id = p_id for update;
    if not found or item.updated_at is distinct from p_version or item.recurrence_excluded then raise exception 'Este lançamento mudou em outro dispositivo. Atualize os dados e reabra a edição.'; end if;
    series_id := item.recurrence_id;
    occurrence_month := item.recurrence_month;
  end if;
  if series_id is not null then
    select * into series from public.finance_recurrences where user_id = owner_id and id = series_id for update;
    if draft_type <> 'expense' or date_trunc('month', draft_date)::date <> occurrence_month then raise exception 'Mantenha a despesa no mesmo mês da repetição.'; end if;
    if series.end_month is not null and occurrence_month > series.end_month then raise exception 'A repetição mudou em outro dispositivo. Atualize os dados.'; end if;
    is_fixed := true;
  elsif is_fixed then
    series_id := transaction_id;
    occurrence_month := date_trunc('month', draft_date)::date;
    insert into public.finance_recurrences(user_id, id, description, amount, category, account, start_date)
    values (owner_id, series_id, trim(p_draft->>'description'), (p_draft->>'amount')::numeric, p_draft->>'category', p_draft->>'account', draft_date);
  end if;
  if p_stop_future and series_id is not null then
    update public.finance_recurrences set end_month = least(coalesce(end_month, occurrence_month), occurrence_month) where user_id = owner_id and id = series_id;
  end if;
  if p_id is null then
    insert into public.finance_transactions(user_id, id, description, amount, type, category, date, account, paid, recurring, sort_order, recurrence_id, recurrence_month)
    values (owner_id, transaction_id, trim(p_draft->>'description'), (p_draft->>'amount')::numeric, draft_type, p_draft->>'category', draft_date, p_draft->>'account', coalesce((p_draft->>'paid')::boolean, false), is_fixed, (p_draft->>'sort_order')::double precision, series_id, occurrence_month);
  else
    update public.finance_transactions set description = trim(p_draft->>'description'), amount = (p_draft->>'amount')::numeric, type = draft_type, category = p_draft->>'category', date = draft_date, account = p_draft->>'account', paid = coalesce((p_draft->>'paid')::boolean, false), recurring = is_fixed, sort_order = (p_draft->>'sort_order')::double precision, recurrence_id = series_id, recurrence_month = occurrence_month
    where user_id = owner_id and id = p_id;
  end if;
end;
$$;
revoke all on function public.finance_save_transaction(jsonb, text, timestamptz, boolean) from public, anon;
grant execute on function public.finance_save_transaction(jsonb, text, timestamptz, boolean) to authenticated;
