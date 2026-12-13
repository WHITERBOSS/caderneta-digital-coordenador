# SPRINT 5 — CADERNETA DIGITAL DO COORDENADOR DE TURNO

**Período:** 10 a 13 de Dezembro de 2026  
**Projecto:** Caderneta Digital do Coordenador de Turno  
**Disciplina:** Engenharia de Software I  
**Instituição:** ISPTEC

## 1. Objectivo da Sprint

O principal objectivo da Sprint 5 foi desenvolver e melhorar uma versão funcional da Caderneta Digital do Coordenador de Turno, permitindo a autenticação dos utilizadores, a gestão de turmas e alunos, o registo de ocorrências, a aplicação de medidas disciplinares e a consulta do histórico dos alunos.

Também se pretendeu implementar o funcionamento offline, possibilitando a utilização da aplicação sem ligação à Internet e a sincronização dos dados quando a ligação fosse restabelecida.

## 2. Constituição da equipa

| Membro | Papel |
|---|---|
| Sabino Gaspar (@sabino-gaspar) | Product Owner e Developer |
| Orlando Cumandala (@WHITERBOSS) | Scrum Master |
| Augusto Nangayafina (@N4ngasCoder) | Developer |

Durante esta Sprint, o Sabino também participou directamente no desenvolvimento, para além das responsabilidades de Product Owner.

## 3. Tecnologias utilizadas

- **Node.js:** ambiente de execução JavaScript.
- **Next.js:** framework utilizado no desenvolvimento da aplicação.
- **Supabase:** plataforma utilizada para a gestão da base de dados e serviços de autenticação.
- **Git e GitHub:** controlo de versões, gestão de Issues e Pull Requests.
- **Inteligência Artificial:** utilizada como ferramenta de apoio ao desenvolvimento e resolução de problemas.

## 4. Registo diário da Sprint

### Dia 1 — 10/12/2026

**O que foi feito:**

- A equipa definiu as tecnologias a utilizar no desenvolvimento da aplicação, optando por Node.js, Next.js e Supabase.
- Sabino desenvolveu a primeira versão funcional da aplicação, com apoio de ferramentas de Inteligência Artificial.
- Foram implementadas funcionalidades de autenticação por perfil, gestão de turmas e alunos, registo de ocorrências, aplicação de medidas disciplinares e consulta do histórico dos alunos.
- Foi também preparada a funcionalidade de utilização offline e sincronização dos dados.
- Orlando trabalhou na configuração inicial do projecto e na autenticação.
- Sabino organizou as Issues e trabalhou na estrutura e no protótipo da interface.

**Impedimentos:** Não foram registados impedimentos relevantes.

### Dia 2 — 11/12/2026

**O que foi feito:**

- Sabino concluiu a implementação do modo offline, permitindo alternar entre os modos online e offline.
- Foram implementadas contas locais sem necessidade de confirmação de e-mail.
- Foi preparada a sincronização dos dados quando a ligação à Internet fosse restabelecida.
- Foi submetido o Pull Request #48, relacionado com a funcionalidade do modo offline.
- Foi submetido o Pull Request #49, com alterações e melhorias no projecto.
- Foi resolvido um conflito no README, mantendo-se a versão da branch `main`.
- Foram actualizados os ficheiros `README.md` e `processo.md`, de acordo com as tecnologias adoptadas.
- Foram criadas Issues para melhorias da interface, validação de datas, prevenção de duplicados, filtros, falhas de sincronização e acessibilidade.
- Orlando realizou a revisão dos Pull Requests #48 e #49.

**Impedimentos:** Foi necessário resolver um conflito no README durante a integração das alterações.

### Dia 3 — 12/12/2026

**O que foi feito:**

- Sabino trabalhou na melhoria da interface da aplicação, procurando tornar a navegação e a utilização do sistema mais simples.
- Corrigiu o problema relacionado com a validação das datas nos formulários.
- Realizou testes funcionais à aplicação, verificando o funcionamento das funcionalidades implementadas.
- Fez a revisão do Pull Request #55, submetido por Orlando, e aprovou as alterações.
- Orlando preparou e submeteu o ficheiro `seed.sql`, contendo dados fictícios para demonstração, incluindo 11 cursos, 6 turmas, 14 alunos, 6 ocorrências e 7 medidas disciplinares.
- Orlando trabalhou na estrutura da base de dados e nos dados iniciais, através do Pull Request #52.
- Foram implementados filtros nas listas e pesquisa rápida de alunos, através do Pull Request #53.
- Orlando também reviu e aprovou os Pull Requests #48 e #49, submetidos por Sabino.

