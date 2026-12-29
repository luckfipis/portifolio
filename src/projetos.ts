import expedicao1 from './imagens/expedicao-1.webp'
import expedicao2 from './imagens/expedicao-2.webp'
import expedicao3 from './imagens/expedicao-3.webp'
import rastreio1 from './imagens/rastreio-1.webp'
import rastreio2 from './imagens/rastreio-2.webp'
import rastreio3 from './imagens/rastreio-3.webp'
import seguro1 from './imagens/seguro-1.webp'
import seguro2 from './imagens/seguro-2.webp'

const GITHUB = 'https://github.com/luckfipis'
const SITE = 'https://luckfipis.github.io'

/** Uma situação do projeto funcionando: uma imagem ou um pedido e a resposta da API. */
export type Tela = { rotulo: string } & (
  | { imagem: string; descricao: string }
  | { pedido: string; status: string; resposta: string }
)

export interface Projeto {
  id: string
  nome: string
  /** O trabalho em que o problema apareceu. */
  origem: string
  resumo: string
  /** Uma decisão técnica que rende conversa na entrevista. */
  decisao: string
  tecnologias: string[]
  cor: string
  telas: Tela[]
  codigo: string
  site?: string
}

/** Para lançar um projeto novo: ponha as imagens em src/imagens e acrescente um item no começo desta lista. */
export const PRINCIPAIS: Projeto[] = [
  {
    id: 'expedicao',
    nome: 'Painel de expedição',
    origem: 'Trabalho com expedição em um centro de distribuição.',
    resumo: 'Mostra quais pedidos vão perder o caminhão, para a equipe saber o que separar primeiro.',
    decisao: 'A situação de cada pedido depende da hora. Por isso ela é calculada, nunca guardada, e os testes conferem qualquer horário.',
    tecnologias: ['React', 'TypeScript', 'Vitest'],
    cor: '#0f3557',
    telas: [
      { rotulo: '14:20', imagem: expedicao1, descricao: 'Às 14:20, 2 pedidos perderam o caminhão e 1 está em risco.' },
      { rotulo: '14:50', imagem: expedicao2, descricao: 'Às 14:50, 8 pedidos perderam o caminhão e 3 estão em risco.' },
      { rotulo: '15:20', imagem: expedicao3, descricao: 'Às 15:20, 8 pedidos perderam o caminhão e 8 estão em risco.' },
    ],
    codigo: `${GITHUB}/painel-expedicao`,
    site: `${SITE}/painel-expedicao/`,
  },
  {
    id: 'seguros',
    nome: 'Abrigo, cotação de seguros',
    origem: 'Liderei a venda de seguros em uma loja e treinei a equipe nas coberturas.',
    resumo: 'Cotação de casa, carro e saúde que mostra o preço e também quanto a pessoa ainda paga se algo acontecer.',
    decisao: 'Os três seguros usam as mesmas telas. Para criar outro, basta um arquivo de regras e um desenho, e os testes gerais já conferem.',
    tecnologias: ['React', 'TypeScript', 'Testing Library'],
    cor: '#0c4a43',
    telas: [
      { rotulo: 'Escolha', imagem: seguro1, descricao: 'Uma casa, um carro e uma pessoa na mesma rua, à noite. As partes protegidas estão acesas.' },
      { rotulo: 'Resultado', imagem: seguro2, descricao: 'Uma conta de saúde de R$ 2.400 dividida entre o seguro e a pessoa.' },
    ],
    codigo: `${GITHUB}/cotacao-seguro`,
    site: `${SITE}/cotacao-seguro/`,
  },
  {
    id: 'rastreio',
    nome: 'Trajeto, rastreio de encomendas',
    origem: 'Cuidei de entregas e atendi clientes pelo WhatsApp por seis anos.',
    resumo: 'Traduz os status da transportadora para palavras simples, diz o que fazer quando algo dá errado e mostra a rota no mapa.',
    decisao: 'Só falha de conexão faz a consulta se repetir. Quem digita um CEP que não existe recebe a resposta na hora.',
    tecnologias: ['React', 'TypeScript', 'TanStack Query', 'Leaflet'],
    cor: '#87331a',
    telas: [
      { rotulo: 'No prazo', imagem: rastreio1, descricao: 'Pacote que chega amanhã, com a rota de Cajamar a Joinville.' },
      { rotulo: 'Ausente', imagem: rastreio2, descricao: 'Pacote que não foi entregue porque ninguém estava em casa, com o que fazer.' },
      { rotulo: 'Atrasado', imagem: rastreio3, descricao: 'Pacote atrasado 2 dias, parado em Salvador.' },
    ],
    codigo: `${GITHUB}/rastreio-encomendas`,
    site: `${SITE}/rastreio-encomendas/`,
  },
  {
    id: 'api',
    nome: 'API de pedidos de delivery',
    origem: 'Planejei rotas com vários pedidos ao mesmo tempo.',
    resumo: 'Cria o pedido, calcula a taxa de entrega pela distância e controla cada etapa até a porta do cliente.',
    decisao: 'A primeira versão cobrava R$ 27.807,89 por uma entrega de São Paulo a Tóquio. Cada problema ganhou correção e teste, e o histórico mostra um por um.',
    tecnologias: ['Python', 'FastAPI', 'SQLAlchemy', 'Docker'],
    cor: '#2b2150',
    telas: [
      {
        rotulo: 'Criar',
        pedido: 'POST /pedidos\n\n"customer_name": "Ana Souza"\n"items": ["Pizza calabresa",\n          "Refrigerante 2L"]',
        status: '201 Criado',
        resposta: '"distance_km": 2.55\n"delivery_fee": 8.83\n"status": "recebido"',
      },
      {
        rotulo: 'Pular etapa',
        pedido: 'PATCH /pedidos/1/status\n\n"status": "entregue"',
        status: '409 Conflito',
        resposta: `"Um pedido com status 'recebido'\n não pode ir para 'entregue'."`,
      },
      {
        rotulo: 'Tóquio',
        pedido: 'POST /pedidos\n\n"destination_lat": 35.6762\n"destination_lon": 139.6503',
        status: '422 Recusado',
        resposta: '"O destino fica a 18537.2 km.\n Entregamos até 30 km."',
      },
    ],
    codigo: `${GITHUB}/api-pedidos`,
  },
]

export const OUTROS = [
  { nome: 'Pokédex por geração', resumo: '1.025 Pokémon com busca, jogo diário e montador de times.', site: `${SITE}/pokedex-geracoes/`, codigo: `${GITHUB}/pokedex-geracoes` },
  { nome: 'PetExpress', resumo: 'Protótipo de transporte de pets, com agendamento em 3 passos e mapa.', site: `${SITE}/petexpress/`, codigo: `${GITHUB}/petexpress` },
  { nome: 'Performance Web', resumo: 'Página otimizada de 51 para 98 pontos no Lighthouse.', site: `${SITE}/performance-web/`, codigo: `${GITHUB}/performance-web` },
  { nome: 'Micro Frontends', resumo: 'Cardápio dividido em três aplicações React que conversam por eventos.', site: `${SITE}/microfrontends/container/`, codigo: `${GITHUB}/microfrontends` },
  { nome: 'Pipeline CI/CD', resumo: 'Lint, testes, build e publicação automáticos com GitHub Actions.', site: `${SITE}/cicd-pipeline/`, codigo: `${GITHUB}/cicd-pipeline` },
  { nome: 'Diário de Bordo', resumo: 'Aplicativo que funciona sem internet e pode ser instalado no celular.', site: `${SITE}/diario-de-bordo/`, codigo: `${GITHUB}/diario-de-bordo` },
]
