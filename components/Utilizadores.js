'use client';
import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { supabase } from '../lib/supabase';
import { db } from '../lib/db';
import { criarLocal } from '../lib/local';

const PERFIS_ATIVOS = {
  coordenador: 'Coordenador',
  direcao: 'Direcção',
  admin: 'Administrador',
};
const PERFIS = {
  ...PERFIS_ATIVOS,
  inativo: 'Inativo (desactivado)',
};

export default function Utilizadores({ user, modo }) {
  const locais = useLiveQuery(() => db.utilizador.toArray(), []) || [];
  const [remotos, setRemotos] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');

  async function carregarRemotos() {
    if (modo !== 'online') return;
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
    if (modo === 'online') carregarRemotos();
  }, [modo]);

  async function criarContaOffline(e) {
    e.preventDefault();
    setErro('');
    setAviso('');
    const d = new FormData(e.target);
    try {
      await criarLocal(d.get('email'), d.get('senha'), d.get('perfil'));
      setAviso('Conta local criada com sucesso.');
      e.target.reset();
    } catch (err) {
      setErro(err.message);
    }
  }

  async function mudarPerfilOffline(email, novo) {
    setErro('');
    setAviso('');
    if (email === user.email && novo !== 'admin') {
      return setErro('Não pode retirar o seu próprio perfil de administrador.');
    }
    await db.utilizador.update(email, { perfil: novo });
    setAviso(`Perfil de ${email} actualizado para ${PERFIS[novo]}.`);
  }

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
      {modo === 'offline' ? (
        <form className="cartao" onSubmit={criarContaOffline}>
          <h2>Criar conta local (offline)</h2>
          <div className="grelha">
            <label className="f">E-mail<input name="email" type="email" required /></label>
            <label className="f">Palavra-passe<input name="senha" type="password" required minLength={6} /></label>
            <label className="f">Perfil
              <select name="perfil" defaultValue="coordenador">
                {Object.entries(PERFIS_ATIVOS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </label>
          </div>
          <button className="p">Criar utilizador</button>
        </form>
      ) : (
        <section className="cartao">
          <h2>Contas no modo online</h2>
          <p className="meta">Novas contas são criadas no ecrã de entrada (<em>Criar conta nova</em>) ou em <em>Authentication → Users</em> no Supabase, nascendo como Coordenador. Aqui pode atribuir o perfil de cada utilizador.</p>
          <button type="button" className="s" onClick={carregarRemotos} disabled={carregando}>
            {carregando ? 'A actualizar…' : 'Actualizar lista'}
          </button>
        </section>
      )}

      {erro && <p className="erro" role="alert" style={{ marginBottom: '.75rem' }}>{erro}</p>}
      {aviso && <p className="meta" role="status" style={{ marginBottom: '.75rem' }}>{aviso}</p>}

      <section className="cartao">
        <h2>{modo === 'offline' ? 'Utilizadores locais' : 'Utilizadores e perfis'}</h2>
        {modo === 'offline' ? (
          !locais.length ? <p className="vazio">Nenhum utilizador local registado.</p> : (
            <ul className="l">
              {locais.map((u) => (
                <li key={u.email} className="linha">
                  <div>
                    <h3>{u.email}{u.email === user.email ? ' (eu)' : ''}</h3>
                    <span className="meta">Conta local · {PERFIS[u.perfil] || u.perfil}</span>
                  </div>
                  <label className="f" style={{ marginLeft: 'auto', minWidth: 170 }}>
                    <select aria-label={`Perfil de ${u.email}`} value={u.perfil} onChange={(e) => mudarPerfilOffline(u.email, e.target.value)}>
                      {Object.entries(PERFIS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                  </label>
                </li>
              ))}
            </ul>
          )
        ) : (
          !remotos.length ? <p className="vazio">{carregando ? 'A carregar utilizadores…' : 'Nenhum perfil encontrado.'}</p> : (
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
          )
        )}
      </section>
    </>
  );
}
