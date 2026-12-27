import { limparChamado, quebrarLinhas } from './chamado';

export const LARGURA = 1024;
export const ALTURA = 1558; // mesma proporção do papel 3D (2,3 x 3,5)
const MARGEM = 84;
const DENTE = 32;
const MONO = '"Sometype Mono", monospace';
const TITULO = '"Archivo Variable", sans-serif';

/** As fontes precisam estar prontas antes de desenhar no canvas. */
export function carregarFontes() {
  return Promise.all([
    document.fonts.load(`600 44px ${MONO}`),
    document.fonts.load(`800 120px ${TITULO}`),
  ]).catch(() => {});
}

export const numeroDoTicket = (n) => String(n).padStart(3, '0');

function silhueta(ctx) {
  ctx.clearRect(0, 0, LARGURA, ALTURA);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(LARGURA, 0);
  ctx.lineTo(LARGURA, ALTURA - DENTE);
  for (let x = LARGURA; x > 0; x -= DENTE) {
    ctx.lineTo(x - DENTE / 2, ALTURA);
    ctx.lineTo(x - DENTE, ALTURA - DENTE);
  }
  ctx.closePath();
  ctx.fillStyle = '#fff';
  ctx.fill();
}

export function desenharVerso(canvas) {
  canvas.width = LARGURA;
  canvas.height = ALTURA;
  silhueta(canvas.getContext('2d'));
}

export function desenharTicket(canvas, { numero, texto }) {
  canvas.width = LARGURA;
  canvas.height = ALTURA;
  const ctx = canvas.getContext('2d');
  silhueta(ctx);
  ctx.fillStyle = '#000';
  ctx.textBaseline = 'alphabetic';

  const util = LARGURA - MARGEM * 2;
  const tracejado = (y) => {
    ctx.save();
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 4;
    ctx.setLineDash([18, 14]);
    ctx.beginPath();
    ctx.moveTo(MARGEM, y);
    ctx.lineTo(LARGURA - MARGEM, y);
    ctx.stroke();
    ctx.restore();
  };
  const mono = (tamanho) => {
    ctx.font = `600 ${tamanho}px ${MONO}`;
  };

  mono(46);
  ctx.fillText('Suporte de TI', MARGEM, 220);
  ctx.textAlign = 'right';
  ctx.fillText(new Date().toLocaleDateString('pt-BR'), LARGURA - MARGEM, 220);
  ctx.textAlign = 'left';

  // Altura dupla, como nas impressoras térmicas: a mesma letra, esticada na vertical.
  ctx.save();
  ctx.translate(MARGEM, 420);
  ctx.scale(0.72, 1.12);
  ctx.font = `800 172px ${TITULO}`;
  ctx.fillText(`Ticket ${numeroDoTicket(numero)}`, -6, 0);
  ctx.restore();
  tracejado(486);

  mono(40);
  ctx.fillText('Chamado', MARGEM, 570);

  // O texto diminui até caber em 6 linhas.
  let tamanho = 74;
  let linhas;
  do {
    mono(tamanho);
    linhas = quebrarLinhas(texto, util, (t) => ctx.measureText(t).width);
    if (linhas.length * tamanho * 1.24 <= 520) break;
    tamanho -= 4;
  } while (tamanho > 36);
  linhas.forEach((l, i) => ctx.fillText(l, MARGEM, 666 + i * tamanho * 1.24));

  tracejado(1210);
  mono(40);
  ctx.fillText('Para', MARGEM, 1290);
  mono(58);
  ctx.fillText('Lucas Teles', MARGEM, 1364);
  mono(40);
  ctx.fillText('Escrito no portfólio.', MARGEM, 1452);
}

/** Carimbo de "Enviado" por cima do ticket já desenhado. */
export function desenharCarimbo(canvas) {
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.translate(765, 1335);
  ctx.rotate(-0.16);
  ctx.globalAlpha = 0.88;
  ctx.strokeStyle = ctx.fillStyle = '#c4161c';
  ctx.lineWidth = 10;
  ctx.strokeRect(-172, -68, 344, 136);
  ctx.lineWidth = 3;
  ctx.strokeRect(-158, -54, 316, 108);
  ctx.font = `800 84px ${TITULO}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Enviado', 0, 5, 290);
  ctx.restore();
}

export const descreverTicket = ({ numero, texto }) =>
  `Ticket ${numeroDoTicket(numero)} impresso. Chamado: ${limparChamado(texto)}.`;
