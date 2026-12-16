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
  if boss_row.defeated_at is null and exists (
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
