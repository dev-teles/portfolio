import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ALTURA, LARGURA, carregarFontes, desenharCarimbo, desenharTicket } from './desenhar';

/** Versão leve: o mesmo desenho, sem 3D. */
export default function TicketPlano({ ticket, carimbado }) {
  const ref = useRef(null);
  const parado = useReducedMotion();

  useEffect(() => {
    let vivo = true;
    carregarFontes().then(() => {
      if (!vivo || !ref.current) return;
      desenharTicket(ref.current, ticket);
      if (carimbado) desenharCarimbo(ref.current);
    });
    return () => {
      vivo = false;
    };
  }, [ticket, carimbado]);

  return (
    <div aria-hidden="true" className="ticket-plano">
      <div className="ticket-plano-impressora" />
      <div className="ticket-plano-saida">
        <motion.canvas
          key={ticket.numero}
          ref={ref}
          width={LARGURA}
          height={ALTURA}
          initial={parado ? false : { y: '-100%' }}
          animate={{ y: 0 }}
          transition={{ duration: 1.8, ease: 'linear' }}
        />
      </div>
    </div>
  );
}
