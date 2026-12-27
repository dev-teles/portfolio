# Redesenho do portfólio: o ticket impresso

Aprovado em 27/12/2026. Reúne o design e o plano de execução.

## Intenção

Ajudar o Lucas a conseguir uma vaga de desenvolvedor. O público são recrutadores e líderes técnicos, que precisam entender em segundos quem ele é e ver os sistemas mais fortes.

## Decisões

- **Conceito:** o totem do Lucas imprime tickets de suporte. O site abre imprimindo um, em 3D; o visitante escreve o próprio chamado e puxa o papel. Este é o único momento de destaque da página.
- **Visual:** vermelho `#c4161c` no fundo inteiro da abertura e do contato; papel branco, tinta preta; modo escuro em vinho.
- **Tipografia:** Archivo, condensada e pesada nos títulos (como o modo de altura dupla das impressoras térmicas), normal no texto. Sometype Mono só dentro do ticket.
- **Projetos:** Estoque de TI, Totem, Gestão de Materiais, Gemini Simulator e Login JWT, contados como problema e solução. Telas com dados fictícios.
- **Contato:** LinkedIn e GitHub. Sem o e-mail da empresa.

## Abordagens

1. **React Three Fiber com física própria (escolhida):** papel reage de verdade ao puxão. Custa um pacote maior, carregado só no computador.
2. CSS 3D: mais leve, mas o papel não dobra.
3. Vídeo pronto: bonito, mas sem interação.

## Restrições

- Celular, movimento reduzido e navegador sem WebGL recebem o ticket plano, sem baixar o 3D.
- O chamado só é enviado se o visitante pedir: por e-mail, pela função `api/chamado.js` com o Resend, ou copiado para o LinkedIn.
- Regra do totem real: o chamado precisa de pelo menos 10 caracteres.
- Nada é publicado sem aprovação.

## Plano

1. `src/ticket/chamado.js`: validação e quebra de linha, com testes.
2. `src/ticket/papel.js`: física do papel, com testes.
3. `src/ticket/desenhar.js`, `Ticket3D.jsx`, `TicketPlano.jsx`, `Ticket.jsx`: o ticket.
4. `src/data/conteudo.js` e seções da página.
5. Verificação: testes, lint, build, desktop, celular, teclado, tema e movimento reduzido.

## O que os testes precisam cobrir

- Palavra maior que a linha do ticket.
- Texto só com espaços, ou curto demais.
- Papel puxado para muito longe não estica nem vira `NaN`.
- Novo chamado enquanto o anterior ainda imprime.
- Aba em segundo plano por muito tempo.
