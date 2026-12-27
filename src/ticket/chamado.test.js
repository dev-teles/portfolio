import { describe, expect, it } from 'vitest';
import { MAXIMO, quebrarLinhas, validarChamado } from './chamado';

const medir = (t) => t.length;

describe('validarChamado', () => {
  it('recusa texto curto ou só com espaços', () => {
    expect(validarChamado('oi')).toMatch(/10 caracteres/);
    expect(validarChamado(' '.repeat(40))).toMatch(/10 caracteres/);
  });
  it('recusa texto longo demais', () => {
    expect(validarChamado('a'.repeat(MAXIMO + 1))).toMatch(/120/);
  });
  it('aceita um chamado normal', () => {
    expect(validarChamado('Preciso de um site novo')).toBeNull();
  });
});

describe('quebrarLinhas', () => {
  it('respeita a largura sem perder palavras', () => {
    const linhas = quebrarLinhas('Preciso de um desenvolvedor full-stack', 14, medir);
    expect(linhas.every((l) => l.length <= 14)).toBe(true);
    expect(linhas.join(' ')).toBe('Preciso de um desenvolvedor full-stack');
  });
  it('corta palavras maiores que a linha', () => {
    const linhas = quebrarLinhas('oi ' + 'x'.repeat(25), 10, medir);
    expect(linhas).toEqual(['oi', 'x'.repeat(10), 'x'.repeat(10), 'x'.repeat(5)]);
  });
});
