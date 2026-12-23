import api from './imagens/api.webp'
import expedicao from './imagens/expedicao.webp'
import rastreio from './imagens/rastreio.webp'
import seguro from './imagens/seguro.webp'

const GITHUB = 'https://github.com/luckfipis'
const SITE = 'https://luckfipis.github.io'

export interface Projeto {
  nome: string
  /** O trabalho em que o problema apareceu. */
  origem: string
  resumo: string
  /** Uma decisão técnica que rende conversa na entrevista. */
  decisao: string
  tecnologias: string[]
  imagem: string
  descricaoDaImagem: string
  codigo: string
  site?: string
}

/** Para lançar um projeto novo: ponha a imagem em src/imagens e acrescente um item no começo desta lista. */
export const PRINCIPAIS: Projeto[] = [
  {
    nome: 'Painel de expedição',
    origem: 'Trabalho com expedição em um centro de distribuição.',
    resumo: 'Mostra quais pedidos vão perder o caminhão, para a equipe saber o que separar primeiro.',
    decisao: 'A situação de cada pedido depende da hora. Por isso ela é calculada, nunca guardada, e os testes conferem qualquer horário.',
    tecnologias: ['React', 'TypeScript', 'Vitest'],
    imagem: expedicao,
    descricaoDaImagem: 'Painel com as docas, os caminhões e os pedidos de cada um.',
    codigo: `${GITHUB}/painel-expedicao`,
    site: `${SITE}/painel-expedicao/`,
  },
  {
    nome: 'Abrigo, cotação de seguros',
    origem: 'Liderei a venda de seguros em uma loja e treinei a equipe nas coberturas.',
    resumo: 'Cotação de casa, carro e saúde que mostra o preço e também quanto a pessoa ainda paga se algo acontecer.',
    decisao: 'Os três seguros usam as mesmas telas. Para criar outro, basta um arquivo de regras e um desenho, e os testes gerais já conferem.',
    tecnologias: ['React', 'TypeScript', 'Testing Library'],
    imagem: seguro,
    descricaoDaImagem: 'Página inicial com uma casa, um carro e uma pessoa na mesma rua, à noite.',
    codigo: `${GITHUB}/cotacao-seguro`,
    site: `${SITE}/cotacao-seguro/`,
  },
  {
    nome: 'Trajeto, rastreio de encomendas',
    origem: 'Cuidei de entregas e atendi clientes pelo WhatsApp por seis anos.',
    resumo: 'Traduz os status da transportadora para palavras simples, diz o que fazer quando algo dá errado e mostra a rota no mapa.',
    decisao: 'Só falha de conexão faz a consulta se repetir. Quem digita um CEP que não existe recebe a resposta na hora.',
    tecnologias: ['React', 'TypeScript', 'TanStack Query', 'Leaflet'],
    imagem: rastreio,
    descricaoDaImagem: 'Rastreio de um pacote com o histórico explicado e a rota no mapa.',
    codigo: `${GITHUB}/rastreio-encomendas`,
    site: `${SITE}/rastreio-encomendas/`,
  },
  {
    nome: 'API de pedidos de delivery',
    origem: 'Planejei rotas com vários pedidos ao mesmo tempo.',
    resumo: 'Cria o pedido, calcula a taxa de entrega pela distância e controla cada etapa até a porta do cliente.',
    decisao: 'A primeira versão cobrava R$ 27.807,89 por uma entrega de São Paulo a Tóquio. Cada problema ganhou correção e teste, e o histórico mostra um por um.',
    tecnologias: ['Python', 'FastAPI', 'SQLAlchemy', 'Docker'],
    imagem: api,
    descricaoDaImagem: 'Documentação interativa da API, com a lista de rotas.',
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
