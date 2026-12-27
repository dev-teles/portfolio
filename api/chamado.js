import { limparChamado, validarChamado, validarEmail } from '../src/ticket/chamado.js';

const REMETENTE_DE_TESTE = 'Portfólio <onboarding@resend.dev>';
const TAMANHO_MAXIMO = 4000;

const responder = (status, erro) => Response.json(erro ? { erro } : { ok: true }, { status });

/** Só aceita envios feitos pela própria página. */
function mesmaOrigem(request) {
  try {
    const servidor = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
    return new URL(request.headers.get('origin')).host === servidor;
  } catch {
    return false;
  }
}

/** Recebe um chamado do site e envia por e-mail com o Resend. A chave fica só no servidor. */
export async function POST(request) {
  if (!mesmaOrigem(request)) return responder(403, 'Envio não permitido.');

  let dados;
  try {
    const corpo = await request.text();
    if (corpo.length > TAMANHO_MAXIMO) return responder(413, 'Chamado grande demais.');
    dados = JSON.parse(corpo);
  } catch {
    return responder(400, 'Chamado inválido.');
  }

  const { texto, email, site } = dados ?? {};
  // Campo escondido na página: só robôs preenchem. Eles recebem "ok" e nada é enviado.
  if (site) return responder(200);
  if (typeof texto !== 'string' || typeof email !== 'string') return responder(400, 'Chamado inválido.');
  const problema = validarChamado(texto) ?? validarEmail(email);
  if (problema) return responder(400, problema);

  const { RESEND_API_KEY, CHAMADO_PARA, CHAMADO_DE } = process.env;
  if (!RESEND_API_KEY || !CHAMADO_PARA) {
    console.error('Faltam RESEND_API_KEY ou CHAMADO_PARA nas variáveis de ambiente.');
    return responder(503, 'O envio está fora do ar.');
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CHAMADO_DE || REMETENTE_DE_TESTE,
        to: [CHAMADO_PARA],
        reply_to: email.trim(),
        subject: 'Novo chamado do portfólio',
        text: `${limparChamado(texto)}\n\nDe: ${email.trim()}\nPara falar com a pessoa, responda a este e-mail.`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) return responder(200);
    console.error('O Resend recusou o envio:', r.status, (await r.text()).slice(0, 300));
  } catch (e) {
    console.error('Falha ao falar com o Resend:', e.name);
  }
  return responder(502, 'Não foi possível enviar agora.');
}
