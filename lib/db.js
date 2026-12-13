// Base de dados local (IndexedDB) + sincronização com o Supabase.
// Toda a leitura e escrita da interface usa a base local; o Supabase é a cópia online.
import Dexie from 'dexie';
import { supabase } from './supabase';
import { getModo } from './modo';

export const TABELAS = ['turma', 'aluno', 'ocorrencia', 'ocorrencia_aluno', 'medida_disciplinar'];
const CONFLITO = { ocorrencia_aluno: 'ocorrencia_id,aluno_id' };

export const db = new Dexie('caderneta');
db.version(1).stores({
  turma: 'id',
  aluno: 'id, turma_id',
  ocorrencia: 'id, updated_at',
  ocorrencia_aluno: '[ocorrencia_id+aluno_id], aluno_id',
  medida_disciplinar: 'id, aluno_id, ocorrencia_id',
  outbox: '++n',   // alterações à espera de envio
  meta: 'k',       // data da última sincronização por tabela
});
db.version(2).stores({ utilizador: 'email' }); // contas do modo offline (nunca vão para o Supabase)

let ocupado = false;

export async function sync() {
  // Modo «só offline»: nada sai do dispositivo.
  if (getModo() !== 'online') return;
  if (ocupado || typeof navigator === 'undefined' || !navigator.onLine) return;
  ocupado = true;
  try {
    const { data: s } = await supabase.auth.getSession();
    if (!s.session) return; // sem sessão no Supabase não há o que sincronizar

    // Conta desactivada pelo administrador: termina a sessão e limpa os dados locais.
    const { data: p } = await supabase.from('perfil').select('perfil').eq('id', s.session.user.id).maybeSingle();
    if (p?.perfil === 'inativo') {
      await supabase.auth.signOut();
      await limparLocal();
      window.dispatchEvent(new Event('conta-inativa'));
      return;
    }
    for (const o of await db.outbox.orderBy('n').toArray()) {
      const { error } = await supabase.from(o.t).upsert(o.row, { onConflict: CONFLITO[o.t] || 'id' });
      if (error) throw error;
      await db.outbox.delete(o.n);
    }
    for (const t of TABELAS) {
      const m = await db.meta.get(t);
      let q = supabase.from(t).select('*');
      if (m) q = q.gt('updated_at', m.v);
      const { data, error } = await q;
      if (error) throw error;
      if (data.length) {
        await db[t].bulkPut(data);
        const v = data.reduce((a, r) => (r.updated_at > a ? r.updated_at : a), m?.v || '');
        await db.meta.put({ k: t, v });
      }
    }
  } catch (e) {
    console.warn('Sincronização adiada:', e.message || e);
  } finally {
    ocupado = false;
  }
}

// Grava primeiro localmente (funciona offline) e depois tenta enviar.
export async function save(t, row) {
  const r = { ...row, updated_at: new Date().toISOString() };
  if (t !== 'ocorrencia_aluno' && !r.id) r.id = crypto.randomUUID();
  await db.transaction('rw', db[t], db.outbox, async () => {
    await db[t].put(r);
    await db.outbox.add({ t, row: r });
  });
  sync();
  return r;
}

export function iniciarSync() {
  window.addEventListener('online', sync);
  const id = setInterval(sync, 15000);
  sync();
  return () => { window.removeEventListener('online', sync); clearInterval(id); };
}

// Apaga só os dados da aplicação (não apaga as contas do modo offline).
export async function limparLocal() {
  await Promise.all([...TABELAS, 'outbox', 'meta'].map((t) => db[t].clear()));
}
