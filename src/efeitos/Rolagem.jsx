import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { ScrollTrigger, gsap } from './gsap';
import { menosMovimento, temMouse } from './movimento';

/** Rolagem suave com mouse. No toque e com movimento reduzido, vale a rolagem do próprio aparelho. */
export default function Rolagem() {
  useEffect(() => {
    if (menosMovimento() || !temMouse()) return;
    const lenis = new Lenis({ lerp: 0.12, anchors: true });
    const avancar = (segundos) => lenis.raf(segundos * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(avancar);
    return () => {
      gsap.ticker.remove(avancar);
      lenis.destroy();
    };
  }, []);
  return null;
}
