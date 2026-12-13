# Acordo de trabalho do grupo

**Projecto:** Caderneta Digital do Coordenador de Turno  
**Unidade Curricular:** Engenharia de Software I  
**Instituição:** ISPTEC  
**Ano lectivo:** 2026/2027

Este documento constitui o acordo de trabalho do grupo. Descreve como trabalhamos utilizando Scrum e Kanban. As suas alterações devem ser pouco frequentes e realizadas através de Pull Requests revistos por outro membro. As actividades e decisões de cada sprint são registadas no respectivo ficheiro `sprints/sprint-N.md`.

## Objectivo do Produto

Desenvolver uma aplicação web responsiva, adaptada a computadores e telemóveis, que centralize as informações sobre alunos, turmas, ocorrências e medidas disciplinares aplicadas. O sistema permitirá ao coordenador de turno registar, acompanhar e consultar cada caso num único local, mesmo quando não há ligação à internet.

## Definição de Pronto

Uma issue só é considerada concluída quando:

- O Pull Request foi revisto e aprovado por outro membro do grupo;
- O Pull Request foi integrado na branch `main` e a issue foi fechada com `Closes #n`, quando a tarefa estiver concluída. Caso ainda sejam necessários outros Pull Requests, utilizar `Refs #n`;
- Os critérios de aceitação definidos na issue foram cumpridos;
- A funcionalidade funciona localmente, seguindo as instruções do README;
- Foram utilizados apenas dados fictícios;
- A interface é utilizável em computadores e telemóveis, quando aplicável.

Uma tarefa que não cumpra a Definição de Pronto no final da sprint não é considerada parte do Incremento concluído. A tarefa regressa à Lista do Produto para ser reavaliada e priorizada pelo Product Owner.

### Objectivo da Sprint 1

«Criar a estrutura inicial do repositório, definir o acordo de trabalho (`processo.md`), alinhar os papéis e responsabilidades da equipa, iniciar o registo da sprint no GitHub e realizar o levantamento e a análise dos principais elementos do domínio do sistema, estabelecendo uma base sólida para o desenvolvimento nas próximas sprints.» (ver `sprints/sprint-1.md`)

### Artefactos e compromissos

Cada artefacto do Scrum tem um compromisso, que dá transparência e foco e permite medir o progresso (Schwaber & Sutherland, 2020, pp. 11–12).

| Artefacto | Compromisso | Onde se vê |
|---|---|---|
| Lista do Produto (Product Backlog) | Objectivo do Produto | Vista «Lista do produto» e secção acima |
| Lista da Sprint (Sprint Backlog) | Objectivo da Sprint | Vista «Sprint actual» e `sprints/sprint-N.md` |
| Incremento | Definição de Pronto | Versão a funcionar, etiqueta `sprint-N` |

Um item que não cumpra a Definição de Pronto não pode ser entregue nem apresentado na Revisão como parte do Incremento; regressa à Lista do Produto (Schwaber & Sutherland, 2020, p. 12).

## Equipa

| Membro | Responsabilidade | Tarefas no projecto |
|---|---|---|
| Orlando Cumandala | Scrum Master e Developer | Organizar os eventos da sprint, manter o quadro e o `processo.md` actualizados, ajudar a remover impedimentos, garantir que os Pull Requests são revistos e implementar issues como Developer. |
| Sabino Gaspar | Product Owner e Developer | Definir e esclarecer os requisitos do projecto, organizar e priorizar o Product Backlog, criar e descrever as issues, validar as funcionalidades de acordo com os critérios de aceitação e implementar issues como Developer. |
| Augusto Nangayafina | Developer | Analisar as issues atribuídas, desenvolver as funcionalidades do sistema, escrever e testar o código, corrigir erros, actualizar a documentação técnica quando necessário e submeter Pull Requests para revisão. |

