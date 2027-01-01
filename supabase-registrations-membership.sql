-- ============================================================
-- EVENT SEATS + MEMBERSHIP PROTECTION
-- Run this once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- It is safe to run more than once. Run supabase-security.sql (and -roles.sql) first.
--
-- What it does
--   1. Counts event seats automatically, and refuses a registration when an event is full.
--      (Visitors are not allowed to edit events, so the website could never count them itself.)
--   2. Stops visitors from marking their own registration as "paid".
--   3. Stops people from making themselves a member. Only staff can activate a membership.
-- ============================================================

-- True for everyone who comes through the website and is not staff. The SQL editor, the table
-- editor and the secret service key are not visitors, so they are never restricted.
create or replace function public.is_website_visitor()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select coalesce(auth.role(), '') in ('anon', 'authenticated') and not public.is_staff();
$$;

-- ---- 1 + 2. Event registrations -----------------------------------------------------------
create or replace function public.check_registration()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_event public.events%rowtype;
begin
  if not public.is_website_visitor() then
    return new;
  end if;

  -- Locks the event for a moment, so two people cannot take the last seat at the same time
  select * into v_event from public.events where id = new.event_id for update;
  if not found then
    raise exception 'EVENT_NOT_FOUND';
  end if;

  -- Paid tickets are saved by the website server after the payment is confirmed, never by the visitor
  if coalesce(v_event.price, 0) > 0 then
    raise exception 'PAYMENT_REQUIRED';
  end if;

  if char_length(trim(new.name)) not between 1 and 200
     or char_length(new.email) > 254
     or new.email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
     or char_length(coalesce(new.phone, '')) > 50
     or char_length(coalesce(new.notes, '')) > 2000 then
    raise exception 'INVALID_REGISTRATION';
  end if;

  -- The same person sending the form twice keeps one seat
  if exists (
    select 1 from public.registrations r
    where r.event_id = new.event_id
      and lower(r.email) = lower(new.email)
      and lower(trim(r.name)) = lower(trim(new.name))
      and coalesce(r.status, '') not in ('cancelled', 'canceled', 'rejected')
  ) then
    return null;
  end if;

  if coalesce(v_event.capacity, 0) > 0
     and coalesce(v_event.registered_count, 0) >= v_event.capacity then
    raise exception 'EVENT_FULL';
  end if;

  new.event_title := v_event.title;
  new.user_id := coalesce(auth.uid()::text, 'guest');
  new.user_email := new.email;
  new.status := 'completed';
  new.amount := 0;
  new.stripe_session_id := null;
  new.created_at := now();
  return new;
end;
$$;

drop trigger if exists check_registration_trg on public.registrations;
create trigger check_registration_trg
  before insert on public.registrations
  for each row execute function public.check_registration();

-- Keeps the number of taken seats up to date, also when staff delete or cancel a registration
create or replace function public.count_registrations()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op in ('UPDATE', 'DELETE') and coalesce(old.status, '') not in ('cancelled', 'canceled', 'rejected') then
    update public.events set registered_count = greatest(coalesce(registered_count, 0) - 1, 0) where id = old.event_id;
  end if;
  if tg_op in ('INSERT', 'UPDATE') and coalesce(new.status, '') not in ('cancelled', 'canceled', 'rejected') then
    update public.events set registered_count = coalesce(registered_count, 0) + 1 where id = new.event_id;
  end if;
  return null;
end;
$$;

drop trigger if exists count_registrations_trg on public.registrations;
create trigger count_registrations_trg
  after insert or delete or update of status, event_id on public.registrations
  for each row execute function public.count_registrations();

-- ---- 3. Membership ------------------------------------------------------------------------
create or replace function public.protect_membership()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_website_visitor() then
    return new;
  end if;

  if tg_op = 'INSERT' then
    new.membership_tier := null;
    new.membership_status := null;
    new.membership_updated_at := null;
    new.stripe_session_id := null;
    return new;
  end if;

  new.membership_tier := old.membership_tier;
  new.stripe_session_id := old.stripe_session_id;
  -- Members may end their own membership, but not start one
  if not (old.membership_status is not distinct from 'active' and new.membership_status is not distinct from 'canceled') then
    new.membership_status := old.membership_status;
    new.membership_updated_at := old.membership_updated_at;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_membership_trg on public.users;
create trigger protect_membership_trg
  before insert or update on public.users
  for each row execute function public.protect_membership();

-- New applications always start as "pending"
drop policy if exists "Send own application" on public.membership_applications;
create policy "Send own application" on public.membership_applications for insert
  with check (user_id::text = auth.uid()::text and coalesce(status, 'pending') = 'pending');

-- Make the changes visible to the website straight away
notify pgrst, 'reload schema';
