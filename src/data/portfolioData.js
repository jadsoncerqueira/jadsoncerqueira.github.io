export const PROFILE = {
  name: 'Jadson Cerqueira',
  initials: 'JC',
  role: 'Desenvolvedor Full Stack',
  specialty: 'Especialista em Desenvolvimento com IA',
  education: 'Estudante de Engenharia de Software',
  availability: 'Disponível para oportunidades e projetos estratégicos',
  headline:
    'Sistemas web escaláveis, APIs de alta performance e soluções com Inteligência Artificial prontas para produção.',
  summary:
    'Combino fundamentos sólidos de Engenharia de Software com produtividade moderna assistida por IA para projetar e entregar aplicações completas — do banco de dados e arquitetura de APIs até interfaces rápidas e deploy com Docker e Nginx.',
  email: 'jadsoncerqueira97@gmail.com',
  github: 'https://github.com/jadsoncerqueira',
  linkedin: 'https://www.linkedin.com/in/jadsoncerqueira/',
  location: 'Brasil · Remoto',
};

export const HERO_TABS = [
  {
    id: 'overview',
    label: 'perfil.ts',
    lines: [
      { key: 'dev', value: '"Jadson Cerqueira"' },
      { key: 'foco', value: '"Full Stack & AI-Driven Engineering"' },
      { key: 'formacao', value: '"Engenharia de Software"' },
      { key: 'stackCore', value: '["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL"]' },
      { key: 'producao', value: '["Docker", "Nginx", "APIs REST", "LLMs"]' },
    ],
    metrics: [
      { value: '1,44M+', label: 'Registros TUSS/ANS indexados' },
      { value: 'Full Stack', label: 'Banco, API, UI & Deploy' },
      { value: 'AI-Driven', label: 'LLMs, agentes e automação' },
    ],
  },
  {
    id: 'architecture',
    label: 'arquitetura.yml',
    lines: [
      { key: 'dados', value: 'PostgreSQL FTS · Índices GIN/Trigram · CTEs' },
      { key: 'backend', value: 'Node.js · Express · MVC · APIs resilientes' },
      { key: 'frontend', value: 'React 18 · Next.js App Router · Tailwind · MUI' },
      { key: 'infra', value: 'Docker · Nginx · CI/CD · Testes de carga' },
      { key: 'qualidade', value: 'Arquitetura limpa, segurança e manutenibilidade' },
    ],
    metrics: [
      { value: 'FTS + GIN', label: 'Consultas sub-segundo' },
      { value: 'Docker', label: 'Ambientes reproduzíveis' },
      { value: 'Clean Code', label: 'Foco em escala real' },
    ],
  },
  {
    id: 'ai',
    label: 'ai-workflow.json',
    lines: [
      { key: 'pratica', value: '"Engenharia Assistida por IA"' },
      { key: 'integracoes', value: '["LLMs", "APIs de IA", "Agentes Autônomos"]' },
      { key: 'objetivo', value: '"Acelerar entregas com rigor técnico"' },
      { key: 'automacao', value: '"Workflows inteligentes em produtos digitais"' },
      { key: 'padrao', value: '"Segurança, revisão e testes contínuos"' },
    ],
    metrics: [
      { value: 'LLMs', label: 'Integração em produtos' },
      { value: 'Agentes', label: 'Fluxos automatizados' },
      { value: 'Rigor', label: 'Arquitetura & testes' },
    ],
  },
];

