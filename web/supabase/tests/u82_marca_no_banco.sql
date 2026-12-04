-- U82 — nenhuma função do banco escreve mais "da Bicos" para o usuário; a palavra comum "bicos" continua.
begin;
select pg_temp.ok(
  not exists (
    select 1 from pg_proc p
     where p.pronamespace = 'public'::regnamespace and p.prosrc ~ '\m(da|na|pela|à|[Aa]) Bicos\M'
  ),
  'nenhuma função com a marca antiga'
);
select pg_temp.ok(
  exists (
    select 1 from pg_proc p
     where p.pronamespace = 'public'::regnamespace and p.prosrc like '%saiu da Valorjob%'
  ),
  'o aviso de conta excluída usa a marca nova'
);
select pg_temp.ok(
  exists (select 1 from pg_proc p where p.pronamespace = 'public'::regnamespace and p.prosrc like '%outros bicos no mural%'),
  'a palavra comum "bicos" ficou'
);
rollback;
