do $$
declare
  function_definition text;
  ingredient_pattern text :=
    'ingredient_quantities := array\[1, 500, 100, 50, 50\];';
  replacement text :=
    'ingredient_quantities := array[1000, 500, 100, 50, 50];';
  ingredient_pattern_count integer;
begin
  select pg_get_functiondef(
    'public.craft_game_item(uuid, text)'::regprocedure
  )
  into function_definition;

  if function_definition is null then
    raise exception 'Crafting function could not be loaded';
  end if;

  select count(*)
  into ingredient_pattern_count
  from regexp_matches(function_definition, ingredient_pattern, 'g');

  if ingredient_pattern_count <> 1 then
    raise exception 'Expected exactly one Referral Coin recipe cost to update';
  end if;

  function_definition := regexp_replace(
    function_definition,
    ingredient_pattern,
    replacement,
    'g'
  );
  execute function_definition;
end;
$$;
