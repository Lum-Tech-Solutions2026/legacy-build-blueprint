-- Privacy-conscious first-party analytics for public website reporting.
-- No names, contact details, IP addresses, or message content are stored.
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null check (event_name in ('page_view', 'quote_request', 'whatsapp_click')),
  session_id text,
  pathname text not null default '/',
  referrer_source text,
  created_at timestamptz not null default now()
);

create index if not exists analytics_events_created_at_idx
  on public.analytics_events (created_at desc);
create index if not exists analytics_events_event_name_created_at_idx
  on public.analytics_events (event_name, created_at desc);
create index if not exists analytics_events_session_id_created_at_idx
  on public.analytics_events (session_id, created_at desc);
create index if not exists analytics_events_pathname_created_at_idx
  on public.analytics_events (pathname, created_at desc);

alter table public.analytics_events enable row level security;

drop policy if exists "Anyone can record analytics events" on public.analytics_events;
create policy "Anyone can record analytics events"
  on public.analytics_events for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admins can read analytics events" on public.analytics_events;
create policy "Admins can read analytics events"
  on public.analytics_events for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

grant insert on public.analytics_events to anon, authenticated;
grant select on public.analytics_events to authenticated;
