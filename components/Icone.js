const P = {
  geral: 'M4 5h6v6H4zM4 15h6v4H4zM14 6h6M14 10h4M14 16h6',
  Alunos: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 4a4 4 0 010 7M18 15a6 6 0 014 6',
  Turmas: 'M3 5h6a3 3 0 013 3v12a3 3 0 00-3-2H3zM21 5h-6a3 3 0 00-3 3v12a3 3 0 013-2h6z',
  Ocorrências: 'M12 3l10 18H2zM12 10v5M12 18v.5',
  Medidas: 'M4 4h16v16H4zM8 12l3 3 5-6',
  Histórico: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l4 2',
  Utilizadores: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
};
export default function Icone({ n, t = 20 }) {
  return <svg width={t} height={t} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n] || P.geral} /></svg>;
}