**Regra:** cada membro é responsável por manter actualizada a sua própria linha, através de alterações no seu ramo e de Pull Requests revistos por outro membro. Nenhum membro deve alterar a linha de responsabilidade de outro sem o seu acordo.

O Scrum Guide 2020 fala em **responsabilidades** (*accountabilities*) e não em cargos (Schwaber & Sutherland, 2020, p. 5). Para o grupo, isto significa que cada responsabilidade indica por que resultado a pessoa responde, sem criar hierarquia: a mesma pessoa pode ter mais do que uma, como o Sabino (Product Owner e Developer) e o Orlando (Scrum Master e Developer). O Product Owner responde pela ordem da Lista do Produto; o Scrum Master, pela eficácia do Scrum e pela remoção de impedimentos; os três, como Developers, pelo plano da sprint e pelo cumprimento da Definição de Pronto (pp. 5–7).

## Regras do quadro

O quadro está organizado no GitHub Projects e cada tarefa é representada por uma issue.

| Coluna | Significado |
|---|---|
| Lista do Produto | Tarefas organizadas por prioridade, ainda não seleccionadas para uma sprint. |
| Sprint Actual | Tarefas seleccionadas durante o planeamento da sprint em curso, mas ainda não iniciadas. |
| Em curso | Tarefas que já estão a ser desenvolvidas por um membro, com um ramo criado. |
| Em revisão | Tarefas cujo Pull Request está aberto e aguarda a revisão de outro membro. |
| Concluído | Tarefas cujo Pull Request foi aprovado, integrado na `main` e que cumprem a Definição de Pronto. |

**Limite de trabalho em curso (WIP):** máximo de quatro tarefas na coluna «Em curso». Permite uma tarefa por membro e uma margem de uma, por exemplo quando uma tarefa está bloqueada. Com o limite atingido, ninguém inicia outra: ajuda a desbloquear ou a rever um Pull Request.

### Práticas do Kanban no nosso quadro

| Prática (Vacanti & Coleman, 2020) | Como a aplicamos |
|---|---|
| Definir e visualizar o fluxo de trabalho | As cinco colunas acima. Uma tarefa **começa** quando passa a «Em curso» e **termina** quando passa a «Concluído». |
| Gerir activamente os itens em curso | Respeitar o limite, ver primeiro os itens bloqueados e os mais antigos e rever os Pull Requests pendentes antes de iniciar trabalho novo. |
| Melhorar o fluxo de trabalho | Na retrospectiva, comparar as quatro medidas e escolher uma melhoria para a sprint seguinte. |

**Expectativa de nível de serviço (proposta, a confirmar pelo grupo):** 85 % das tarefas concluídas em quatro dias ou menos depois de iniciadas.

### Convenções de trabalho

- Cada issue deve ter um responsável (Assignee) e a sprint correspondente no campo de iteração (Sprint 1 a 5).
- Deve ser criado um ramo por issue, utilizando mensagens de commit claras e descritivas.
- Cada Pull Request deve estar associado à respectiva issue: utilizar `Closes #n` quando o Pull Request concluir a issue e `Refs #n` quando ainda forem necessários outros Pull Requests.
- O último Pull Request necessário para concluir uma issue deve utilizar sempre `Closes #n`.
- Nenhum Pull Request pode ser integrado na `main` sem a revisão de outro membro. Nenhum membro pode aprovar o próprio Pull Request.
- As correcções a um Pull Request ainda aberto devem ser realizadas no mesmo ramo. Uma alteração nova, depois do merge, deve utilizar um novo ramo.

## Eventos

As sprints têm uma duração de quatro dias reais, correspondentes a duas semanas simuladas. Os eventos são adaptados à duração reduzida das sprints e registados no ficheiro `sprints/sprint-N.md`, através de Pull Request, no próprio dia em que acontecem.

