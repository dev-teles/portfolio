import { useEffect, useState } from 'react';

/** Botão que aparece depois da abertura; o anel mostra quanto da página já passou. */
export default function VoltarAoTopo() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const observador = new IntersectionObserver(([e]) => setVisivel(!e.isIntersecting));
    observador.observe(document.getElementById('inicio'));
    return () => observador.disconnect();
  }, []);

  return (
    <a href="#inicio" aria-label="Voltar ao topo" className={`voltar ${visivel ? 'voltar-visivel' : ''}`}>
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="24" cy="24" r="21" strokeWidth="3" opacity="0.3" />
        <circle cx="24" cy="24" r="21" strokeWidth="3" pathLength="1" className="voltar-anel" />
        <path d="M24 32V17M17.5 23 24 16.5 30.5 23" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
