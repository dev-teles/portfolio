const CHAVE = 'tema';

export const temaEscuro = () => document.documentElement.classList.contains('dark');

function aplicar(escuro) {
  document.documentElement.classList.toggle('dark', escuro);
  try {
    localStorage.setItem(CHAVE, escuro ? 'escuro' : 'claro');
  } catch {
    // Sem armazenamento, o tema vale só para esta visita.
  }
}

/** Troca o tema abrindo um círculo a partir do botão, onde o navegador permite. */
export function trocarTema(botao, aoAplicar) {
  const escuro = !temaEscuro();
  const mudar = () => {
    aplicar(escuro);
    aoAplicar(escuro);
  };
  const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || parado) return mudar();

  const r = botao.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const raio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document
    .startViewTransition(mudar)
    .ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
        { duration: 520, easing: 'cubic-bezier(.3,0,.1,1)', pseudoElement: '::view-transition-new(root)' },
      ),
    )
    .catch(() => {});
}
