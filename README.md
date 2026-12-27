# Portfólio de Lucas Teles

Site pessoal com meus projetos, tecnologias e trajetória. A página abre imprimindo um ticket de suporte em 3D, inspirado no [totem de autoatendimento](https://github.com/dev-teles/totem-autoatendimento) que criei: dá para escrever um chamado, ver o ticket sair e puxar o papel.

No ar em https://portfolio-ten-ruby-2qon53x10s.vercel.app/

## Como rodar

```bash
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm test` | Testa a física do papel, as regras do ticket e o conteúdo |
| `npm run lint` | Verifica o código |
| `npm run build` | Gera a versão final em `dist` |

## Onde mudar cada coisa

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/conteudo.js` | Projetos, tecnologias, trajetória e links |
| `src/ticket/` | Ticket: física, desenho, versão 3D e versão plana |
| `api/chamado.js` | Envio do chamado por e-mail |
| `src/efeitos/` | Efeitos visuais e rolagem |
| `src/components/` | Seções da página |
| `src/index.css` | Cores, tipografia e layout |

## Feito com

React, Tailwind CSS, Motion, GSAP, Lenis, Paper Shaders, React Three Fiber e Vite.

O 3D só é baixado em computadores. Celulares, navegadores sem WebGL e quem prefere menos movimento recebem o ticket plano. O chamado só sai do navegador se o visitante clicar em enviar.

## Envio dos chamados

`api/chamado.js` roda na Vercel e envia o chamado por e-mail com o [Resend](https://resend.com). Copie `.env.example` para `.env.local` e preencha para testar com `npm run dev`. Na Vercel, cadastre as mesmas variáveis em Settings > Environment Variables e publique de novo.
