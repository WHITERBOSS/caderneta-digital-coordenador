# Requisitos do Sistema
## Caderneta Digital do Coordenador de Turno

### 1. Objectivo

Definir os requisitos funcionais, requisitos não funcionais e regras de negócio da Caderneta Digital do Coordenador de Turno.

## 2. Requisitos funcionais

Os requisitos funcionais descrevem as funcionalidades que o sistema deve disponibilizar.

| Código | Descrição |
|---|---|
| RF01 | O sistema deve permitir autenticar os utilizadores através das suas credenciais. |
| RF02 | O sistema deve permitir ao Administrador gerir contas de utilizadores. |
| RF03 | O sistema deve permitir ao Administrador atribuir perfis e gerir permissões. |
| RF04 | O sistema deve permitir registar e gerir informações dos alunos. |
| RF05 | O sistema deve permitir registar informações dos encarregados de educação. |
| RF06 | O sistema deve permitir ao Professor comunicar situações relacionadas com os alunos ao Coordenador de Turno. |
| RF07 | O sistema deve permitir ao Coordenador de Turno consultar as comunicações recebidas. |
| RF08 | O sistema deve permitir ao Coordenador de Turno aceitar ou rejeitar uma comunicação. |
| RF09 | O sistema deve exigir uma justificação quando uma comunicação for rejeitada. |
| RF10 | O sistema deve permitir ao Coordenador de Turno registar ocorrências oficiais. |
| RF11 | O sistema deve permitir associar um ou vários alunos a uma ocorrência, quando aplicável. |
| RF12 | O sistema deve permitir registar descrições detalhadas das ocorrências. |
| RF13 | O sistema deve permitir registar intervenientes e testemunhas de uma ocorrência. |
| RF14 | O sistema deve permitir registar medidas e decisões relacionadas com as ocorrências. |
| RF15 | O sistema deve permitir acompanhar o estado das medidas aplicadas. |
| RF16 | O sistema deve permitir registar contactos e reuniões com encarregados de educação. |
| RF17 | O sistema deve permitir consultar o histórico individual de ocorrências de cada aluno. |
| RF18 | O sistema deve permitir gerar relatórios e indicadores relacionados com as ocorrências. |
| RF19 | O sistema deve permitir ao Coordenador de Turno e ao Administrador editar ocorrências registadas. |

**Nota:** Os requisitos funcionais devem ser confrontados com o enunciado e validados pela equipa antes de serem considerados definitivos.

## 3. Requisitos não funcionais

Os requisitos não funcionais definem características de qualidade e condições de funcionamento do sistema.

| Código | Descrição |
|---|---|
| RNF01 | O sistema deve exigir autenticação para aceder às funcionalidades protegidas. |
| RNF02 | O sistema deve implementar controlo de acesso baseado nos perfis dos utilizadores. |
| RNF03 | O sistema deve impedir operações não autorizadas, mesmo quando forem tentadas directamente através de pedidos à aplicação. |
| RNF04 | A interface deve ser simples, intuitiva e de fácil utilização. |
| RNF05 | O sistema deve validar os dados introduzidos antes de os guardar. |
| RNF06 | O sistema deve apresentar mensagens claras em situações de sucesso ou erro. |
| RNF07 | O sistema deve proteger a confidencialidade das informações dos alunos e dos utilizadores. |
| RNF08 | O sistema deve permitir a execução em ambiente local. |
| RNF09 | O código deve ser organizado e estruturado de forma a facilitar a manutenção e evolução do sistema. |

## 4. Regras de negócio

### RN01 — Registo de ocorrências
Apenas o Coordenador de Turno pode registar ocorrências oficiais na Caderneta Digital.

### RN02 — Edição de ocorrências
Apenas o Coordenador de Turno e o Administrador podem editar ocorrências oficiais já registadas.

### RN03 — Comunicação de situações pelos professores
O Professor deve comunicar situações relacionadas com os alunos ao Coordenador de Turno. O Professor não pode registar directamente uma ocorrência oficial.

### RN04 — Análise e rejeição de comunicações
O Coordenador de Turno pode aceitar ou rejeitar uma comunicação submetida por um Professor.

Quando rejeitar uma comunicação:
- Deve indicar obrigatoriamente uma justificação.
- A comunicação e a decisão devem permanecer registadas.
- A comunicação rejeitada não deve originar uma ocorrência oficial.

Quando aceitar uma comunicação:
- O Coordenador de Turno deve efectuar o registo oficial da ocorrência.
- A ocorrência deve ficar associada à comunicação que lhe deu origem.

### RN05 — Controlo de permissões
O sistema deve verificar as permissões do utilizador antes de executar operações protegidas, respeitando o perfil atribuído.

## 5. Relação entre requisitos e actores

| Actor | Requisitos principais |
|---|---|
| Administrador | RF01, RF02, RF03 e RF19 |
| Coordenador de Turno | RF01, RF07, RF08, RF09, RF10, RF14, RF15, RF17, RF18 e RF19 |
| Professor | RF01 e RF06 |
| Direcção | RF01 e RF18, respeitando as permissões que forem aprovadas |

## 6. Conclusão

Os requisitos e regras de negócio estabelecem a base funcional da Caderneta Digital do Coordenador de Turno. A sua implementação deve respeitar as responsabilidades dos actores e as permissões definidas para cada perfil.
