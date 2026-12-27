import { describe, expect, it } from 'vitest';
import { avancar, criarPapel, largar, mover, primeiraLivre, segurar, soprar } from './papel';

const rodar = (p, quadros) => {
  let e = 0;
  for (let i = 0; i < quadros; i++) e = avancar(p, 1 / 60);
  return e;
};
const ponta = (p) => p.pos[((p.linhas - 1) * p.colunas + 4) * 3 + 1];
const imprimir = (p, ate) => {
  for (let i = 1; i <= 120; i++) {
    p.saida = (ate * i) / 120;
    avancar(p, 1 / 60);
  }
};
const impresso = () => {
  const p = criarPapel();
  imprimir(p, p.altura);
  rodar(p, 240);
  return p;
};

describe('papel', () => {
  it('começa dentro da impressora e sai conforme imprime', () => {
    const p = criarPapel();
    rodar(p, 30);
    expect(ponta(p)).toBeCloseTo(0);
    imprimir(p, p.altura / 2);
    rodar(p, 60);
    expect(ponta(p)).toBeLessThan(-p.altura * 0.4);
    expect(ponta(p)).toBeGreaterThan(-p.altura * 0.6);
  });

  it('fica pendurado pelo topo, sem esticar, e para', () => {
    const p = impresso();
    expect(primeiraLivre(p)).toBe(1);
    expect(p.pos[1]).toBe(0);
    expect(ponta(p)).toBeGreaterThan(-p.altura * 1.05);
    expect(ponta(p)).toBeLessThan(-p.altura * 0.85);
    expect(rodar(p, 600)).toBeLessThan(0.002);
  });

  it('puxado para muito longe não estica nem quebra', () => {
    const p = impresso();
    segurar(p, 0, -3, 0);
    mover(p, 500, 500, 500);
    rodar(p, 120);
    expect(p.pos.every(Number.isFinite)).toBe(true);
    expect(Math.max(...p.pos.map(Math.abs))).toBeLessThan(p.altura * 1.5);
    largar(p);
    rodar(p, 600);
    expect(ponta(p)).toBeLessThan(-p.altura * 0.85);
  });

  it('cai inteiro quando é solto', () => {
    const p = impresso();
    p.solto = true;
    rodar(p, 60);
    expect(p.pos[1]).toBeLessThan(-2);
  });

  it('não dispara depois de muito tempo em segundo plano', () => {
    const p = impresso();
    const antes = ponta(p);
    avancar(p, 3600);
    expect(Math.abs(ponta(p) - antes)).toBeLessThan(0.1);
  });

  it('volta a cair depois de solto em tela de 144 Hz, parando só no repouso', () => {
    const p = impresso();
    const ateParar = () => {
      let quadros = 0;
      while (avancar(p, 1 / 144) > 0.0004 && quadros < 5000) quadros += 1;
      return quadros;
    };
    segurar(p, 0, -3, 0);
    mover(p, -1.5, -1, 0.5);
    ateParar();
    const erguido = ponta(p);
    largar(p);
    expect(ateParar()).toBeLessThan(5000);
    expect(ponta(p)).toBeLessThan(erguido - 0.5);
    expect(ponta(p)).toBeLessThan(-p.altura * 0.85);
  });

  it('balança com o sopro', () => {
    const p = impresso();
    const z = p.pos[p.pos.length - 1];
    soprar(p, 0, -3, 0, -0.05);
    rodar(p, 5);
    expect(Math.abs(p.pos[p.pos.length - 1] - z)).toBeGreaterThan(0.02);
  });
});
