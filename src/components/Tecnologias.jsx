import { tecnologias, usadaEm } from '../data/conteudo';

export default function Tecnologias() {
  return (
    <section id="tecnologias" className="bg-painel">
      <div className="faixa py-20 sm:py-28">
        <h2 className="titulo encorpar text-6xl sm:text-8xl">Tecnologias</h2>
        <p className="mt-4 max-w-[52ch] text-lg text-suave">O que uso e em qual projeto você encontra.</p>
        <div className="mt-12 grid gap-12 md:grid-cols-3">
          {tecnologias.map(({ grupo, itens }) => (
            <div key={grupo}>
              <h3 className="text-xl font-semibold text-destaque">{grupo}</h3>
              <ul className="tecnologias mt-4 space-y-4">
                {itens.map((item) => (
                  <li key={item}>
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
