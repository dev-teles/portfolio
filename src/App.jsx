import { MotionConfig } from 'motion/react';
import Cabecalho from './components/Cabecalho';
import Abertura from './components/Abertura';
import Projetos from './components/Projetos';
import Tecnologias from './components/Tecnologias';
import Trajetoria from './components/Trajetoria';
import Contato from './components/Contato';
import Fitas from './efeitos/Fitas';
import Rolagem from './efeitos/Rolagem';
import VoltarAoTopo from './efeitos/VoltarAoTopo';
import Tunel from './efeitos/Tunel';

export default function Portfolio() {
  return (
    <MotionConfig reducedMotion="user">
      <Rolagem />
      <a href="#projetos" className="pular">
        Pular para os projetos
      </a>
      <Cabecalho />
      <main>
        <Abertura />
        <Tunel />
        <Fitas />
        <Projetos />
        <Tecnologias />
        <Trajetoria />
      </main>
      <Contato />
      <VoltarAoTopo />
    </MotionConfig>
  );
}
