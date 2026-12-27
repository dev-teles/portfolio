import { motion, useMotionValue, useSpring } from 'motion/react';
import { menosMovimento, temMouse } from './movimento';

const MOLA = { stiffness: 220, damping: 14 };
const PUXAO = 5; // px: menos que a metade do espaço entre os botões

/** Puxa o conteúdo na direção do mouse. */
export default function Magnetico({ children }) {
  const x = useSpring(useMotionValue(0), MOLA);
  const y = useSpring(useMotionValue(0), MOLA);
  const aoMover = (e) => {
    if (menosMovimento() || !temMouse()) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 2 * PUXAO);
    y.set(((e.clientY - r.top) / r.height - 0.5) * 2 * PUXAO);
  };
  const aoSair = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <span className="inline-block" onPointerMove={aoMover} onPointerLeave={aoSair}>
      <motion.span style={{ x, y }} className="inline-block">
        {children}
      </motion.span>
    </span>
  );
}
