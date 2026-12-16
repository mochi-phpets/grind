update public.world_boss_fighters
set fainted_at = clock_timestamp()
where week_start = date_trunc('week', clock_timestamp() at time zone 'UTC')::date
  and current_hp = 0
  and fainted_at is null;

create or replace function public.accrue_active_pet_points(p_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  profile_status text;
  current_balance integer;
  pet_row record;
  current_time_at timestamptz;
  accrual_end timestamptz;
  elapsed_hours numeric;
  boosted_elapsed_hours numeric;
  effective_rate numeric;
  accumulated numeric;
  earned_by_pet numeric;
  total_earned numeric := 0;
  fractional_balance numeric(20, 16);
  credited integer := 0;
  new_balance integer;
  new_xp numeric(12, 4);
  new_level integer;
  xp_needed integer;
  level_count integer := 0;
begin
  select status, points_balance
  into profile_status, current_balance
  from public.profiles
  where id = p_user_id
  for update;

  if not found or profile_status <> 'approved' then
    raise exception 'Approved account required';
  end if;

  current_time_at := clock_timestamp();

  for pet_row in
    select
      owned.id,
      owned.fractional_points,
      owned.points_per_hour,
      owned.last_points_accrual_at,
      owned.earnings_boost_until,
      owned.level,
      owned.xp,
      (
        select fighter.fainted_at
        from public.world_boss_fighters as fighter
        join public.world_boss_events as boss
          on boss.week_start = fighter.week_start
        where fighter.week_start =
            date_trunc('week', current_time_at at time zone 'UTC')::date
          and fighter.profile_id = p_user_id
          and fighter.owned_pet_id = owned.id
          and fighter.current_hp = 0
          and boss.defeated_at is null
        order by fighter.fainted_at desc nulls last
        limit 1
      ) as fainted_at
    from public.owned_pets as owned
    where owned.profile_id = p_user_id
      and owned.is_active
    order by owned.id
    for update of owned
  loop
    accrual_end := least(
      current_time_at,
      coalesce(pet_row.fainted_at, current_time_at)
    );
    elapsed_hours := greatest(
      extract(epoch from (accrual_end - pet_row.last_points_accrual_at)) / 3600,
      0
    );
    boosted_elapsed_hours := greatest(
      extract(
        epoch from (
          least(
            accrual_end,
            coalesce(pet_row.earnings_boost_until, pet_row.last_points_accrual_at)
          ) - pet_row.last_points_accrual_at
        )
      ) / 3600,
      0
    );

    effective_rate := pet_row.points_per_hour +
      greatest(pet_row.level - 1, 0) * 0.02;
    accumulated := pet_row.fractional_points +
      elapsed_hours * effective_rate +
      boosted_elapsed_hours * effective_rate;
    earned_by_pet := floor(accumulated);
    total_earned := total_earned + earned_by_pet;

    new_xp := pet_row.xp + elapsed_hours * 10;
    new_level := pet_row.level;

    while new_level < 50 loop
      xp_needed := 100 + (new_level - 1) * 25;
      if new_xp < xp_needed then
        exit;
      end if;
      new_xp := new_xp - xp_needed;
      new_level := new_level + 1;
      level_count := level_count + 1;
    end loop;

    if new_level >= 50 then
      new_xp := 0;
    end if;

    update public.owned_pets
    set fractional_points = accumulated - earned_by_pet,
        last_points_accrual_at = current_time_at,
        earnings_boost_until = case
          when earnings_boost_until <= current_time_at then null
          else earnings_boost_until
        end,
        level = new_level,
        xp = new_xp
    where id = pet_row.id;
  end loop;

  credited := least(total_earned, 2147483647 - current_balance)::integer;
  if credited > 0 then
    update public.profiles
    set points_balance = points_balance + credited
    where id = p_user_id
    returning points_balance into new_balance;

    insert into public.point_transactions (profile_id, amount, note)
    values (p_user_id, credited, 'Passive Mochipet earnings');
  else
    new_balance := current_balance;
  end if;

  select coalesce(sum(fractional_points), 0)
  into fractional_balance
  from public.owned_pets
  where profile_id = p_user_id;

  return jsonb_build_object(
    'earned', credited,
    'balance', new_balance,
    'fractional', fractional_balance,
    'levelUps', level_count
  );
end;
$$;

revoke all on function public.accrue_active_pet_points(uuid)
  from public, anon, authenticated;
grant execute on function public.accrue_active_pet_points(uuid) to service_role;

create or replace function public.use_world_boss_revive_pill(
  p_user_id uuid,
  p_owned_pet_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  state_result jsonb;
  v_week_start date;
  boss_row public.world_boss_events%rowtype;
  fighter_row public.world_boss_fighters%rowtype;
  revive_pill_quantity integer;
begin
  state_result := public.world_boss_state(p_user_id);
  v_week_start := (state_result ->> 'weekStartsAt')::date;

  select *
  into boss_row
  from public.world_boss_events
  where week_start = v_week_start
  for update;

  if boss_row.defeated_at is not null then
    raise exception 'The World Boss raid has ended';
  end if;

  select *
  into fighter_row
  from public.world_boss_fighters
  where week_start = v_week_start
    and profile_id = p_user_id
    and owned_pet_id = p_owned_pet_id
  for update;

  if not found then
    raise exception 'This pet has not joined the current World Boss raid';
  end if;
  if fighter_row.current_hp > 0 then
    raise exception 'This pet has not fainted';
  end if;
  if exists (
    select 1
    from public.world_boss_fighters
    where week_start = v_week_start
      and profile_id = p_user_id
      and current_hp > 0
  ) then
    raise exception 'Your other World Boss pet must faint before reviving this one';
  end if;
  select quantity
  into revive_pill_quantity
  from public.inventory_items
  where profile_id = p_user_id
    and item_type = 'revive_pill'
  for update;
  if not found or revive_pill_quantity < 1 then
    raise exception 'You need a Revive Pill to revive this pet';
  end if;

  perform public.accrue_active_pet_points(p_user_id);
  perform public.consume_game_inventory_item(p_user_id, 'revive_pill', 1);

  update public.owned_pets
  set last_points_accrual_at = clock_timestamp()
  where id = p_owned_pet_id
    and profile_id = p_user_id;

  update public.world_boss_fighters
  set current_hp = max_hp,
      fainted_at = null,
      last_damage_at = clock_timestamp()
  where id = fighter_row.id;

  return public.world_boss_state(p_user_id);
end;
$$;

revoke all on function public.use_world_boss_revive_pill(uuid, uuid)
  from public, anon, authenticated;
grant execute on function public.use_world_boss_revive_pill(uuid, uuid)
  to service_role;
