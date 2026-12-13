-- Executar no SQL Editor do Supabase.
create table perfil (
  id uuid primary key references auth.users on delete cascade,
  nome text,
  perfil text not null default 'coordenador' check (perfil in ('coordenador','admin','direcao','inativo'))
);
create table if not exists curso (
  id uuid primary key default gen_random_uuid(),
  nome text not null unique,
  area text not null
);
create table turma (
  id uuid primary key, nome text not null unique, curso text, classe text, turno text,
  updated_at timestamptz not null default now()
);
create table aluno (
  id uuid primary key, turma_id uuid references turma(id), numero_processo text not null unique,
  nome text not null, data_nascimento date, updated_at timestamptz not null default now()
);
create table ocorrencia (
  id uuid primary key, registado_por_id uuid references perfil(id), titulo text not null,
  descricao text, testemunhas_intervenientes text, data_ocorrencia timestamptz, local text,
  updated_at timestamptz not null default now()
);
create table ocorrencia_aluno (
  ocorrencia_id uuid references ocorrencia(id), aluno_id uuid references aluno(id),
  updated_at timestamptz not null default now(), primary key (ocorrencia_id, aluno_id)
);
create table medida_disciplinar (
  id uuid primary key, ocorrencia_id uuid references ocorrencia(id), aluno_id uuid references aluno(id),
  descricao text not null, status text not null default 'pendente'
    check (status in ('pendente','em_cumprimento','cumprida')),
  data_aplicacao date, updated_at timestamptz not null default now()
);

create or replace function touch() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

create or replace function meu_perfil() returns text language sql stable security definer set search_path = public as $$
  select perfil from perfil where id = auth.uid() $$;

-- Cada novo utilizador nasce como 'coordenador'. Para criar admin/direcao:


-- A primeira conta criada é 'admin'; as seguintes nascem 'coordenador'. Para mudar:

-- update perfil set perfil = 'direcao' where id = '<uuid>';
create or replace function novo_utilizador() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into perfil (id, nome, perfil) values (new.id, split_part(new.email,'@',1),
    case when (select count(*) from perfil) = 0 then 'admin' else 'coordenador' end);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function novo_utilizador();

alter table perfil enable row level security;
create policy "ler perfis" on perfil for select to authenticated using (true);
drop policy if exists "admin gere perfis" on perfil;
create policy "admin gere perfis" on perfil for update to authenticated
  using (meu_perfil() = 'admin')
  with check (meu_perfil() = 'admin');
grant select, update on table public.perfil to authenticated;

alter table curso enable row level security;
drop policy if exists curso_leitura on curso;
create policy curso_leitura on curso for select to authenticated using (true);
grant select on curso to authenticated;

do $$ declare t text; begin
  foreach t in array array['turma','aluno','ocorrencia','ocorrencia_aluno','medida_disciplinar'] loop
    execute format('alter table %I enable row level security', t);
    execute format('grant select, insert, update, delete on table %I to authenticated', t);

    execute format('create policy "ler" on %I for select to authenticated using (meu_perfil() in (''coordenador'',''admin'',''direcao''))', t);
    execute format('create policy "escrever" on %I for all to authenticated using (meu_perfil() = ''coordenador'') with check (meu_perfil() = ''coordenador'')', t);
    execute format('create trigger touch before insert or update on %I for each row execute function touch()', t);
  end loop;
end $$;