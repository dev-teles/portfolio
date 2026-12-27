import { useEffect, useRef } from 'react';
import { menosMovimento } from './movimento';

const REPOUSO = 66; // largura normal do título, em % (a fonte vai de 62 a 125)
const DURACAO_ONDA = 1500;

/** Título com uma onda que alarga as letras uma vez, quando a página abre. */
export default function TituloElastico({ linhas, className }) {
  const ref = useRef(null);

  useEffect(() => {
    if (menosMovimento()) return;
    const letras = [...ref.current.querySelectorAll('[data-letra]')];
    let inicio = 0;
    let quadro = 0;
    let vivo = true;

    const desenhar = (agora) => {
      const t = (agora - inicio) / DURACAO_ONDA;
      letras.forEach((letra, i) => {
        const onda = 50 * Math.exp(-((t * (letras.length + 6) - 3 - i) ** 2) / 2);
        letra.style.fontStretch = t < 1 ? `${(REPOUSO + onda).toFixed(2)}%` : '';
      });
      if (t < 1) quadro = requestAnimationFrame(desenhar);
    };

    document.fonts.ready.then(() => {
      if (!vivo) return;
      inicio = performance.now();
      quadro = requestAnimationFrame(desenhar);
    });
    return () => {
      vivo = false;
      cancelAnimationFrame(quadro);
      letras.forEach((letra) => (letra.style.fontStretch = ''));
    };
  }, []);

  return (
    <h1 ref={ref} className={className}>
      <span className="sr-only">{linhas.join(' ')}</span>
      {linhas.map((linha) => (
        <span key={linha} aria-hidden="true" className="block whitespace-nowrap">
          {[...linha].map((letra, i) => (
            <span key={i} data-letra>
              {letra}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
