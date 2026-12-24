export const PROFILE = {
  name: 'Jadson Cerqueira',
  initials: 'JC',
  role: 'Desenvolvedor Full Stack',
  specialty: 'Desenvolvimento com IA',
  education: 'Estudante de Engenharia de Software',
  kicker: 'Engenharia de Software · Full Stack · IA Aplicada',
  headline:
    'Projeto e construo sistemas web, APIs de alta performance e fluxos com IA pensados para operar em produção.',
  summary:
    'Atuação ponta a ponta — da modelagem de dados e arquitetura de APIs até interfaces limpas e infraestrutura com Docker e Nginx, unindo fundamentos sólidos de engenharia à produtividade assistida por Inteligência Artificial.',
  email: 'jadsoncerqueira97@gmail.com',
  github: 'https://github.com/jadsoncerqueira',
  linkedin: 'https://www.linkedin.com/in/jadsoncerqueira/',
  location: 'Brasil · Remoto',
};

export const DOSSIER_ROWS = [
  { label: 'Atuação', value: 'Full Stack & Engenharia com IA' },
  { label: 'Formação', value: 'Engenharia de Software (em andamento)' },
  { label: 'Escala em dados', value: '1,44M+ registros indexados (TUSS/ANS)' },
  { label: 'Domínios', value: 'HealthTech, Indústria & Aplicações Web' },
  { label: 'Core Stack', value: 'TypeScript, React, Next.js, Node.js, PostgreSQL' },
  { label: 'Infraestrutura', value: 'Docker, Nginx, GitHub Actions, Vercel' },
  { label: 'Disponibilidade', value: 'Aberto a vagas, projetos e parcerias' },
];

export const SPECIALTIES = [
  {
    index: '01',
    id: 'healthtech',
    domain: 'HealthTech & Saúde Suplementar',
    title: 'Buscas em alta volumetria e gestão médica',
    description:
      'Construção de motores de busca sobre bases regulatórias com mais de 1,44 milhão de registros (TUSS/ANS), além de sistemas de faturamento hospitalar e plataformas de gestão financeira médica.',
    focus: 'PostgreSQL Full-Text Search · Índices GIN/Trigram · CTEs · Modelagem regulatória',
  },
  {
    index: '02',
    id: 'enterprise',
    domain: 'Sistemas Corporativos & Indústria',
    title: 'Software operacional para rotinas críticas',
    description:
      'Desenvolvimento de aplicações web voltadas a inspeção industrial, gestão operacional e automação de processos internos, com foco em confiabilidade, rastreabilidade e deploy consistente.',
    focus: 'Arquitetura MVC · APIs REST · Docker & Nginx · Manutenibilidade',
  },
  {
    index: '03',
    id: 'ai',
    domain: 'Engenharia Assistida por IA',
    title: 'LLMs, agentes e produtividade com rigor técnico',
    description:
      'Uso avançado de fluxos com agentes de IA, integração de LLMs em produtos digitais e automação inteligente para acelerar entregas sem abrir mão de arquitetura limpa, segurança e testes.',
    focus: 'Integração de LLMs · Agentes de IA · Workflows automatizados · Revisão & testes',
  },
];

export const COLLABORATION_FRONTS = [
  {
    id: 'fullstack',
    title: 'Times de Produto Full Stack',
    description:
      'Atuação ponta a ponta com TypeScript, React, Next.js, Node.js, PostgreSQL e Docker, priorizando clareza arquitetural e performance.',
  },
  {
    id: 'ai-solutions',
    title: 'Integração & Automação com IA',
    description:
      'Incorporação prática de LLMs e workflows inteligentes em produtos e rotinas internas para ganho real de escala operacional.',
  },
  {
    id: 'partnerships',
    title: 'Parcerias Técnicas & MVPs',
    description:
      'Estruturação de sistemas sob demanda, APIs resilientes e modernização gradual de aplicações legadas.',
  },
];

export const PROJECT_CATEGORIES = ['Todos', 'Full Stack', 'Frontend', 'Algoritmos'];

