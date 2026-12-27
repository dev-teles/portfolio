import { useEffect, useRef } from 'react';
import { menosMovimento, temMouse } from './movimento';

const ESPACO = 28;
const RAIO_MOUSE = 130;
const VELOCIDADE = 620; // px por segundo
const VIDA = 2.4;

/**
 * Pontos de impressão ao fundo: crescem perto do mouse. Cada clique e cada mudança de `pulso` soltam uma onda.
 * Só desenha enquanto algo se mexe.
 */
export default function CampoDePontos({ pulso, origem = [0.5, 0.5] }) {
  const ref = useRef(null);
  const soltarOnda = useRef(null);
  const [ox, oy] = origem;

  useEffect(() => {
    const canvas = ref.current;
    const area = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const parado = menosMovimento();
    let largura = 0;
    let altura = 0;
    let ondas = [];
    let mouse = null;
    let forca = 0;
    let quadro = 0;

    const desenhar = (agora) => {
      quadro = 0;
      ondas = ondas.filter((o) => agora - o.inicio < VIDA * 1000);
      const alvo = mouse?.dentro ? 1 : 0;
      forca += (alvo - forca) * 0.12;
      ctx.clearRect(0, 0, largura, altura);
      ctx.fillStyle = '#fff';
      for (let y = ESPACO / 2; y < altura; y += ESPACO) {
        for (let x = ESPACO / 2; x < largura; x += ESPACO) {
          let f = 0;
          let px = x;
          let py = y;
          if (mouse && forca > 0.01) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const g = forca * Math.exp(-(dx * dx + dy * dy) / (2 * RAIO_MOUSE * RAIO_MOUSE));
            f += g;
            px += dx * g * 0.12;
            py += dy * g * 0.12;
          }
          for (const o of ondas) {
            const idade = (agora - o.inicio) / 1000;
            const d = Math.hypot(x - o.x, y - o.y) - idade * VELOCIDADE;
            f += Math.exp(-(d * d) / 3200) * (1 - idade / VIDA);
          }
          f = Math.min(1, f);
          const r = 1 + f * 2.6;
          ctx.globalAlpha = 0.15 + f * 0.17;
          ctx.fillRect(px - r, py - r, r * 2, r * 2);
        }
      }
      if (ondas.length || Math.abs(alvo - forca) > 0.01) pedir();
    };
    const pedir = () => {
      quadro ||= requestAnimationFrame(desenhar);
    };
    const medir = () => {
      const escala = Math.min(2, devicePixelRatio);
      largura = area.clientWidth;
      altura = area.clientHeight;
      canvas.width = largura * escala;
      canvas.height = altura * escala;
      ctx.scale(escala, escala);
      pedir();
    };
    const aoMover = (e) => {
      const r = area.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top, dentro: true };
      pedir();
    };
    const aoSair = () => {
      if (mouse) mouse.dentro = false;
      pedir();
    };

    soltarOnda.current = (x, y) => {
      if (parado) return;
      if (ondas.length > 4) ondas.shift();
      ondas.push({ x: x * area.clientWidth, y: y * area.clientHeight, inicio: performance.now() });
      pedir();
    };
    const aoClicar = (e) => {
      const r = area.getBoundingClientRect();
      soltarOnda.current((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    };
    area.addEventListener('pointerdown', aoClicar);
    const observador = new ResizeObserver(medir);
    observador.observe(area);
    if (!parado && temMouse()) {
      area.addEventListener('pointermove', aoMover, { passive: true });
      area.addEventListener('pointerleave', aoSair);
    }
    return () => {
      cancelAnimationFrame(quadro);
      observador.disconnect();
      area.removeEventListener('pointerdown', aoClicar);
      area.removeEventListener('pointermove', aoMover);
      area.removeEventListener('pointerleave', aoSair);
    };
  }, []);

  useEffect(() => {
    if (pulso) soltarOnda.current(ox, oy);
  }, [pulso, ox, oy]);

  return <canvas ref={ref} aria-hidden="true" className="campo-pontos" />;
}
