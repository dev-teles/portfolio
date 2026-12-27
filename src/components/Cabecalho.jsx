import { useEffect, useRef, useState } from 'react';
import { temaEscuro, trocarTema } from './tema';

const secoes = [
  ['#projetos', 'Projetos'],
  ['#tecnologias', 'Tecnologias'],
  ['#trajetoria', 'Trajetória'],
  ['#contato', 'Contato'],
];

export default function Cabecalho() {
  const [escuro, setEscuro] = useState(temaEscuro);
  const [atual, setAtual] = useState(null);
  const marca = useRef(null);

  // Vale a seção que cruza o meio da tela.
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          const href = `#${e.target.id}`;
          setAtual((antes) => (e.isIntersecting ? href : antes === href ? null : antes));
        }),
      { rootMargin: '-45% 0px -54%' },
    );
    secoes.forEach(([href]) => observador.observe(document.querySelector(href)));
    return () => observador.disconnect();
  }, []);

  // A marca desliza até o link da seção atual.
  useEffect(() => {
    const posicionar = () => {
      const link = marca.current.parentElement.querySelector('[aria-current]');
      const visivel = Boolean(link?.offsetWidth);
      marca.current.style.opacity = visivel ? 1 : 0;
      if (!visivel) return;
      marca.current.style.width = `${link.offsetWidth}px`;
      marca.current.style.height = `${link.offsetHeight}px`;
      marca.current.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop}px)`;
    };
    posicionar();
    addEventListener('resize', posicionar);
    return () => removeEventListener('resize', posicionar);
  }, [atual]);

  return (
    <header className="sticky top-0 z-20 bg-marca text-white">
      <div className="faixa flex items-center justify-between gap-4 py-3">
        <nav aria-label="Seções" className="relative -mx-2 flex flex-wrap text-[0.95rem] sm:text-base">
          <span ref={marca} aria-hidden="true" className="marca-menu" />
          {secoes.map(([href, nome]) => (
            <a key={href} href={href} aria-current={atual === href ? 'true' : undefined} className={`relative px-2 py-2 sm:px-3 ${href === '#tecnologias' ? 'max-[430px]:hidden' : ''}`}>
              <span className="rolo" data-texto={nome}>
                <span>{nome}</span>
              </span>
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={(e) => trocarTema(e.currentTarget, setEscuro)}
          aria-label={escuro ? 'Usar tema claro' : 'Usar tema escuro'}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/15"
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {escuro ? (
              <>
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7" strokeLinecap="round" />
              </>
            ) : (
              <path d="M20 14.2A8.3 8.3 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2Z" strokeLinejoin="round" />
            )}
          </svg>
        </button>
      </div>
      <div aria-hidden="true" className="progresso" />
    </header>
  );
}
