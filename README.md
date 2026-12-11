# Caderneta Digital do Coordenador de Turno

Next.js + Supabase (online) + IndexedDB/Dexie (offline).

## Instalar e executar
1. Crie um projecto em supabase.com e execute `supabase/schema.sql` no SQL Editor.
2. Copie `.env.example` para `.env.local` e preencha o URL e a chave `anon`.
3. `npm install`
4. Desenvolvimento: `npm run dev` · Offline completo: `npm run build && npm start`
5. Abra http://localhost:3000, crie conta e entre (ligado à internet).

## Como funciona o offline
- A interface lê e escreve sempre na base local (IndexedDB). Cada escrita entra numa fila (`outbox`).
- Com internet, a fila é enviada ao Supabase e as novidades do servidor são trazidas (a cada 15 s e ao voltar a rede).
- IDs gerados no cliente (UUID) permitem criar registos offline sem conflitos. Em edições simultâneas vence a última gravação.
- O service worker (só em produção) guarda as páginas para abrir sem rede. A primeira entrada precisa de internet.

## Perfis
Contas novas são `coordenador`. Para `admin` ou `direcao` (só leitura):
`update perfil set perfil = 'direcao' where id = '<uuid do utilizador>';`
Use apenas dados fictícios (Lei n.º 22/11).
