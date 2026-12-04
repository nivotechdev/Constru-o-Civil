-- U82 — a marca Valorjob também nas mensagens que o banco escreve.
-- Desde o U70 (04/11/2026) o app se chama Valorjob, mas avisos e erros gravados pelas funções do banco ainda diziam
-- "da Bicos" e "A Bicos" ("Um trabalhador saiu da Bicos", "a conta foi suspensa pela equipe da Bicos", ...). Esta migration
-- reescreve, em cada função do schema public que tem esse texto, só a marca ("da/na/pela/à/a Bicos" → "... Valorjob").
-- "bico"/"bicos" como palavra comum (minúsculas: "Veja outros bicos no mural") e os nomes internos (cron
-- "bicos-…", chaves do Vault) não mudam. CREATE OR REPLACE mantém dono, grants e security definer.
-- Idempotente: rodar de novo não acha mais nada. Avisos já gravados em notifications ficam como estão.
do $$
declare
  r record;
  antes text;
  depois text;
begin
  for r in
    select p.oid
      from pg_proc p
     where p.pronamespace = 'public'::regnamespace
       and p.prokind in ('f', 'p')
       and p.prosrc ~ '\m(da|na|pela|à|[Aa]) Bicos\M'
  loop
    antes := pg_get_functiondef(r.oid);
    depois := regexp_replace(antes, '\m(da|na|pela|à|[Aa]) Bicos\M', '\1 Valorjob', 'g');
    if depois <> antes then
      execute depois;
    end if;
  end loop;
end
$$;
