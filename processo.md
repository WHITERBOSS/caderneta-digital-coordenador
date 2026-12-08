# Acordo de trabalho do grupo

**Projecto:** Caderneta Digital do Coordenador de Turno  
**Unidade Curricular:** Engenharia de Software I  
**Instituição:** ISPTEC  
**Ano lectivo:** 2026/2027

Este documento constitui o acordo de trabalho do grupo. Descreve como trabalhamos utilizando Scrum e Kanban. As suas alterações devem ser pouco frequentes e realizadas através de Pull Requests revistos por outro membro. As actividades e decisões de cada sprint são registadas no respectivo ficheiro `sprints/sprint-N.md`.

## Objectivo do Produto

Desenvolver uma aplicação web responsiva, adaptada a computadores e telemóveis, que centralize as informações sobre alunos, turmas, ocorrências e medidas disciplinares aplicadas. O sistema permitirá ao coordenador de turno registar, acompanhar e consultar cada caso num único local.

## Definição de Pronto

Uma issue só é considerada concluída quando:

- O Pull Request foi revisto e aprovado por outro membro do grupo;
- O Pull Request foi integrado na branch `main` e a issue foi fechada com `Closes #n`, quando a tarefa estiver concluída. Caso ainda sejam necessários outros Pull Requests, utilizar `Refs #n`;
- Os critérios de aceitação definidos na issue foram cumpridos;
- A funcionalidade funciona localmente, seguindo as instruções do README;
- Foram utilizados apenas dados fictícios;
- A interface é utilizável em computadores e telemóveis, quando aplicável.

Uma tarefa que não cumpra a Definição de Pronto no final da sprint não é considerada parte do Incremento concluído. A tarefa regressa à Lista do Produto para ser reavaliada e priorizada pelo Product Owner.

## Equipa

| Membro | Responsabilidade | Tarefas no projecto |
|---|---|---|
| Orlando Cumandala | Scrum Master e Developer | Organizar os eventos da sprint, manter o quadro e o `processo.md` actualizados, ajudar a remover impedimentos, garantir que os Pull Requests são revistos e implementar issues como Developer. |
| Sabino Gaspar | Product Owner e Developer | Definir e esclarecer os requisitos do projecto, organizar e priorizar o Product Backlog, criar e descrever as issues, validar as funcionalidades de acordo com os critérios de aceitação e implementar issues como Developer. |
| Augusto Nangayafina | Developer | Analisar as issues atribuídas, desenvolver as funcionalidades do sistema, escrever e testar o código, corrigir erros, actualizar a documentação técnica quando necessário e submeter Pull Requests para revisão. |

**Regra:** cada membro é responsável por manter actualizada a sua própria linha, através de alterações no seu ramo e de Pull Requests revistos por outro membro. Nenhum membro deve alterar a linha de responsabilidade de outro sem o seu acordo.

## Regras do quadro

O quadro está organizado no GitHub Projects e cada tarefa é representada por uma issue.

| Coluna | Significado |
|---|---|
| Lista do Produto | Tarefas organizadas por prioridade, ainda não seleccionadas para uma sprint. |
| Sprint Actual | Tarefas seleccionadas durante o planeamento da sprint em curso, mas ainda não iniciadas. |
| Em curso | Tarefas que já estão a ser desenvolvidas por um membro, com um ramo criado. |
| Em revisão | Tarefas cujo Pull Request está aberto e aguarda a revisão de outro membro. |
| Concluído | Tarefas cujo Pull Request foi aprovado, integrado na `main` e que cumprem a Definição de Pronto. |

**Limite de trabalho em curso (WIP):** como o grupo tem três membros, estabelecemos um limite máximo de quatro tarefas simultaneamente na coluna «Em curso». Este limite procura evitar a acumulação de tarefas iniciadas e incentivar a conclusão do trabalho antes de iniciar novas actividades.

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

**Justificação:** como as sprints têm apenas quatro dias reais, o grupo decidiu adaptar a duração dos eventos para que sejam mais curtos e adequados à disponibilidade dos membros. A reunião diária será realizada por escrito, ficando registada no GitHub com a data correspondente. A revisão e a retrospectiva serão realizadas na mesma sessão, mas mantendo os seus objectivos distintos. Estas durações poderão ser ajustadas pelo grupo quando necessário.

## Valores do grupo

| Valor do Manifesto Ágil | Decisão do grupo | O que continua a ter valor (lado direito) |
|---|---|---|
| Indivíduos e interacções mais do que processos e ferramentas | Resolver dúvidas e discutir bloqueios através da comunicação directa entre os membros antes de iniciar ou alterar tarefas. | Os processos e as ferramentas continuam a ser importantes para organizar, acompanhar e controlar o trabalho, através do quadro, Git e Pull Requests. |
| Software funcional mais do que documentação abrangente | Apresentar um protótipo funcional ao coordenador de turno antes de investir tempo na produção de documentação extensa. | A documentação continua a ser importante para explicar os requisitos, a instalação e a utilização do sistema. |
| Colaboração com o cliente mais do que negociação contratual | Apresentar uma demonstração ao coordenador de turno no final de cada sprint e registar as suas sugestões. | Os acordos e requisitos definidos para o projecto continuam a orientar o desenvolvimento e a estabelecer as necessidades a satisfazer. |
| Responder à mudança mais do que seguir um plano | Reavaliar e reordenar o Product Backlog quando o feedback do coordenador de turno ou novas necessidades justificarem alterações. | O planeamento continua a ser importante para definir os objectivos das sprints, organizar as tarefas e acompanhar os prazos. |

