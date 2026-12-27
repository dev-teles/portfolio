import { useRef } from 'react';
import { SplitText, gsap, useGSAP } from './gsap';
import { menosMovimento } from './movimento';

/** Parágrafo que aparece com a rolagem: linha por linha ou, com `palavras`, acendendo palavra por palavra. */
export default function Revelar({ palavras = false, className, children }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (menosMovimento()) return;
      if (palavras) {
        const { words } = SplitText.create(ref.current, { type: 'words', aria: 'none' });
        gsap.from(words, {
          opacity: 0.18,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 55%', scrub: 0.5 },
        });
        return;
      }
      SplitText.create(ref.current, {
        type: 'lines',
        mask: 'lines',
        aria: 'none',
        autoSplit: true,
        onSplit: ({ lines }) =>
          gsap.from(lines, {
            yPercent: 105,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
          }),
      });
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
