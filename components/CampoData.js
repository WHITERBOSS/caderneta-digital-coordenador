'use client';
import { useEffect, useId, useRef, useState } from 'react';

// Campo de data com a mensagem de erro junto ao campo (substitui o balão do navegador).
// «validar» recebe o valor e devolve a mensagem de erro, ou ''.
// «max» pode ser uma função, para o limite acompanhar o relógio com a página aberta.
export default function CampoData({ label, validar, min, max, type = 'date', ...props }) {
  const ref = useRef(null);
  const id = useId();
  const [erro, setErro] = useState('');
  const limite = typeof max === 'function' ? max() : max;

  function verificar() {
    const el = ref.current;
    if (typeof max === 'function') el.max = max();
    // badInput: data incompleta ou que não existe (ex.: 31/02); o navegador devolve valor vazio.
    const msg = el.validity.badInput
      ? 'Data incompleta ou inexistente. Verifique o dia, o mês e o ano.'
      : validar(el.value);
    el.setCustomValidity(msg);
    return msg;
  }

  // Volta a validar quando os limites mudam (ex.: foi escolhida outra ocorrência).
  useEffect(() => {
    const msg = verificar();
    setErro(ref.current.value ? msg : '');
  }, [min, limite]);

  useEffect(() => {
    const el = ref.current;
    const limpar = () => { el.setCustomValidity(''); setErro(''); };
    el.form?.addEventListener('reset', limpar);
    return () => el.form?.removeEventListener('reset', limpar);
  }, []);

  return (
    <div>
      <label className="f">{label}
        <input
          {...props} ref={ref} type={type} min={min} max={limite}
          aria-invalid={!!erro} aria-describedby={erro ? id : undefined}
          onFocus={verificar}
          onChange={(e) => {
            const msg = verificar();
            // Não mostra o erro enquanto o ano ainda está a ser escrito.
            if (erro || e.target.value >= '1900') setErro(msg);
          }}
          onBlur={() => setErro(verificar())}
          onInvalid={(e) => {
            e.preventDefault();
            const el = e.target;
            setErro(verificar() || (el.validity.valueMissing ? 'Indique a data.' : el.validationMessage));
            if (el.form.querySelector('input:invalid, select:invalid, textarea:invalid') === el) el.focus();
          }}
        />
      </label>
      {erro && <p className="erro" id={id} role="alert">{erro}</p>}
    </div>
  );
}
