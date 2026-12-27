import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { projetos, tecnologias } from '../data/conteudo';

const NOMES = projetos.map((p) => p.nome);
const FERRAMENTAS = tecnologias.flatMap((t) => t.itens);

function Fita({ itens, x, className }) {
  return (
    <div className={`fita ${className}`}>
      <motion.div style={{ x }} className="fita-trilho titulo">
        {[...itens, ...itens, ...itens].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </motion.div>
    </div>
  );
}

/** Duas fitas de papel cruzadas, que correm em sentidos opostos conforme a rolagem. */
export default function Fitas() {
  const ref = useRef(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const suave = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const ida = useTransform(suave, [0, 1], ['0%', '-30%']);
  const volta = useTransform(suave, [0, 1], ['-33%', '-3%']);
  return (
    <div ref={ref} aria-hidden="true" className="fitas">
      <Fita itens={NOMES} x={parado ? 0 : volta} className="fita-vermelha" />
      <Fita itens={FERRAMENTAS} x={parado ? 0 : ida} className="fita-papel" />
    </div>
  );
}
