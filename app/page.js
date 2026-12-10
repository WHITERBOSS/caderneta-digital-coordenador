'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { supabase } from '../lib/supabase';
import { db, iniciarSync, limparLocal } from '../lib/db';
import { Turmas, Alunos, Ocorrencias, Medidas, Historico } from '../components/Secoes';

const ABAS = ['Alunos', 'Turmas', 'Ocorrências', 'Medidas', 'Histórico'];

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [perfil, setPerfil] = useState('');
  const [aba, setAba] = useState('Alunos');
  const [online, setOnline] = useState(true);
  const pendentes = useLiveQuery(() => db.outbox.count(), []) ?? 0;

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      const u = data.session?.user;
      if (!u) return router.replace('/login');
      setUser(u);
      const guardado = localStorage.getItem('perfil:' + u.id);
      if (guardado) setPerfil(guardado);
      if (navigator.onLine) {
        const { data: p } = await supabase.from('perfil').select('perfil').eq('id', u.id).single();
        if (p) { setPerfil(p.perfil); localStorage.setItem('perfil:' + u.id, p.perfil); }
      }
    });
    const estado = () => setOnline(navigator.onLine);
    estado();
    addEventListener('online', estado); addEventListener('offline', estado);
    const parar = iniciarSync();
    return () => { removeEventListener('online', estado); removeEventListener('offline', estado); parar(); };
  }, [router]);

  async function sair() {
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
          <b className={online ? '' : 'off'}>{online ? 'Online' : 'Offline'}</b>
          {pendentes > 0 && ` · ${pendentes} alteração(ões) por enviar`} · {user.email} ({perfil || '…'}){' '}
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
