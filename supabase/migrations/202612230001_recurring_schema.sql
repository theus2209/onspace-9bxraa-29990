-- Modelos privados de despesas fixas e ocorrências mensais.
create table if not exists public.finance_recurrences (
  user_id uuid not null references public.user_profiles(id) on delete cascade,
  id text not null,
  description text not null,
  amount numeric(14,2) not null check (amount > 0),
  category text not null,
  account text not null,
  start_date date not null,
  end_month date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, id),
  check (end_month is null or end_month = date_trunc('month', end_month)::date)
);
alter table public.finance_recurrences enable row level security;
-- Cada titular consulta, cria e encerra apenas as próprias repetições.
create policy "authenticated_select_own_recurrences" on public.finance_recurrences
  for select to authenticated using (user_id = auth.uid());
create policy "authenticated_insert_own_recurrences" on public.finance_recurrences
  for insert to authenticated with check (user_id = auth.uid());
create policy "authenticated_update_own_recurrences" on public.finance_recurrences
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
-- Sem acesso anônimo ou exclusão de modelos: preservar o histórico.
alter table public.finance_transactions add column if not exists recurrence_id text;
alter table public.finance_transactions add column if not exists recurrence_month date;
alter table public.finance_transactions add column if not exists recurrence_excluded boolean not null default false;
alter table public.finance_transactions add constraint finance_transactions_recurrence_fkey
  foreign key (user_id, recurrence_id) references public.finance_recurrences(user_id, id);
create unique index if not exists finance_transactions_recurrence_month_idx
  on public.finance_transactions(user_id, recurrence_id, recurrence_month);
create trigger finance_recurrences_touch_version before update on public.finance_recurrences
  for each row execute function public.finance_touch_version();
