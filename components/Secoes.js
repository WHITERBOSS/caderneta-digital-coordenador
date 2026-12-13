'use client';
import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, save } from '../lib/db';
import { diaLocal, momentoLocal, limitesNascimento, validarNascimento, validarOcorrencia, validarAplicacao } from '../lib/datas';
import CampoData from './CampoData';

const F = ({ label, children }) => <label className="f">{label}{children}</label>;
const Vazio = ({ children }) => <p className="vazio">{children}</p>;
const ESTADOS = { pendente: 'Pendente', em_cumprimento: 'Em cumprimento', cumprida: 'Cumprida' };
const CURSOS = [
  ['Técnico-Profissional', ['Informática', 'Gestão de Sistemas Informáticos', 'Eletrónica', 'Eletricidade', 'Telecomunicações', 'Mecatrónica']],
  ['Industrial', ['Construção Civil', 'Mecânica', 'Química Industrial', 'Desenhador Projetista', 'Geologia e Minas']],
];
const data = (s) => (s ? new Date(s).toLocaleDateString('pt-PT') : '—');
const ts = (s) => {
  const t = Date.parse(s || '');
  return Number.isNaN(t) ? 0 : t;
};
const dataMs = (o) => ts(o.data_ocorrencia || o.updated_at);
const nomeTurma = (turmas, id) => turmas.find((t) => t.id === id)?.nome || 'Sem turma';
const norm = (s) => String(s ?? '').trim().toLowerCase();
const bateAluno = (a, q) => limpa(`${a.nome} ${a.numero_processo}`).includes(limpa(q));
const limpa = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9\s]/g, '').toLowerCase().trim();


