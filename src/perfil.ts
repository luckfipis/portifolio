export const EMAIL = 'lucasampe.ldsp@gmail.com'
export const GITHUB = 'https://github.com/luckfipis'
export const LINKEDIN = 'https://www.linkedin.com/in/lucas-dos-santos-pereira-172a4b1b2/'

/** Da mais antiga para a mais nova. `virou` traz os ids dos projetos que nasceram ali (src/projetos.ts). */
export const EXPERIENCIA = [
  {
    cargo: 'Vendas e apoio à logística',
    empresa: 'Belieze Modas',
    periodo: '2018 a 2024',
    feito: 'Atendia os clientes pelo WhatsApp, cuidava do estoque e montava as rotas de entrega, com vários pedidos ao mesmo tempo.',
    virou: ['bipe', 'rastreio', 'api'],
  },
  {
    cargo: 'Líder de produtos financeiros',
    empresa: 'Caedu',
    periodo: '2024 a 2026',
    feito: 'Fiz uma planilha de metas no Excel e todas as lojas da rede passaram a usar. Virei líder de 3 pessoas, e logo depois a loja chegou ao 2º lugar em venda de seguros.',
    virou: ['metas', 'seguros'],
  },
  {
    cargo: 'Operador logístico',
    empresa: 'Mercado Livre',
    periodo: '2026 até hoje',
    feito: 'Recebo, faço a triagem e despacho produtos num centro de distribuição, com meta de prazo e de qualidade.',
    virou: ['virada', 'expedicao'],
  },
]

export const FORMACAO = [
  { curso: 'Análise e Desenvolvimento de Sistemas', onde: 'Centro Universitário FAM', quando: 'ainda cursando' },
  { curso: 'Especialização Front-End', onde: 'EBAC', quando: '2026' },
  { curso: 'Desenvolvimento Full Stack', onde: 'Escola DNC', quando: '2025' },
  { curso: 'Técnico em Logística', onde: 'ITB Moacyr Domingues Sávio Veronezi', quando: '2018' },
]

export const TECNOLOGIAS = [
  { area: 'Telas', itens: 'React, TypeScript, JavaScript, Next.js, HTML, CSS, Sass e Tailwind CSS' },
  { area: 'Testes e publicação', itens: 'Vitest, Jest, Testing Library, Git e GitHub Actions' },
  { area: 'Servidor e dados', itens: 'APIs REST, Python com FastAPI, Node.js, SQL e Docker' },
]
