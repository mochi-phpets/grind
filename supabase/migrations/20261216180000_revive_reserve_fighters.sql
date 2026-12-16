alter table public.world_boss_fighters
  add column if not exists is_fighting boolean not null default false;

with ranked_fighters as (
  select
    id,
    current_hp,
    row_number() over (
      partition by week_start, profile_id
      order by (current_hp > 0) desc, last_damage_at desc, id
    ) as fighter_rank
  from public.world_boss_fighters
)
update public.world_boss_fighters as fighter
set is_fighting = ranked_fighters.current_hp > 0
  and ranked_fighters.fighter_rank = 1
from ranked_fighters
where ranked_fighters.id = fighter.id;

create unique index if not exists world_boss_one_fighting_pet_per_member_idx
  on public.world_boss_fighters (week_start, profile_id)
  where is_fighting;

create or replace function public.activate_next_world_boss_fighter(
  p_week_start date,
  p_profile_id uuid,
  p_activated_at timestamptz
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  next_fighter_id uuid;
begin
  if exists (
    select 1
    from public.world_boss_events
    where week_start = p_week_start
      and defeated_at is not null
  ) or exists (
    select 1
    from public.world_boss_fighters
    where week_start = p_week_start
      and profile_id = p_profile_id
      and is_fighting
      and current_hp > 0
  ) then
    return;
  end if;

  select id
  into next_fighter_id
  from public.world_boss_fighters
  where week_start = p_week_start
    and profile_id = p_profile_id
    and current_hp > 0
    and not is_fighting
  order by last_damage_at desc, total_damage desc, id
  limit 1
  for update;

  if next_fighter_id is not null then
    update public.world_boss_fighters
    set is_fighting = true,
        last_damage_at = p_activated_at
    where id = next_fighter_id;
  end if;
end;
$$;

revoke all on function public.activate_next_world_boss_fighter(date, uuid, timestamptz)
  from public, anon, authenticated;
grant execute on function public.activate_next_world_boss_fighter(date, uuid, timestamptz)
  to service_role;

create or replace function public.accrue_world_boss_pet_damage(
  p_week_start date,
  p_until timestamptz
)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  remaining_hp bigint;
  fighter_row record;
  base_attack integer;
  boosted_seconds numeric;
  boosted_damage numeric;
  base_damage numeric;
  exact_damage numeric;
  damage_to_add bigint;
  actual_damage bigint;
  damage_seconds numeric;
begin
  select current_hp
  into remaining_hp
  from public.world_boss_events
  where week_start = p_week_start
  for update;

  if not found then
    raise exception 'Current World Boss could not be loaded';
  end if;

  if remaining_hp <= 0 then
    return 0;
  end if;

  for fighter_row in
    select id, profile_id, owned_pet_id, attack, last_damage_at,
           attack_juice_until, defense_juice_until, hp_juice_until,
           defense, max_hp, current_hp
    from public.world_boss_fighters
    where week_start = p_week_start
      and is_fighting
      and current_hp > 0
      and last_damage_at < p_until
    order by profile_id, id
    for update
  loop
    base_attack := greatest(
      1,
      fighter_row.attack - case
        when fighter_row.attack_juice_until is not null then 100
        else 0
      end
    );
    boosted_seconds := greatest(
      0,
      extract(
        epoch from (
          least(p_until, coalesce(fighter_row.attack_juice_until, fighter_row.last_damage_at))
          - fighter_row.last_damage_at
        )
      )
    );
    boosted_damage := boosted_seconds * (base_attack + 100)::numeric / 3600;
    base_damage := greatest(
      0,
      extract(
        epoch from (
          p_until - greatest(
            fighter_row.last_damage_at,
            coalesce(fighter_row.attack_juice_until, fighter_row.last_damage_at)
          )
        )
      )
    ) * base_attack::numeric / 3600;
    exact_damage := boosted_damage + base_damage;
    damage_to_add := floor(exact_damage)::bigint;
    actual_damage := least(remaining_hp, damage_to_add);
    remaining_hp := remaining_hp - actual_damage;

    if actual_damage < damage_to_add then
      damage_seconds := extract(epoch from (p_until - fighter_row.last_damage_at));
    elsif actual_damage::numeric <= boosted_damage then
      damage_seconds := actual_damage::numeric * 3600 / (base_attack + 100);
    else
      damage_seconds := boosted_seconds
        + (actual_damage::numeric - boosted_damage) * 3600 / base_attack;
    end if;

    update public.world_boss_fighters
    set total_damage = total_damage + actual_damage,
        last_damage_at = fighter_row.last_damage_at
          + make_interval(secs => damage_seconds::double precision),
        attack = case
          when attack_juice_until is not null and attack_juice_until <= p_until
            then greatest(1, attack - 100)
          else attack
        end,
        defense = case
          when defense_juice_until is not null and defense_juice_until <= p_until
            then greatest(0, defense - 100)
          else defense
        end,
        max_hp = case
          when hp_juice_until is not null and hp_juice_until <= p_until
            then greatest(1, max_hp - 300)
          else max_hp
        end,
        current_hp = case
          when hp_juice_until is not null and hp_juice_until <= p_until
            then least(current_hp, greatest(1, max_hp - 300))
          else current_hp
        end,
        attack_juice_until = case
          when attack_juice_until <= p_until then null
          else attack_juice_until
        end,
        defense_juice_until = case
          when defense_juice_until <= p_until then null
          else defense_juice_until
        end,
        hp_juice_until = case
          when hp_juice_until <= p_until then null
          else hp_juice_until
        end
    where id = fighter_row.id;

    update public.world_boss_participants
    set total_damage = total_damage + actual_damage
    where week_start = p_week_start
      and profile_id = fighter_row.profile_id;

    update public.world_boss_participants as participant
    set damage_per_hour = fighter.attack
    from public.world_boss_fighters as fighter
    where fighter.id = fighter_row.id
      and participant.week_start = p_week_start
      and participant.profile_id = fighter_row.profile_id
      and participant.owned_pet_id = fighter_row.owned_pet_id;

    if remaining_hp = 0 then
      exit;
    end if;
  end loop;

  update public.world_boss_fighters
  set attack = case
        when attack_juice_until is not null and attack_juice_until <= p_until
          then greatest(1, attack - 100)
        else attack
      end,
      defense = case
        when defense_juice_until is not null and defense_juice_until <= p_until
          then greatest(0, defense - 100)
        else defense
      end,
      current_hp = case
        when hp_juice_until is not null and hp_juice_until <= p_until
          then least(current_hp, greatest(1, max_hp - 300))
        else current_hp
      end,
      max_hp = case
        when hp_juice_until is not null and hp_juice_until <= p_until
          then greatest(1, max_hp - 300)
        else max_hp
      end,
      attack_juice_until = case
        when attack_juice_until <= p_until then null
        else attack_juice_until
      end,
      defense_juice_until = case
        when defense_juice_until <= p_until then null
        else defense_juice_until
      end,
      hp_juice_until = case
        when hp_juice_until <= p_until then null
          else hp_juice_until
      end
  where week_start = p_week_start
    and (
      attack_juice_until <= p_until
      or defense_juice_until <= p_until
      or hp_juice_until <= p_until
    );

  update public.world_boss_participants as participant
  set damage_per_hour = fighter.attack
  from public.world_boss_fighters as fighter
  where fighter.week_start = p_week_start
    and participant.week_start = p_week_start
    and participant.profile_id = fighter.profile_id
    and participant.owned_pet_id = fighter.owned_pet_id
    and fighter.attack_juice_until is null;

  update public.world_boss_events
  set current_hp = remaining_hp,
      defeated_at = case
        when remaining_hp = 0 then p_until
        else defeated_at
      end
  where week_start = p_week_start;

  return remaining_hp;
end;
$$;

revoke all on function public.accrue_world_boss_pet_damage(date, timestamptz)
  from public, anon, authenticated;
grant execute on function public.accrue_world_boss_pet_damage(date, timestamptz)
  to service_role;

create or replace function public.apply_world_boss_normal_attack(
  p_week_start date,
  p_attacked_at timestamptz,
  p_force boolean
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  boss_row public.world_boss_events%rowtype;
  target_fighter record;
  boss_damage integer;
  new_fighter_hp integer;
begin
  select *
  into boss_row
  from public.world_boss_events
  where week_start = p_week_start
  for update;

  if not found then
    raise exception 'Current World Boss could not be loaded';
  end if;
  if boss_row.defeated_at is not null then
    if p_force then
      raise exception 'Cannot attack with a defeated World Boss';
    end if;
    return;
  end if;
  if not p_force and not boss_row.normal_attack_enabled then
    return;
  end if;

  select id, profile_id, defense, max_hp, current_hp
  into target_fighter
  from public.world_boss_fighters
  where week_start = p_week_start
    and is_fighting
    and current_hp > 0
  order by random()
  limit 1
  for update;

  if not found then
    if p_force then
      raise exception 'No living raid pet is available for the boss attack';
    end if;
    return;
  end if;

  boss_damage := greatest(
    1,
    ceil(
      target_fighter.max_hp
        * greatest(
          boss_row.normal_attack_min_damage_percent::numeric / 100,
          boss_row.normal_attack_base_damage_percent::numeric / 100
            - target_fighter.defense::numeric / 200
        )
    )::integer
  );
  new_fighter_hp := greatest(0, target_fighter.current_hp - boss_damage);

  update public.world_boss_fighters
  set current_hp = new_fighter_hp,
      is_fighting = new_fighter_hp > 0,
      fainted_at = case
        when new_fighter_hp = 0 then p_attacked_at
        else null
      end
  where id = target_fighter.id;

  if new_fighter_hp = 0 then
    perform public.activate_next_world_boss_fighter(
      p_week_start,
      target_fighter.profile_id,
      p_attacked_at
    );
  end if;
end;
$$;

revoke all on function public.apply_world_boss_normal_attack(date, timestamptz, boolean)
  from public, anon, authenticated;
grant execute on function public.apply_world_boss_normal_attack(date, timestamptz, boolean)
  to service_role;

create or replace function public.apply_world_boss_earthquake(
  p_week_start date,
  p_triggered_at timestamptz,
  p_force boolean
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  boss_row public.world_boss_events%rowtype;
  fighter_row record;
  boss_damage integer;
  new_fighter_hp integer;
begin
  select *
  into boss_row
  from public.world_boss_events
  where week_start = p_week_start
  for update;

  if not found then
    raise exception 'Current World Boss could not be loaded';
  end if;
  if boss_row.earthquake_triggered_at is not null then
    if p_force then
      raise exception 'Earthquake has already been used this week';
    end if;
    return;
  end if;
  if p_force and boss_row.defeated_at is not null then
    raise exception 'Cannot use Earthquake after the World Boss is defeated';
  end if;
  if p_force and not exists (
    select 1
    from public.world_boss_fighters
    where week_start = p_week_start
      and is_fighting
      and current_hp > 0
  ) then
    raise exception 'No living raid pet is available for Earthquake';
  end if;
  if not p_force and (
    not boss_row.earthquake_enabled
    or boss_row.current_hp::numeric
      > boss_row.max_hp::numeric * boss_row.earthquake_trigger_percent / 100
  ) then
    return;
  end if;

  update public.world_boss_events
  set earthquake_triggered_at = p_triggered_at
  where week_start = p_week_start;

  for fighter_row in
    select id, profile_id, defense, max_hp, current_hp
    from public.world_boss_fighters
    where week_start = p_week_start
      and is_fighting
      and current_hp > 0
    order by id
    for update
  loop
    boss_damage := greatest(
      1,
      ceil(
        fighter_row.max_hp
          * greatest(
            boss_row.earthquake_min_damage_percent::numeric / 100,
            boss_row.earthquake_base_damage_percent::numeric / 100
              - fighter_row.defense::numeric / 100
          )
      )::integer
    );
    new_fighter_hp := greatest(0, fighter_row.current_hp - boss_damage);
    update public.world_boss_fighters
    set current_hp = new_fighter_hp,
        is_fighting = new_fighter_hp > 0,
        fainted_at = case
          when new_fighter_hp = 0 then p_triggered_at
          else null
        end
    where id = fighter_row.id;

    if new_fighter_hp = 0 then
      perform public.activate_next_world_boss_fighter(
        p_week_start,
        fighter_row.profile_id,
        p_triggered_at
      );
    end if;
  end loop;
end;
$$;

revoke all on function public.apply_world_boss_earthquake(date, timestamptz, boolean)
  from public, anon, authenticated;
grant execute on function public.apply_world_boss_earthquake(date, timestamptz, boolean)
  to service_role;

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
  current_time_at timestamptz := clock_timestamp();
begin
  state_result := public.world_boss_state(p_user_id);
  v_week_start := (state_result ->> 'weekStartsAt')::date;

  select *
  into boss_row
  from public.world_boss_events
  where week_start = v_week_start
  for update;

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
  set last_points_accrual_at = current_time_at
  where id = p_owned_pet_id
    and profile_id = p_user_id;

  if boss_row.defeated_at is null then
    update public.world_boss_fighters
    set is_fighting = false,
        last_damage_at = current_time_at
    where week_start = v_week_start
      and profile_id = p_user_id
      and is_fighting;
  end if;

  update public.world_boss_fighters
  set current_hp = max_hp,
      is_fighting = boss_row.defeated_at is null
        or not exists (
          select 1
          from public.world_boss_fighters as active_fighter
          where active_fighter.week_start = v_week_start
            and active_fighter.profile_id = p_user_id
            and active_fighter.is_fighting
            and active_fighter.id <> fighter_row.id
        ),
      fainted_at = null,
      last_damage_at = current_time_at
  where id = fighter_row.id;

  return public.world_boss_state(p_user_id);
end;
$$;

revoke all on function public.use_world_boss_revive_pill(uuid, uuid)
  from public, anon, authenticated;
grant execute on function public.use_world_boss_revive_pill(uuid, uuid)
  to service_role;
