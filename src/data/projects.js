/**
 * data/projects.js
 * Fonte de verdade para os projetos do portfólio.
 * Para adicionar um projeto, basta inserir um novo objeto neste array.
 */

const PROJECTS = [
  {
    id: 'rastreio-encomendas',
    title: 'Trajeto: rastreio de encomendas',
    description:
      'Traduz os status da transportadora para palavras simples, diz o que fazer quando a entrega dá errado e mostra a rota no mapa. Consulta CEP de verdade e trata cada falha de conexão.',
    tags: ['React', 'TypeScript', 'TanStack Query', 'Leaflet'],
    repo: 'https://github.com/luckfipis/rastreio-encomendas',
    demo: 'https://luckfipis.github.io/rastreio-encomendas/',
    highlight: 'Logística',
  },
  {
    id: 'cotacao-seguro',
    title: 'Abrigo: cotação de seguros',
    description:
      'Cotação de seguro de casa, carro e saúde que mostra o preço na hora e quanto a pessoa ainda paga se algo acontecer.',
    tags: ['React', 'TypeScript', 'Vitest', 'Testing Library'],
    repo: 'https://github.com/luckfipis/cotacao-seguro',
    demo: 'https://luckfipis.github.io/cotacao-seguro/',
    highlight: 'Seguros',
  },
  {
    id: 'painel-expedicao',
    title: 'Painel de expedição',
    description:
      'Mostra quais pedidos vão perder o caminhão, para a equipe do galpão saber o que separar primeiro.',
    tags: ['React', 'TypeScript', 'Vitest'],
    repo: 'https://github.com/luckfipis/painel-expedicao',
    demo: 'https://luckfipis.github.io/painel-expedicao/',
    highlight: 'Logística',
  },
  {
    id: 'api-pedidos',
    title: 'API de pedidos de delivery',
    description:
      'API que recebe pedidos e controla cada etapa da entrega, com as regras testadas e pronta para rodar em Docker.',
    tags: ['Python', 'FastAPI', 'SQLAlchemy', 'Docker'],
    repo: 'https://github.com/luckfipis/api-pedidos',
    highlight: 'Back-end',
  },
  {
    id: 'petexpress',
    title: 'PetExpress',
    description:
      'Transporte pet-friendly pra quem não tem carro e sofre pra levar o pet no veterinário ou no banho e tosa. Tem login, dashboard, agendamento em 3 passos e mapa real com rota traçada via Leaflet.',
    tags: ['React', 'Vite', 'React Router', 'Leaflet'],
    repo: 'https://github.com/luckfipis/petexpress',
    demo: 'https://luckfipis.github.io/petexpress/',
    highlight: 'Destaque',
    featured: true,
  },
  {
    id: 'cicd-pipeline',
    title: 'Pipeline CI/CD',
    description:
      'Montei uma pipeline com GitHub Actions que roda lint, testes e build automaticamente, e faz o deploy sozinha a cada push na main. Nada manual.',
    tags: ['Next.js', 'GitHub Actions', 'Jest', 'ESLint'],
    repo: 'https://github.com/luckfipis/cicd-pipeline',
    demo: 'https://luckfipis.github.io/cicd-pipeline/',
    highlight: 'CI/CD',
  },
  {
    id: 'diario-de-bordo',
    title: 'Diário de Bordo',
    description:
      'Um app para registrar atividades do dia, com suporte offline e instalação na tela inicial. Os dados ficam salvos no navegador via localStorage, e o Service Worker cuida do cache.',
    tags: ['PWA', 'Service Worker', 'localStorage', 'Vanilla JS'],
    repo: 'https://github.com/luckfipis/diario-de-bordo',
    demo: 'https://luckfipis.github.io/diario-de-bordo/',
    highlight: 'PWA',
  },
  {
    id: 'performance-web',
    title: 'Performance Web',
    description:
      'Peguei um portfólio com performance ruim e fui atrás dos gargalos. Depois de usar SVG inline, CSS crítico, defer no JS e cortar código morto, o score no Lighthouse saltou de 51 para 98.',
    tags: ['Performance', 'Lighthouse', 'Core Web Vitals', 'HTML/CSS'],
    repo: 'https://github.com/luckfipis/performance-web',
    demo: 'https://luckfipis.github.io/performance-web/',
    highlight: 'Score 98',
  },
  {
    id: 'microfrontends',
    title: 'Micro Frontends',
    description:
      'Um cardápio digital separado em três apps React independentes, integrados com Webpack Module Federation. Eles trocam mensagens entre si usando CustomEvents, sem dependência direta.',
    tags: ['React', 'Webpack', 'Module Federation', 'Monorepo'],
    repo: 'https://github.com/luckfipis/microfrontends',
    demo: 'https://luckfipis.github.io/microfrontends/container/',
    highlight: 'MFE',
  },
];

export default PROJECTS;
