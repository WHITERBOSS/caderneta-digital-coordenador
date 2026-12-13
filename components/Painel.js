'use client';
import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../lib/db';
import Icone from './Icone';

const ESTADOS = [['cumprida', 'Cumpridas', '#0b3fc4'], ['em_cumprimento', 'Em cumprimento', '#1a6dff'], ['pendente', 'Pendentes', '#38a1ff']];
const dia = (d) => d.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short' });
const dataMs = (o) => {
  const t = Date.parse(o.data_ocorrencia || o.updated_at || '');
  return Number.isNaN(t) ? 0 : t;
};

export default function Painel() {
  const tabela = (t) => useLiveQuery(() => db[t].toArray(), []) || [];
  const turmas = tabela('turma'), alunos = tabela('aluno'), ocs = tabela('ocorrencia'), jn = tabela('ocorrencia_aluno'), ms = tabela('medida_disciplinar');
  const [turma, setTurma] = useState('');

  // Ocorrências nas últimas 7 semanas.
  const agora = Date.now(), semana = 7 * 864e5;
  const semanas = Array.from({ length: 7 }, (_, i) => {
    const ini = agora - (7 - i) * semana;
    return { r: dia(new Date(ini + 864e5)), n: ocs.filter((o) => { const t = dataMs(o); return t > ini && t <= ini + semana; }).length };
  });
  const max = Math.max(4, ...semanas.map((s) => s.n));
  const pts = semanas.map((s, i) => [34 + i * 61, 150 - (s.n / max) * 135]);
  const linha = pts.map(([x, y], i) => (i ? `C${x - 30} ${pts[i - 1][1]} ${x - 30} ${y} ${x} ${y}` : `M${x} ${y}`)).join('');

  const topo = turmas.map((t) => {
    const ids = new Set(alunos.filter((a) => a.turma_id === t.id).map((a) => a.id));
    return { ...t, alunos: ids.size, n: new Set(jn.filter((j) => ids.has(j.aluno_id)).map((j) => j.ocorrencia_id)).size };
  }).sort((a, b) => b.n - a.n).slice(0, 4);

  const daTurma = ms.filter((m) => !turma || alunos.find((a) => a.id === m.aluno_id)?.turma_id === turma);
  const ultimas = [...ocs].sort((a, b) => dataMs(b) - dataMs(a)).slice(0, 4);

  return (
    <>
      <div className="numeros">
        {[['Alunos', alunos], ['Turmas', turmas], ['Ocorrências', ocs], ['Medidas', ms]].map(([n, l]) => (
          <div key={n} className="cartao numero"><Icone n={n} t={34} /><div><strong>{l.length}</strong><span className="meta">{n}</span></div></div>
        ))}
      </div>
      <div className="duas">
        <section className="cartao"><h2>Ocorrências</h2>
          <p className="meta">Total: <big>{ocs.length}</big> Medidas pendentes: <big className="neutro">{ms.filter((m) => m.status === 'pendente').length}</big></p>
          <svg viewBox="0 0 420 175" width="100%" role="img" aria-label={`Ocorrências por semana: ${semanas.map((s) => `${s.r}: ${s.n}`).join(', ')}`}>
            <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#2563eb" stopOpacity=".8" /><stop offset="1" stopColor="#2563eb" stopOpacity=".05" /></linearGradient></defs>
            {[0, 0.25, 0.5, 0.75, 1].map((f) => <g key={f}><path d={`M34 ${150 - f * 135}H400`} stroke="#eceef3" /><text x="4" y={153 - f * 135}>{Math.round(f * max)}</text></g>)}
            <path d={`${linha}V150H34Z`} fill="url(#g)" /><path d={linha} fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
            {semanas.map((s, i) => <text key={i} x={pts[i][0]} y="168" textAnchor="middle">{s.r}</text>)}
          </svg>
        </section>
        <section className="cartao"><h2>Turmas com mais ocorrências</h2>
          {!topo.length ? <p className="vazio">Ainda não há turmas registadas.</p> : <ul className="l">{topo.map((t) => (
            <li key={t.id} className="linha"><span className="av">{t.nome.slice(0, 2)}</span><div><h3>{t.nome}</h3><span className="meta">Total de alunos: {t.alunos}</span></div><span className="tag">{t.n} ocorr.</span></li>
          ))}</ul>}
        </section>
        <section className="cartao"><div className="cab"><h2>Relatório de medidas</h2>
          <select aria-label="Turma" value={turma} onChange={(e) => setTurma(e.target.value)}><option value="">Todas as turmas</option>{turmas.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}</select></div>
          <div className="anel">
            <ul className="l">{ESTADOS.map(([k, v, c]) => <li key={k} style={{ color: c }}>● {v}: <b>{daTurma.filter((m) => m.status === k).length}</b></li>)}</ul>
            <svg viewBox="0 0 200 200" width="190" aria-hidden="true">{ESTADOS.map(([k, , c], i) => {
              const parte = daTurma.filter((m) => m.status === k).length / (daTurma.length || 1);
              return <g key={k} fill="none" strokeWidth="13" transform="rotate(-90 100 100)"><circle cx="100" cy="100" r={90 - i * 18} stroke="#f0f2f6" />{parte > 0 && <circle cx="100" cy="100" r={90 - i * 18} stroke={c} pathLength="100" strokeDasharray={`${parte * 100} 100`} />}</g>;
            })}</svg>
          </div>
        </section>
        <section className="cartao"><h2>Últimas ocorrências</h2>
          {!ultimas.length ? <p className="vazio">Ainda não há ocorrências registadas.</p> : <ul className="l">{ultimas.map((o) => {
            const nomes = jn.filter((j) => j.ocorrencia_id === o.id).map((j) => alunos.find((a) => a.id === j.aluno_id)?.nome).filter(Boolean);
            return <li key={o.id} className="linha"><span className="av">{(nomes[0] || '?')[0]}</span><div><h3>{nomes.join(', ') || '—'}</h3><span className="meta">{o.titulo}</span></div><span className="meta fim">{dataMs(o) ? dia(new Date(dataMs(o))) : '—'}</span></li>;
          })}</ul>}
        </section>
      </div>
    </>
  );
}
