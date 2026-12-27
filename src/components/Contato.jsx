import { links } from '../data/conteudo';

export default function Contato() {
  return (
    <footer id="contato" className="bg-marca text-white">
      <div className="faixa py-20 sm:py-28">
        <h2 className="titulo max-w-[12ch] text-[clamp(3.75rem,11vw,9rem)]">Tem um chamado para mim?</h2>
        <p className="mt-6 max-w-[44ch] text-xl sm:text-2xl">
          Fale comigo sobre vagas e projetos de desenvolvimento.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="botao botao-claro">
            Conversar no LinkedIn
          </a>
          <a href={links.github} target="_blank" rel="noreferrer" className="botao botao-vazado">
            Ver meu GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
