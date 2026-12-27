import { links } from '../data/conteudo';
import CampoDePontos from '../efeitos/CampoDePontos';
import Magnetico from '../efeitos/Magnetico';

export default function Contato() {
  return (
    <footer id="contato" className="relative overflow-clip bg-marca text-white">
      <CampoDePontos />
      <div className="faixa relative py-20 sm:py-28">
        <h2 className="titulo encorpar max-w-[12ch] text-[clamp(3.75rem,11vw,9rem)]">Tem um chamado para mim?</h2>
        <p className="mt-6 max-w-[44ch] text-xl sm:text-2xl">
          Fale comigo sobre vagas e projetos de desenvolvimento.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Magnetico>
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="botao botao-claro">
              Conversar no LinkedIn
            </a>
          </Magnetico>
          <Magnetico>
            <a href={links.github} target="_blank" rel="noreferrer" className="botao botao-vazado">
              Ver meu GitHub
            </a>
          </Magnetico>
        </div>
      </div>
    </footer>
  );
}
