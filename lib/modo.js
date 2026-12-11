// Interruptor online/offline.
// Valor inicial: NEXT_PUBLIC_MODO no .env.local ('online' ou 'offline').
// O botão da interface guarda a escolha no navegador e sobrepõe-se ao .env.local.
export const MODO_ENV = process.env.NEXT_PUBLIC_MODO === 'offline' ? 'offline' : 'online';

export function getModo() {
  if (typeof window === 'undefined') return MODO_ENV;
  return localStorage.getItem('modo') || MODO_ENV;
}
export function setModo(m) { localStorage.setItem('modo', m); }
