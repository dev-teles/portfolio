export const links = {
  linkedin: 'https://www.linkedin.com/in/lucas-teles-rj/',
  github: 'https://github.com/dev-teles',
};

const repo = (nome) => `${links.github}/${nome}`;

export const projetos = [
  {
    id: 'estoque-ti',
    nome: 'Estoque de TI',
    resumo: 'Controle de itens, retiradas e equipamentos da equipe de TI do Grupo RioMais.',
    problema:
      'A equipe de TI precisa saber o que tem em estoque, quem retirou cada item e onde está cada notebook e impressora.',
    solucao:
      'Um sistema web com reservas para retirada, equipamentos por patrimônio, auditoria por contagem cega e fechamento mensal em planilha. A API tem testes automáticos que rodam a cada envio ao GitHub.',
    tecnologias: ['React', 'TypeScript', 'Tailwind CSS', 'Laravel', 'PHP', 'MySQL'],
    imagem: { src: '/assets/projetos/estoque-ti.webp', largura: 1600, altura: 894 },
    codigo: [
      { rotulo: 'Código da interface', url: repo('sistema-estoque-ti-web') },
      { rotulo: 'Código da API', url: repo('sistema-estoque-ti-api') },
    ],
  },
  {
    id: 'totem',
    nome: 'Totem de Suporte',
    resumo: 'O funcionário abre o chamado na tela e sai com o ticket impresso.',
    problema: 'Os pedidos de suporte precisavam de um ponto de autoatendimento, com registro e comprovante.',
    solucao:
      'Um totem que registra nome, setor e problema, salva o chamado no banco e imprime o ticket na hora em uma impressora térmica. É dele que veio o ticket desta página.',
    tecnologias: ['Java', 'Spring Boot', 'JavaFX', 'MySQL'],
    imagem: { src: '/assets/projetos/totem.webp', largura: 1360, altura: 768 },
    codigo: [{ rotulo: 'Ver código', url: repo('totem-autoatendimento') }],
  },
  {
    id: 'materiais',
    nome: 'Gestão de Materiais',
    resumo: 'Check-list diário que aponta faltas e sobras no estoque.',
    problema: 'Uma equipe de lazer conferia os materiais com papel e prancheta.',
    solucao:
      'Um programa para computador que compara o estoque esperado com o contado, mostra as diferenças e gera relatórios e gráficos na área de trabalho.',
    tecnologias: ['Python', 'SQLite', 'Matplotlib'],
    imagem: { src: '/assets/projetos/materiais.webp', largura: 784, altura: 624 },
    codigo: [{ rotulo: 'Ver código', url: repo('sistema-gerenciamento-de-materiais') }],
  },
  {
    id: 'gemini-simulator',
    nome: 'Gemini Simulator',
    resumo: 'Chat com inteligência artificial ligado à API do Google Gemini.',
    problema: 'Para conversar com uma IA pelo navegador, a chave de acesso não pode ficar exposta na página.',
    solucao:
      'Uma interface de chat em React envia cada pergunta a um servidor em Node.js. É ele que guarda a chave, consulta o Gemini e devolve a resposta.',
    tecnologias: ['React', 'JavaScript', 'Node.js', 'Express'],
    imagem: null,
    codigo: [{ rotulo: 'Ver código', url: repo('gemini-simulator') }],
  },
  {
    id: 'login-jwt',
    nome: 'Login com JWT',
    resumo: 'Cadastro, login e rotas privadas, do banco à tela.',
    problema: 'Todo sistema com usuários precisa guardar senhas com segurança e bloquear quem não entrou.',
    solucao:
      'Uma API que salva a senha criptografada com bcrypt, entrega um token no login e só libera as rotas privadas para quem apresenta um token válido.',
    tecnologias: ['Node.js', 'Express', 'MongoDB', 'JavaScript'],
    imagem: null,
    codigo: [{ rotulo: 'Ver código', url: repo('sistema-login-jwt') }],
  },
];

export const tecnologias = [
  { grupo: 'Interface', itens: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
  { grupo: 'Servidor', itens: ['Node.js', 'Express', 'Laravel', 'PHP', 'Java', 'Spring Boot', 'Python'] },
  { grupo: 'Dados', itens: ['MySQL', 'MongoDB', 'SQLite'] },
];

/** Projetos em que cada tecnologia aparece. */
export const usadaEm = (tecnologia) =>
  projetos.filter((p) => p.tecnologias.includes(tecnologia)).map((p) => p.nome);

/** Se duas tecnologias aparecem juntas em algum projeto. */
export const usadasJuntas = (a, b) => projetos.some((p) => p.tecnologias.includes(a) && p.tecnologias.includes(b));

export const trajetoria = [
  {
    cargo: 'Estagiário de suporte de TI',
    lugar: 'Grupo RioMais',
    inicio: 'Junho de 2026',
    texto:
      'Faço a triagem dos chamados, resolvo os mais simples e encaminho os complexos para os níveis seguintes.',
  },
  {
    cargo: 'Monitor de entretenimento',
    lugar: 'Búzios Beach Resort',
    inicio: 'Novembro de 2022',
    texto: 'Organizo a operação dos eventos, monto e opero som e iluminação e dou suporte técnico às atividades.',
  },
];
