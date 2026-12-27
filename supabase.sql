-- Execute no SQL Editor de um projeto Supabase novo.
-- Depois cadastre os dois usuários em Authentication > Users e insira seus UUIDs abaixo.
create table public.ct_members (user_id uuid primary key references auth.users(id) on delete cascade, name text not null);
create table public.ct_weeks (owner uuid not null references auth.users(id) on delete cascade, week date not null, data jsonb not null default '{}'::jsonb, primary key(owner,week));
alter table public.ct_members enable row level security;
alter table public.ct_weeks enable row level security;
create function public.ct_is_member() returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.ct_members where user_id = auth.uid());
$$;
revoke all on function public.ct_is_member() from public;
grant execute on function public.ct_is_member() to authenticated;
revoke all on public.ct_members, public.ct_weeks from anon, authenticated;
grant select on public.ct_members to authenticated;
grant select, insert, update, delete on public.ct_weeks to authenticated;
create policy ct_members_read on public.ct_members for select to authenticated using (public.ct_is_member());
create policy ct_weeks_read on public.ct_weeks for select to authenticated using (public.ct_is_member());
create policy ct_weeks_insert on public.ct_weeks for insert to authenticated with check (public.ct_is_member() and owner = auth.uid());
create policy ct_weeks_update on public.ct_weeks for update to authenticated using (public.ct_is_member() and owner = auth.uid()) with check (public.ct_is_member() and owner = auth.uid());
create policy ct_weeks_delete on public.ct_weeks for delete to authenticated using (public.ct_is_member() and owner = auth.uid());
-- Execute separadamente após substituir os UUIDs reais dos usuários:
-- insert into public.ct_members(user_id,name) values ('UUID_1','Seu nome'),('UUID_2','Nome da esposa');
