// Regras das datas. Só usam o relógio do dispositivo, por isso funcionam sem internet.

// A confirmar com o coordenador de turno.
export const IDADE_MINIMA = 10;
export const IDADE_MAXIMA = 40;

const dois = (n) => String(n).padStart(2, '0');

// Formatos dos campos <input type="date"> e <input type="datetime-local">, na hora local.
export const diaLocal = (d = new Date()) => `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
export const momentoLocal = (d = new Date()) => `${diaLocal(d)}T${dois(d.getHours())}:${dois(d.getMinutes())}`;

const porExtenso = (dia) => dia.split('-').reverse().join('/');

// O mesmo dia, n anos antes (29/02 passa a 28/02 se o ano não for bissexto).
function anosAntes(d, n) {
  const ano = d.getFullYear() - n;
  const ultimo = new Date(ano, d.getMonth() + 1, 0).getDate();
  return new Date(ano, d.getMonth(), Math.min(d.getDate(), ultimo));
}

export function limitesNascimento(hoje = new Date()) {
  const min = anosAntes(hoje, IDADE_MAXIMA + 1);
  min.setDate(min.getDate() + 1);
  return { min: diaLocal(min), max: diaLocal(anosAntes(hoje, IDADE_MINIMA)) };
}

// Cada função devolve a mensagem de erro, ou '' se a data for aceite.
// Um valor vazio é aceite aqui; a obrigatoriedade é tratada pelo atributo «required».
export function validarNascimento(dia, hoje = new Date()) {
  if (!dia) return '';
  if (dia > diaLocal(hoje)) return 'A data não pode ser posterior a hoje.';
  const { min, max } = limitesNascimento(hoje);
  if (dia > max) return `O aluno tem de ter pelo menos ${IDADE_MINIMA} anos. Indique uma data até ${porExtenso(max)}.`;
  if (dia < min) return `O aluno não pode ter mais de ${IDADE_MAXIMA} anos. Indique uma data a partir de ${porExtenso(min)}.`;
  return '';
}

export function validarOcorrencia(momento, agora = new Date()) {
  if (momento && momento > momentoLocal(agora)) {
    return 'A data e hora não podem ser posteriores ao momento actual. Indique quando a ocorrência aconteceu.';
  }
  return '';
}

export function validarAplicacao(dia, diaOcorrencia) {
  if (dia && diaOcorrencia && dia < diaOcorrencia) {
    return `A data não pode ser anterior à da ocorrência. Escolha ${porExtenso(diaOcorrencia)} ou um dia posterior.`;
  }
  return '';
}
