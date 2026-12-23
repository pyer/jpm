select row_to_json(stats) from (select pid,wait_event,state,query_start,query from pg_stat_activity) stats;
