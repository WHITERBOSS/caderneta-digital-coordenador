# Modelo de Dados — Caderneta Digital do Coordenador de Turno

## 1. Produto Mínimo (Implementado no Supabase e na Aplicação)

- **PERFIL** *(tabela `perfil` no Supabase, ligada a `auth.users` onde ficam `email` e a palavra-passe)*: `id` (PK, UUID), `nome`, `perfil` (`coordenador`, `admin`, `direcao`, `inativo`)
- **CURSO**: `id` (PK, UUID), `nome` (único), `area`
- **TURMA**: `id` (PK, UUID), `nome`, `curso` (catálogo `CURSO.nome`), `classe`, `turno`, `updated_at`
- **ALUNO**: `id` (PK, UUID), `turma_id` (FK -> `TURMA.id`), `numero_processo`, `nome`, `data_nascimento`, `updated_at`
- **OCORRENCIA**: `id` (PK, UUID), `registado_por_id` (FK -> `PERFIL.id`), `titulo`, `descricao`, `testemunhas_intervenientes`, `data_ocorrencia`, `local`, `updated_at`
- **OCORRENCIA_ALUNO**: `ocorrencia_id` (PK, FK -> `OCORRENCIA.id`), `aluno_id` (PK, FK -> `ALUNO.id`), `updated_at`
- **MEDIDA_DISCIPLINAR**: `id` (PK, UUID), `ocorrencia_id` (FK -> `OCORRENCIA.id`), `aluno_id` (FK -> `ALUNO.id`), `descricao`, `status` (`pendente`, `em_cumprimento`, `cumprida`), `data_aplicacao`, `updated_at`

> **Armazenamento local (IndexedDB / Dexie):** toda a leitura e escrita da interface passa primeiro pela base local `caderneta` no navegador, que mantém cópias das tabelas sincronizáveis (`turma`, `aluno`, `ocorrencia`, `ocorrencia_aluno`, `medida_disciplinar`) e três tabelas auxiliares apenas locais: `outbox` (fila de alterações pendentes de envio), `meta` (marca `updated_at` da última sincronização por tabela) e `utilizador` (contas de teste do modo offline, que nunca são enviadas ao Supabase).

## 2. Entidades Complementares (Planeadas além do Produto Mínimo — ainda não implementadas)

- **ENCARREGADO_EDUCACAO**: `id` (PK, UUID), `nome`, `telefone`, `email`
- **ALUNO_ENCARREGADO**: `aluno_id` (PK, FK -> `ALUNO.id`), `encarregado_id` (PK, FK -> `ENCARREGADO_EDUCACAO.id`), `parentesco`
- **CONTACTO_REUNIAO**: `id` (PK, UUID), `aluno_id` (FK -> `ALUNO.id`), `encarregado_id` (FK -> `ENCARREGADO_EDUCACAO.id`), `registado_por_id` (FK -> `PERFIL.id`), `tipo`, `assunto`, `resumo`, `data_agendada`

## 3. Relações e Cardinalidades (Implementadas)

- `CURSO` (1) ---- (N) `TURMA` *(relação lógica por catálogo em `TURMA.curso`)*
- `TURMA` (1) ---- (N) `ALUNO`
- `PERFIL` (1) ---- (N) `OCORRENCIA`
- `OCORRENCIA` (N) ---- (M) `ALUNO` (via `OCORRENCIA_ALUNO`)
- `OCORRENCIA` (1) ---- (N) `MEDIDA_DISCIPLINAR`
- `ALUNO` (1) ---- (N) `MEDIDA_DISCIPLINAR`

## 4. Diagrama Entidade-Relação (Base de Dados Actual)

```mermaid
erDiagram
    PERFIL {
        uuid id PK
        string nome
        string perfil
    }

    CURSO {
        uuid id PK
        string nome
        string area
    }

    TURMA {
        uuid id PK
        string nome
        string curso
        string classe
        string turno
        timestamptz updated_at
    }

    ALUNO {
        uuid id PK
        uuid turma_id FK
        string numero_processo
        string nome
        date data_nascimento
        timestamptz updated_at
    }

    OCORRENCIA {
        uuid id PK
        uuid registado_por_id FK
        string titulo
        string descricao
        string testemunhas_intervenientes
        timestamptz data_ocorrencia
        string local
        timestamptz updated_at
    }

    OCORRENCIA_ALUNO {
        uuid ocorrencia_id PK, FK
        uuid aluno_id PK, FK
        timestamptz updated_at
    }

    MEDIDA_DISCIPLINAR {
        uuid id PK
        uuid ocorrencia_id FK
        uuid aluno_id FK
        string descricao
        string status
        date data_aplicacao
        timestamptz updated_at
    }

    CURSO ||--o{ TURMA : "cataloga"
    TURMA ||--|{ ALUNO : "contém"
    PERFIL ||--o{ OCORRENCIA : "regista"
    OCORRENCIA ||--o{ OCORRENCIA_ALUNO : "envolve"
    ALUNO ||--o{ OCORRENCIA_ALUNO : "participa em"
    OCORRENCIA ||--o{ MEDIDA_DISCIPLINAR : "gera"
    ALUNO ||--o{ MEDIDA_DISCIPLINAR : "recebe"
```
