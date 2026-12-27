import { links } from '../data/conteudo';
import FundoVivo from '../efeitos/FundoVivo';
import Magnetico from '../efeitos/Magnetico';

export default function Contato() {
  return (
    <footer id="contato" className="relative overflow-clip bg-marca text-white">
      <div aria-hidden="true" className="picote" />
      <FundoVivo cor="rgba(0, 0, 0, 0.26)" />
      <div className="faixa relative py-20 sm:py-28">
        <h2 className="titulo titulo-impresso max-w-[12ch] text-[clamp(3.75rem,11vw,9rem)]">Tem um chamado para mim?</h2>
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