| Evento | Propósito | Quem participa | Duração máxima no Scrum Guide (sprint de um mês) | Duração escolhida pelo grupo | O que resulta |
|---|---|---|---|---|---|
| Sprint | Ciclo de duração fixa em que se produz um Incremento. | Toda a equipa | Um mês ou menos | 4 dias | Incremento funcional e etiqueta `sprint-N`. |
| Planeamento da Sprint | Decidir o que será feito e como será realizado. | Toda a equipa | 8 horas | 30 minutos, no primeiro dia | Objectivo da Sprint e lista de tarefas seleccionadas. |
| Reunião Diária | Inspeccionar o progresso e ajustar o plano de trabalho. | Developers | 15 minutos | Registo escrito: três linhas por membro, por dia. | Actualização diária no ficheiro da sprint. |
| Revisão da Sprint | Apresentar o Incremento e recolher opiniões e sugestões. | Toda a equipa e coordenador de turno. | 4 horas | 20 minutos, no último dia. | Demonstração e feedback registados. |
| Retrospectiva da Sprint | Analisar o trabalho realizado e identificar melhorias. | Toda a equipa | 3 horas | 20 minutos, na mesma sessão da revisão. | Melhorias a aplicar na sprint seguinte. |

| Evento | Como a adaptação preserva o propósito |
|---|---|
| Sprint | A duração é fixa e não é prolongada; mantém-se um Incremento por ciclo. |
| Planeamento | 30 minutos chegam para três membros e poucas issues; continua a produzir o Objectivo da Sprint e a lista seleccionada. |
| Reunião Diária | O registo escrito (o que fiz, o que vou fazer, impedimentos) mantém a inspecção diária do progresso; (proposta) um impedimento leva a contacto directo no mesmo dia. |
| Revisão | 20 minutos para demonstrar o que está Pronto e registar o retorno do coordenador. |
| Retrospectiva | 20 minutos, separados dos da Revisão, para escolher pelo menos uma melhoria concreta. |

As durações da coluna «Duração escolhida» são do grupo; os máximos oficiais são os do Scrum Guide (Schwaber & Sutherland, 2020, pp. 7–10).

**Justificação:** como as sprints têm apenas quatro dias reais, o grupo decidiu adaptar a duração dos eventos para que sejam mais curtos e adequados à disponibilidade dos membros. A reunião diária será realizada por escrito, ficando registada no GitHub com a data correspondente. A revisão e a retrospectiva serão realizadas na mesma sessão, mas mantendo os seus objectivos distintos. Estas durações poderão ser ajustadas pelo grupo quando necessário.

## Valores do grupo

| Valor do Manifesto Ágil | Decisão do grupo | O que continua a ter valor (lado direito) |
|---|---|---|
| Indivíduos e interacções mais do que processos e ferramentas | Resolver dúvidas e discutir bloqueios através da comunicação directa entre os membros antes de iniciar ou alterar tarefas. | Os processos e as ferramentas continuam a ser importantes para organizar, acompanhar e controlar o trabalho, através do quadro, Git e Pull Requests. |
| Software funcional mais do que documentação abrangente | Apresentar um protótipo funcional ao coordenador de turno antes de investir tempo na produção de documentação extensa. | A documentação continua a ser importante para explicar os requisitos, a instalação e a utilização do sistema. |
| Colaboração com o cliente mais do que negociação contratual | Apresentar uma demonstração ao coordenador de turno no final de cada sprint e registar as suas sugestões. | Os acordos e requisitos definidos para o projecto continuam a orientar o desenvolvimento e a estabelecer as necessidades a satisfazer. |
| Responder à mudança mais do que seguir um plano | Reavaliar e reordenar o Product Backlog quando o feedback do coordenador de turno ou novas necessidades justificarem alterações. | O planeamento continua a ser importante para definir os objectivos das sprints, organizar as tarefas e acompanhar os prazos. |

**«Mais do que» não significa «em vez de».** O Manifesto Ágil reconhece valor nos itens à direita, mas valoriza mais os da esquerda (Beck et al., 2001). Por exemplo, queremos mostrar um protótipo ao coordenador antes de escrever documentação extensa, mas não deixamos de documentar: sem as instruções do README, outra pessoa não consegue instalar nem avaliar o protótipo.

