create table if not exists public.support_conversations (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null unique references public.profiles (id) on delete cascade,
  status text not null default 'open' check (status in ('open', 'closed')),
  created_at timestamptz not null default clock_timestamp(),
  updated_at timestamptz not null default clock_timestamp()
);

create table if not exists public.support_messages (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references public.support_conversations (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete cascade,
  sender_role text not null check (sender_role in ('user', 'admin')),
  message text not null check (char_length(btrim(message)) between 1 and 2000),
  created_at timestamptz not null default clock_timestamp()
);

create index if not exists support_messages_conversation_created_idx
  on public.support_messages (conversation_id, created_at desc, id desc);

alter table public.support_conversations enable row level security;
alter table public.support_messages enable row level security;
revoke all on public.support_conversations from anon, authenticated;
revoke all on public.support_messages from anon, authenticated;
grant all on public.support_conversations to service_role;
grant all on public.support_messages to service_role;

create or replace function public.touch_support_conversation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.support_conversations
  set updated_at = new.created_at
  where id = new.conversation_id;
  return new;
end;
$$;

revoke all on function public.touch_support_conversation()
  from public, anon, authenticated;

create trigger support_messages_touch_conversation
  after insert on public.support_messages
  for each row
  execute function public.touch_support_conversation();
