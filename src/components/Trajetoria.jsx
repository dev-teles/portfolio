import { trajetoria } from '../data/conteudo';
import Revelar from '../efeitos/Revelar';

export default function Trajetoria() {
  return (
    <section id="trajetoria" className="faixa py-20 sm:py-28">
      <h2 className="titulo titulo-impresso text-6xl sm:text-8xl">Trajetória</h2>
      <div className="mt-12 grid items-start gap-12 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-20">
        <img
          src="/assets/perfil-lucas.jpg"
          width="460"
          height="460"
          loading="lazy"
          alt="Lucas Teles, de camisa preta"
          className="foto-impressa w-full max-w-80 rounded-sm"
        />
        <div>
          <Revelar palavras className="max-w-[56ch] text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
            Estudo Engenharia de Software e trabalho no suporte de TI. Tenho prática com infraestrutura, redes e solução
            de problemas, e uso essa base para criar sistemas.
          </Revelar>
          <ol className="linha-tempo mt-12 space-y-10">
            {trajetoria.map(({ cargo, lugar, inicio, texto }) => (
              <li key={cargo} className="linha-ponto">
                <h3 className="text-2xl font-semibold">{cargo}</h3>
                <p className="mt-1 text-destaque">
                  {lugar}, desde {inicio.toLowerCase()}
                </p>
                <p className="mt-3 max-w-[60ch]">{texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