## Como combinamos o Scrum e o Kanban

Utilizamos o Scrum para organizar o desenvolvimento da Caderneta Digital em sprints de duração fixa, com planeamento, reuniões diárias, revisão e retrospectiva.

Combinamos esta organização com o Kanban através do quadro GitHub Projects, onde cada tarefa é representada por uma issue e passa pelas seguintes colunas: Lista do Produto, Sprint Actual, Em curso, Em revisão e Concluído.

O quadro permite acompanhar o estado de cada tarefa, identificar bloqueios e evitar que demasiadas actividades sejam iniciadas ao mesmo tempo.

Durante a reunião diária, verificamos o que foi concluído, o que está em curso e se existem impedimentos. Na retrospectiva, analisamos o funcionamento do fluxo de trabalho, identificando atrasos, tarefas acumuladas e possíveis melhorias para a sprint seguinte.

| Aspecto | Scrum | Kanban |
|---|---|---|
| Ritmo de entrega | Sprints de duração fixa; pelo menos um Incremento por sprint | Fluxo contínuo; não prescreve ciclos fixos |
| Responsabilidades | Product Owner, Scrum Master e Developers | Não prescreve responsabilidades específicas |
| Alterações a meio do ciclo | Não se fazem alterações que ponham em risco o Objectivo da Sprint; o âmbito pode ser clarificado e renegociado com o Product Owner | Um item novo entra quando há capacidade dentro do limite WIP |
| Gestão do fluxo | Planeamento e inspecção diária rumo ao Objectivo da Sprint | Visualização, limite de WIP e gestão activa dos itens |
| Medidas | Não prescreve métricas obrigatórias | WIP, débito, idade do item e tempo de ciclo |

O grupo usa o Scrum para ter objectivos e entregas em ciclos curtos e o Kanban para ver onde o trabalho pára e melhorar o fluxo. Do Scrum vêm as sprints, as responsabilidades, os eventos e os artefactos. Do Kanban vêm o quadro, o limite WIP e as quatro medidas. Na Reunião Diária olhamos para itens bloqueados e para a idade dos itens em curso; na Retrospectiva olhamos para o débito e o tempo de ciclo. O Kanban não substitui o Scrum (Scrum.org, 2021).

No fim de cada sprint, calculamos a partir do quadro quatro medidas de fluxo, registadas no ficheiro da sprint:

- **Trabalho em curso (WIP):** tarefas iniciadas e ainda não concluídas, ou seja, «Em curso» mais «Em revisão». Registamos o máximo atingido. O limite de quatro aplica-se à coluna «Em curso».
- **Débito:** quantidade de tarefas concluídas durante a sprint, que permite avaliar o volume de trabalho finalizado.
- **Idade do item mais antigo em curso:** há quantos dias a tarefa mais antiga ainda não concluída foi iniciada. Serve para detectar tarefas paradas.
- **Tempo de ciclo:** tempo decorrido entre o início de uma tarefa e a sua conclusão, medido em três issues concluídas, através das datas de início e conclusão.

Desta forma, o Scrum ajuda-nos a organizar o trabalho em ciclos curtos, enquanto o Kanban permite visualizar, acompanhar e melhorar continuamente o fluxo das tarefas.

## Ferramentas

