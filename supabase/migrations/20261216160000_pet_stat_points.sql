alter table public.owned_pets
  add column if not exists attack_stat_points integer not null default 0
    check (attack_stat_points >= 0),
  add column if not exists defense_stat_points integer not null default 0
    check (defense_stat_points >= 0),
  add column if not exists hp_stat_points integer not null default 0
    check (hp_stat_points >= 0);

alter table public.owned_pets
  drop constraint if exists owned_pets_stat_points_check;
alter table public.owned_pets
  add constraint owned_pets_stat_points_check check (
    attack_stat_points + defense_stat_points + hp_stat_points <= level - 1
  );

create or replace function public.allocate_owned_pet_stat(
  p_user_id uuid,
  p_owned_pet_id uuid,
  p_stat text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  state_result jsonb;
  v_week_start date;
  pet_row record;
  stats record;
  attack_points integer;
  defense_points integer;
  hp_points integer;
  points_available integer;
  new_max_hp integer;
begin
  if p_stat is null or p_stat not in ('attack', 'defense', 'hp') then
    raise exception 'Choose attack, defense, or hp';
  end if;

  state_result := public.world_boss_state(p_user_id);
  v_week_start := (state_result ->> 'weekStartsAt')::date;
  perform public.accrue_active_pet_points(p_user_id);

  select
    id,
    rarity,
    points_per_hour,
    level,
    attack_stat_points,
    defense_stat_points,
    hp_stat_points
  into pet_row
  from public.owned_pets
  where id = p_owned_pet_id
    and profile_id = p_user_id
  for update;

  if not found then
    raise exception 'Pet does not belong to this account';
  end if;

  points_available := pet_row.level - 1
    - pet_row.attack_stat_points
    - pet_row.defense_stat_points
    - pet_row.hp_stat_points;
  if points_available < 1 then
    raise exception 'No unspent stat points remain';
  end if;

  attack_points := pet_row.attack_stat_points
    + case when p_stat = 'attack' then 1 else 0 end;
  defense_points := pet_row.defense_stat_points
    + case when p_stat = 'defense' then 1 else 0 end;
  hp_points := pet_row.hp_stat_points
    + case when p_stat = 'hp' then 1 else 0 end;

  update public.owned_pets
  set attack_stat_points = attack_points,
      defense_stat_points = defense_points,
      hp_stat_points = hp_points
  where id = pet_row.id;

  select *
  into stats
  from public.world_boss_pet_combat_stats(
    pet_row.rarity,
    pet_row.points_per_hour,
    pet_row.level
  );
  new_max_hp := stats.max_hp + hp_points * 10;

  update public.world_boss_fighters
  set attack = stats.attack + attack_points * 10,
      defense = stats.defense + defense_points,
      current_hp = case
        when current_hp = 0 then 0
        else least(new_max_hp, current_hp + new_max_hp - max_hp)
      end,
      max_hp = new_max_hp
  where week_start = v_week_start
    and profile_id = p_user_id
    and owned_pet_id = pet_row.id;

  return jsonb_build_object(
    'attackStatPoints', attack_points,
    'defenseStatPoints', defense_points,
    'hpStatPoints', hp_points,
    'pointsAvailable', points_available - 1
  );
end;
$$;

revoke all on function public.allocate_owned_pet_stat(uuid, uuid, text)
  from public, anon, authenticated;
grant execute on function public.allocate_owned_pet_stat(uuid, uuid, text)
  to service_role;

create or replace function public.join_world_boss(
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
  pet_row record;
  stats record;
  combat_attack integer;
  combat_defense integer;
  combat_max_hp integer;
  current_time_at timestamptz := clock_timestamp();
begin
  state_result := public.world_boss_state(p_user_id);
  v_week_start := (state_result ->> 'weekStartsAt')::date;

  select *
  into boss_row
  from public.world_boss_events
  where week_start = v_week_start
  for update;

  if boss_row.defeated_at is not null then
    raise exception 'The World Boss has already been defeated';
  end if;

  if exists (
    select 1
    from public.world_boss_fighters
    where week_start = v_week_start
      and profile_id = p_user_id
      and current_hp > 0
  ) then
    raise exception 'Your current World Boss pet must faint before another can join';
  end if;

  if exists (
    select 1
    from public.world_boss_fighters
    where week_start = v_week_start
      and profile_id = p_user_id
      and owned_pet_id = p_owned_pet_id
  ) then
    raise exception 'This pet already joined this week; use a Revive Pill if it fainted';
  end if;

  select
    owned.id,
    catalog.name,
    owned.rarity,
    owned.level,
    owned.points_per_hour,
    owned.attack_stat_points,
    owned.defense_stat_points,
    owned.hp_stat_points
  into pet_row
  from public.owned_pets as owned
  join public.pet_catalog as catalog on catalog.id = owned.pet_id
  where owned.id = p_owned_pet_id
    and owned.profile_id = p_user_id
    and owned.is_active
  for update of owned;

  if not found then
    raise exception 'Choose an active pet for the World Boss';
  end if;

  select *
  into stats
  from public.world_boss_pet_combat_stats(
    pet_row.rarity,
    pet_row.points_per_hour,
    pet_row.level
  );
  combat_attack := stats.attack + pet_row.attack_stat_points * 10;
  combat_defense := stats.defense + pet_row.defense_stat_points;
  combat_max_hp := stats.max_hp + pet_row.hp_stat_points * 10;

  insert into public.world_boss_participants (
    week_start,
    profile_id,
    owned_pet_id,
    pet_name,
    pet_rarity,
    damage_per_hour,
    last_damage_at
  )
  values (
    v_week_start,
    p_user_id,
    p_owned_pet_id,
    pet_row.name,
    pet_row.rarity,
    combat_attack,
    current_time_at
  )
  on conflict (week_start, profile_id) do nothing;

  insert into public.world_boss_fighters (
    week_start,
    profile_id,
    owned_pet_id,
    pet_name,
    pet_rarity,
    attack,
    defense,
    max_hp,
    current_hp,
    last_damage_at
  )
  values (
    v_week_start,
    p_user_id,
    p_owned_pet_id,
    pet_row.name,
    pet_row.rarity,
    combat_attack,
    combat_defense,
    combat_max_hp,
    combat_max_hp,
    current_time_at
  );

  return public.world_boss_state(p_user_id);
end;
$$;

revoke all on function public.join_world_boss(uuid, uuid)
  from public, anon, authenticated;
grant execute on function public.join_world_boss(uuid, uuid) to service_role;
