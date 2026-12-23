-- Ocorrências mensais idempotentes, privadas e com pagamentos independentes.
create or replace function public.finance_ensure_recurring(p_month date)
returns void language plpgsql security invoker set search_path = public as $$
declare
  owner_id uuid := auth.uid();
  item public.finance_transactions;
begin
  if owner_id is null then raise exception 'Autenticação necessária'; end if;
  if p_month is null or p_month <> date_trunc('month', p_month)::date then raise exception 'Mês inválido'; end if;
  -- Converter marcações antigas quando o titular consultar seus dados.
  for item in select * from public.finance_transactions where user_id = owner_id and recurring and type = 'expense' and recurrence_id is null order by id for update loop
    insert into public.finance_recurrences(user_id, id, description, amount, category, account, start_date)
    values (owner_id, item.id, item.description, item.amount, item.category, item.account, item.date)
    on conflict (user_id, id) do nothing;
    update public.finance_transactions set recurrence_id = item.id, recurrence_month = date_trunc('month', item.date)::date where user_id = owner_id and id = item.id;
  end loop;
  -- Gerar o histórico até hoje e o mês consultado, sem limitar a duração da série.
  insert into public.finance_transactions(user_id, id, description, amount, type, category, date, account, paid, recurring, recurrence_id, recurrence_month)
  select owner_id, gen_random_uuid()::text, r.description, r.amount, 'expense', r.category,
    months.month + (least(extract(day from r.start_date)::integer, extract(day from (months.month + interval '1 month' - interval '1 day'))::integer) - 1),
    r.account, false, true, r.id, months.month
  from public.finance_recurrences r
  cross join lateral (
    select d::date as month from generate_series(date_trunc('month', r.start_date), least(date_trunc('month', current_date), coalesce(r.end_month::timestamp, date_trunc('month', current_date))), interval '1 month') d
    union select p_month where p_month >= date_trunc('month', r.start_date)::date and (r.end_month is null or p_month <= r.end_month)
  ) months
  where r.user_id = owner_id
  on conflict (user_id, recurrence_id, recurrence_month) do nothing;
end;
$$;
revoke all on function public.finance_ensure_recurring(date) from public, anon;
grant execute on function public.finance_ensure_recurring(date) to authenticated;
