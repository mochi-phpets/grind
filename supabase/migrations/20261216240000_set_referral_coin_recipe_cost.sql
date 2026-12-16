create or replace function public.craft_game_item(
  p_user_id uuid,
  p_recipe text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  ingredient_types text[];
  ingredient_quantities integer[];
  output_type text;
  output_name text;
  output_description text;
  ingredient_index integer;
  new_quantity integer;
begin
  perform 1 from public.profiles
  where id = p_user_id and status = 'approved'
  for update;
  if not found then
    raise exception 'Approved account required';
  end if;

  case p_recipe
    when 'common_egg' then
      ingredient_types := array['egg_shell'];
      ingredient_quantities := array[3];
      output_type := 'common_egg';
      output_name := 'Common Egg';
      output_description := 'Crafted from three egg shells. Incubate it to hatch a random Common pet.';
    when 'referral_coin' then
      ingredient_types := array['mochi_boss_coin', 'moon_crystal', 'cotton_boll', 'driftwood', 'soft_leaf'];
      ingredient_quantities := array[1000, 500, 100, 50, 50];
      output_type := 'referral_coin';
      output_name := 'Referral Coin';
      output_description := 'Claimed from crafting. Redeem it from Inventory to add 1 Referral Coin to your account balance.';
    when 'basic_incubator' then
      ingredient_types := array['cotton_boll', 'driftwood'];
      ingredient_quantities := array[2, 1];
      output_type := 'basic_incubator';
      output_name := 'Basic Incubator';
      output_description := 'A simple incubator. Hatches an egg in 48 hours.';
    when 'cozy_incubator' then
      ingredient_types := array['cotton_boll', 'soft_leaf'];
      ingredient_quantities := array[3, 2];
      output_type := 'cozy_incubator';
      output_name := 'Cozy Incubator';
      output_description := 'A warm incubator. Hatches an egg in 24 hours.';
    when 'advanced_incubator' then
      ingredient_types := array['moon_crystal', 'cotton_boll'];
      ingredient_quantities := array[3, 2];
      output_type := 'advanced_incubator';
      output_name := 'Advanced Incubator';
      output_description := 'A crystal-powered incubator. Hatches an egg in 12 hours.';
    when 'mochi_treat' then
      ingredient_types := array['sweet_berry', 'soft_leaf'];
      ingredient_quantities := array[1, 1];
      output_type := 'mochi_treat';
      output_name := 'Mochi Treat';
      output_description := 'Give a treat to one of your pets to increase its affection.';
    when 'grooming_brush' then
      ingredient_types := array['driftwood', 'cotton_boll'];
      ingredient_quantities := array[1, 2];
      output_type := 'grooming_brush';
      output_name := 'Grooming Brush';
      output_description := 'Brush one of your pets to increase its affection.';
    when 'decor_soft_bed' then
      ingredient_types := array['cotton_boll', 'soft_leaf'];
      ingredient_quantities := array[3, 2];
      output_type := 'decor_soft_bed';
      output_name := 'Soft Pet Bed';
      output_description := 'Equip this cozy bed in your Mochipets home.';
    when 'decor_plush_toy' then
      ingredient_types := array['cotton_boll', 'sweet_berry'];
      ingredient_quantities := array[2, 2];
      output_type := 'decor_plush_toy';
      output_name := 'Plush Toy';
      output_description := 'Equip this playful toy in your Mochipets home.';
    when 'decor_star_lamp' then
      ingredient_types := array['moon_crystal', 'driftwood'];
      ingredient_quantities := array[2, 1];
      output_type := 'decor_star_lamp';
      output_name := 'Star Lamp';
      output_description := 'Equip this twinkling lamp in your Mochipets home.';
    else
      raise exception 'Unknown crafting recipe';
  end case;

  for ingredient_index in 1..array_length(ingredient_types, 1) loop
    perform public.consume_game_inventory_item(
      p_user_id,
      ingredient_types[ingredient_index],
      ingredient_quantities[ingredient_index]
    );
  end loop;

  new_quantity := public.add_game_inventory_item(
    p_user_id,
    output_type,
    output_name,
    output_description,
    1
  );

  return jsonb_build_object(
    'itemType', output_type,
    'itemName', output_name,
    'quantity', new_quantity
  );
end;
$$;

revoke all on function public.craft_game_item(uuid, text) from public, anon, authenticated;
grant execute on function public.craft_game_item(uuid, text) to service_role;