export const SPECIALTIES = [
  {
    id: 'healthtech',
    icon: 'activity',
    tag: 'HealthTech',
    title: 'Saúde Suplementar & Bases Massivas',
    description:
      'Construção de motores de busca de alta performance sobre bases regulatórias com mais de 1,44 milhão de registros (TUSS/ANS), sistemas de faturamento hospitalar e plataformas de gestão financeira médica.',
    highlights: ['PostgreSQL Full-Text Search', 'Índices GIN/Trigram', 'Faturamento & Gestão Médica'],
  },
  {
    id: 'enterprise',
    icon: 'building',
    tag: 'Corporativo',
    title: 'Sistemas Corporativos & Indústria',
    description:
      'Aplicações web desenhadas para operações críticas de negócio, incluindo inspeção industrial, gestão operacional, fluxos auditáveis e automação de processos internos.',
    highlights: ['Inspeção Industrial', 'Gestão Operacional', 'Deploy Docker & Nginx'],
  },
  {
    id: 'ai',
    icon: 'cpu',
    tag: 'IA Aplicada',
    title: 'Engenharia Assistida por IA',
    description:
      'Domínio de fluxos com agentes de IA, integração de LLMs e automação inteligente para multiplicar velocidade de entrega mantendo arquitetura limpa, segurança, testes e manutenibilidade.',
    highlights: ['AI-Driven Development', 'Integração de LLMs', 'Automação de Workflows'],
  },
];

export const COLLABORATION_FRONTS = [
  {
    id: 'fullstack',
    icon: 'layers',
    title: 'Oportunidades Full Stack',
    description:
      'Desenvolvimento ponta a ponta com TypeScript, JavaScript, React, Next.js, Node.js, PostgreSQL e Docker, com foco em performance e código limpo.',
  },
  {
    id: 'ai-solutions',
    icon: 'sparkles',
    title: 'Soluções & Automação com IA',
    description:
      'Integração de IA em produtos digitais, criação de workflows inteligentes e engenharia assistida por IA para ganho real de escala e produtividade.',
  },
  {
    id: 'partnerships',
    icon: 'rocket',
    title: 'Parcerias Técnicas & Projetos',
    description:
      'Arquitetura e desenvolvimento de MVPs, sistemas sob demanda, APIs escaláveis e modernização de aplicações legadas.',
  },
];

export const PROJECT_CATEGORIES = ['Todos', 'Full Stack', 'Frontend', 'Algoritmos'];

