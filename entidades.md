# Levantamento de Entidades e Requisitos
## Caderneta Digital do Coordenador de Turno

### 1. Entidades principais

- **Aluno:** nome, número de processo, turma e classe.
- **Encarregado de Educação:** nome, contacto e aluno associado.
- **Turma:** identificação, classe e curso.
- **Coordenador de Turno:** nome, turno e permissões.
- **Professor/Funcionário:** identificação e participação nas ocorrências.
- **Ocorrência Escolar:** data, hora, descrição dos acontecimentos e alunos envolvidos.
- **Testemunhas e Intervenientes:** pessoas que presenciaram ou participaram na ocorrência.
- **Medida Disciplinar:** tipo, descrição, data de aplicação e estado de cumprimento.

# Requisitos Funcionais, Requisitos Não Funcionais e Regras de Negócio

## 2. Requisitos Funcionais (RF)

### Implementados (Produto Mínimo — Sprint 5)

#### Autenticação e Acesso
* **RF01 – Autenticação de Utilizadores:** O sistema deve permitir que os utilizadores iniciem e terminem sessão através de credenciais válidas.
* **RF02 – Controlo de Acesso por Perfil:** O sistema deve restringir o acesso às funcionalidades e dados consoante o perfil do utilizador autenticado (ex.: Coordenador de Turno vs. outros perfis).

#### Gestão de Turmas
* **RF03 – Registar Turma:** O sistema deve permitir registar novas turmas sob responsabilidade da coordenação.
* **RF04 – Consultar Turmas:** O sistema deve permitir listar, pesquisar e visualizar os dados das turmas registadas.
* **RF05 – Atualizar Turma:** O sistema deve permitir editar os dados de uma turma existente.

#### Gestão de Alunos
* **RF06 – Registar Aluno:** O sistema deve permitir registar novos alunos e associá-los às respetivas turmas.
* **RF07 – Consultar Alunos:** O sistema deve permitir listar, pesquisar e visualizar os dados dos alunos registados.
* **RF08 – Atualizar Aluno:** O sistema deve permitir editar os dados de um aluno existente.

#### Ocorrências, Medidas e Histórico
* **RF09 – Registar Ocorrência:** O sistema deve permitir registar ocorrências disciplinares ou pedagógicas associadas a um aluno, incluindo data, descrição e gravidade/tipo.
* **RF10 – Consultar Ocorrências:** O sistema deve permitir listar e visualizar os detalhes das ocorrências registadas.
* **RF11 – Registar Medida:** O sistema deve permitir registar medidas aplicadas em resposta a uma ocorrência ou situação do aluno.
* **RF12 – Consultar Medidas:** O sistema deve permitir listar e visualizar os detalhes das medidas aplicadas.
* **RF13 – Consultar Histórico do Aluno:** O sistema deve apresentar o histórico cronológico completo de ocorrências e medidas aplicadas a cada aluno.

---

### Planeados (Sprints Futuras)

#### Encarregados de Educação
* **RF14 – Registar Encarregado de Educação:** O sistema deve permitir registar encarregados de educação e associá-los a um ou mais alunos.
* **RF15 – Consultar Encarregados de Educação:** O sistema deve permitir pesquisar e visualizar os dados dos encarregados de educação e os alunos a eles associados.

#### Contactos e Reuniões
* **RF16 – Registar Contacto:** O sistema deve permitir registar tentativas e contactos efetuados com os encarregados de educação, indicando data, meio de contacto e resultado.
* **RF17 – Consultar Contactos:** O sistema deve permitir visualizar o registo de contactos efetuados com os encarregados de educação de um aluno.
* **RF18 – Agendar Reunião:** O sistema deve permitir agendar reuniões com encarregados de educação associadas ao acompanhamento do aluno.
* **RF19 – Consultar Reuniões:** O sistema deve permitir listar e visualizar os detalhes das reuniões agendadas.

#### Notificações
* **RF20 – Enviar Notificações e Lembretes:** O sistema deve enviar notificações ou lembretes automáticos sobre reuniões agendadas.

---

## 3. Requisitos Não Funcionais (RNF)

* **RNF01 – Segurança e Proteção de Dados:** O acesso à base de dados deve ser protegido por regras de segurança (Row Level Security / políticas de acesso) que garantam que apenas utilizadores autenticados e autorizados leiam ou modifiquem registos.
* **RNF02 – Sincronização e Persistência em Nuvem:** Os dados registados devem ser persistidos de forma centralizada na nuvem, garantindo sincronização imediata entre sessões e dispositivos.
* **RNF03 – Responsividade (Usabilidade):** A interface da aplicação web deve adaptar-se corretamente a diferentes tamanhos de ecrã (computador, tablet e telemóvel) para facilitar o uso em contexto escolar.
* **RNF04 – Desempenho:** As operações de consulta de histórico e listagem de alunos/turmas devem responder em tempo útil (inferior a 2 segundos em condições normais de rede).
* **RNF05 – Disponibilidade e Confiabilidade:** O sistema deve manter a integridade dos registos históricos, evitando perda de dados durante operações concorrentes.
* **RNF06 – Privacidade e Proteção de Dados Pessoais:** Os dados pessoais de alunos (e futuramente de encarregados de educação) devem ser tratados com restrição de visibilidade apenas aos perfis autorizados.

---

## 4. Regras de Negócio (RN)

* **RN01 – Vinculação de Aluno a Turma:** Todo aluno registado no sistema deve estar associado a uma turma válida.
* **RN02 – Obrigatoriedade de Associação na Ocorrência:** Uma ocorrência não pode ser registada de forma avulsa; deve estar obrigatoriamente vinculada a um aluno existente e ao utilizador que a registou.
* **RN03 – Rastreabilidade de Medidas:** Toda medida registada deve estar associada a um aluno e, quando aplicável, vinculada à ocorrência que lhe deu origem.
* **RN04 – Integridade do Histórico:** O histórico do aluno reflete cronologicamente todas as ocorrências e medidas registadas, preservando a data e a autoria do registo para fins de auditoria pedagógica.
* **RN05 – Dependência de Encarregados *(Futura)*:** Só é permitido registar um contacto ou agendar uma reunião com um encarregado de educação após este estar devidamente registado e associado ao respetivo aluno.
* **RN06 – Precedência de Notificações *(Futura)*:** Só podem ser disparados lembretes ou notificações para reuniões previamente agendadas e confirmadas no sistema.
