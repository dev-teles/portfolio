import { menosMovimento } from './movimento';

const CORES = ['#fff', '#fff', '#f0f0f0', '#000', '#ff9a94'];

/** Papel picado saindo de um elemento. O canvas some sozinho no fim. */
export function confete(elemento) {
  if (menosMovimento()) return;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:40;pointer-events:none';
  const escala = Math.min(2, devicePixelRatio);
  canvas.width = innerWidth * escala;
  canvas.height = innerHeight * escala;
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');

  const r = elemento.getBoundingClientRect();
  const papeis = Array.from({ length: 130 }, () => ({
    x: r.left + Math.random() * r.width,
    y: r.top + r.height / 2,
    vx: (Math.random() - 0.5) * 760,
    vy: -420 - Math.random() * 620,
    lado: 5 + Math.random() * 8,
    giro: Math.random() * 6,
    vGiro: (Math.random() - 0.5) * 12,
    cor: CORES[Math.floor(Math.random() * CORES.length)],
  }));

  const inicio = performance.now();
  let antes = inicio;
  const desenhar = (agora) => {
    const dt = Math.min(0.04, (agora - antes) / 1000);
    const idade = (agora - inicio) / 1000;
    antes = agora;
    if (idade > 3.2) return canvas.remove();
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalAlpha = Math.min(1, (3.2 - idade) * 2);
    for (const p of papeis) {
      p.vx *= 1 - 1.4 * dt;
      p.vy = Math.min(260, p.vy + 1100 * dt); // papel cai devagar
      p.x += p.vx * dt + Math.sin(p.giro) * 0.8;
      p.y += p.vy * dt;
      p.giro += p.vGiro * dt;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.giro);
      ctx.scale(1, Math.cos(p.giro * 1.7)); // vira no ar
      ctx.fillStyle = p.cor;
      ctx.fillRect(-p.lado / 2, -p.lado, p.lado, p.lado * 2);
      ctx.restore();
    }
    requestAnimationFrame(desenhar);
  };
  requestAnimationFrame(desenhar);
}
