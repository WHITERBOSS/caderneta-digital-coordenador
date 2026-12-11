'use client';
import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, save } from '../lib/db';

const F = ({ label, children }) => <label className="f">{label}{children}</label>;
const Vazio = ({ children }) => <p className="vazio">{children}</p>;
const ESTADOS = { pendente: 'Pendente', em_cumprimento: 'Em cumprimento', cumprida: 'Cumprida' };
const data = (s) => (s ? new Date(s).toLocaleDateString('pt-PT') : '—');

export function Turmas({ ro }) {
  const turmas = useLiveQuery(() => db.turma.toArray(), []) || [];
  async function add(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    await save('turma', d);
    e.target.reset();
  }
  return (
    <>
      {!ro && (
        <form className="cartao" onSubmit={add}>
          <h2>Nova turma</h2>
          <div className="grelha">
            <F label="Nome"><input name="nome" required /></F>
            <F label="Curso"><input name="curso" /></F>
            <F label="Classe"><input name="classe" placeholder="ex.: 10.ª" /></F>
            <F label="Turno"><select name="turno"><option>Manhã</option><option>Tarde</option><option>Noite</option></select></F>
          </div>
          <button className="p">Guardar turma</button>
        </form>
      )}
      <section className="cartao"><h2>Turmas</h2>
        {!turmas.length ? <Vazio>Ainda não há turmas registadas.</Vazio> : (
          <ul className="l">{turmas.map((t) => <li key={t.id}><h3>{t.nome}</h3><span className="meta">{[t.curso, t.classe, t.turno].filter(Boolean).join(' · ')}</span></li>)}</ul>
        )}
      </section>
    </>
  );
}

export function Alunos({ ro }) {
  const turmas = useLiveQuery(() => db.turma.toArray(), []) || [];
  const alunos = useLiveQuery(() => db.aluno.toArray(), []) || [];
  const [q, setQ] = useState('');
  const turma = (id) => turmas.find((t) => t.id === id)?.nome || 'Sem turma';
  async function add(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    if (!d.data_nascimento) delete d.data_nascimento;
    await save('aluno', d);
    e.target.reset();
  }
  const lista = alunos.filter((a) => (a.nome + a.numero_processo).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      {!ro && (
        <form className="cartao" onSubmit={add}>
          <h2>Novo aluno</h2>
          <div className="grelha">
            <F label="Nome completo"><input name="nome" required /></F>
            <F label="Número de processo"><input name="numero_processo" required /></F>
            <F label="Turma"><select name="turma_id" required><option value="">Escolha a turma</option>{turmas.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}</select></F>
            <F label="Data de nascimento"><input name="data_nascimento" type="date" /></F>
          </div>
          <button className="p">Guardar aluno</button>
        </form>
      )}
      <section className="cartao"><h2>Alunos</h2>
        <F label="Pesquisar por nome ou processo"><input value={q} onChange={(e) => setQ(e.target.value)} /></F>
        {!lista.length ? <Vazio>Nenhum aluno encontrado.</Vazio> : (
          <ul className="l">{lista.map((a) => <li key={a.id}><h3>{a.nome}</h3><span className="meta">Processo {a.numero_processo} · {turma(a.turma_id)}</span></li>)}</ul>
        )}
      </section>
    </>
  );
}

export function Ocorrencias({ user, ro }) {
  const alunos = useLiveQuery(() => db.aluno.toArray(), []) || [];
  const ocs = useLiveQuery(() => db.ocorrencia.orderBy('updated_at').reverse().toArray(), []) || [];
  const jn = useLiveQuery(() => db.ocorrencia_aluno.toArray(), []) || [];
  const [sel, setSel] = useState([]);
  const [erro, setErro] = useState('');
  const nome = (id) => alunos.find((a) => a.id === id)?.nome || '?';
  const alternar = (id) => setSel(sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]);

  async function add(e) {
    e.preventDefault();
    if (!sel.length) return setErro('Escolha pelo menos um aluno envolvido na ocorrência.');
    const d = new FormData(e.target);
    const o = await save('ocorrencia', {
      registado_por_id: user.remoto ? user.id : null, titulo: d.get('titulo'), descricao: d.get('descricao'),
      testemunhas_intervenientes: d.get('test'), local: d.get('local'),
      data_ocorrencia: new Date(d.get('data')).toISOString(),
    });
    for (const a of sel) await save('ocorrencia_aluno', { ocorrencia_id: o.id, aluno_id: a });
    setSel([]); setErro(''); e.target.reset();
  }
  return (
    <>
      {!ro && (
        <form className="cartao" onSubmit={add}>
          <h2>Registar ocorrência</h2>
          <div className="grelha">
            <F label="Título"><input name="titulo" required /></F>
            <F label="Data e hora"><input name="data" type="datetime-local" required /></F>
            <F label="Local"><input name="local" /></F>
          </div>
          <div style={{ marginTop: '.75rem' }}><F label="Descrição dos acontecimentos"><textarea name="descricao" rows={4} required /></F></div>
          <div style={{ marginTop: '.75rem' }}><F label="Testemunhas e intervenientes"><textarea name="test" rows={2} /></F></div>
          <fieldset style={{ marginTop: '.75rem', border: '1px solid var(--linha)' }}>
            <legend>Alunos envolvidos</legend>
            {!alunos.length && <Vazio>Registe alunos primeiro.</Vazio>}
            <div className="grelha">{alunos.map((a) => (
              <label key={a.id} className="chk"><input type="checkbox" checked={sel.includes(a.id)} onChange={() => alternar(a.id)} />{a.nome}</label>
            ))}</div>
          </fieldset>
          {erro && <p className="erro" role="alert">{erro}</p>}
          <button className="p">Guardar ocorrência</button>
        </form>
      )}
      <section className="cartao"><h2>Ocorrências</h2>
        {!ocs.length ? <Vazio>Ainda não há ocorrências registadas.</Vazio> : (
          <ul className="l">{ocs.map((o) => (
            <li key={o.id}><h3>{o.titulo}</h3>
              <div className="meta">{data(o.data_ocorrencia)}{o.local ? ` · ${o.local}` : ''}</div>
              <p>{o.descricao}</p>
              {o.testemunhas_intervenientes && <div className="meta">Testemunhas e intervenientes: {o.testemunhas_intervenientes}</div>}
              <div className="meta">Alunos: {jn.filter((j) => j.ocorrencia_id === o.id).map((j) => nome(j.aluno_id)).join(', ') || '—'}</div>
            </li>
          ))}</ul>
        )}
      </section>
    </>
  );
}

