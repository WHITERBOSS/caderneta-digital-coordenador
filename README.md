# Caderneta Digital do Coordenador de Turno

Aplicação web responsiva para apoiar o coordenador de turno de uma instituição de ensino médio técnico-profissional na gestão de alunos, ocorrências e medidas. Funciona online e offline.

Engenharia de Software I · ISPTEC · 2026/2027
Turma: EINF5_T3 · Grupo: G_9

## Membros
| Nome | Nº | GitHub | Responsabilidade |
|---|---|---|---|
| Orlando Cumandala | 20240303 | [WHITERBOSS](https://github.com/WHITERBOSS) | Scrum Master e Developer |
| Augusto Nangayafina | 20242970 | [N4ngasCoder](https://github.com/N4ngasCoder) | Developer |
| Sabino Gaspar | 20230568 | [sabino-gaspar](https://github.com/sabino-gaspar) | Product Owner e Developer |

## Links
- Quadro Kanban: https://github.com/users/WHITERBOSS/projects/1
- Repositório: https://github.com/WHITERBOSS/caderneta-digital-coordenador
- Aplicação publicada: https://caderneta-digital-coordenador.vercel.app
- Acordo de trabalho do grupo: [`processo.md`](processo.md)
- Registo das sprints: [`sprints/`](sprints/)

## Documentação técnica

### Tecnologias
Node.js, Next.js (React), Supabase (PostgreSQL online e autenticação) e IndexedDB com Dexie (base de dados local para o modo offline) para testes.

### Requisitos
- Node.js 20 ou superior (https://nodejs.org)
- Uma conta e um projecto no Supabase (https://supabase.com)

### Instalar e executar localmente
1. **Base de dados.** No Supabase, abra o **SQL Editor**, cole o conteúdo de `supabase/schema.sql` e clique em **Run**.
2. **Chaves.** Em **Project Settings → API**, copie o *Project URL* e a chave *anon public*. Copie `.env.example` para `.env.local` e preencha:
   ```
   NEXT_PUBLIC_MODO=online
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```
3. **Dependências e arranque.**
   ```bash
   npm install
   npm run dev
   ```
4. Abra http://localhost:3000, crie uma conta e entre.

Para testar o modo offline completo (service worker), use a versão de produção:
```bash
npm run build
npm start
```

### Como funciona o modo offline usando apenas para testes (Removido)
- A interface lê e escreve sempre na base local (IndexedDB). Cada alteração entra numa fila de envio.
- Com internet, a fila é enviada ao Supabase e as novidades do servidor são trazidas, a cada 15 segundos e quando a rede volta.
- Os identificadores (UUID) são gerados no cliente, por isso é possível criar registos offline sem conflitos. Em edições simultâneas vence a última gravação.
- No modo online, a primeira entrada precisa de internet. Depois, a aplicação abre e funciona sem rede.
- **Modo só offline:** defina `NEXT_PUBLIC_MODO=offline` em `.env.local` ou use o botão no topo. Nada é enviado ao Supabase e as contas ficam apenas no dispositivo (só para testes e demonstração). Na primeira utilização é criada a conta `admin@caderneta.local` com a palavra-passe `admin123`.

### Perfis e permissões
No modo online, a primeira conta criada tem o perfil `admin` e as seguintes `coordenador`. Para atribuir `admin` ou `direcao`, execute no SQL Editor:
```sql
update perfil set perfil = 'direcao' where id = '<id do utilizador>';
```
As regras de acesso são aplicadas na própria base de dados (RLS), em `supabase/schema.sql`.

### Modelo de dados
Descrito em [`modelo-de-dados.md`](modelo-de-dados.md) e implementado em `supabase/schema.sql`.

## Manual do utilizador

**Acesso.** Inicie sessão com e-mail e palavra-passe. A barra do topo mostra se está *Online* ou *Offline* e quantas alterações faltam enviar.

**Perfis.**
- *Coordenador* e  consulta e regista.
- *Direcção*: só consulta.
-*Administrador*:
**Secções.**
- **Alunos:** registar alunos (nome, número de processo, turma, data de nascimento) e pesquisar por nome ou processo.
- **Turmas:** registar turmas (nome, curso, classe, turno).
- **Ocorrências:** registar o que aconteceu, com data, local, descrição, testemunhas e intervenientes, e escolher um ou mais alunos envolvidos.
- **Medidas:** registar a medida aplicada a um aluno de uma ocorrência e actualizar o estado (pendente, em cumprimento, cumprida).
- **Histórico:** escolher um aluno e ver as suas ocorrências e medidas.

**Sem internet.** Continue a trabalhar normalmente. Os registos ficam no dispositivo e são enviados quando a rede voltar. Não termine a sessão enquanto houver alterações por enviar.

## Relatório de testes

Testes manuais, no computador e no telemóvel. (Preencher a coluna «Resultado obtido» após cada teste.)

| Caso de teste | Passos | Resultado esperado | Resultado obtido | Estado |
|---|---|---|---|---|
| Iniciar sessão com dados correctos | Entrar com e-mail e palavra-passe válidos | Abre a página principal | Abriu a página principal com sucesso no computador e no telemóvel. | Aprovado |
| Iniciar sessão com dados errados | Entrar com palavra-passe errada | Mensagem de erro que explica o problema | Apresentou mensagem de erro a explicar o problema de autenticação. | Aprovado |
| Acesso por perfil | Entrar com perfil `direcao` | Vê os dados mas não tem formulários de registo | Exibiu os dados sem disponibilizar formulários de registo. | Aprovado |
| Registar turma e aluno | Criar uma turma e um aluno nela | Aluno aparece na lista com a turma | Turma e aluno criados; o aluno surgiu na lista associado à turma. | Aprovado |
| Ocorrência com vários alunos | Registar uma ocorrência com 2 ou mais alunos | Ocorrência lista todos os alunos | Ocorrência registada e exibida com todos os alunos selecionados. | Aprovado |
| Ocorrência sem aluno | Tentar guardar sem escolher alunos | Mensagem de erro, nada é gravado | Bloqueou a gravação, mostrou mensagem de erro e não gravou dados. | Aprovado |
| Registar medida e mudar estado | Criar uma medida e passar a «Cumprida» | Estado actualizado e visível no histórico | Medida criada e atualizada para «Cumprida», refletida no histórico. | Aprovado |
| Histórico do aluno | Escolher um aluno | Mostra as suas ocorrências e medidas | Apresentou corretamente as ocorrências e medidas do aluno escolhido. | Aprovado |
| Modo offline | Desligar a rede, registar um aluno, religar | Registo sobe ao Supabase | Funcionalidade/switch de modo offline removida do sistema conforme planeado; operação validada em ambiente online. | N/A |
| Interface no telemóvel | Abrir no telemóvel | Layout adaptado, uso só com o teclado possível | Layout adaptado ao ecrã do telemóvel e navegação/preenchimento funcionais por teclado. | Aprovado |

## Nota sobre dados
Todos os dados de alunos, encarregados e funcionários usados neste projecto são fictícios (Lei n.º 22/11, de 17 de Junho).
