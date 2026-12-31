-- ============================================================
-- ACCESS RULES: who may read and change what
-- Run in the Supabase dashboard: SQL Editor -> New query -> paste everything -> Run.
-- Run it after supabase-schema.sql and supabase-careers.sql. It is safe to run more than once.
-- It changes rules only, never the saved data. If any step fails, nothing is changed.
--
-- It REPLACES every existing access rule on the eight tables below, so this file is the
-- one place to look. (Careers has its own rules in supabase-careers.sql.)
-- ============================================================
begin;

-- ---- Who is staff -------------------------------------------------------------------------
create or replace function public.is_staff() returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.users u
                 where u.id::text = auth.uid()::text and u.role in ('admin', 'moderator'));
$$;

create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.users u
                 where u.id::text = auth.uid()::text and u.role = 'admin');
$$;

-- ---- Start clean --------------------------------------------------------------------------
do $$
declare
  t text;
  p record;
begin
  foreach t in array array['posts','events','gallery','users','membership_applications','registrations','game_scores','analytics'] loop
    execute format('alter table public.%I enable row level security', t);
    for p in select policyname from pg_policies where schemaname = 'public' and tablename = t loop
      execute format('drop policy %I on public.%I', p.policyname, t);
    end loop;
  end loop;
end $$;

-- ---- News, events, gallery: everyone reads, staff write -----------------------------------
create policy "Public read posts"   on public.posts   for select using (true);
create policy "Staff write posts"   on public.posts   for all using (public.is_staff()) with check (public.is_staff());
create policy "Public read events"  on public.events  for select using (true);
create policy "Staff write events"  on public.events  for all using (public.is_staff()) with check (public.is_staff());
create policy "Public read gallery" on public.gallery for select using (true);
create policy "Staff write gallery" on public.gallery for all using (public.is_staff()) with check (public.is_staff());

-- ---- Profiles: you see and edit your own; staff see all; only admins delete ----------------
create policy "Read own or staff users" on public.users for select
  using (id::text = auth.uid()::text or public.is_staff());
create policy "Insert own user" on public.users for insert
  with check (id::text = auth.uid()::text);
create policy "Update own or staff users" on public.users for update
  using (id::text = auth.uid()::text or public.is_staff())
  with check (id::text = auth.uid()::text or public.is_staff());
create policy "Admins delete users" on public.users for delete using (public.is_admin());

-- Role and membership are decided by the association, not by the person themselves.
-- auth.uid() is empty in the SQL editor, so changes made there are always allowed.
create or replace function public.protect_user_role() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_email text;
begin
  if auth.uid() is null then
    return new;
  end if;

  if tg_op = 'INSERT' then
    -- New profiles start as a normal user. Confirmed association addresses start as admin;
    -- anyone else is made admin or moderator by an admin in the dashboard.
    select lower(email) into v_email from auth.users
      where id::text = new.id::text and email_confirmed_at is not null;
    new.role := case when v_email like '%@mongoliancenter.org' then 'admin' else 'user' end;
    new.membership_tier := null;
    new.membership_status := null;
    new.membership_updated_at := null;
    new.stripe_session_id := null;
    return new;
  end if;

  if new.role is distinct from old.role and not public.is_admin() then
    new.role := old.role;
  end if;
  if not public.is_staff() then
    new.membership_tier := old.membership_tier;
    new.membership_updated_at := old.membership_updated_at;
    new.stripe_session_id := old.stripe_session_id;
    if new.membership_status is distinct from 'canceled' then  -- members may cancel, nothing else
      new.membership_status := old.membership_status;
    end if;
  end if;
  return new;
end $$;

drop trigger if exists protect_user_role_trg on public.users;
create trigger protect_user_role_trg before insert or update on public.users
  for each row execute function public.protect_user_role();

-- ---- Membership applications: signed-in people send their own, staff decide ----------------
create policy "Send own application" on public.membership_applications for insert
  with check (user_id::text = auth.uid()::text and status = 'pending');
create policy "Read own or staff applications" on public.membership_applications for select
  using (user_id::text = auth.uid()::text or public.is_staff());
create policy "Staff update applications" on public.membership_applications for update
  using (public.is_staff()) with check (public.is_staff());
create policy "Staff delete applications" on public.membership_applications for delete using (public.is_staff());

-- ---- Event registrations: guests may register, only staff and the owner can read -----------
create policy "Anyone can register" on public.registrations for insert
  with check (user_id is null or user_id = 'guest' or user_id = auth.uid()::text);
create policy "Read own or staff registrations" on public.registrations for select
  using (user_id::text = auth.uid()::text or public.is_staff());
create policy "Staff update registrations" on public.registrations for update
  using (public.is_staff()) with check (public.is_staff());
create policy "Staff delete registrations" on public.registrations for delete using (public.is_staff());

-- Keeps the number of places right, stops at the capacity, and never lets a visitor decide
-- that a ticket is paid: free events are "completed", paid ones wait as "pending" for staff.
create or replace function public.count_registration() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  ev public.events%rowtype;
begin
  if tg_op = 'DELETE' then
    update public.events set registered_count = greatest(coalesce(registered_count, 0) - 1, 0) where id = old.event_id;
    return old;
  end if;

  select * into ev from public.events where id = new.event_id for update;
  if not found then
    raise exception 'EVENT_NOT_FOUND';
  end if;

  if auth.uid() is null and current_setting('request.jwt.claims', true) is null then
    null;  -- SQL editor: keep what was typed
  elsif not public.is_staff() then
    if coalesce(ev.capacity, 0) > 0 and coalesce(ev.registered_count, 0) >= ev.capacity
       and coalesce(ev.price, 0) = 0 then  -- somebody who already paid is never turned away here
      raise exception 'EVENT_FULL';
    end if;
    new.amount := coalesce(ev.price, 0);
    new.status := case when coalesce(ev.price, 0) > 0 then 'pending' else 'completed' end;
    new.created_at := now();
  end if;

  update public.events set registered_count = coalesce(registered_count, 0) + 1 where id = ev.id;
  return new;
end $$;

drop trigger if exists count_registration_trg on public.registrations;
create trigger count_registration_trg before insert or delete on public.registrations
  for each row execute function public.count_registration();

-- ---- Game scores: everyone reads and adds, staff clean up ----------------------------------
create policy "Public read scores" on public.game_scores for select using (true);
create policy "Anyone adds a score" on public.game_scores for insert
  with check (score between 0 and 1000000 and char_length(coalesce(player_name, '')) <= 60);
create policy "Staff manage scores" on public.game_scores for all using (public.is_staff()) with check (public.is_staff());

-- ---- Visit statistics: visitors add, only staff read ----------------------------------------
create policy "Anyone adds a visit" on public.analytics for insert with check (char_length(path) <= 500);
create policy "Staff read analytics" on public.analytics for select using (public.is_staff());
create policy "Staff delete analytics" on public.analytics for delete using (public.is_staff());

commit;

-- What is in force now:
select tablename, cmd, policyname from pg_policies where schemaname = 'public' order by tablename, cmd;