**Impedimentos:** Não foram registados impedimentos relevantes.

### Dia 4 — 13/12/2026

**Actividades de encerramento e registo:**
 
- Organização e actualização do registo das actividades realizadas durante a Sprint.
- Consolidação das contribuições dos membros da equipa.
- Preparação da revisão e retrospectiva da Sprint 5.
- Verificação das Issues e dos Pull Requests associados ao trabalho desenvolvido.
- Orlando submeteu o Pull Request #59 (`feat/desactivar-contas`, 14 commits), com `Closes #42` e `Closes #43`, e pediu a revisão ao Sabino.
- Orlando actualizou o painel do administrador: o administrador passa a desactivar e reactivar contas (perfil `inativo`), online e offline. Uma conta inactiva não consegue entrar e é desligada na sincronização seguinte, e o login mostra a mensagem de conta desactivada.
- Orlando tratou os duplicados: turmas com o mesmo nome e alunos com o mesmo número de processo deixam de ser aceites, na aplicação e na base de dados (restrições `unique`), e aparece uma mensagem ao guardar.
- Orlando confirmou que a Direcção tem apenas poder de leitura, protegido na aplicação e no Supabase (RLS).
- Orlando melhorou a pesquisa nas listas, que passa a ignorar maiúsculas, acentos e caracteres especiais.
- Orlando corrigiu as permissões da base de dados (erro 403 `permission denied`) e actualizou o `schema.sql`, o `seed.sql` (agora com data e local nas ocorrências) e o `modelo-de-dados.md`.
- Orlando usou o assistente de IA Claude, da Anthropic, como apoio no diagnóstico do erro 403 do Supabase, nas políticas de segurança (RLS), na revisão do `schema.sql` e do `seed.sql` e nos comandos Git e mensagens dos commits. As soluções foram revistas e adaptadas por ele.
 - Orlando actualizou o `modelo-de-dados.md`: a entidade UTILIZADOR passou a PERFIL (a palavra-passe e o e-mail ficam no Supabase Auth, por isso deixou de existir `senha_hash`), os identificadores passaram de inteiro a UUID, foi acrescentada a tabela CURSO e o perfil `inativo`, e as entidades planeadas e ainda não implementadas (encarregados e reuniões) .
**Impedimentos:** Não foram registados impedimentos relevantes.



## 5. Revisão da Sprint (Sprint Review)

Durante a Sprint 5, a equipa conseguiu desenvolver uma versão funcional da Caderneta Digital do Coordenador de Turno.

Entre os principais resultados alcançados destacam-se:

- Implementação da autenticação e acesso por perfil.
- Gestão de turmas e alunos.
- Registo de ocorrências envolvendo um ou vários alunos.
- Aplicação de medidas disciplinares.
- Consulta do histórico dos alunos.
- Implementação do modo offline e preparação da sincronização dos dados.
- Melhoria da interface e validação de datas nos formulários.
- Criação de dados fictícios para demonstração.
- Implementação de filtros e pesquisa rápida de alunos.

A equipa também realizou testes funcionais e revisão de código através dos Pull Requests, contribuindo para a melhoria da qualidade da aplicação.

## 6. Retrospectiva da Sprint

### O que correu bem?

- Foi possível desenvolver uma versão funcional da aplicação.
- Houve colaboração entre os membros da equipa.
- Foram implementadas funcionalidades importantes para o funcionamento do sistema.
- A utilização do GitHub facilitou a organização das tarefas e a revisão do código.
- A equipa conseguiu identificar e corrigir alguns problemas durante o desenvolvimento.

### O que poderia ser melhorado?

- Melhorar a distribuição das tarefas entre os membros.
- Antecipar a revisão e integração dos Pull Requests.
- Realizar testes de forma contínua durante o desenvolvimento.
- Melhorar a comunicação sobre o estado das tarefas.

### Acções de melhoria para a próxima Sprint

