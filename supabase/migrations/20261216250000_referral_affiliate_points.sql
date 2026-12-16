create table if not exists public.referral_affiliate_earnings (
  inviter_id uuid primary key references public.profiles (id) on delete cascade,
  pending_hundredths bigint not null default 0
    check (pending_hundredths >= 0),
  updated_at timestamptz not null default clock_timestamp()
);

alter table public.referral_affiliate_earnings enable row level security;
revoke all on public.referral_affiliate_earnings from anon, authenticated;
grant all on public.referral_affiliate_earnings to service_role;

create or replace function public.credit_referral_affiliate_points()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  inviter_profile_id uuid;
  pending_hundredths_value bigint;
  inviter_balance integer;
  affiliate_credit integer;
begin
  if pg_trigger_depth() > 1 then
    return new;
  end if;

  select referral.inviter_id
  into inviter_profile_id
  from public.referrals as referral
  where referral.referred_id = new.id;

  if not found then
    return new;
  end if;

  insert into public.referral_affiliate_earnings as earnings
    (inviter_id, pending_hundredths)
  values
    (inviter_profile_id, new.points_balance - old.points_balance)
  on conflict (inviter_id) do update
    set pending_hundredths =
          earnings.pending_hundredths + excluded.pending_hundredths,
        updated_at = clock_timestamp()
  returning pending_hundredths into pending_hundredths_value;

  select profile.points_balance
  into inviter_balance
  from public.profiles as profile
  where profile.id = inviter_profile_id
  for update;

  if not found then
    return new;
  end if;

  affiliate_credit := least(
    pending_hundredths_value / 100,
    2147483647 - inviter_balance
  )::integer;

  if affiliate_credit > 0 then
    update public.profiles
    set points_balance = points_balance + affiliate_credit
    where id = inviter_profile_id;

    update public.referral_affiliate_earnings
    set pending_hundredths = pending_hundredths - affiliate_credit::bigint * 100,
        updated_at = clock_timestamp()
    where inviter_id = inviter_profile_id;

    insert into public.point_transactions (profile_id, amount, note)
    values (
      inviter_profile_id,
      affiliate_credit,
      'Referral affiliate earnings (1%)'
    );
  end if;

  return new;
end;
$$;

revoke all on function public.credit_referral_affiliate_points()
  from public, anon, authenticated;

drop trigger if exists profiles_referral_affiliate_points on public.profiles;
create trigger profiles_referral_affiliate_points
  after update of points_balance on public.profiles
  for each row
  when (new.points_balance > old.points_balance)
  execute function public.credit_referral_affiliate_points();
