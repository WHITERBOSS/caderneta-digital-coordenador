# Sprint 5 (10 a 13 de Dezembro de 2026 — Semanas Simuladas 9 e 10)

## 1. Planeamento da Sprint
- **Registado em:** 10/12/2026.
- **Objectivo:** Entregar a Caderneta Digital a funcionar localmente, com autenticação por perfil, turmas e alunos, ocorrências, medidas e histórico do aluno.
- **Equipa:** Orlando Cumandala (`@WHITERBOSS`), Augusto Nangayafina (`@N4ngasCoder`) e Sabino Gaspar (`@sabino-gaspar`, Product Owner e Developer).
- **Decisões técnicas:** usar Node.js, Next.js e Supabase; os três membros vão programar.
- **Issues escolhidas:**
  - #__ Base com Next.js e Supabase (Orlando)
  - #__ Layout e navegação (Sabino)
  - #__ Autenticação e acesso por perfil (Orlando)
  - #__ Turmas e alunos (Augusto)
  - #__ Ocorrências com vários alunos (Orlando)
  - #__ Medidas (Augusto)
  - #__ Histórico do aluno (Sabino)
  - #__ Protótipo da interface (Sabino)
  - #__ Testes (Augusto)
  - #__ README (Orlando e Sabino)

## 2. Reuniões Diárias

### Dia 1 — 10/12/2026
- **Decidimos:** usar Node.js, Next.js e Supabase, e todos programar.
- **Orlando vai fazer:** base do projecto e autenticação.
- **Augusto vai fazer:** turmas e alunos.
- **Sabino vai fazer:** issues, protótipo e layout.
- **Impedimentos:** [preencher ou «nenhum»]
- **Ajuste durante o dia (Sabino):** a primeira versão completa do sistema (base Next.js + Supabase, autenticação por perfil, turmas e alunos, ocorrências com vários alunos, medidas, histórico e modo offline com sincronização) foi desenvolvida pelo Sabino, com apoio de inteligência artificial (ver «Uso da IA»). Esta versão passa a ser a base do grupo. [Confirmar com Orlando e Augusto]
- **Orlando vai fazer agora:** [ex.: rever o PR do Sabino sobre autenticação e perfis, testar os perfis `coordenador` e `direcao`, escrever o README]
- **Augusto vai fazer agora:** [ex.: rever o PR sobre turmas, alunos e medidas, executar os testes manuais e registar o relatório de testes]
- **Impedimentos:** Nenhum

### Dia 2 — 11/12/2026
- **Sabino (fiz):** concluí a issue do modo offline e abri o PR #48 (`feat/modo-offline-interruptor`) com o interruptor online/offline, as contas locais sem confirmação de e-mail e a sincronização ao voltar ao modo online. Resolvi o conflito no `README.md`, mantendo a versão da `main`. Actualizei o `README.md` e o `processo.md` para a nova stack (Node.js, Next.js, Supabase). Criei as issues de melhoria seguintes (ver abaixo).
- **Sabino (vou fazer):** acompanhar a revisão do PR #48 e corrigir o que for pedido, e validar as melhorias de acordo com os critérios de aceitação.
- **Orlando (vai fazer):** rever o PR #48 e testar o sistema a sério, nos perfis `admin`, `coordenador` e `direcao`, e nos modos online e offline, registando os resultados no relatório de testes do `README.md`.
- **Augusto (vai fazer):** melhorar o sistema, principalmente o front end: interface, validação das datas e dos formulários e filtros nas listas (issues #__, #__, #__). 
- **Novas issues da sprint (Product Owner):** melhorar o front end; validar datas (ocorrência não pode ser futura, medida não pode ser anterior à ocorrência, data de nascimento válida); validar formulários e evitar duplicados; filtros nas listas; tratar falhas de sincronização; acessibilidade. Issues #__ a #__.
- **Alteração à distribuição:** as issues «Turmas e alunos», «Medidas» e «Testes», que estavam atribuídas ao Augusto, foram cumpridas na primeira versão do código; o Augusto passa a trabalhar nas melhorias e o Orlando nos testes. 
- **Impedimentos:** Poderá surgir indisponibilidade por parte de alguns.

## 3. Revisão da Sprint
[Por preencher no dia da revisão: o que foi demonstrado, demonstração enviada ao coordenador, retorno recebido (ou «O Product Owner representou o coordenador de turno»).]

## 4. Retrospectiva
- **O que correu bem:** [ ]
- **O que melhorar:** [ ]
- **Acção para a próxima sprint:** [ ]
- **Desafio a vigiar:** [ ]
- **Uso da IA nesta sprint:** a ferramenta Claude (Anthropic) foi usada pelo Sabino, em 10/12/2026, para gerar a primeira versão do código (Next.js, esquema SQL do Supabase, base de dados local com sincronização offline e interface). Em 11/12/2026, foi usada de novo para o interruptor online/offline com contas locais, e para redigir o `README.md`, o `processo.md`, as issues e este registo. O código está a ser executado, testado e revisto pelo grupo através de Pull Requests. [Registar aqui o que foi corrigido ou alterado]

## 5. Contribuições e Revisões
| Membro | Contribuição | Pull Request revisto |
|---|---|---|
| Sabino Gaspar | Primeira versão do sistema (código, esquema da base de dados e modo offline), com apoio de IA; issues e protótipo. PR #48 (interruptor online/offline e contas locais). | [PR de um colega, #__] |
| Orlando Cumandala | [a preencher após o teste e a revisão] | [PR #48 do Sabino] |
| Augusto Nangayafina | [a preencher após as melhorias] | [PR #__] |

## 6. Medidas de Fluxo
| Medida | Valor |
|---|---|
| Trabalho em curso (máximo atingido) | [ ] |
| Débito (issues concluídas na sprint) | [ ] |
| Idade do item mais antigo ainda em curso | [ ] dias |
| Tempo de ciclo (3 issues concluídas) | #__: [ ] · #__: [ ] · #__: [ ] |

**Interpretação:** [ ]
