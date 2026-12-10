'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../lib/supabase';

export default function Login() {
  const router = useRouter();
  const [criar, setCriar] = useState(false);
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');

  async function entrar(e) {
    e.preventDefault();
    setErro(''); setAviso('');
    const d = new FormData(e.target);
    const cred = { email: d.get('email'), password: d.get('senha') };
    if (!navigator.onLine) return setErro('Sem internet. A primeira entrada precisa de ligação; depois a aplicação funciona offline.');
    const { data, error } = criar ? await supabase.auth.signUp(cred) : await supabase.auth.signInWithPassword(cred);
    if (error) return setErro(criar ? 'Não foi possível criar a conta. Use um e-mail válido e uma palavra-passe com 6 ou mais caracteres.' : 'E-mail ou palavra-passe incorrectos. Verifique os dados e tente de novo.');
    if (!data.session) return setAviso('Conta criada. Confirme o e-mail e entre em seguida.');
    router.replace('/');
  }

  return (
    <main style={{ maxWidth: 420 }}>
      <h1>Caderneta Digital do Coordenador de Turno</h1>
      <form onSubmit={entrar} className="cartao" style={{ marginTop: '1rem' }}>
        <h2>{criar ? 'Criar conta' : 'Iniciar sessão'}</h2>
        <label className="f">E-mail<input name="email" type="email" required autoComplete="email" /></label>
        <label className="f" style={{ marginTop: '.75rem' }}>Palavra-passe
          <input name="senha" type="password" required minLength={6} autoComplete={criar ? 'new-password' : 'current-password'} />
        </label>
        {erro && <p className="erro" role="alert">{erro}</p>}
        {aviso && <p className="meta" role="status">{aviso}</p>}
        <button className="p" type="submit">{criar ? 'Criar conta' : 'Iniciar sessão'}</button>
        <p><button type="button" className="s" onClick={() => setCriar(!criar)}>{criar ? 'Já tenho conta' : 'Criar conta nova'}</button></p>
      </form>
    </main>
  );
}
