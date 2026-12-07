# Modelo Inicial de Dados — Caderneta Digital do Coordenador de Turno

## 1. Prioridade — Produto Mínimo

- **UTILIZADOR**: `id` (PK), `nome`, `email`, `senha_hash`, `perfil` (`coordenador`, `admin`, `direcao`)
- **TURMA**: `id` (PK), `nome`, `curso`, `classe`, `turno`
- **ALUNO**: `id` (PK), `turma_id` (FK -> `TURMA.id`), `numero_processo`, `nome`, `data_nascimento`
- **OCORRENCIA**: `id` (PK), `registado_por_id` (FK -> `UTILIZADOR.id`), `titulo`, `descricao`, `testemunhas_intervenientes`, `data_ocorrencia`, `local`
- **OCORRENCIA_ALUNO**: `ocorrencia_id` (PK, FK -> `OCORRENCIA.id`), `aluno_id` (PK, FK -> `ALUNO.id`)
- **MEDIDA_DISCIPLINAR**: `id` (PK), `ocorrencia_id` (FK -> `OCORRENCIA.id`), `aluno_id` (FK -> `ALUNO.id`), `descricao`, `status`, `data_aplicacao`

## 2. Entidades Complementares (Casos de Uso #18)

- **ENCARREGADO_EDUCACAO**: `id` (PK), `nome`, `telefone`, `email`
- **ALUNO_ENCARREGADO**: `aluno_id` (PK, FK -> `ALUNO.id`), `encarregado_id` (PK, FK -> `ENCARREGADO_EDUCACAO.id`), `parentesco`
- **CONTACTO_REUNIAO**: `id` (PK), `aluno_id` (FK -> `ALUNO.id`), `encarregado_id` (FK -> `ENCARREGADO_EDUCACAO.id`), `registado_por_id` (FK -> `UTILIZADOR.id`), `tipo`, `assunto`, `resumo`, `data_agendada`

## 3. Relações e Cardinalidades

- `TURMA` (1) ---- (N) `ALUNO`
- `UTILIZADOR` (1) ---- (N) `OCORRENCIA`
- `UTILIZADOR` (1) ---- (N) `CONTACTO_REUNIAO`
- `ALUNO` (N) ---- (M) `ENCARREGADO_EDUCACAO` (via `ALUNO_ENCARREGADO`)
- `OCORRENCIA` (N) ---- (M) `ALUNO` (via `OCORRENCIA_ALUNO`)
- `OCORRENCIA` (1) ---- (N) `MEDIDA_DISCIPLINAR`
- `ALUNO` (1) ---- (N) `MEDIDA_DISCIPLINAR`
- `ALUNO` (1) ---- (N) `CONTACTO_REUNIAO`
- `ENCARREGADO_EDUCACAO` (1) ---- (N) `CONTACTO_REUNIAO`

## 4. Diagrama Entidade-Relação

```mermaid
erDiagram
    UTILIZADOR {
        int id PK
        string nome
        string email
        string senha_hash
        string perfil
    }

    TURMA {
        int id PK
        string nome
        string curso
        string classe
        string turno
    }

    ALUNO {
        int id PK
        int turma_id FK
        string numero_processo
        string nome
        date data_nascimento
    }

    ENCARREGADO_EDUCACAO {
        int id PK
        string nome
        string telefone
        string email
    }

    ALUNO_ENCARREGADO {
        int aluno_id PK, FK
        int encarregado_id PK, FK
        string parentesco
    }

    OCORRENCIA {
        int id PK
        int registado_por_id FK
        string titulo
        string descricao
        string testemunhas_intervenientes
        timestamp data_ocorrencia
        string local
    }

    OCORRENCIA_ALUNO {
        int ocorrencia_id PK, FK
        int aluno_id PK, FK
    }

    MEDIDA_DISCIPLINAR {
        int id PK
        int ocorrencia_id FK
        int aluno_id FK
        string descricao
        string status
        date data_aplicacao
    }

    CONTACTO_REUNIAO {
        int id PK
        int aluno_id FK
        int encarregado_id FK
        int registado_por_id FK
        string tipo
        string assunto
        string resumo
        timestamp data_agendada
    }

    TURMA ||--|{ ALUNO : "contém"
    UTILIZADOR ||--o{ OCORRENCIA : "regista"
    UTILIZADOR ||--o{ CONTACTO_REUNIAO : "regista"
    ALUNO ||--o{ ALUNO_ENCARREGADO : "tem"
    ENCARREGADO_EDUCACAO ||--o{ ALUNO_ENCARREGADO : "associa-se a"
    OCORRENCIA ||--o{ OCORRENCIA_ALUNO : "envolve"
    ALUNO ||--o{ OCORRENCIA_ALUNO : "participa em"
    OCORRENCIA ||--o{ MEDIDA_DISCIPLINAR : "gera"
    ALUNO ||--o{ MEDIDA_DISCIPLINAR : "recebe"
    ALUNO ||--o{ CONTACTO_REUNIAO : "refere-se a"
    ENCARREGADO_EDUCACAO ||--o{ CONTACTO_REUNIAO : "participa em"
