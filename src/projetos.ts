import bipe1 from './imagens/bipe-1.webp'
import bipe2 from './imagens/bipe-2.webp'
import expedicao1 from './imagens/expedicao-1.webp'
import expedicao2 from './imagens/expedicao-2.webp'
import expedicao3 from './imagens/expedicao-3.webp'
import metas1 from './imagens/metas-1.webp'
import metas2 from './imagens/metas-2.webp'
import rastreio1 from './imagens/rastreio-1.webp'
import rastreio2 from './imagens/rastreio-2.webp'
import rastreio3 from './imagens/rastreio-3.webp'
import seguro1 from './imagens/seguro-1.webp'
import seguro2 from './imagens/seguro-2.webp'
import virada1 from './imagens/virada-1.webp'
import virada2 from './imagens/virada-2.webp'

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

/** Projeto novo: imagens em src/imagens e mais um item no começo desta lista. */
export const PRINCIPAIS: Projeto[] = [
  {
    id: 'virada',
    nome: 'Virada, tarefas do turno',
    origem: 'Trabalho num centro de distribuição. Quando o turno acaba, tem tarefa que ainda não acabou.',
    resumo: 'Você arrasta os cartões durante o dia. Na hora de ir embora, ele monta o resumo para o próximo turno, com o que parou e por quê.',
    decisao: 'Arrastar não pode ser o único jeito. O quadro também funciona pelo teclado, e dá para abrir a tarefa e escolher a coluna.',
    tecnologias: ['React', 'TypeScript', 'dnd-kit', 'Vitest'],
    cor: '#6d1433',
    telas: [
      { rotulo: 'Arrastando', imagem: virada1, descricao: 'Um quadro bordô com quatro colunas de cartões coloridos. Um cartão verde está sendo levado para a coluna Fazendo.' },
      { rotulo: 'Passagem', imagem: virada2, descricao: 'O resumo para o turno seguinte, com as duas tarefas paradas em primeiro lugar e um recado sobre a chave.' },
    ],
    codigo: `${GITHUB}/quadro-turno`,
    site: `${SITE}/quadro-turno/`,
  },
  {
    id: 'metas',
    nome: 'Na Medida, metas da loja',
    origem: 'Fiz uma planilha de metas no Excel, e todas as lojas da rede onde eu trabalhava passaram a usar.',
    resumo: 'O painel diz quanto a loja precisa vender hoje para bater a meta do mês. Sábado pesa mais, e o que ficou para trás entra na conta.',
    decisao: 'Cada visitante ganha uma loja só dele no banco. Você pode registrar e apagar vendas à vontade, sem mexer nos dados de mais ninguém.',
    tecnologias: ['Next.js', 'TypeScript', 'PostgreSQL', 'Vitest'],
    cor: '#24305e',
    telas: [
      { rotulo: 'Meta de hoje', imagem: metas1, descricao: 'Uma fita métrica amarela mostra que a loja vendeu 88% da meta. Faltam R$ 2.195 para a meta de hoje.' },
      { rotulo: 'Equipe', imagem: metas2, descricao: 'O gráfico de cada dia, a parte de cada vendedor na meta e o formulário para registrar uma venda.' },
    ],
    codigo: `${GITHUB}/metas-loja`,
    site: 'https://metas-loja.vercel.app/',
  },
  {
    id: 'bipe',
    nome: 'Bipe, contagem de estoque',
    origem: 'Cuidei do estoque de uma loja de roupas por seis anos.',
    resumo: 'Você lê os códigos de barras com a câmera do celular, e ele mostra o que falta e o que sobra em relação ao sistema.',
    decisao: 'A câmera vê o mesmo código várias vezes por segundo. Para não contar repetido, o produto precisa sair da frente antes de valer de novo.',
    tecnologias: ['React', 'TypeScript', 'WebAssembly', 'Vitest'],
    cor: '#17605a',
    telas: [
      { rotulo: 'Lendo', imagem: bipe1, descricao: 'Uma prateleira de papelaria sendo contada. Ao lado, um coletor com a câmera ligada lê um código de barras.' },
      { rotulo: 'Diferenças', imagem: bipe2, descricao: 'Faltam 3 itens e sobra 1 na Papelaria. Uma caneca da Cozinha estava na prateleira errada.' },
    ],
    codigo: `${GITHUB}/estoque-bipe`,
    site: `${SITE}/estoque-bipe/`,
  },
  {
    id: 'expedicao',
    nome: 'Painel de expedição',
    origem: 'Do meu trabalho com expedição, num centro de distribuição.',
    resumo: 'O painel mostra quais pedidos estão quase perdendo o caminhão, para a equipe separar esses primeiro.',
    decisao: 'Não guardo se o pedido está atrasado, porque isso muda a cada minuto. O painel calcula na hora, e nos testes eu escolho o horário que quiser.',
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
    origem: 'Eu liderava a venda de seguros numa loja e treinava a equipe nas coberturas.',
    resumo: 'Você cota casa, carro ou saúde e vê o preço. Vê também quanto ainda sai do seu bolso se der algum problema.',
    decisao: 'As telas são as mesmas para os três seguros. Se eu quiser um quarto, escrevo as regras dele num arquivo, faço o desenho e os testes já pegam.',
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
    origem: 'Passei seis anos cuidando de entrega e atendendo cliente no WhatsApp.',
    resumo: 'Ninguém entende status de transportadora. Aqui ele vira português normal, com o mapa da rota e o que fazer quando a entrega dá errado.',
    decisao: 'Se a internet cai, ele tenta de novo sozinho. Se o CEP não existe, nem insiste: avisa na hora.',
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
    origem: 'Eu montava rota de entrega com vários pedidos ao mesmo tempo.',
    resumo: 'Recebe o pedido, cobra a entrega pela distância e acompanha até chegar no cliente. Não deixa pular etapa.',
    decisao: 'A primeira versão aceitava entregar em Tóquio e cobrava R$ 27.807,89. Fui atrás dos erros, corrigi com teste e deixei tudo no histórico do Git.',
    tecnologias: ['Python', 'FastAPI', 'SQLAlchemy', 'Docker'],
    cor: '#23262e',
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
  { nome: 'Pokédex por geração', resumo: 'Tem os 1.025 Pokémon, um jogo por dia e dá para montar seu time.', site: `${SITE}/pokedex-geracoes/`, codigo: `${GITHUB}/pokedex-geracoes` },
  { nome: 'PetExpress', resumo: 'Protótipo para agendar o transporte do seu bicho, com mapa.', site: `${SITE}/petexpress/`, codigo: `${GITHUB}/petexpress` },
  { nome: 'Performance Web', resumo: 'Peguei uma página com 51 pontos no Lighthouse e levei para 98.', site: `${SITE}/performance-web/`, codigo: `${GITHUB}/performance-web` },
  { nome: 'Micro Frontends', resumo: 'Um cardápio feito de três aplicações React separadas, que conversam por eventos.', site: `${SITE}/microfrontends/container/`, codigo: `${GITHUB}/microfrontends` },
  { nome: 'Pipeline CI/CD', resumo: 'Mandei o código, o GitHub Actions testa e publica sozinho.', site: `${SITE}/cicd-pipeline/`, codigo: `${GITHUB}/cicd-pipeline` },
  { nome: 'Diário de Bordo', resumo: 'Dá para instalar no celular e usar sem internet.', site: `${SITE}/diario-de-bordo/`, codigo: `${GITHUB}/diario-de-bordo` },
]