## Como combinamos o Scrum e o Kanban

Utilizamos o Scrum para organizar o desenvolvimento da Caderneta Digital em sprints de duração fixa, com planeamento, reuniões diárias, revisão e retrospectiva.

Combinamos esta organização com o Kanban através do quadro GitHub Projects, onde cada tarefa é representada por uma issue e passa pelas seguintes colunas: Lista do Produto, Sprint Actual, Em curso, Em revisão e Concluído.

O quadro permite acompanhar o estado de cada tarefa, identificar bloqueios e evitar que demasiadas actividades sejam iniciadas ao mesmo tempo.

Durante a reunião diária, verificamos o que foi concluído, o que está em curso e se existem impedimentos. Na retrospectiva, analisamos o funcionamento do fluxo de trabalho, identificando atrasos, tarefas acumuladas e possíveis melhorias para a sprint seguinte.

As principais medidas de fluxo que acompanhamos são:

- **Trabalho em curso (WIP):** quantidade de tarefas que estão a ser desenvolvidas simultaneamente. É acompanhado através da coluna «Em curso», respeitando o limite máximo de quatro tarefas.
- **Tempo de ciclo:** tempo decorrido entre o início de uma tarefa e a sua conclusão. É acompanhado através das datas de início e conclusão das issues.
- **Tarefas concluídas:** quantidade de tarefas finalizadas durante a sprint, permitindo avaliar o volume de trabalho concluído.

Desta forma, o Scrum ajuda-nos a organizar o trabalho em ciclos curtos, enquanto o Kanban permite visualizar, acompanhar e melhorar continuamente o fluxo das tarefas.

## Ferramentas
## Ferramentas

- **Git e GitHub:** controlo de versões, criação de ramos, Pull Requests e revisão de código.
- **GitHub Projects:** organização do quadro Kanban, gestão das tarefas e acompanhamento das sprints.
- **HTML e CSS:** estruturação e estilização responsiva da interface web para utilização em computadores e telemóveis.
- **JavaScript:** implementação de funcionalidades interactivas na interface, validação de formulários e melhoria da experiência do utilizador.
- **PHP (puro):** lógica de servidor e processamento das operações da aplicação web.
- **PostgreSQL:** sistema de gestão de base de dados relacional para armazenamento persistente e estruturado dos dados da aplicação, utilizando exclusivamente dados fictícios.
- **PDO (PHP Data Objects):** extensão do PHP para ligação ao PostgreSQL e execução segura de consultas através de *prepared statements*, sem necessidade de ORM externo.
- **Visual Studio Code:** editor de código utilizado no desenvolvimento e organização dos ficheiros da aplicação.
- **pgAdmin 4:** ferramenta de administração do PostgreSQL, utilizada para gerir a base de dados, executar consultas SQL e verificar os dados armazenados.
- **Servidor integrado do PHP:** utilizado para executar e testar localmente a aplicação durante o desenvolvimento.
- **Navegador web:** utilizado para aceder à aplicação, testar as funcionalidades e verificar a adaptação da interface a diferentes tamanhos de ecrã.
- **WhatsApp:** comunicação entre os membros do grupo e envio das demonstrações ao coordenador de turno.
- **Inteligência Artificial:** ferramenta de apoio ao desenvolvimento e à elaboração da documentação, respeitando as regras de utilização definidas neste documento.

Qualquer ferramenta adicional só será incluída neste documento depois de estar funcional, ser utilizada pelos membros do grupo e possuir evidências da sua utilização no relatório.

Qualquer ferramenta adicional só será incluída neste documento depois de estar funcional, ser utilizada pelos membros do grupo e possuir evidências da sua utilização no relatório.

## Desafio a vigiar

Esta secção será preenchida após a leitura e análise do artigo de Ahmad, Markkula e Oivo (2013). O grupo identificará os desafios relevantes para o desenvolvimento da Caderneta Digital e acompanhará esses aspectos durante as retrospectivas das sprints.

## Regras de utilização da Inteligência Artificial

- As informações fornecidas pela Inteligência Artificial devem ser verificadas através de fontes oficiais, como o Scrum Guide, o Kanban Guide e a documentação do GitHub.
- A utilização da Inteligência Artificial deve ser indicada no relatório, identificando a ferramenta utilizada, a finalidade e a parte do trabalho em que foi aplicada.
- Cada membro deve conseguir explicar individualmente qualquer parte do código e da documentação do projecto.
- O trabalho deve ser realizado e compreendido pelos membros do grupo. As issues, os ramos, as revisões e os registos das sprints devem ser criados e mantidos pelos próprios membros, ficando devidamente registados no GitHub.