export const PROJECTS = [
  {
    id: 'sistema-tuss',
    title: 'Sistema TUSS',
    subtitle: 'Motor de busca regulatória da ANS',
    category: 'Full Stack',
    featured: true,
    accent: 'teal',
    badge: '1,44M+ registros',
    description:
      'Motor de busca Full Stack de alta performance sobre mais de 1,44 milhão de registros da ANS, utilizando PostgreSQL Full-Text Search, índices GIN/Trigram, CTEs, arquitetura MVC e testes de carga sob concorrência.',
    stack: ['Node.js', 'Express', 'PostgreSQL 16', 'React 18', 'Tailwind v4', 'Nginx', 'Docker'],
    githubUrl: 'https://github.com/jadsoncerqueira/sistema-tuss',
    demoUrl: null,
    deployLabel: 'Execução local via Docker',
    previewType: 'database',
    previewMeta: ['GIN + pg_trgm', '1.440.000+ linhas', 'Docker + Nginx'],
  },
  {
    id: 'loterias-caixa',
    title: 'Resultados Loterias Caixa',
    subtitle: 'Plataforma Next.js em tempo real',
    category: 'Full Stack',
    featured: true,
    accent: 'emerald',
    badge: 'Produção · SEO',
    description:
      'Plataforma em Next.js (App Router) para consulta em tempo real dos sorteios oficiais das 10 principais modalidades das Loterias Caixa, com rotas dinâmicas, metadados SEO otimizados e geração automática de sitemap.',
    stack: ['Next.js 14', 'React 18', 'Material UI', 'Styled Components', 'SWR', 'Vercel'],
    githubUrl: 'https://github.com/jadsoncerqueira/loteria',
    demoUrl: 'https://loterias-caixa-resultado.vercel.app',
    deployLabel: 'Online na Vercel',
    previewType: 'web',
    previewMeta: ['10 modalidades', 'App Router + SSR', 'Sitemap dinâmico'],
  },
  {
    id: 'qr-code',
    title: 'QR Code Generator',
    subtitle: 'Alta resolução, WhatsApp e Pix BR Code',
    category: 'Frontend',
    featured: false,
    accent: 'cyan',
    badge: '1080px + Pix',
    description:
      'Gerador de QR Codes de alta resolução (1080px) para textos e URLs, links personalizados do WhatsApp com DDI internacional e cobranças Pix (BR Code estático) com validação de CPF, CNPJ, e-mail e telefone.',
    stack: ['React 18', 'HTML5 Canvas', 'qrcode', 'pix-utils'],
    githubUrl: 'https://github.com/jadsoncerqueira/qr-code',
    demoUrl: 'https://jadsoncerqueira.github.io/qr-code/',
    deployLabel: 'Online no GitHub Pages',
    previewType: 'qrcode',
    previewMeta: ['Exportação 1080px', 'Pix BR Code', 'Validação de chaves'],
  },
  {
    id: 'flixbase',
    title: 'FlixBase',
    subtitle: 'Catálogo interativo com API TMDb',
    category: 'Frontend',
    featured: false,
    accent: 'sky',
    badge: 'Cache + Skeleton',
    description:
      'Catálogo interativo de filmes consumindo a API oficial do TMDb, com vitrines por categoria, busca por título, paginação fluida, cache assíncrono com React Query e Skeleton Loading.',
    stack: ['React 18', 'Vite', 'React Query', 'Material UI', 'React Router'],
    githubUrl: 'https://github.com/jadsoncerqueira/flixbase',
    demoUrl: 'https://flixbase.onrender.com/',
    deployLabel: 'Online no Render',
    previewType: 'catalog',
    previewMeta: ['TMDb API', 'React Query Cache', 'Paginação'],
  },
  {
    id: 'fogo-dom',
    title: 'Fogo do Doom (1993)',
    subtitle: 'Simulação gráfica em Canvas API',
    category: 'Algoritmos',
    featured: false,
    accent: 'amber',
    badge: 'Tempo real',
    description:
      'Recriação do algoritmo clássico de propagação de fogo do Doom (1993) em JavaScript puro com Canvas API, explorando estruturas de dados, propagação de intensidade de pixels e renderização em tempo real.',
    stack: ['JavaScript', 'HTML5 Canvas', 'CSS3'],
    githubUrl: 'https://github.com/jadsoncerqueira/fogo-dom',
    demoUrl: 'https://jadsoncerqueira.github.io/fogo-dom/',
    deployLabel: 'Online no GitHub Pages',
    previewType: 'canvas',
    previewMeta: ['Zero dependências', 'Canvas 2D', 'Pixel propagation'],
  },
  {
    id: 'decodificador',
    title: 'Decodificador de Texto',
    subtitle: 'Criptografia client-side leve',
    category: 'Frontend',
    featured: false,
    accent: 'slate',
    badge: 'Vanilla JS',
    description:
      'Aplicação web leve e sem dependências externas para criptografar, descriptografar e copiar mensagens diretamente no navegador com interface limpa e resposta instantânea.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/jadsoncerqueira/decodificador-de-texto',
    demoUrl: 'https://jadsoncerqueira.github.io/decodificador-de-texto/',
    deployLabel: 'Online no GitHub Pages',
    previewType: 'cipher',
    previewMeta: ['Zero frameworks', 'Clipboard API', 'Instantâneo'],
  },
];

export const PRIVATE_SYSTEMS = [
  'Faturamento Hospitalar',
  'Gestão Financeira Médica',
  'Inspeção Industrial',
  'Automação Operacional',
];

export const STACK_GROUPS = [
  {
    id: 'ai',
    title: 'IA & Automação',
    icon: 'cpu',
    items: ['AI-Driven Development', 'LLMs & APIs de IA', 'Agentes de IA', 'Workflow Automation'],
  },
  {
    id: 'languages',
    title: 'Linguagens',
    icon: 'code',
    items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'C#', 'Java', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    items: ['React 18', 'Next.js', 'Vite', 'Tailwind CSS', 'Material UI', 'React Query', 'HTML5 & CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend & Dados',
    icon: 'database',
    items: ['Node.js', 'Express.js', 'PostgreSQL', 'MySQL', 'MongoDB', 'APIs REST', 'MVC / MSC'],
  },
  {
    id: 'devops',
    title: 'Infra & DevOps',
    icon: 'server',
    items: ['Docker', 'Nginx', 'Git & GitHub', 'GitHub Actions', 'Linux', 'Vercel'],
  },
];
