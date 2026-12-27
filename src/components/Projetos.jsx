import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useSpring } from 'motion/react';
import { projetos } from '../data/conteudo';
import Etiqueta from '../efeitos/Etiqueta';
import Revelar from '../efeitos/Revelar';
import { menosMovimento, temMouse } from '../efeitos/movimento';
import { seguirLuz } from '../efeitos/holofote';

/** Posição na página sem contar as animações em andamento. */
function topoNaPagina(elemento) {
  let y = 0;
  for (let e = elemento; e; e = e.offsetParent) y += e.offsetTop;
  return y;
}

const mola = { type: 'spring', stiffness: 260, damping: 32 };
const molaInclinar = { stiffness: 170, damping: 16 };
const limitar = (v) => Math.max(-0.5, Math.min(0.5, v));

function Projeto({ projeto, aberto, aoClicar }) {
  const { id, nome, resumo, problema, solucao, tecnologias, imagem, codigo } = projeto;
  const foto = useRef(null);
  const rotateX = useSpring(useMotionValue(0), molaInclinar);
  const rotateY = useSpring(useMotionValue(0), molaInclinar);

  // A imagem se inclina na direção do mouse, mesmo quando ele está no resto da linha.
  const inclinar = (e) => {
    if (!foto.current || menosMovimento() || !temMouse()) return;
    const r = foto.current.getBoundingClientRect();
    rotateY.set(limitar((e.clientX - r.left) / r.width - 0.5) * 16);
    rotateX.set(limitar((e.clientY - r.top) / r.height - 0.5) * -12);
  };
  const endireitar = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.li layout="position" transition={mola} onPointerMove={seguirLuz} className="luz border-t border-linha py-6 sm:py-8">
      <div className={`projeto ${aberto ? 'projeto-aberto' : ''}`} onPointerMove={inclinar} onPointerLeave={endireitar}>
        <motion.div layout="position" transition={mola} className="projeto-topo">
          <h3 className="titulo text-4xl sm:text-6xl">
            <button
              type="button"
              aria-expanded={aberto}
              aria-controls={aberto ? `detalhes-${id}` : undefined}
              onClick={aoClicar}
              className="projeto-botao cursor-pointer text-left"
            >
              {nome}
              <span aria-hidden="true" className="projeto-sinal" />
            </button>
          </h3>
          <p className="mt-2 max-w-[48ch] text-lg text-suave">{resumo}</p>
        </motion.div>

        {imagem && (
          <motion.img
            ref={foto}
            layout
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            transition={mola}
            src={imagem.src}
            width={imagem.largura}
            height={imagem.altura}
            alt={`Tela do projeto ${nome}`}
            loading="lazy"
            className="projeto-imagem"
          />
        )}

        <AnimatePresence initial={false} mode="popLayout">
          {aberto && (
            <motion.div
              key="detalhes"
              id={`detalhes-${id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.12 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className="projeto-detalhes"
            >
              <dl className="space-y-5">
                <div>
                  <dt className="font-semibold text-destaque">Problema</dt>
                  <dd className="mt-1 max-w-[60ch]">{problema}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-destaque">Solução</dt>
                  <dd className="mt-1 max-w-[60ch]">{solucao}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-destaque">Feito com</dt>
                  <dd className="mt-1">{tecnologias.join(', ')}</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                {codigo.map(({ rotulo, url }) => (
                  <a key={url} href={url} target="_blank" rel="noreferrer" className="botao">
                    {rotulo}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}

export default function Projetos() {
  const [aberto, setAberto] = useState(projetos[0].id);

  // Fechar o projeto de cima encurta a página: a rolagem compensa para o título clicado não sair do lugar.
  const alternar = (id, botao) => {
    const antes = topoNaPagina(botao);
    flushSync(() => setAberto((atual) => (atual === id ? null : id)));
    window.scrollBy({ top: topoNaPagina(botao) - antes, behavior: 'instant' });
  };

  return (
    <section id="projetos" className="faixa py-20 sm:py-28">
      <h2 className="titulo titulo-impresso text-6xl sm:text-8xl">Projetos</h2>
      <Revelar className="mt-4 mb-12 max-w-[52ch] text-lg text-suave">
        O problema, a solução e o código de cada um. As telas usam dados fictícios.
      </Revelar>
      <LayoutGroup>
        <ul className="border-b border-linha [overflow-anchor:none]">
          {projetos.map((p) => (
            <Projeto
              key={p.id}
              projeto={p}
              aberto={aberto === p.id}
              aoClicar={(e) => alternar(p.id, e.currentTarget)}
            />
          ))}
        </ul>
      </LayoutGroup>
      <Etiqueta />
    </section>
  );
}
