import { useState } from 'react';
import { links } from '../data/conteudo';
import { confete } from '../efeitos/confete';
import { validarEmail } from '../ticket/chamado';

/** Envia o ticket impresso por e-mail, ou copia o texto para o LinkedIn. */
export default function Envio({ texto, aoEnviar }) {
  const [email, setEmail] = useState('');
  const [fase, setFase] = useState('pronto'); // pronto, enviando ou enviado
  const [erro, setErro] = useState(null);
  const [copia, setCopia] = useState(null); // null, 'ok' ou 'falhou'

  const enviar = async (e) => {
    e.preventDefault();
    if (fase === 'enviando') return;
    const problema = validarEmail(email);
    setErro(problema);
    if (problema) return;
    const formulario = e.currentTarget;
    const site = new FormData(formulario).get('site');
    setFase('enviando');
    try {
      const r = await fetch('/api/chamado', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto, email, site }),
      });
      if (!r.ok) throw new Error(String(r.status));
      confete(formulario);
      setFase('enviado');
      aoEnviar();
    } catch {
      setFase('pronto');
      setErro('Não foi possível enviar agora. Tente de novo ou use o LinkedIn.');
    }
  };

  // O link abre o LinkedIn sozinho; aqui só copiamos o texto para o visitante colar lá.
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopia('ok');
    } catch {
      setCopia('falhou');
    }
  };

  if (fase === 'enviado') {
    return (
      <p role="status" className="mt-5 font-semibold">
        Chamado enviado. Minha resposta vai para {email.trim()}.
      </p>
    );
  }

  return (
    <form onSubmit={enviar} noValidate className="mt-5">
      <label htmlFor="email" className="block font-semibold">
        Quer me enviar? Diga para qual e-mail eu respondo
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (erro) setErro(null);
          }}
          maxLength={254}
          autoComplete="email"
          placeholder="voce@exemplo.com"
          aria-invalid={Boolean(erro)}
          aria-describedby="email-ajuda"
          className="min-h-12 w-full min-w-0 rounded-sm bg-white px-4 text-black placeholder:text-neutral-500"
        />
        <button
          aria-disabled={fase === 'enviando'}
          className="min-h-12 shrink-0 cursor-pointer rounded-sm bg-black px-6 font-semibold text-white hover:bg-neutral-800 aria-disabled:cursor-wait aria-disabled:opacity-70"
        >
          {fase === 'enviando' ? 'Enviando…' : 'Enviar chamado'}
        </button>
      </div>
      {/* Armadilha para robôs: escondida de pessoas e leitores de tela. */}
      <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p id="email-ajuda" role={erro ? 'alert' : undefined} className={`mt-2 text-sm ${erro ? 'font-semibold' : ''}`}>
        {erro ?? 'Recebo o chamado e o seu e-mail, usado só para responder.'}
      </p>
      <p className="mt-2 text-sm">
        <a href={links.linkedin} target="_blank" rel="noreferrer" onClick={copiar} className="inline-block py-2 font-semibold underline underline-offset-4">
          Prefiro copiar e abrir o LinkedIn
        </a>
      </p>
      <p role="status" className="text-sm">
        {copia === 'ok' && 'Chamado copiado. Cole em uma mensagem para mim.'}
        {copia === 'falhou' && `Não foi possível copiar. Seu chamado: ${texto}`}
      </p>
    </form>
  );
}
