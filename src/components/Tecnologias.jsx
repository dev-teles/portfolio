import { useState } from 'react';
import { tecnologias, usadaEm, usadasJuntas } from '../data/conteudo';
import { seguirLuz } from '../efeitos/holofote';
import Revelar from '../efeitos/Revelar';

export default function Tecnologias() {
  const [foco, setFoco] = useState(null); // tecnologia sob o mouse

  return (
    <section id="tecnologias" className="bg-painel">
      <div className="faixa py-20 sm:py-28">
        <h2 className="titulo titulo-impresso text-6xl sm:text-8xl">Tecnologias</h2>
        <Revelar className="mt-4 max-w-[52ch] text-lg text-suave">
          O que uso e em qual projeto você encontra.
          <span className="hidden [@media(hover:hover)]:inline"> Aponte uma para ver quais uso junto com ela.</span>
        </Revelar>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tecnologias.map(({ grupo, itens }) => (
            <div key={grupo} onPointerMove={seguirLuz} className="cartao-luz">
              <h3 className="text-xl font-semibold text-destaque">{grupo}</h3>
              <ul className="tecnologias mt-4 space-y-4">
                {itens.map((item) => (
                  <li
                    key={item}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setFoco(item)}
                    onPointerLeave={() => setFoco(null)}
                    className={foco && !usadasJuntas(foco, item) ? 'apagada' : foco && foco !== item ? 'ligada' : ''}
                  >
                    <span className="tecnologia-nome block text-2xl font-semibold">{item}</span>
                    <span className="text-suave">{usadaEm(item).join(', ')}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
