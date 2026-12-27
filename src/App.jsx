import { MotionConfig } from 'motion/react';
import Cabecalho from './components/Cabecalho';
import Abertura from './components/Abertura';
import Projetos from './components/Projetos';
import Tecnologias from './components/Tecnologias';
import Trajetoria from './components/Trajetoria';
import Contato from './components/Contato';

export default function Portfolio() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#projetos" className="pular">
        Pular para os projetos
      </a>
      <Cabecalho />
      <main>
        <Abertura />
        <Projetos />
        <Tecnologias />
        <Trajetoria />
      </main>
      <Contato />
    </MotionConfig>
  );
}
