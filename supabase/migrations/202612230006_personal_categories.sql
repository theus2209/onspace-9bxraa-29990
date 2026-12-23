-- Cadastro de categorias privadas; não altera lançamentos ou categorias existentes.
create table if not exists public.finance_categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.user_profiles(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 60 and name = btrim(name)),
  type text not null check (type in ('income', 'expense')),
  created_at timestamptz not null default now()
);
alter table public.finance_categories enable row level security;
create unique index if not exists finance_categories_owner_type_name_idx on public.finance_categories (user_id, type, lower(regexp_replace(btrim(name), '\s+', ' ', 'g')));
-- Consulta restrita ao titular.
create policy "authenticated_select_own_categories" on public.finance_categories for select to authenticated using (user_id = auth.uid());
-- Cadastro restrito ao titular.
create policy "authenticated_insert_own_categories" on public.finance_categories for insert to authenticated with check (user_id = auth.uid());
-- Sem políticas de visitantes, atualização ou exclusão: operações não disponibilizadas.
grant usage on schema public, auth to authenticated;
grant execute on function auth.uid() to authenticated;
grant select, insert on public.finance_categories to authenticated;
notify pgrst, 'reload schema';
