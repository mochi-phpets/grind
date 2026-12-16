alter table public.owned_pets
  add column if not exists stat_point_bonus integer not null default 0
    check (stat_point_bonus >= 0),
  add column if not exists attack_juice_until timestamptz,
  add column if not exists defense_juice_until timestamptz,
  add column if not exists hp_juice_until timestamptz;

alter table public.owned_pets
  drop constraint if exists owned_pets_stat_points_check;
alter table public.owned_pets
  add constraint owned_pets_stat_points_check check (
    attack_stat_points + defense_stat_points + hp_stat_points
      <= level - 1 + stat_point_bonus
  );

alter table public.world_boss_fighters
  add column if not exists attack_juice_until timestamptz,
  add column if not exists defense_juice_until timestamptz,
  add column if not exists hp_juice_until timestamptz;

alter table public.shop_items
  drop constraint if exists shop_items_item_type_check;
alter table public.shop_items
  add constraint shop_items_item_type_check check (
    item_type is null or item_type in (
      'referred_common_gift_box',
      'welcome_gift_box',
      'egg_shell',
      'soft_leaf',
      'cotton_boll',
      'sweet_berry',
      'driftwood',
      'moon_crystal',
      'common_egg',
      'basic_incubator',
      'cozy_incubator',
      'advanced_incubator',
      'mochi_treat',
      'grooming_brush',
      'decor_soft_bed',
      'decor_plush_toy',
      'decor_star_lamp',
      'withdrawal_slip',
      'syringe_sss',
      'syringe_s',
      'syringe_a',
      'syringe_b',
      'syringe_c',
      'syringe_d',
      'mochi_bun',
      'revive_pill',
      'mochi_boss_coin',
      'potion',
      'max_potion',
      'mochi_candy',
      'mochi_large_candy',
      'damage_juice',
      'strengthening_juice',
      'hp_juice',
      'forbidden_pill',
      'referral_coin'
    )
  );

