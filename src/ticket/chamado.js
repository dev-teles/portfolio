export const MINIMO = 10; // mesma regra do totem real
export const MAXIMO = 120;

/** Junta espaços repetidos e corta as pontas. */
export function limparChamado(texto) {
  return texto.replace(/\s+/g, ' ').trim();
}

/** Mensagem de erro, ou null quando o chamado pode ser impresso. */
export function validarChamado(texto) {
  const tamanho = limparChamado(texto).length;
  if (tamanho < MINIMO) return `Descreva o chamado com pelo menos ${MINIMO} caracteres.`;
  if (tamanho > MAXIMO) return `Resuma o chamado em até ${MAXIMO} caracteres.`;
  return null;
}

/** Mensagem de erro, ou null quando o e-mail parece válido. */
export function validarEmail(email) {
  const limpo = email.trim();
  if (limpo.length <= 254 && /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;".]{2,}$/.test(limpo)) return null;
  return 'Digite um e-mail válido, como voce@exemplo.com.';
}

/** Quebra o texto em linhas que cabem na largura. `medir` devolve a largura de um trecho. */
export function quebrarLinhas(texto, largura, medir) {
  const linhas = [];
  let atual = '';
  for (let palavra of limparChamado(texto).split(' ')) {
    const junto = atual ? `${atual} ${palavra}` : palavra;
    if (medir(junto) <= largura) {
      atual = junto;
      continue;
    }
    if (atual) linhas.push(atual);
    // Palavra maior que a linha: corta em pedaços.
    while (medir(palavra) > largura && palavra.length > 1) {
      let fim = palavra.length - 1;
      while (fim > 1 && medir(palavra.slice(0, fim)) > largura) fim -= 1;
      linhas.push(palavra.slice(0, fim));
      palavra = palavra.slice(fim);
    }
    atual = palavra;
  }
  if (atual) linhas.push(atual);
  return linhas;
}
