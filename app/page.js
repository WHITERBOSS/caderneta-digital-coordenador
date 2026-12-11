'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { supabase } from '../lib/supabase';
import { db, iniciarSync, limparLocal } from '../lib/db';
import { getModo, setModo } from '../lib/modo';
import { sessaoLocal, sairLocal } from '../lib/local';
import { Turmas, Alunos, Ocorrencias, Medidas, Historico } from '../components/Secoes';

const ABAS = ['Alunos', 'Turmas', 'Ocorrências', 'Medidas', 'Histórico'];

export default function Home() {
  const router = useRouter();
  const [modo, setModoUi] = useState('online');
  const [user, setUser] = useState(null);
  const [perfil, setPerfil] = useState('');
  const [aba, setAba] = useState('Alunos');
  const [online, setOnline] = useState(true);
  const pendentes = useLiveQuery(() => db.outbox.count(), []) ?? 0;

  useEffect(() => {
    const m = getModo();
    setModoUi(m);
    const estado = () => setOnline(navigator.onLine);
    estado();
    addEventListener('online', estado); addEventListener('offline', estado);
    const parar = iniciarSync();

    if (m === 'offline') {
      const s = sessaoLocal();
      if (!s) router.replace('/login');
      else { setUser(s); setPerfil(s.perfil); }
    } else {
      supabase.auth.getSession().then(async ({ data }) => {
        const u = data.session?.user;
        if (!u) return router.replace('/login');
        setUser({ id: u.id, email: u.email, remoto: true });
        const guardado = localStorage.getItem('perfil:' + u.id);
        if (guardado) setPerfil(guardado);
        if (navigator.onLine) {
          const { data: p } = await supabase.from('perfil').select('perfil').eq('id', u.id).single();
          if (p) { setPerfil(p.perfil); localStorage.setItem('perfil:' + u.id, p.perfil); }
        }
      });
    }
    return () => { removeEventListener('online', estado); removeEventListener('offline', estado); parar(); };
  }, [router]);

  function trocarModo() {
    setModo(modo === 'online' ? 'offline' : 'online');
    location.href = '/';
  }

  async function sair() {
    if (modo === 'offline') { sairLocal(); return router.replace('/login'); } // os dados locais ficam guardados
    if (pendentes && !confirm('Há alterações ainda não enviadas. Se sair agora, perde-as. Sair mesmo assim?')) return;
    await supabase.auth.signOut();
    await limparLocal();
    router.replace('/login');
  }

  if (!user) return <main><p className="meta">A carregar…</p></main>;
  const ro = perfil === 'direcao';

  return (
    <main>
      <header className="topo">
        <h1>Caderneta Digital</h1>
        <div className="estado" role="status">
          <b className={modo === 'online' && online ? '' : 'off'}>
            {modo === 'offline' ? 'Só offline' : online ? 'Online' : 'Sem rede'}
          </b>
          {pendentes > 0 && ` · ${pendentes} alteração(ões) por ${modo === 'offline' ? 'sincronizar' : 'enviar'}`} · {user.email} ({perfil || '…'}){' '}
          <button className="s" onClick={trocarModo}>Passar para {modo === 'online' ? 'offline' : 'online'}</button>{' '}
          <button className="s" onClick={sair}>Sair</button>
        </div>
      </header>
      <nav role="tablist" aria-label="Secções">
        {ABAS.map((a) => <button key={a} role="tab" aria-selected={aba === a} onClick={() => setAba(a)}>{a}</button>)}
      </nav>
      {aba === 'Alunos' && <Alunos ro={ro} />}
      {aba === 'Turmas' && <Turmas ro={ro} />}
      {aba === 'Ocorrências' && <Ocorrencias user={user} ro={ro} />}
      {aba === 'Medidas' && <Medidas ro={ro} />}
      {aba === 'Histórico' && <Historico />}
    </main>
  );
}
