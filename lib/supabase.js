import { createClient } from '@supabase/supabase-js';

// Valores de reserva para a aplicação arrancar mesmo sem Supabase configurado (modo offline).
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://localhost:54321',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sem-chave',
  { auth: { persistSession: true, autoRefreshToken: true } }
);
