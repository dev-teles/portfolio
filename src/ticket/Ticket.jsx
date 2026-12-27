import { Component, Suspense, lazy, useSyncExternalStore } from 'react';
import { temWebGL } from '../efeitos/movimento';
import TicketPlano from './TicketPlano';

const Ticket3D = lazy(() => import('./Ticket3D'));
const CONSULTA = '(min-width: 900px) and (hover: hover) and (prefers-reduced-motion: no-preference)';

function assinar(avisar) {
  const m = window.matchMedia(CONSULTA);
  m.addEventListener('change', avisar);
  return () => m.removeEventListener('change', avisar);
}

/** Se o 3D falhar por qualquer motivo, mostra o ticket plano. */
class Reserva extends Component {
  state = { falhou: false };
  static getDerivedStateFromError() {
    return { falhou: true };
  }
  render() {
    return this.state.falhou ? this.props.reserva : this.props.children;
  }
}

export default function Ticket({ ticket, carimbado }) {
  const em3D = useSyncExternalStore(assinar, () => window.matchMedia(CONSULTA).matches && temWebGL());
  const plano = <TicketPlano ticket={ticket} carimbado={carimbado} />;
  if (!em3D) return plano;
  return (
    <Reserva reserva={plano}>
      <Suspense fallback={null}>
        <Ticket3D ticket={ticket} carimbado={carimbado} />
      </Suspense>
    </Reserva>
  );
}
