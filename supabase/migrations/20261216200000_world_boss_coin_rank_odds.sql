do $$
declare
  function_definition text;
  coin_roll_pattern text := 'v_boss_coin_awarded[[:space:]]*:=[^;]*;';
  rank_based_roll text :=
    'v_boss_coin_awarded := random() < (case current_rank when 1 then 0.30 when 2 then 0.15 else 0.10 end)::double precision;';
  coin_roll_count integer;
begin
  select pg_get_functiondef('public.world_boss_state(uuid)'::regprocedure)
  into function_definition;

  if function_definition is null then
    raise exception 'World Boss state function could not be loaded';
  end if;

  select count(*)
  into coin_roll_count
  from regexp_matches(function_definition, coin_roll_pattern, 'g');

  if coin_roll_count = 0 then
    raise exception 'No World Boss coin roll was found to update';
  end if;

  function_definition := regexp_replace(
    function_definition,
    coin_roll_pattern,
    rank_based_roll,
    'g'
  );
  execute function_definition;
end;
$$;
