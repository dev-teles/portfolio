export const menosMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const temMouse = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let webgl;
export function temWebGL() {
  webgl ??= Boolean(document.createElement('canvas').getContext('webgl2'));
  return webgl;
}
