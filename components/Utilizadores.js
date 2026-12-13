'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const PERFIS = {
  coordenador: 'Coordenador',
  direcao: 'Direcção',
  admin: 'Administrador',
  inativo: 'Inativo (desactivado)',
};

export default function Utilizadores({ user }) {
  const [remotos, setRemotos] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');

  async function carregarRemotos() {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return setErro('Sem internet para carregar os utilizadores do Supabase.');
    }
    setCarregando(true);
    setErro('');
    const { data, error } = await supabase.from('perfil').select('id, nome, perfil').order('nome');
    setCarregando(false);
    if (error) return setErro(`Não foi possível carregar perfis: ${error.message}`);
    setRemotos(data || []);
  }

  useEffect(() => {
    carregarRemotos();
  }, []);

  async function mudarPerfilOnline(p, novo) {
    setErro('');
    setAviso('');
    if (p.id === user.id && novo !== 'admin') {
      return setErro('Não pode retirar o seu próprio perfil de administrador.');
    }
    const { error } = await supabase.from('perfil').update({ perfil: novo }).eq('id', p.id);
    if (error) {
      return setErro(`Sem permissão para alterar perfis (${error.message}). Execute a política "admin gere perfis" de supabase/schema.sql no Supabase.`);
    }
    setRemotos((prev) => prev.map((x) => (x.id === p.id ? { ...x, perfil: novo } : x)));
    setAviso(`Perfil de ${p.nome || p.id} actualizado para ${PERFIS[novo]}.`);
  }

  return (
    <>
      <section className="cartao">
        <h2>Contas</h2>
        <p className="meta">Novas contas são criadas no ecrã de entrada (<em>Criar conta nova</em>) ou em <em>Authentication → Users</em> no Supabase, nascendo como Coordenador. Aqui pode atribuir o perfil de cada utilizador.</p>
        <button type="button" className="s" onClick={carregarRemotos} disabled={carregando}>
          {carregando ? 'A actualizar…' : 'Actualizar lista'}
        </button>
      </section>

      {erro && <p className="erro" role="alert" style={{ marginBottom: '.75rem' }}>{erro}</p>}
      {aviso && <p className="meta" role="status" style={{ marginBottom: '.75rem' }}>{aviso}</p>}

      <section className="cartao">
        <h2>Utilizadores e perfis</h2>
        {!remotos.length ? <p className="vazio">{carregando ? 'A carregar utilizadores…' : 'Nenhum perfil encontrado.'}</p> : (
          <ul className="l">
            {remotos.map((p) => (
              <li key={p.id} className="linha">
                <div>
                  <h3>{p.nome || p.id}{p.id === user.id ? ' (eu)' : ''}</h3>
                  <span className="meta">ID: {p.id}</span>
                </div>
                <label className="f" style={{ marginLeft: 'auto', minWidth: 170 }}>
                  <select aria-label={`Perfil de ${p.nome || p.id}`} value={p.perfil} onChange={(e) => mudarPerfilOnline(p, e.target.value)}>
                    {Object.entries(PERFIS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </label>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}