export const PROJECTS = [
  {
    id: 'sistema-tuss',
    number: '01',
    title: 'Sistema TUSS',
    subtitle: 'Motor de busca regulatória da ANS',
    category: 'Full Stack',
    featured: true,
    status: 'Execução local via Docker',
    description:
      'Motor de busca Full Stack projetado para consultas rápidas sobre mais de 1,44 milhão de registros oficiais da ANS. Combina PostgreSQL Full-Text Search, índices GIN/Trigram e CTEs com arquitetura MVC validada sob testes de carga concorrentes.',
    specs: [
      { label: 'Volume', value: '1,44 milhão de registros ANS' },
      { label: 'Otimização', value: 'FTS, GIN/Trigram e CTEs' },
      { label: 'Ambiente', value: 'Docker + Nginx + PostgreSQL 16' },
    ],
    stack: ['Node.js', 'Express', 'PostgreSQL 16', 'React 18', 'Tailwind v4', 'Nginx', 'Docker'],
    githubUrl: 'https://github.com/jadsoncerqueira/sistema-tuss',
    demoUrl: null,
  },
  {
    id: 'loterias-caixa',
    number: '02',
    title: 'Resultados Loterias Caixa',
    subtitle: 'Consulta oficial em tempo real com Next.js',
    category: 'Full Stack',
    featured: true,
    status: 'Em produção na Vercel',
    description:
      'Plataforma web construída com Next.js App Router para acompanhamento dos sorteios oficiais das 10 principais modalidades das Loterias Caixa, estruturada com rotas dinâmicas, SEO técnico e geração automática de sitemap.',
    specs: [
      { label: 'Cobertura', value: '10 modalidades oficiais' },
      { label: 'Arquitetura', value: 'Next.js 14 App Router + SWR' },
      { label: 'Indexação', value: 'Metadados SEO e sitemap automático' },
    ],
    stack: ['Next.js 14', 'React 18', 'Material UI', 'Styled Components', 'SWR', 'Vercel'],
    githubUrl: 'https://github.com/jadsoncerqueira/loteria',
    demoUrl: 'https://loterias-caixa-resultado.vercel.app',
  },
  {
    id: 'qr-code',
    number: '03',
    title: 'QR Code Generator',
    subtitle: 'Exportação 1080px, WhatsApp e Pix BR Code',
    category: 'Frontend',
    featured: false,
    status: 'Online no GitHub Pages',
    description:
      'Gerador de QR Codes em alta resolução (1080px) para textos e URLs, links de WhatsApp com DDI internacional e cobranças Pix (BR Code estático) com validação de chaves CPF, CNPJ, e-mail e telefone.',
    stack: ['React 18', 'HTML5 Canvas', 'qrcode', 'pix-utils'],
    githubUrl: 'https://github.com/jadsoncerqueira/qr-code',
    demoUrl: 'https://jadsoncerqueira.github.io/qr-code/',
  },
  {
    id: 'flixbase',
    number: '04',
    title: 'FlixBase',
    subtitle: 'Catálogo interativo consumindo TMDb API',
    category: 'Frontend',
    featured: false,
    status: 'Online no Render',
    description:
      'Catálogo de filmes integrado à API oficial do TMDb, com vitrines por categoria, busca por título, paginação, cache assíncrono com React Query e estados de carregamento via Skeleton Loading.',
    stack: ['React 18', 'Vite', 'React Query', 'Material UI', 'React Router'],
    githubUrl: 'https://github.com/jadsoncerqueira/flixbase',
    demoUrl: 'https://flixbase.onrender.com/',
  },
  {
    id: 'fogo-dom',
    number: '05',
    title: 'Fogo do Doom (1993)',
    subtitle: 'Simulação gráfica em Canvas API',
    category: 'Algoritmos',
    featured: false,
    status: 'Online no GitHub Pages',
    description:
      'Recriação do algoritmo clássico de propagação de fogo do Doom em JavaScript puro com HTML5 Canvas, explorando matrizes unidimensionais, decaimento de intensidade e renderização em tempo real.',
    stack: ['JavaScript', 'HTML5 Canvas', 'CSS3'],
    githubUrl: 'https://github.com/jadsoncerqueira/fogo-dom',
    demoUrl: 'https://jadsoncerqueira.github.io/fogo-dom/',
  },
  {
    id: 'decodificador',
    number: '06',
    title: 'Decodificador de Texto',
    subtitle: 'Criptografia client-side sem dependências',
    category: 'Frontend',
    featured: false,
    status: 'Online no GitHub Pages',
    description:
      'Aplicação web leve desenvolvida sem frameworks externos para criptografar, descriptografar e copiar mensagens diretamente no navegador com resposta instantânea.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/jadsoncerqueira/decodificador-de-texto',
    demoUrl: 'https://jadsoncerqueira.github.io/decodificador-de-texto/',
  },
];

export const PRIVATE_SYSTEMS = [
  'Faturamento Hospitalar',
  'Gestão Financeira Médica',
  'Inspeção Industrial',
  'Automação Operacional',
];

export const STACK_MATRIX = [
  {
    id: 'ai',
    category: 'IA & Automação',
    items: ['AI-Driven Development', 'Integração de LLMs', 'Agentes de IA', 'Workflow Automation'],
  },
  {
    id: 'languages',
    category: 'Linguagens',
    items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'C#', 'Java', 'SQL'],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    items: ['React 18', 'Next.js', 'Vite', 'Tailwind CSS', 'Material UI', 'React Query', 'HTML5 & CSS3'],
  },
  {
    id: 'backend',
    category: 'Backend & Dados',
    items: ['Node.js', 'Express.js', 'PostgreSQL', 'MySQL', 'MongoDB', 'APIs REST', 'Arquitetura MVC / MSC'],
  },
  {
    id: 'devops',
    category: 'Infra & DevOps',
    items: ['Docker', 'Nginx', 'Git & GitHub', 'GitHub Actions', 'Linux', 'Vercel'],
  },
];
