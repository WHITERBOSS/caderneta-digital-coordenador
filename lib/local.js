// Contas do modo «só offline»: ficam no dispositivo, sem e-mail de confirmação.
// Palavra-passe guardada com PBKDF2 (nunca em texto simples). Só para testes e demonstração.
import { db } from './db';

const enc = new TextEncoder();
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));

async function hash(senha, sal) {
  const k = await crypto.subtle.importKey('raw', enc.encode(senha), 'PBKDF2', false, ['deriveBits']);
  return b64(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: sal, iterations: 100000, hash: 'SHA-256' }, k, 256));
}

export async function criarLocal(email, senha, perfil = 'coordenador') {
  email = email.trim().toLowerCase();
  if (await db.utilizador.get(email)) throw new Error('Já existe uma conta com este e-mail.');
  const sal = crypto.getRandomValues(new Uint8Array(16));
  await db.utilizador.put({ email, perfil, sal: Array.from(sal), hash: await hash(senha, sal) });
}

export async function entrarLocal(email, senha) {
  const u = await db.utilizador.get(email.trim().toLowerCase());
  if (!u || (await hash(senha, new Uint8Array(u.sal))) !== u.hash) return null;
  const s = { id: null, email: u.email, perfil: u.perfil, remoto: false };
  localStorage.setItem('sessao_local', JSON.stringify(s));
  return s;
}

// Conta de administrador criada automaticamente na primeira vez.
export const ADMIN_LOCAL = { email: 'admin@caderneta.local', senha: 'admin123' };
export async function garantirAdmin() {
  if ((await db.utilizador.count()) === 0) await criarLocal(ADMIN_LOCAL.email, ADMIN_LOCAL.senha, 'admin');
}

export const sessaoLocal = () => JSON.parse(localStorage.getItem('sessao_local') || 'null');
export const sairLocal = () => localStorage.removeItem('sessao_local');
