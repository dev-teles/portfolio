import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { projetos, tecnologias, usadaEm } from './conteudo';

describe('conteúdo', () => {
  it('toda imagem de projeto existe', () => {
    for (const p of projetos) if (p.imagem) expect(existsSync(`public${p.imagem.src}`), p.nome).toBe(true);
  });
  it('toda tecnologia listada aparece em algum projeto', () => {
    for (const t of tecnologias.flatMap((g) => g.itens)) expect(usadaEm(t), t).not.toHaveLength(0);
  });
});
