alter table public.world_boss_fighters
  alter column is_fighting set default true;

update public.world_boss_fighters
set is_fighting = false
where is_fighting
  and current_hp <= 0;

with ranked_fighters as (
  select
    id,
    current_hp,
    row_number() over (
      partition by week_start, profile_id
      order by is_fighting desc, (current_hp > 0) desc, last_damage_at desc, id
    ) as fighter_rank
  from public.world_boss_fighters
)
update public.world_boss_fighters as fighter
set is_fighting = ranked_fighters.current_hp > 0
  and ranked_fighters.fighter_rank = 1
from ranked_fighters
where ranked_fighters.id = fighter.id;
