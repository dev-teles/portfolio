import { useEffect, useRef } from 'react';
import { gsap } from './gsap';
import { menosMovimento, temMouse } from './movimento';

/** Etiqueta que segue o mouse sobre os projetos e diz o que o clique faz. */
export default function Etiqueta() {
  const ref = useRef(null);

  useEffect(() => {
    if (menosMovimento() || !temMouse()) return;
    const el = ref.current;
    const area = el.parentElement;
    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
    const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' });
    let visivel = false;
    const mostrar = (sim, px, py) => {
      if (sim === visivel) return;
      visivel = sim;
      if (sim) gsap.set(el, { x: px, y: py });
      gsap.to(el, { scale: sim ? 1 : 0, duration: 0.3, ease: sim ? 'back.out(2)' : 'power2.in', overwrite: 'auto' });
    };
    const aoMover = (e) => {
      const botao = e.target.closest('.projeto-botao');
      // Um pouco ao lado do mouse, para não cobrir o título.
      const px = e.clientX + 52;
      const py = e.clientY + 34;
      if (botao) el.textContent = botao.getAttribute('aria-expanded') === 'true' ? 'Fechar' : 'Abrir';
      mostrar(Boolean(botao), px, py);
      x(px);
      y(py);
    };
    const esconder = () => mostrar(false);
    area.addEventListener('pointermove', aoMover, { passive: true });
    area.addEventListener('pointerleave', esconder);
    area.addEventListener('click', esconder);
    return () => {
      area.removeEventListener('pointermove', aoMover);
      area.removeEventListener('pointerleave', esconder);
      area.removeEventListener('click', esconder);
      gsap.killTweensOf(el);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="etiqueta" />;
}
