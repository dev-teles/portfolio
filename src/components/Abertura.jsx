import { useState } from 'react';
import Ticket from '../ticket/Ticket';
import { MAXIMO, limparChamado, validarChamado } from '../ticket/chamado';
import { descreverTicket } from '../ticket/desenhar';
import CampoDePontos from '../efeitos/CampoDePontos';
import Envio from './Envio';

const INICIAL = { numero: 1, texto: 'Preciso de um desenvolvedor full-stack para o time' };

export default function Abertura() {
  const [ticket, setTicket] = useState(INICIAL);
  const [texto, setTexto] = useState('');
  const [erro, setErro] = useState(null);
  const [enviado, setEnviado] = useState(null); // número do ticket que já foi enviado

  const imprimir = (e) => {
    e.preventDefault();
    const problema = validarChamado(texto);
    setErro(problema);
    if (problema) return;
    setTicket((t) => ({ numero: t.numero + 1, texto: limparChamado(texto) }));
    setTexto('');
  };

  return (
    <section id="inicio" className="abertura bg-marca text-white">
      <CampoDePontos pulso={ticket.numero} origem={[0.72, 0.3]} />
      <div className="faixa abertura-grade">
        <div className="abertura-texto">
          <h1 className="titulo text-[clamp(4.5rem,13vw,11.5rem)]">
            <span className="nome-linha">Lucas</span> <span className="nome-linha">Teles</span>
          </h1>
          <p className="mt-6 max-w-[34ch] text-xl leading-snug sm:text-2xl">
            Desenvolvedor full-stack em Cabo Frio, RJ. Trabalho no suporte de TI e crio sistemas para os problemas que
            chegam até mim.
          </p>
        </div>

        <div className="abertura-ticket">
          <Ticket ticket={ticket} carimbado={enviado === ticket.numero} />
        </div>

        <div className="abertura-form">
          <form onSubmit={imprimir} noValidate>
            <label htmlFor="chamado" className="block font-semibold">
              Abra um chamado e veja o ticket sair
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                id="chamado"
                value={texto}
                onChange={(e) => {
                  setTexto(e.target.value);
                  if (erro) setErro(null);
                }}
                maxLength={MAXIMO}
                autoComplete="off"
                placeholder="Meu sistema precisa de…"
                aria-invalid={Boolean(erro)}
                aria-describedby="chamado-ajuda"
                className="min-h-12 w-full min-w-0 rounded-sm bg-white px-4 text-black placeholder:text-neutral-500"
              />
              <button className="min-h-12 shrink-0 cursor-pointer rounded-sm bg-black px-6 font-semibold text-white hover:bg-neutral-800">
                Imprimir
              </button>
            </div>
            <p id="chamado-ajuda" role={erro ? 'alert' : undefined} className={`mt-2 text-sm ${erro ? 'font-semibold' : ''}`}>
              {erro ?? 'O ticket fica só na sua tela. Depois de imprimir, você escolhe se quer me enviar.'}
            </p>
            <p role="status" className="sr-only">
              {descreverTicket(ticket)}
            </p>
          </form>
          {ticket !== INICIAL && <Envio key={ticket.numero} texto={ticket.texto} aoEnviar={() => setEnviado(ticket.numero)} />}
        </div>
      </div>
    </section>
  );
}
