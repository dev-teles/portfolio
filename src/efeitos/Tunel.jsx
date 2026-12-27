import { useRef } from 'react';
import FundoVivo from './FundoVivo';
import { SplitText, gsap, useGSAP } from './gsap';
import { menosMovimento } from './movimento';

/** A tela fica presa enquanto a rolagem monta a frase, letra por letra. */
export default function Tunel() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (menosMovimento()) return;
      const { chars } = SplitText.create('.tunel-frase span', { type: 'chars', aria: 'none' });
      gsap.from(chars, {
        yPercent: 35,
        autoAlpha: 0,
        duration: 0.2,
        stagger: 0.026,
        ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 55%', end: 'bottom 125%', scrub: 0.6 },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="tunel" aria-label="Do chamado ao sistema">
      <div className="tunel-palco">
        <FundoVivo cor="#8f0f15" forma="ripple" velocidade={0.5} />
        <p className="tunel-frase titulo">
          <span>Do chamado</span> <span>ao sistema.</span>
        </p>
      </div>
    </section>
  );
}
