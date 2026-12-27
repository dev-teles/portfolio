import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '../../api/chamado';

const VALIDO = { texto: 'Preciso de um  sistema de agendamento', email: 'ana@exemplo.com' };
const pedir = (corpo, origin = 'https://site.test') =>
  POST(
    new Request('https://site.test/api/chamado', {
      method: 'POST',
      headers: { host: 'site.test', ...(origin && { origin }) },
      body: typeof corpo === 'string' ? corpo : JSON.stringify(corpo),
    }),
  );

let resend;
beforeEach(() => {
  resend = vi.fn(async () => Response.json({ id: '1' }));
  vi.stubGlobal('fetch', resend);
  vi.stubEnv('RESEND_API_KEY', 'chave-de-teste');
  vi.stubEnv('CHAMADO_PARA', 'lucas@exemplo.com');
  vi.stubEnv('CHAMADO_DE', '');
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('POST /api/chamado', () => {
  it('envia o chamado com resposta para o visitante', async () => {
    const r = await pedir(VALIDO);
    expect(r.status).toBe(200);
    const [url, opcoes] = resend.mock.calls[0];
    expect(url).toBe('https://api.resend.com/emails');
    expect(opcoes.headers.Authorization).toBe('Bearer chave-de-teste');
    const email = JSON.parse(opcoes.body);
    expect(email.to).toEqual(['lucas@exemplo.com']);
    expect(email.reply_to).toBe('ana@exemplo.com');
    expect(email.text).toContain('Preciso de um sistema de agendamento');
  });

  it.each([
    ['texto curto', { ...VALIDO, texto: 'oi' }],
    ['e-mail inválido', { ...VALIDO, email: 'ana' }],
    ['e-mail com quebra de linha', { ...VALIDO, email: 'ana@exemplo.com\nbcc: x@y.com' }],
    ['tipos errados', { texto: ['a'], email: {} }],
    ['nulo', 'null'],
    ['não é JSON', 'oi'],
  ])('recusa: %s', async (_, corpo) => {
    expect((await pedir(corpo)).status).toBe(400);
    expect(resend).not.toHaveBeenCalled();
  });

  it('recusa corpo gigante', async () => {
    expect((await pedir({ ...VALIDO, texto: 'a'.repeat(5000) })).status).toBe(413);
  });

  it.each([['de outro site', 'https://outro.test'], ['sem origem', null], ['origem nula', 'null']])(
    'recusa envio %s',
    async (_, origin) => {
      expect((await pedir(VALIDO, origin)).status).toBe(403);
      expect(resend).not.toHaveBeenCalled();
    },
  );

  it('ignora robôs sem enviar', async () => {
    expect((await pedir({ ...VALIDO, site: 'http://spam' })).status).toBe(200);
    expect(resend).not.toHaveBeenCalled();
  });

  it('avisa quando falta configuração', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    expect((await pedir(VALIDO)).status).toBe(503);
  });

  it('não repassa o erro do Resend nem a chave ao visitante', async () => {
    resend.mockResolvedValueOnce(Response.json({ message: 'segredo' }, { status: 403 }));
    const recusado = await pedir(VALIDO);
    expect(recusado.status).toBe(502);
    expect(await recusado.text()).not.toMatch(/segredo|chave-de-teste/);
    resend.mockRejectedValueOnce(new Error('rede'));
    expect((await pedir(VALIDO)).status).toBe(502);
  });
});
