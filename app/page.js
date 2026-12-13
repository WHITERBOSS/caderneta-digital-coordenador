'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { supabase } from '../lib/supabase';
import { db, iniciarSync, limparLocal } from '../lib/db';
import { getModo, setModo } from '../lib/modo';
import { sairLocal, sessaoLocalValida } from '../lib/local';
import { Turmas, Alunos, Ocorrencias, Medidas, Historico } from '../components/Secoes';
import Painel from '../components/Painel';
import Utilizadores from '../components/Utilizadores';
import Icone from '../components/Icone';

const ABAS_ESCOLA = ['Visão geral', 'Alunos', 'Turmas', 'Ocorrências', 'Medidas', 'Histórico'];
const ABAS_ADMIN = ['Utilizadores'];

export default function Home() {
  const router = useRouter();
  const [modo, setModoUi] = useState('online');
  const [user, setUser] = useState(null);
  const [perfil, setPerfil] = useState('');
  const [aba, setAba] = useState('Visão geral');
  const [fechado, setFechado] = useState(false);
  const [online, setOnline] = useState(true);
  const pendentes = useLiveQuery(() => db.outbox.count(), []) ?? 0;

  useEffect(() => {
    const m = getModo();
    setModoUi(m);
    const estado = () => setOnline(navigator.onLine);
    estado();
    addEventListener('online', estado); addEventListener('offline', estado);
    const parar = iniciarSync();

    // Conta desactivada: termina a sessão e volta ao login com aviso.
    async function bloquear() {
      await supabase.auth.signOut().catch(() => { });
      await limparLocal();
      router.replace('/login?inativa=1');
    }
    addEventListener('conta-inativa', bloquear);

    if (m === 'offline') {
      sessaoLocalValida().then((s) => {
        if (!s) router.replace('/login');
        else { setUser(s); setPerfil(s.perfil); }
      });
    } else {
      supabase.auth.getSession().then(async ({ data }) => {
        const u = data.session?.user;
        if (!u) return router.replace('/login');
        setUser({ id: u.id, email: u.email, remoto: true });
        const guardado = localStorage.getItem('perfil:' + u.id);
        if (guardado === 'inativo') return bloquear();
        if (guardado) setPerfil(guardado);
        if (navigator.onLine) {
          const { data: p } = await supabase.from('perfil').select('perfil').eq('id', u.id).single();
          if (p) {
            localStorage.setItem('perfil:' + u.id, p.perfil);
            if (p.perfil === 'inativo') return bloquear();
            setPerfil(p.perfil);
          }
        }
      });
    }
    return () => { removeEventListener('conta-inativa', bloquear); removeEventListener('online', estado); removeEventListener('offline', estado); parar(); };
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

  if (!user || perfil === 'inativo') return <main><p className="meta">A carregar…</p></main>;
  const abas = perfil === 'admin' ? ABAS_ADMIN : ABAS_ESCOLA;
  const abaActiva = abas.includes(aba) ? aba : abas[0];
  const ro = perfil !== 'coordenador';

  return (
    <>
      <header className="barra">
        <div className="marca">Caderneta <span>Digital</span></div>
        <div className="estado" role="status">
          <b className={modo === 'online' && online ? '' : 'off'}>{modo === 'offline' ? 'Só offline' : online ? 'Online' : 'Sem rede'}</b>
          {pendentes > 0 && ` (${pendentes} por ${modo === 'offline' ? 'sincronizar' : 'enviar'})`}{' '}
          <button className="s" onClick={trocarModo}>Passar para {modo === 'online' ? 'offline' : 'online'}</button>{' '}
          <button className="s" onClick={sair}>Sair</button>
        </div>
      </header>
      <div className={fechado ? 'app fechado' : 'app'}>
        <aside aria-label="Secções">
          <button className="recolher" onClick={() => setFechado(!fechado)} aria-label="Recolher menu">☰</button>
          {perfil === 'coordenador' && <button className="p" onClick={() => setAba('Ocorrências')} aria-label="Nova ocorrência">+<span>Nova ocorrência</span></button>}
          {abas.map((a) => <button key={a} aria-label={a} aria-current={abaActiva === a ? 'page' : undefined} onClick={() => setAba(a)}><Icone n={a} /><span>{a}</span></button>)}
        </aside>
        <main>
          <div className="cab">
            <h1>{abaActiva}</h1>
            <div className="cartao utilizador"><div><h3>{user.email.split('@')[0]}</h3><span className="meta">{user.email} ({perfil || '…'}{perfil === 'direcao' ? ' · só leitura' : ''})</span></div><span className="av">{user.email[0]}</span></div>
          </div>
          {abaActiva === 'Utilizadores' && <Utilizadores user={user} modo={modo} />}
          {abaActiva === 'Visão geral' && <Painel />}
          {abaActiva === 'Alunos' && <Alunos ro={ro} />}
          {abaActiva === 'Turmas' && <Turmas ro={ro} />}
          {abaActiva === 'Ocorrências' && <Ocorrencias user={user} ro={ro} />}
          {abaActiva === 'Medidas' && <Medidas ro={ro} />}
          {abaActiva === 'Histórico' && <Historico />}
        </main>
      </div>
    </>
  );
}