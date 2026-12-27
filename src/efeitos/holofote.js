import { menosMovimento, temMouse } from './movimento';

/** Guarda a posição do mouse em --mx e --my; o CSS usa para acender uma luz no elemento. */
export function seguirLuz(e) {
  if (menosMovimento() || !temMouse()) return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}
