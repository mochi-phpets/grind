do $$
declare
  function_definition text;
  original_roll text := 'v_boss_coin_awarded := random() < 0.10;';
  rank_based_roll text :=
    'v_boss_coin_awarded := random() < (case current_rank when 1 then 0.30 when 2 then 0.15 else 0.10 end)::double precision;';
begin
  select pg_get_functiondef('public.world_boss_state(uuid)'::regprocedure)
  into function_definition;

  if function_definition is null then
    raise exception 'World Boss state function could not be loaded';
  end if;

  if length(function_definition)
      - length(replace(function_definition, original_roll, ''))
      <> length(original_roll) then
    raise exception 'Expected exactly one existing World Boss coin roll to update';
  end if;

  execute replace(function_definition, original_roll, rank_based_roll);
end;
$$;
