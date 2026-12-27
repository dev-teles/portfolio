/**
 * Física do papel: uma malha de pontos ligados por distâncias fixas (integração de Verlet).
 * A linha 0 é o topo, preso à impressora; a última linha é a ponta solta.
 */
const GRAVIDADE = -9;
const PASSO = 1 / 60;
const ITERACOES = 14;

export function criarPapel({ colunas = 9, linhas = 22, largura = 2.3, altura = 3.5, topo = 0, z = 0 } = {}) {
  const total = colunas * linhas;
  const pos = new Float32Array(total * 3);
  const ant = new Float32Array(total * 3);
  const dx = largura / (colunas - 1);
  const dy = altura / (linhas - 1);
  const papel = { colunas, linhas, largura, altura, topo, z, dx, dy, pos, ant, saida: 0, solto: false, mao: null, sobra: 0, energia: Infinity };
  reiniciar(papel);
  return papel;
}

/** Recolhe o papel todo para dentro da impressora. */
export function reiniciar(p) {
  for (let l = 0; l < p.linhas; l++) for (let c = 0; c < p.colunas; c++) prender(p, l, c);
  p.saida = 0;
  p.solto = false;
  p.mao = null;
  p.sobra = 0;
  p.energia = Infinity;
}

function prender(p, l, c) {
  const i = (l * p.colunas + c) * 3;
  p.pos[i] = p.ant[i] = c * p.dx - p.largura / 2;
  p.pos[i + 1] = p.ant[i + 1] = p.topo;
  p.pos[i + 2] = p.ant[i + 2] = p.z;
}

/** Quanto falta entre a linha e a ponta do papel. */
const ateAPonta = (p, l) => (p.linhas - 1 - l) * p.dy;

/** Primeira linha que já saiu da impressora. */
export function primeiraLivre(p) {
  if (p.solto) return 0;
  let l = 1;
  while (l < p.linhas && ateAPonta(p, l) >= p.saida) l += 1;
  return l;
}

/** Segura o ponto mais próximo. O alvo é limitado para o papel não esticar. */
export function segurar(p, x, y, z) {
  let melhor = -1;
  let menor = Infinity;
  for (let i = primeiraLivre(p) * p.colunas; i < p.linhas * p.colunas; i++) {
    const d = (p.pos[i * 3] - x) ** 2 + (p.pos[i * 3 + 1] - y) ** 2 + (p.pos[i * 3 + 2] - z) ** 2;
    if (d < menor) [menor, melhor] = [d, i];
  }
  if (melhor >= 0) p.mao = { i: melhor, x, y, z };
  p.energia = Infinity;
}

export function mover(p, x, y, z) {
  if (!p.mao) return;
  const linha = Math.floor(p.mao.i / p.colunas);
  const x0 = (p.mao.i % p.colunas) * p.dx - p.largura / 2;
  const alcance = Math.max(0.05, p.saida - ateAPonta(p, linha));
  const v = [x - x0, y - p.topo, z - p.z];
  const k = Math.min(1, alcance / (Math.hypot(...v) || 1));
  Object.assign(p.mao, { x: x0 + v[0] * k, y: p.topo + v[1] * k, z: p.z + v[2] * k });
  p.energia = Infinity;
}

export function largar(p) {
  p.mao = null;
  p.energia = Infinity;
}

/** Empurrão de ar em volta de um ponto. */
export function soprar(p, x, y, fx, fz) {
  for (let i = primeiraLivre(p) * p.colunas; i < p.linhas * p.colunas; i++) {
    const d2 = (p.pos[i * 3] - x) ** 2 + (p.pos[i * 3 + 1] - y) ** 2;
    const f = Math.exp(-d2 / 0.8);
    p.ant[i * 3] -= fx * f;
    p.ant[i * 3 + 2] -= fz * f;
  }
  p.energia = Infinity;
}

function ligar(p, a, b, alvo, forca, livre) {
  const { pos, mao } = p;
  const fixoA = a < livre || mao?.i === a;
  const fixoB = b < livre || mao?.i === b;
  if (fixoA && fixoB) return;
  const i = a * 3;
  const j = b * 3;
  const x = pos[j] - pos[i];
  const y = pos[j + 1] - pos[i + 1];
  const z = pos[j + 2] - pos[i + 2];
  const d = Math.sqrt(x * x + y * y + z * z) || 1e-6;
  const k = (forca * (d - alvo)) / d / (fixoA || fixoB ? 1 : 2);
  if (!fixoA) {
    pos[i] += x * k;
    pos[i + 1] += y * k;
    pos[i + 2] += z * k;
  }
  if (!fixoB) {
    pos[j] -= x * k;
    pos[j + 1] -= y * k;
    pos[j + 2] -= z * k;
  }
}

function umPasso(p) {
  const { pos, ant, colunas, linhas, dx, dy } = p;
  const l0 = primeiraLivre(p);
  const livre = l0 * colunas;
  for (let l = 0; l < l0; l++) for (let c = 0; c < colunas; c++) prender(p, l, c);

  let energia = 0;
  for (let i = livre; i < linhas * colunas; i++) {
    // Papel térmico enrola: a ponta é levemente puxada para a frente.
    const ponta = Math.floor(i / colunas) / (linhas - 1);
    for (let e = 0; e < 3; e++) {
      const k = i * 3 + e;
      const v = (pos[k] - ant[k]) * 0.975;
      energia = Math.max(energia, Math.abs(v));
      ant[k] = pos[k];
      const acel = e === 1 ? GRAVIDADE : e === 2 && !p.solto ? 1.6 * ponta * ponta : 0;
      pos[k] += v + acel * PASSO * PASSO;
    }
  }
  if (p.mao) pos.set([p.mao.x, p.mao.y, p.mao.z], p.mao.i * 3);

  // Entre a linha presa e a primeira livre só existe o pedaço que já saiu.
  const vao = (l) => (!p.solto && l === l0 - 1 ? Math.min(dy, p.saida - ateAPonta(p, l0)) : dy);
  const inicio = Math.max(0, l0 - 1);
  for (let n = 0; n < ITERACOES; n++) {
    for (let l = inicio; l < linhas; l++) {
      for (let c = 0; c < colunas; c++) {
        const i = l * colunas + c;
        if (c + 1 < colunas) ligar(p, i, i + 1, dx, 1, livre);
        if (c + 2 < colunas) ligar(p, i, i + 2, dx * 2, 0.9, livre);
        if (l + 1 < linhas) {
          const v = vao(l);
          ligar(p, i, i + colunas, v, 1, livre);
          const diagonal = Math.hypot(dx, v);
          if (c + 1 < colunas) ligar(p, i, i + colunas + 1, diagonal, 0.7, livre);
          if (c > 0) ligar(p, i, i + colunas - 1, diagonal, 0.7, livre);
          if (l + 2 < linhas) ligar(p, i, i + 2 * colunas, v + dy, 0.25, livre);
        }
      }
      ligar(p, l * colunas, l * colunas + colunas - 1, p.largura, 0.9, livre);
    }
  }
  return energia;
}

/**
 * Avança a física. Devolve a maior velocidade, para saber quando o papel parou.
 * Em telas acima de 60 Hz há quadros sem nenhum passo: neles vale a última medida, e não zero.
 */
export function avancar(p, delta) {
  p.sobra = Math.min(p.sobra + delta, PASSO * 4); // aba parada não acumula tempo
  while (p.sobra >= PASSO) {
    p.energia = umPasso(p);
    p.sobra -= PASSO;
  }
  return p.energia;
}
