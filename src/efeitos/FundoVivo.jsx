import { Component, Suspense, lazy } from 'react';
import { useReducedMotion } from 'motion/react';
import { temWebGL } from './movimento';

const Dithering = lazy(() => import('@paper-design/shaders-react').then((m) => ({ default: m.Dithering })));

/** Se o desenho falhar, fica só a cor de fundo. */
class Reserva extends Component {
  state = { falhou: false };
  static getDerivedStateFromError() {
    return { falhou: true };
  }
  render() {
    return this.state.falhou ? null : this.props.children;
  }
}

/** Ondas em pontos de impressão, desenhadas na placa de vídeo. Param fora da tela. */
export default function FundoVivo({ cor, forma = 'warp', velocidade = 0.35 }) {
  const parado = useReducedMotion();
  if (!temWebGL()) return null;
  return (
    <div aria-hidden="true" className="campo-pontos">
      <Reserva>
        <Suspense fallback={null}>
          <Dithering
            colorBack="#00000000"
            colorFront={cor}
            shape={forma}
            type="4x4"
            size={3}
            scale={1.1}
            speed={parado ? 0 : velocidade}
            maxPixelCount={1200000}
            style={{ width: '100%', height: '100%' }}
          />
        </Suspense>
      </Reserva>
    </div>
  );
}
