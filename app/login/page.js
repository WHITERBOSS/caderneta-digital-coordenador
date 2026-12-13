'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../lib/supabase';
import { getModo, setModo } from '../../lib/modo';
import { criarLocal, entrarLocal, garantirAdmin, ADMIN_LOCAL } from '../../lib/local';

function traduzir(msg = '') {
  if (/invalid login/i.test(msg)) return 'E-mail ou palavra-passe incorrectos.';
  if (/not confirmed/i.test(msg)) return 'E-mail por confirmar. Confirme-o, ou desactive «Confirm email» no Supabase, ou use o modo offline.';
  if (/rate limit/i.test(msg)) return 'Limite de e-mails do Supabase atingido. Espere uma hora, desactive «Confirm email» ou crie o utilizador no painel do Supabase.';
  if (/database error/i.test(msg)) return 'O Supabase não conseguiu criar o perfil. Execute o supabase/schema.sql completo no SQL Editor.';
  if (/api key|fetch/i.test(msg)) return 'Não foi possível contactar o Supabase. Verifique o .env.local ou use o modo offline.';
  return msg;
}

export default function Login() {
  const router = useRouter();
  const [modo, setModoUi] = useState('online');
  const [criar, setCriar] = useState(false);
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    const m = getModo();
    setModoUi(m);
    if (m === 'offline') garantirAdmin();
    if (new URLSearchParams(location.search).get('inativa')) {
      setErro('A sua conta está desactivada. Fale com o administrador.');
    }
  }, []);

  function mudar(m) { setModo(m); location.reload(); }

  async function entrar(e) {
    e.preventDefault();
    setErro(''); setAviso('');
    const d = new FormData(e.target);
    const email = d.get('email'), senha = d.get('senha');

    if (modo === 'offline') {
      try {
        if (criar) await criarLocal(email, senha, d.get('perfil') || 'coordenador');
        const s = await entrarLocal(email, senha);
        if (!s) return setErro('E-mail ou palavra-passe incorrectos.');
        router.replace('/');
      } catch (x) { setErro(x.message); }
      return;
    }

    if (!navigator.onLine) return setErro('Sem internet. Passe para o modo offline para entrar sem rede.');
    const cred = { email, password: senha };
    const { data, error } = criar ? await supabase.auth.signUp(cred) : await supabase.auth.signInWithPassword(cred);
    if (error) return setErro(traduzir(error.message));
    if (!data.session) return setAviso('Conta criada. Confirme o e-mail e entre em seguida.');
    const { data: p } = await supabase.from('perfil').select('perfil').eq('id', data.user.id).maybeSingle();
    if (p?.perfil === 'inativo') {
      await supabase.auth.signOut();
      return setErro('A sua conta está desactivada. Fale com o administrador.');
    }
    router.replace('/');
  }

  return (
    <>
      <header className="barra">
        <div className="marca">Caderneta <span>Digital</span></div>
        <div className="estado" role="status">
          <b className={modo === 'online' ? '' : 'off'}>{modo === 'online' ? 'Online' : 'Só offline'}</b>{' '}
          <button type="button" className="s" onClick={() => mudar(modo === 'online' ? 'offline' : 'online')}>Passar para {modo === 'online' ? 'offline' : 'online'}</button>
        </div>
      </header>
      <main className="acesso">
        <form onSubmit={entrar} className="cartao">
          <div className="separadores">
            {[[false, 'Iniciar sessão'], [true, 'Criar conta']].map(([v, t]) => <button key={t} type="button" aria-pressed={criar === v} onClick={() => { setCriar(v); setErro(''); setAviso(''); }}>{t}</button>)}
          </div>
          <h1 style={{ marginBottom: '1rem' }}>{criar ? 'Criar conta' : 'Bem-vindo'}</h1>
          <label className="f">E-mail<input name="email" type="email" required autoComplete="email" /></label>
          <label className="f" style={{ marginTop: '.75rem' }}>Palavra-passe
            <input name="senha" type="password" required minLength={6} autoComplete={criar ? 'new-password' : 'current-password'} />
          </label>
          {criar && modo === 'offline' && (
            <label className="f" style={{ marginTop: '.75rem' }}>Perfil (só para testes)
              <select name="perfil"><option value="coordenador">Coordenador</option><option value="direcao">Direcção</option><option value="admin">Administrador</option></select>
            </label>
          )}
          {erro && <p className="erro" role="alert">{erro}</p>}
          {aviso && <p className="meta" role="status">{aviso}</p>}
          <button className="p" type="submit">{criar ? 'Criar conta' : 'Iniciar sessão'}</button>
        </form>
      </main>
    </>
  );
}