export function Turmas({ ro }) {
  const turmas = useLiveQuery(() => db.turma.toArray(), []) || [];
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [aviso, setAviso] = useState('');
  async function add(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const nome = d.nome.trim();
    if (!nome) return setErro('Indique o nome da turma.');
    if (turmas.some((t) => norm(t.nome) === norm(nome))) return setErro('Já existe uma turma com esse nome.');
    setSalvando(true);
    try {
      await save('turma', { ...d, nome });
      setErro('');
      setAviso('Turma guardada.');
      setTimeout(() => setAviso(''), 3000);
      e.target.reset();
    } finally {
      setSalvando(false);
    }
  }
  return (
    <>
      {!ro && (
        <form className="cartao" onSubmit={add}>
          <h2>Nova turma</h2>
          <div className="grelha">
            <F label="Nome"><input name="nome" required /> </F>
            <F label="Curso">
              <select name="curso">
                <option value="">Escolha o curso</option>
                {CURSOS.map(([area, itens]) => (
                  <optgroup key={area} label={area}>
                    {itens.map((c) => <option key={c} value={c}>{c}</option>)}
                  </optgroup>
                ))}
              </select>
            </F>
            <F label="Classe"> <select name="classe"><option>10ª</option><option>11ª</option><option>12ª</option>  <option>13ª</option> </select></F>
            <F label="Turno"><select name="turno"><option>Manhã</option><option>Tarde</option><option>Noite</option></select></F>

          </div>
          {erro && <p className="erro" role="alert">{erro}</p>}
          {aviso && <p style={{ color: 'green', fontWeight: 600 }} role="status">{aviso}</p>}
          <button className="p" disabled={salvando}>{salvando ? 'A guardar…' : 'Guardar turma'}</button>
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
  const [turmaFiltro, setTurmaFiltro] = useState('');
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [aviso, setAviso] = useState('');
  async function add(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const nome = d.nome.trim();
    const numero_processo = d.numero_processo.trim();
    if (!nome || !numero_processo) return setErro('Preencha o nome completo e o número de processo.');

    if (!/^\d{4,12}$/.test(numero_processo)) return setErro('O número de processo deve ter só dígitos e ser positivo (4 a 12).');


    if (alunos.some((a) => norm(a.numero_processo) === norm(numero_processo))) {
      return setErro('Já existe um aluno com esse número de processo.');
    }
    if (!d.data_nascimento) delete d.data_nascimento;
    setSalvando(true);
    try {
      await save('aluno', { ...d, nome, numero_processo });
      setErro('');
      setAviso('Aluno guardado.');
      setTimeout(() => setAviso(''), 3000);
      e.target.reset();
    } finally {
      setSalvando(false);
    }
  }
  const lista = alunos.filter((a) => (!turmaFiltro || a.turma_id === turmaFiltro) && bateAluno(a, q));
  return (
    <>
      {!ro && (
        <form className="cartao" onSubmit={add}>
          <h2>Novo aluno</h2>
          <div className="grelha">
            <F label="Nome completo"><input name="nome" required /></F>
            <F label="Número de processo"><input name="numero_processo" required /></F>
            <F label="Turma"><select name="turma_id" required><option value="">Escolha a turma</option>{turmas.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}</select></F>
            <CampoData label="Data de nascimento" name="data_nascimento" {...limitesNascimento()} validar={validarNascimento} />
          </div>
          {erro && <p className="erro" role="alert">{erro}</p>}
          {aviso && <p style={{ color: 'green', fontWeight: 600 }} role="status">{aviso}</p>}
          <button className="p" disabled={salvando}>{salvando ? 'A guardar…' : 'Guardar aluno'}</button>
        </form>
      )}
      <section className="cartao"><h2>Alunos</h2>
        <div className="grelha" style={{ marginBottom: '.75rem' }}>
          <F label="Pesquisar por nome ou processo"><input value={q} onChange={(e) => setQ(e.target.value)} /></F>
          <F label="Filtrar por turma"><select value={turmaFiltro} onChange={(e) => setTurmaFiltro(e.target.value)}><option value="">Todas as turmas</option>{turmas.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}</select></F>
        </div>
        {(q || turmaFiltro) && <p style={{ margin: '0 0 .75rem' }}><button type="button" className="s" onClick={() => { setQ(''); setTurmaFiltro(''); }}>Limpar filtros</button></p>}
        {!lista.length ? <Vazio>Nenhum aluno encontrado.</Vazio> : (
          <ul className="l">{lista.map((a) => <li key={a.id}><h3>{a.nome}</h3><span className="meta">Processo {a.numero_processo} · {nomeTurma(turmas, a.turma_id)}</span></li>)}</ul>
        )}
      </section>
    </>
  );
}

export function Ocorrencias({ user, ro }) {
  const turmas = useLiveQuery(() => db.turma.toArray(), []) || [];
  const alunos = useLiveQuery(() => db.aluno.toArray(), []) || [];
  const ocs = useLiveQuery(() => db.ocorrencia.toArray(), []) || [];
  const jn = useLiveQuery(() => db.ocorrencia_aluno.toArray(), []) || [];
  const [sel, setSel] = useState([]);
  const [buscaAluno, setBuscaAluno] = useState('');
  const [erro, setErro] = useState('');
  const [alunoFiltro, setAlunoFiltro] = useState('');
  const [de, setDe] = useState('');
  const [ate, setAte] = useState('');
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
    setSel([]); setBuscaAluno(''); setErro(''); e.target.reset();
  }

  const alunosFiltrados = alunos.filter((a) => bateAluno(a, buscaAluno));
  const inicio = de ? new Date(`${de}T00:00:00`).getTime() : null;
  const fim = ate ? new Date(`${ate}T23:59:59.999`).getTime() : null;
  const lista = [...ocs]
    .filter((o) => {
      if (alunoFiltro && !jn.some((j) => j.ocorrencia_id === o.id && j.aluno_id === alunoFiltro)) return false;
      const t = dataMs(o);
      if (inicio !== null && t < inicio) return false;
      if (fim !== null && t > fim) return false;
      return true;
    })
    .sort((a, b) => dataMs(b) - dataMs(a));

  return (
    <>
      {!ro && (
        <form className="cartao" onSubmit={add}>
          <h2>Registar ocorrência</h2>
          <div className="grelha">
            <F label="Título"><input name="titulo" required /></F>
            <CampoData label="Data e hora" name="data" type="datetime-local" required max={momentoLocal} validar={validarOcorrencia} />
            <F label="Local"><input name="local" /></F>
          </div>
          <div style={{ marginTop: '.75rem' }}><F label="Descrição dos acontecimentos"><textarea name="descricao" rows={4} required /></F></div>
          <div style={{ marginTop: '.75rem' }}><F label="Testemunhas e intervenientes"><textarea name="test" rows={2} /></F></div>
          <fieldset style={{ marginTop: '.75rem', border: '1px solid var(--linha)' }}>
            <legend>Alunos envolvidos:</legend>
            {!alunos.length ? <Vazio>Registe alunos primeiro.</Vazio> : (
              <>
                {sel.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem', marginBottom: '.6rem' }}>
                    {sel.map((id) => (
                      <button key={id} type="button" className="s" style={{ borderRadius: 99, padding: '.2rem .65rem', fontSize: '.85rem' }}
                        onClick={() => alternar(id)} aria-label={`Remover ${nome(id)}`}>
                        {nome(id)} ×
                      </button>
                    ))}
                  </div>
                )}
                <F label="Pesquisar aluno por nome ou processo">
                  <input value={buscaAluno} onChange={(e) => setBuscaAluno(e.target.value)} placeholder="Ex.: Mateus ou 20240101" />
                </F>
                {!alunosFiltrados.length ? <Vazio>Nenhum aluno encontrado para essa pesquisa.</Vazio> : (
                  <div className="grelha" style={{ maxHeight: 190, overflowY: 'auto', marginTop: '.6rem', paddingRight: '.25rem' }}>
                    {alunosFiltrados.map((a) => (
                      <label key={a.id} className="chk">
                        <input type="checkbox" checked={sel.includes(a.id)} onChange={() => alternar(a.id)} />
                        <span>{a.nome} <span className="meta">({a.numero_processo} · {nomeTurma(turmas, a.turma_id)})</span></span>
                      </label>
                    ))}
                  </div>
                )}
              </>
            )}
          </fieldset>
          {erro && <p className="erro" role="alert">{erro}</p>}
          <button className="p">Guardar ocorrência</button>
        </form>
      )}
      <section className="cartao"><h2>Ocorrências</h2>
        <div className="grelha" style={{ marginBottom: '.75rem' }}>
          <F label="Filtrar por aluno"><select value={alunoFiltro} onChange={(e) => setAlunoFiltro(e.target.value)}><option value="">Todos os alunos</option>{alunos.map((a) => <option key={a.id} value={a.id}>{a.nome}</option>)}</select></F>
          <F label="De"><input type="date" value={de} max={ate || diaLocal()} onChange={(e) => setDe(e.target.value)} /></F>
          <F label="Até"><input type="date" value={ate} min={de || undefined} max={diaLocal()} onChange={(e) => setAte(e.target.value)} /></F>
        </div>
        {(alunoFiltro || de || ate) && <p style={{ margin: '0 0 .75rem' }}><button type="button" className="s" onClick={() => { setAlunoFiltro(''); setDe(''); setAte(''); }}>Limpar filtros</button></p>}
        {!lista.length ? <Vazio>{ocs.length ? 'Nenhuma ocorrência encontrada para os filtros escolhidos.' : 'Ainda não há ocorrências registadas.'}</Vazio> : (
          <ul className="l">{lista.map((o) => (
            <li key={o.id}><h3>{o.titulo}</h3>
              <div className="meta">{data(o.data_ocorrencia || o.updated_at)}{o.local ? ` · ${o.local}` : ''}  </div>
              <p>{o.descricao}</p>
              {o.testemunhas_intervenientes && <div className="meta">Testemunhas e intervenientes: {o.testemunhas_intervenientes}</div>}
              <div className="meta">Alunos envolvidos: {jn.filter((j) => j.ocorrencia_id === o.id).map((j) => nome(j.aluno_id)).join(', ') || '—'}</div>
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
  const [busca, setBusca] = useState('');
  const [estadoFiltro, setEstadoFiltro] = useState('');
  const nome = (id) => alunos.find((a) => a.id === id)?.nome || '?';
  const tit = (id) => ocs.find((o) => o.id === id)?.titulo || '?';
  const envolvidos = jn.filter((j) => j.ocorrencia_id === oc);
  const dataOc = ocs.find((o) => o.id === oc)?.data_ocorrencia;
  const diaOc = dataOc ? diaLocal(new Date(dataOc)) : undefined;
  const termo = busca.trim().toLowerCase();
  const lista = [...ms]
    .filter((m) => {
      if (estadoFiltro && m.status !== estadoFiltro) return false;
      if (!termo) return true;
      const a = alunos.find((x) => x.id === m.aluno_id);
      return `${a?.nome || ''} ${a?.numero_processo || ''} ${tit(m.ocorrencia_id)} ${m.descricao || ''}`.toLowerCase().includes(termo);
    })
    .sort((a, b) => ts(b.data_aplicacao || b.updated_at) - ts(a.data_aplicacao || a.updated_at));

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
            <CampoData label="Data de aplicação" name="data" required min={diaOc} validar={(v) => validarAplicacao(v, diaOc)} />
          </div>
          <div style={{ marginTop: '.75rem' }}><F label="Descrição da medida"><textarea name="descricao" rows={2} required /></F></div>
          <button className="p">Guardar medida</button>
        </form>
      )}
      <section className="cartao"><h2>Acompanhamento das medidas</h2>
        <div className="grelha" style={{ marginBottom: '.75rem' }}>
          <F label="Pesquisar por aluno, ocorrência ou medida"><input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Nome, processo, ocorrência ou descrição" /></F>
          <F label="Filtrar por estado"><select value={estadoFiltro} onChange={(e) => setEstadoFiltro(e.target.value)}><option value="">Todos os estados</option>{Object.entries(ESTADOS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></F>
        </div>
        {(busca || estadoFiltro) && <p style={{ margin: '0 0 .75rem' }}><button type="button" className="s" onClick={() => { setBusca(''); setEstadoFiltro(''); }}>Limpar filtros</button></p>}
        {!lista.length ? <Vazio>{ms.length ? 'Nenhuma medida encontrada para os filtros escolhidos.' : 'Ainda não há medidas registadas.'}</Vazio> : (
          <ul className="l">{lista.map((m) => (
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
  const turmas = useLiveQuery(() => db.turma.toArray(), []) || [];
  const alunos = useLiveQuery(() => db.aluno.toArray(), []) || [];
  const ocs = useLiveQuery(() => db.ocorrencia.toArray(), []) || [];
  const jn = useLiveQuery(() => db.ocorrencia_aluno.toArray(), []) || [];
  const ms = useLiveQuery(() => db.medida_disciplinar.toArray(), []) || [];
  const [id, setId] = useState('');
  const [q, setQ] = useState('');
  const [turmaFiltro, setTurmaFiltro] = useState('');

  const alunosFiltrados = alunos.filter(
    (a) => (!turmaFiltro || a.turma_id === turmaFiltro) && bateAluno(a, q)
  );
  const alunoSel = alunos.find((a) => a.id === id);
  const minhas = [...ocs]
    .filter((o) => jn.some((j) => j.ocorrencia_id === o.id && j.aluno_id === id))
    .sort((a, b) => dataMs(b) - dataMs(a));

  return (
    <section className="cartao">
      <h2>Histórico do aluno</h2>
      <div className="grelha" style={{ marginBottom: '.75rem' }}>
        <F label="Pesquisar por nome ou processo">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ex.: Mateus ou 20240101"
          />
        </F>
        <F label="Filtrar por turma">
          <select value={turmaFiltro} onChange={(e) => setTurmaFiltro(e.target.value)}>
            <option value="">Todas as turmas</option>
            {turmas.map((t) => (
              <option key={t.id} value={t.id}>{t.nome}</option>
            ))}
          </select>
        </F>
      </div>
      {(q || turmaFiltro) && (
        <p style={{ margin: '0 0 .75rem' }}>
          <button type="button" className="s" onClick={() => { setQ(''); setTurmaFiltro(''); }}>
            Limpar filtros
          </button>
        </p>
      )}
      <F label={`Aluno (${alunosFiltrados.length})`}>
        <select value={id} onChange={(e) => setId(e.target.value)}>
          <option value="">
            {alunosFiltrados.length ? 'Escolha o aluno' : 'Nenhum aluno encontrado'}
          </option>
          {alunosFiltrados.map((a) => (
            <option key={a.id} value={a.id}>
              {a.nome} ({a.numero_processo} · {nomeTurma(turmas, a.turma_id)})
            </option>
          ))}
        </select>
      </F>

      {alunoSel && (
        <p className="meta" style={{ marginTop: '.75rem' }}>
          Processo <b>{alunoSel.numero_processo}</b> · {nomeTurma(turmas, alunoSel.turma_id)}
        </p>
      )}

      {id && (!minhas.length ? (
        <p className="vazio">Este aluno não tem ocorrências registadas.</p>
      ) : (
        <ul className="l">
          {minhas.map((o) => (
            <li key={o.id}>
              <h3>{o.titulo}</h3>
              <div className="meta">
                {data(o.data_ocorrencia || o.updated_at)}
                {o.local ? ` · ${o.local}` : ''}
              </div>
              <p>{o.descricao}</p>
              {ms
                .filter((m) => m.ocorrencia_id === o.id && m.aluno_id === id)
                .map((m) => (
                  <div key={m.id} className="meta">
                    Medida: {m.descricao} <span className="tag">{ESTADOS[m.status]}</span>
                  </div>
                ))}
            </li>
          ))}
        </ul>
      ))}
    </section>
  );
}