export function Medidas({ ro }) {
  const alunos = useLiveQuery(() => db.aluno.toArray(), []) || [];
  const ocs = useLiveQuery(() => db.ocorrencia.toArray(), []) || [];
  const jn = useLiveQuery(() => db.ocorrencia_aluno.toArray(), []) || [];
  const ms = useLiveQuery(() => db.medida_disciplinar.toArray(), []) || [];
  const [oc, setOc] = useState('');
  const nome = (id) => alunos.find((a) => a.id === id)?.nome || '?';
  const tit = (id) => ocs.find((o) => o.id === id)?.titulo || '?';
  const envolvidos = jn.filter((j) => j.ocorrencia_id === oc);

  async function add(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    await save('medida_disciplinar', { ocorrencia_id: d.ocorrencia, aluno_id: d.aluno, descricao: d.descricao, data_aplicacao: d.data, status: 'pendente' });
    e.target.reset(); setOc('');
  }
  return (
    <>
      {!ro && (
        <form className="cartao" onSubmit={add}>
          <h2>Registar medida disciplinar</h2>
          <div className="grelha">
            <F label="Ocorrência"><select name="ocorrencia" required value={oc} onChange={(e) => setOc(e.target.value)}><option value="">Escolha a ocorrência</option>{ocs.map((o) => <option key={o.id} value={o.id}>{o.titulo}</option>)}</select></F>
            <F label="Aluno"><select name="aluno" required><option value="">Escolha o aluno</option>{envolvidos.map((j) => <option key={j.aluno_id} value={j.aluno_id}>{nome(j.aluno_id)}</option>)}</select></F>
            <F label="Data de aplicação"><input name="data" type="date" required /></F>
          </div>
          <div style={{ marginTop: '.75rem' }}><F label="Descrição da medida"><textarea name="descricao" rows={2} required /></F></div>
          <button className="p">Guardar medida</button>
        </form>
      )}
      <section className="cartao"><h2>Acompanhamento das medidas</h2>
        {!ms.length ? <Vazio>Ainda não há medidas registadas.</Vazio> : (
          <ul className="l">{ms.map((m) => (
            <li key={m.id}><h3>{nome(m.aluno_id)}</h3>
              <div className="meta">{tit(m.ocorrencia_id)} · aplicada em {data(m.data_aplicacao)}</div>
              <p>{m.descricao}</p>
              {ro ? <span className="tag">{ESTADOS[m.status]}</span> : (
                <F label="Estado"><select value={m.status} onChange={(e) => save('medida_disciplinar', { ...m, status: e.target.value })}>
                  {Object.entries(ESTADOS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></F>
              )}
            </li>
          ))}</ul>
        )}
      </section>
    </>
  );
}

export function Historico() {
  const alunos = useLiveQuery(() => db.aluno.toArray(), []) || [];
  const ocs = useLiveQuery(() => db.ocorrencia.toArray(), []) || [];
  const jn = useLiveQuery(() => db.ocorrencia_aluno.toArray(), []) || [];
  const ms = useLiveQuery(() => db.medida_disciplinar.toArray(), []) || [];
  const [id, setId] = useState('');
  const minhas = ocs.filter((o) => jn.some((j) => j.ocorrencia_id === o.id && j.aluno_id === id));
  return (
    <section className="cartao"><h2>Histórico do aluno</h2>
      <F label="Aluno"><select value={id} onChange={(e) => setId(e.target.value)}><option value="">Escolha o aluno</option>{alunos.map((a) => <option key={a.id} value={a.id}>{a.nome}</option>)}</select></F>
      {id && (!minhas.length ? <p className="vazio">Este aluno não tem ocorrências registadas.</p> : (
        <ul className="l">{minhas.map((o) => (
          <li key={o.id}><h3>{o.titulo}</h3><div className="meta">{data(o.data_ocorrencia)}</div><p>{o.descricao}</p>
            {ms.filter((m) => m.ocorrencia_id === o.id && m.aluno_id === id).map((m) => (
              <div key={m.id} className="meta">Medida: {m.descricao} <span className="tag">{ESTADOS[m.status]}</span></div>
            ))}
          </li>
        ))}</ul>
      ))}
    </section>
  );
}