create or replace function public.refresh_world_boss_fighter_stats(
  p_user_id uuid,
  p_owned_pet_id uuid,
  p_week_start date
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  pet_row record;
  stats record;
  current_time_at timestamptz := clock_timestamp();
  next_attack integer;
  next_defense integer;
  next_max_hp integer;
begin
  select
    owned.rarity,
    owned.points_per_hour,
    owned.level,
    owned.attack_stat_points,
    owned.defense_stat_points,
    owned.hp_stat_points,
    owned.attack_juice_until,
    owned.defense_juice_until,
    owned.hp_juice_until
  into pet_row
  from public.owned_pets as owned
  where owned.id = p_owned_pet_id
    and owned.profile_id = p_user_id;

  if not found then
    return;
  end if;

  select *
  into stats
  from public.world_boss_pet_combat_stats(
    pet_row.rarity,
    pet_row.points_per_hour,
    pet_row.level
  );

  next_attack := stats.attack + pet_row.attack_stat_points * 10
    + case when pet_row.attack_juice_until > current_time_at then 100 else 0 end;
  next_defense := stats.defense + pet_row.defense_stat_points
    + case when pet_row.defense_juice_until > current_time_at then 100 else 0 end;
  next_max_hp := stats.max_hp + pet_row.hp_stat_points * 10
    + case when pet_row.hp_juice_until > current_time_at then 300 else 0 end;

  update public.world_boss_fighters as fighter
  set attack = next_attack,
      defense = next_defense,
      current_hp = case
        when fighter.current_hp = 0 then 0
        else greatest(
          1,
          least(next_max_hp, fighter.current_hp + next_max_hp - fighter.max_hp)
        )
      end,
      max_hp = next_max_hp,
      attack_juice_until = case
        when pet_row.attack_juice_until > current_time_at
          then pet_row.attack_juice_until
        else null
      end,
      defense_juice_until = case
        when pet_row.defense_juice_until > current_time_at
          then pet_row.defense_juice_until
        else null
      end,
      hp_juice_until = case
        when pet_row.hp_juice_until > current_time_at
          then pet_row.hp_juice_until
        else null
      end
  where fighter.week_start = p_week_start
    and fighter.profile_id = p_user_id
    and fighter.owned_pet_id = p_owned_pet_id;

  update public.world_boss_participants
  set damage_per_hour = next_attack
  where week_start = p_week_start
    and profile_id = p_user_id
    and owned_pet_id = p_owned_pet_id;
end;
$$;

revoke all on function public.refresh_world_boss_fighter_stats(uuid, uuid, date)
  from public, anon, authenticated;
grant execute on function public.refresh_world_boss_fighter_stats(uuid, uuid, date)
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
  points_available integer;
  attack_points integer;
  defense_points integer;
  hp_points integer;
begin
  if p_stat is null or p_stat not in ('attack', 'defense', 'hp') then
    raise exception 'Choose attack, defense, or hp';
  end if;

  state_result := public.world_boss_state(p_user_id);
  v_week_start := (state_result ->> 'weekStartsAt')::date;
  perform public.accrue_active_pet_points(p_user_id);

  select
    id,
    level,
    attack_stat_points,
    defense_stat_points,
    hp_stat_points,
    stat_point_bonus
  into pet_row
  from public.owned_pets
  where id = p_owned_pet_id
    and profile_id = p_user_id
  for update;

  if not found then
    raise exception 'Pet does not belong to this account';
  end if;

  points_available := pet_row.level - 1 + pet_row.stat_point_bonus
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

  perform public.refresh_world_boss_fighter_stats(
    p_user_id,
    pet_row.id,
    v_week_start
  );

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
    owned.hp_stat_points,
    owned.attack_juice_until,
    owned.defense_juice_until,
    owned.hp_juice_until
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
  combat_attack := stats.attack + pet_row.attack_stat_points * 10
    + case when pet_row.attack_juice_until > current_time_at then 100 else 0 end;
  combat_defense := stats.defense + pet_row.defense_stat_points
    + case when pet_row.defense_juice_until > current_time_at then 100 else 0 end;
  combat_max_hp := stats.max_hp + pet_row.hp_stat_points * 10
    + case when pet_row.hp_juice_until > current_time_at then 300 else 0 end;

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
    last_damage_at,
    attack_juice_until,
    defense_juice_until,
    hp_juice_until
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
    current_time_at,
    case when pet_row.attack_juice_until > current_time_at
      then pet_row.attack_juice_until end,
    case when pet_row.defense_juice_until > current_time_at
      then pet_row.defense_juice_until end,
    case when pet_row.hp_juice_until > current_time_at
      then pet_row.hp_juice_until end
  );

  return public.world_boss_state(p_user_id);
end;
$$;

revoke all on function public.join_world_boss(uuid, uuid)
  from public, anon, authenticated;
grant execute on function public.join_world_boss(uuid, uuid) to service_role;

