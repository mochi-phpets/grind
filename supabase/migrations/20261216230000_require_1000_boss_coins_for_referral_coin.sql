do $$
declare
  function_definition text;
  one_coin_pattern text :=
    'ingredient_quantities[[:space:]]*:=[[:space:]]*array[[:space:]]*\[[[:space:]]*1[[:space:]]*,[[:space:]]*500[[:space:]]*,[[:space:]]*100[[:space:]]*,[[:space:]]*50[[:space:]]*,[[:space:]]*50[[:space:]]*\][[:space:]]*;';
  thousand_coin_pattern text :=
    'ingredient_quantities[[:space:]]*:=[[:space:]]*array[[:space:]]*\[[[:space:]]*1000[[:space:]]*,[[:space:]]*500[[:space:]]*,[[:space:]]*100[[:space:]]*,[[:space:]]*50[[:space:]]*,[[:space:]]*50[[:space:]]*\][[:space:]]*;';
  replacement text :=
    'ingredient_quantities := array[1000, 500, 100, 50, 50];';
  one_coin_count integer;
  thousand_coin_count integer;
begin
  select pg_get_functiondef(
    'public.craft_game_item(uuid, text)'::regprocedure
  )
  into function_definition;

  if function_definition is null then
    raise exception 'Crafting function could not be loaded';
  end if;

  select count(*)
  into one_coin_count
  from regexp_matches(function_definition, one_coin_pattern, 'gi');

  select count(*)
  into thousand_coin_count
  from regexp_matches(function_definition, thousand_coin_pattern, 'gi');

  if one_coin_count = 1 and thousand_coin_count = 0 then
    function_definition := regexp_replace(
      function_definition,
      one_coin_pattern,
      replacement,
      'gi'
    );
    execute function_definition;
  elsif one_coin_count = 0 and thousand_coin_count = 1 then
    null;
  else
    raise exception 'Expected exactly one Referral Coin recipe cost (1 or 1,000 Boss Coins); found % one-coin and % 1,000-coin matches',
      one_coin_count,
      thousand_coin_count;
  end if;
end;
$$;
