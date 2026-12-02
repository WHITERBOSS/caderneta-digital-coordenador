# Actores e Perfis de Utilizador
## Caderneta Digital do Coordenador de Turno

### 1. Objectivo

Identificar os actores que interagem directamente com a Caderneta Digital do Coordenador de Turno, definir as suas responsabilidades e estabelecer as permissões associadas a cada perfil.

### 2. Actores do sistema

#### 2.1. Administrador
Responsável pela administração técnica e gestão dos acessos ao sistema.

Responsabilidades:
- Gerir os utilizadores.
- Criar, editar e desactivar contas.
- Atribuir perfis aos utilizadores.
- Gerir as permissões de acesso.
- Editar ocorrências, quando necessário.

#### 2.2. Coordenador de Turno
Responsável pela gestão e acompanhamento das ocorrências relacionadas com os alunos.

Responsabilidades:
- Registar ocorrências oficiais.
- Receber e analisar comunicações dos professores.
- Aceitar ou rejeitar comunicações.
- Justificar as comunicações rejeitadas.
- Editar ocorrências registadas.
- Acompanhar medidas e decisões.
- Consultar históricos dos alunos.
- Consultar relatórios e indicadores.

#### 2.3. Professor
Responsável por comunicar situações relacionadas com os alunos ao Coordenador de Turno.

Responsabilidades:
- Comunicar situações relacionadas com os alunos.
- Identificar os alunos envolvidos.
- Descrever os acontecimentos.
- Fornecer informações necessárias à análise da situação.

O professor não pode registar nem editar ocorrências oficiais.

#### 2.4. Direcção
Responsável pela supervisão da actividade escolar e acompanhamento da informação disponibilizada pelo sistema.

Responsabilidades:
- Acompanhar a informação escolar autorizada.
- Consultar relatórios e indicadores, de acordo com as permissões atribuídas.

### 3. Pessoas registadas no sistema sem acesso directo

Os alunos e os encarregados de educação podem constar nos registos da aplicação, mas não são considerados utilizadores com acesso directo nesta versão do projecto.

### 4. Matriz de permissões

| Operação | Administrador | Coordenador | Professor | Direcção |
|---|---|---|---|---|
| Gerir utilizadores | Sim | Não | Não | Não |
| Gerir perfis e permissões | Sim | Não | Não | Não |
| Comunicar situações | Não | Sim | Sim | Não |
| Consultar comunicações recebidas | A definir | Sim | Não | A definir |
| Aceitar comunicações | Não | Sim | Não | Não |
| Rejeitar comunicações | Não | Sim | Não | Não |
| Registar ocorrências oficiais | Não | Sim | Não | Não |
| Editar ocorrências | Sim | Sim | Não | Não |
| Consultar ocorrências | A definir | Sim | A definir | A definir |
| Acompanhar medidas | A definir | Sim | A definir | A definir |
| Gerar relatórios | A definir | Sim | Não | A definir |

**Nota:** As permissões assinaladas como "A definir" necessitam de validação antes da implementação.

### 5. Regras gerais de acesso

- Cada utilizador deve aceder ao sistema através de uma conta autenticada.
- As funcionalidades disponíveis devem respeitar o perfil atribuído ao utilizador.
- O professor pode comunicar situações, mas não pode registar ocorrências oficiais.
- Apenas o Coordenador de Turno pode aceitar ou rejeitar comunicações.
- Apenas o Coordenador de Turno pode registar ocorrências oficiais.
- O Coordenador de Turno e o Administrador podem editar ocorrências.
- A Direcção deve ter acesso apenas à informação autorizada para o seu perfil.

### 6. Conclusão

A definição dos actores e perfis permite estabelecer responsabilidades claras e controlar o acesso às funcionalidades da Caderneta Digital, garantindo que cada utilizador execute apenas as operações autorizadas.