create or replace function public.use_owned_pet_combat_item(
  p_user_id uuid,
  p_owned_pet_id uuid,
  p_item_type text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  state_result jsonb;
  v_week_start date;
  pet_row public.owned_pets%rowtype;
  fighter_row public.world_boss_fighters%rowtype;
  current_time_at timestamptz := clock_timestamp();
  new_level integer;
  level_gain integer;
  hp_to_restore integer;
  new_expiry timestamptz;
  result_message text;
begin
  state_result := public.world_boss_state(p_user_id);
  v_week_start := (state_result ->> 'weekStartsAt')::date;

  select *
  into pet_row
  from public.owned_pets
  where id = p_owned_pet_id
    and profile_id = p_user_id
  for update;
  if not found then
    raise exception 'Pet does not belong to this account';
  end if;

  if p_item_type in ('potion', 'max_potion') then
    select *
    into fighter_row
    from public.world_boss_fighters
    where week_start = v_week_start
      and profile_id = p_user_id
      and owned_pet_id = p_owned_pet_id
    for update;
    if not found or fighter_row.current_hp = 0
      or fighter_row.current_hp >= fighter_row.max_hp then
      raise exception 'This pet has no damaged World Boss HP to heal';
    end if;

    perform public.consume_game_inventory_item(p_user_id, p_item_type, 1);
    hp_to_restore := case
      when p_item_type = 'max_potion' then fighter_row.max_hp
      else greatest(1, ceil(fighter_row.max_hp * 0.20)::integer)
    end;
    update public.world_boss_fighters
    set current_hp = least(max_hp, current_hp + hp_to_restore)
    where id = fighter_row.id;
    result_message := case
      when p_item_type = 'max_potion' then 'Max Potion restored the pet to full HP.'
      else 'Potion restored 20% of the pet''s max HP.'
    end;
  elsif p_item_type in ('mochi_candy', 'mochi_large_candy') then
    perform public.accrue_active_pet_points(p_user_id);
    select *
    into pet_row
    from public.owned_pets
    where id = p_owned_pet_id
      and profile_id = p_user_id
    for update;
    if pet_row.level >= 50 then
      raise exception 'This pet is already at level 50';
    end if;

    level_gain := case when p_item_type = 'mochi_candy' then 1 else 2 end;
    new_level := least(50, pet_row.level + level_gain);
    perform public.consume_game_inventory_item(p_user_id, p_item_type, 1);
    update public.owned_pets
    set level = new_level,
        xp = case
          when new_level >= 50 then 0
          else xp
        end
    where id = p_owned_pet_id
      and profile_id = p_user_id;
    perform public.refresh_world_boss_fighter_stats(
      p_user_id,
      p_owned_pet_id,
      v_week_start
    );
    result_message := 'Pet reached level ' || new_level::text || '.';
  elsif p_item_type = 'forbidden_pill' then
    perform public.consume_game_inventory_item(p_user_id, p_item_type, 1);
    update public.owned_pets
    set stat_point_bonus = stat_point_bonus + 10
    where id = p_owned_pet_id
      and profile_id = p_user_id;
    result_message := 'Forbidden Pill granted 10 permanent stat points.';
  elsif p_item_type in ('damage_juice', 'strengthening_juice', 'hp_juice') then
    new_expiry := case p_item_type
      when 'damage_juice' then greatest(
        coalesce(pet_row.attack_juice_until, current_time_at),
        current_time_at
      ) + interval '1 hour'
      when 'strengthening_juice' then greatest(
        coalesce(pet_row.defense_juice_until, current_time_at),
        current_time_at
      ) + interval '1 hour'
      else greatest(
        coalesce(pet_row.hp_juice_until, current_time_at),
        current_time_at
      ) + interval '1 hour'
    end;

    perform public.consume_game_inventory_item(p_user_id, p_item_type, 1);
    update public.owned_pets
    set attack_juice_until = case
          when p_item_type = 'damage_juice' then new_expiry
          else attack_juice_until
        end,
        defense_juice_until = case
          when p_item_type = 'strengthening_juice' then new_expiry
          else defense_juice_until
        end,
        hp_juice_until = case
          when p_item_type = 'hp_juice' then new_expiry
          else hp_juice_until
        end
    where id = p_owned_pet_id
      and profile_id = p_user_id;
    perform public.refresh_world_boss_fighter_stats(
      p_user_id,
      p_owned_pet_id,
      v_week_start
    );
    result_message := case p_item_type
      when 'damage_juice' then 'Damage Juice adds 100 damage per hour until '
      when 'strengthening_juice' then 'Strengthening Juice adds 100 DEF until '
      else 'HP Juice adds 300 max HP until '
    end || to_char(new_expiry at time zone 'UTC', 'YYYY-MM-DD HH24:MI UTC') || '.';
  else
    raise exception 'Choose a valid pet item';
  end if;

  return jsonb_build_object('message', result_message);
end;
$$;

revoke all on function public.use_owned_pet_combat_item(uuid, uuid, text)
  from public, anon, authenticated;
grant execute on function public.use_owned_pet_combat_item(uuid, uuid, text)
  to service_role;

create or replace function public.redeem_inventory_referral_coin(p_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_coins integer;
begin
  select referral_coins
  into current_coins
  from public.profiles
  where id = p_user_id
    and status = 'approved'
  for update;

  if not found then
    raise exception 'Approved account required';
  end if;
  if current_coins >= 2147483647 then
    raise exception 'Referral Coin balance limit reached';
  end if;

  perform public.consume_game_inventory_item(p_user_id, 'referral_coin', 1);
  update public.profiles
  set referral_coins = referral_coins + 1
  where id = p_user_id
  returning referral_coins into current_coins;

  return jsonb_build_object('referralCoins', current_coins);
end;
$$;

revoke all on function public.redeem_inventory_referral_coin(uuid)
  from public, anon, authenticated;
grant execute on function public.redeem_inventory_referral_coin(uuid)
  to service_role;

create or replace function public.admin_grant_member_combat_item(
  p_user_id uuid,
  p_item_type text,
  p_quantity integer,
  p_admin_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  admin_status text;
  target_status text;
  target_role text;
  item_name text;
  item_description text;
  new_quantity integer;
begin
  if p_quantity < 1 or p_quantity > 100 then
    raise exception 'Grant quantity must be between 1 and 100';
  end if;

  select status, role
  into admin_status, target_role
  from public.profiles
  where id = p_admin_id
  for update;
  if not found or admin_status <> 'approved' or target_role <> 'admin' then
    raise exception 'Approved administrator required';
  end if;

  select status, role
  into target_status, target_role
  from public.profiles
  where id = p_user_id
  for update;
  if not found or target_status <> 'approved' or target_role not in ('user', 'admin') then
    raise exception 'Approved account not found';
  end if;

  case p_item_type
    when 'potion' then
      item_name := 'Potion';
      item_description := 'Restores 20% of a living World Boss pet''s max HP.';
    when 'max_potion' then
      item_name := 'Max Potion';
      item_description := 'Restores a living World Boss pet to full HP.';
    when 'mochi_candy' then
      item_name := 'Mochi Candy';
      item_description := 'Immediately adds 1 level to a pet, up to level 50.';
    when 'mochi_large_candy' then
      item_name := 'Mochi Large Candy';
      item_description := 'Immediately adds 2 levels to a pet, up to level 50.';
    when 'damage_juice' then
      item_name := 'Damage Juice';
      item_description := 'Adds 100 World Boss damage per hour for 1 hour.';
    when 'strengthening_juice' then
      item_name := 'Strengthening Juice';
      item_description := 'Adds 100 World Boss Defense for 1 hour.';
    when 'hp_juice' then
      item_name := 'HP Juice';
      item_description := 'Adds 300 World Boss max HP for 1 hour.';
    when 'forbidden_pill' then
      item_name := 'Forbidden Pill';
      item_description := 'Permanently grants 10 unspent stat points to a pet.';
    when 'referral_coin' then
      item_name := 'Referral Coin';
      item_description := 'Redeem to add 1 Referral Coin to your account balance.';
    else
      raise exception 'Choose an existing item type';
  end case;

  insert into public.inventory_items
    (profile_id, item_type, quantity, name, description)
  values
    (p_user_id, p_item_type, p_quantity, item_name, item_description)
  on conflict (profile_id, item_type) do update
    set quantity = public.inventory_items.quantity + excluded.quantity,
        name = excluded.name,
        description = excluded.description,
        updated_at = clock_timestamp()
  returning quantity into new_quantity;

  return jsonb_build_object(
    'itemName', item_name,
    'quantity', new_quantity
  );
end;
$$;

revoke all on function public.admin_grant_member_combat_item(uuid, text, integer, uuid)
  from public, anon, authenticated;
grant execute on function public.admin_grant_member_combat_item(uuid, text, integer, uuid)
  to service_role;