- **Git e GitHub:** controlo de versões, criação de ramos, Pull Requests e revisão de código.
- **GitHub Projects:** organização do quadro Kanban, gestão das tarefas e acompanhamento das sprints.
- **Node.js e npm:** ambiente de execução e gestão das dependências da aplicação.
- **Next.js (React):** framework web para construir a interface responsiva e as páginas da aplicação, para computadores e telemóveis.
- **Supabase (PostgreSQL):** base de dados relacional online, autenticação por palavra-passe e controlo de acesso por perfil (RLS), utilizando exclusivamente dados fictícios.
- **IndexedDB com Dexie:** base de dados local no navegador, que permite usar a aplicação sem internet e sincronizar com o Supabase quando a ligação regressa.
- **Visual Studio Code:** editor de código utilizado no desenvolvimento e organização dos ficheiros da aplicação.
- **Navegador web:** utilizado para aceder à aplicação, testar as funcionalidades, simular o modo offline e verificar a adaptação da interface a diferentes tamanhos de ecrã.
- **WhatsApp:** comunicação entre os membros do grupo e envio das demonstrações ao coordenador de turno.
- **Inteligência Artificial (Claude):** ferramenta de apoio ao desenvolvimento e à elaboração da documentação, respeitando as regras de utilização definidas neste documento.

Qualquer ferramenta adicional só será incluída neste documento depois de estar funcional, ser utilizada pelos membros do grupo e possuir evidências da sua utilização no relatório.

## Desafio a vigiar

A revisão da literatura de Ahmad, Markkula e Oivo (2013, p. 9) relata, entre os benefícios do Kanban, a redução do tempo de entrega e a melhoria da comunicação; entre os desafios, a falta de conhecimento e formação e problemas organizacionais.

**Desafio escolhido:** falta de experiência com o Kanban, visível em usar o quadro só no fim ou de forma incompleta (na Sprint 4 registámos que o quadro ainda não tinha as issues).

**Medidas (a confirmar pelo grupo):**

- Antes de escrever a sua entrada diária, cada membro actualiza os seus cartões no quadro.
- Cada membro lê as práticas e as medidas do Kanban Guide antes do planeamento seguinte.
- Esta secção é revista em todas as retrospectivas.

## Regras de utilização da Inteligência Artificial

- As informações fornecidas pela Inteligência Artificial devem ser verificadas através de fontes oficiais, como o Scrum Guide, o Kanban Guide e a documentação do GitHub.
- O código gerado com apoio da Inteligência Artificial deve ser executado e testado localmente por quem o integra e revisto por outro membro, num Pull Request, antes de ser integrado na `main`.
- A utilização da Inteligência Artificial deve ser indicada no relatório e no ficheiro da sprint, identificando a ferramenta utilizada, a finalidade e a parte do trabalho em que foi aplicada.
- Cada membro deve conseguir explicar individualmente qualquer parte do código e da documentação do projecto.
- Uma afirmação sobre um evento, uma revisão ou um teste só é registada depois de confirmada no GitHub por um membro do grupo, mesmo que o texto tenha sido redigido com IA.
- O trabalho deve ser realizado e compreendido pelos membros do grupo. As issues, os ramos, as revisões e os registos das sprints devem ser criados e mantidos pelos próprios membros, ficando devidamente registados no GitHub.

## Referências

Ahmad, M. O., Markkula, J., & Oivo, M. (2013). Kanban in software development: A systematic literature review. In *39th Euromicro Conference on Software Engineering and Advanced Applications* (pp. 9–16). IEEE. https://doi.org/10.1109/SEAA.2013.28

Beck, K., Beedle, M., van Bennekum, A., Cockburn, A., Cunningham, W., Fowler, M., Grenning, J., Highsmith, J., Hunt, A., Jeffries, R., Kern, J., Marick, B., Martin, R. C., Mellor, S., Schwaber, K., Sutherland, J., & Thomas, D. (2001). *Manifesto para o desenvolvimento ágil de software*. https://agilemanifesto.org/iso/ptpt/manifesto.html

Schwaber, K., & Sutherland, J. (2020). *O Guia do Scrum*. https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Portuguese-European.pdf

Scrum.org. (2021). *The Kanban guide for Scrum Teams*. https://www.scrum.org/resources/online-kanban-guide-scrum-teams

Vacanti, D., & Coleman, J. (2020). *The Kanban guide*. https://kanbanguides.org/the-kanban-guide/2020.12