- Continuar a melhorar a interface da aplicação.
- Reforçar os testes funcionais.
- Corrigir os problemas identificados.
- Validar o funcionamento da base de dados e das políticas de segurança.
- Melhorar a estabilidade da funcionalidade offline e da sincronização.

### Desafios a acompanhar

Garantir a consistência dos dados, a segurança do acesso dos utilizadores e o correcto funcionamento da sincronização entre os dados locais e o Supabase.

## 7. Utilização de Inteligência Artificial

Durante a Sprint 5, foram utilizadas ferramentas de Inteligência Artificial como apoio ao desenvolvimento da aplicação.

A sua utilização contribuiu para:

- Apoiar a criação da estrutura inicial da aplicação.
- Auxiliar na implementação de funcionalidades.
- Apoiar a identificação e resolução de erros.
- Sugerir melhorias no código e na interface.

As sugestões geradas foram utilizadas como apoio ao trabalho dos membros da equipa, sendo necessário verificar e adaptar as soluções ao projecto.

## 8. Contribuições individuais
| Membro | Contribuições realizadas |
|---|---|
| Sabino Gaspar | Desenvolvimento da primeira versão funcional da aplicação; implementação da autenticação, gestão de turmas e alunos, ocorrências, medidas disciplinares, histórico e modo offline; implementação do interruptor online/offline, contas locais e sincronização; melhoria da interface; correcção da validação de datas; realização de testes funcionais; actualização da documentação; criação de Issues; submissão dos PRs #48 e #49; revisão e aprovação do PR #55. |
| Orlando Cumandala | Configuração inicial do projecto e trabalho na autenticação; preparação dos dados fictícios através do PR #51; trabalho na estrutura da base de dados e dados iniciais através do PR #52; implementação de filtros e pesquisa rápida de alunos através do PR #53; revisão e aprovação dos PRs #48 e #49; no PR #59, desactivação e reactivação de contas pelo administrador (perfil `inativo`), prevenção de turmas e alunos duplicados, Direcção só com leitura, melhoria da pesquisa, correcção das permissões da base de dados e actualização do `schema.sql`, `seed.sql` e  actualização do `modelo-de-dados.md` (UTILIZADOR passou a PERFIL, sem `senha_hash` porque a palavra-passe fica no Supabase Auth, identificadores em UUID, tabela CURSO e perfil `inativo`). |

| Augusto Nangayafina | Membro da equipa de desenvolvimento, integrado nas actividades e responsabilidades definidas para a Sprint. |

## 9. Estado das Issues e Pull Requests

De acordo com o registo consultado no GitHub, foram apresentados os seguintes indicadores:

- **Issues fechadas:** 16
- **Issues abertas:** 5
- **Issues activas:** 5

### Pull Requests relevantes

| Pull Request | Descrição | Estado/actividade |
|---|---|---|
| #48 | Implementação do modo offline | Submetido por Sabino e revisto por Orlando |
| #49 | Alterações e melhorias no projecto | Submetido por Sabino e revisto por Orlando |
| #51 | Preparação de dados fictícios para demonstração | Submetido por Orlando |
| #52 | Estrutura da base de dados e dados iniciais | Submetido por Orlando |
| #53 | Filtros e pesquisa rápida de alunos | Submetido por Orlando |
| #55 | Alterações submetidas por Orlando | Revisto e aprovado por Sabino |
| #59 | Desactivar contas, duplicados, Direcção só leitura e melhoria da pesquisa (`Closes #42`, `Closes #43`) alteração no modelo de | Submetido por Orlando, revisão pedida ao Sabino |


## 10. Conclusão da Sprint 5

A Sprint 5 representou um avanço importante no desenvolvimento da Caderneta Digital do Coordenador de Turno. Foi possível implementar funcionalidades essenciais, melhorar a interface, corrigir problemas identificados e preparar dados fictícios para demonstração.

A colaboração entre os membros da equipa e a utilização do GitHub permitiram acompanhar o desenvolvimento, organizar as tarefas e rever as alterações realizadas.

Apesar dos resultados alcançados, ainda existem melhorias e tarefas por concluir, principalmente relacionadas com a segurança da base de dados, os testes manuais, a interface e a estabilidade da sincronização.

A equipa pretende utilizar os resultados e as dificuldades identificadas nesta Sprint como base para o planeamento e execução da próxima Sprint.
