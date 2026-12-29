import { CanvasTexture, SRGBColorSpace } from 'three'

/** As estampas da cena são desenhadas em canvas, então acompanham src/projetos.ts sem precisar de imagem nova. */
const FONTE = '"Archivo Variable", system-ui, sans-serif'
const TINTA = '#10182b'

function tela(largura: number, altura: number) {
  const canvas = document.createElement('canvas')
  canvas.width = largura
  canvas.height = altura
  return { canvas, c: canvas.getContext('2d')! }
}

function textura(canvas: HTMLCanvasElement) {
  const t = new CanvasTexture(canvas)
  t.colorSpace = SRGBColorSpace
  t.anisotropy = 8
  return t
}

function barras(c: CanvasRenderingContext2D, x: number, y: number, largura: number, altura: number, texto: string) {
  c.fillStyle = TINTA
  let onde = x
  for (let i = 0; onde < x + largura; i++) {
    const n = texto.charCodeAt(i % texto.length) + i * 7
    const grossura = Math.min(2 + (n % 4) * 2, x + largura - onde)
    c.fillRect(onde, y, grossura, altura)
    onde += grossura + 3 + (n % 3) * 2
  }
}

/** Fibras claras e escuras e a borda um pouco mais gasta. */
function papelao(l: number, a: number) {
  const { canvas, c } = tela(l, a)
  c.fillStyle = '#c99257'
  c.fillRect(0, 0, l, a)
  for (let i = 0; i < 1400; i++) {
    c.fillStyle = i % 2 ? 'rgba(255,232,196,.10)' : 'rgba(92,52,16,.09)'
    c.fillRect(Math.random() * l, Math.random() * a, 6 + Math.random() * 46, 1 + Math.random() * 1.5)
  }
  const gasto = c.createLinearGradient(0, 0, 0, a)
  gasto.addColorStop(0, 'rgba(255,236,205,.28)')
  gasto.addColorStop(0.06, 'rgba(255,236,205,0)')
  gasto.addColorStop(0.9, 'rgba(80,42,10,0)')
  gasto.addColorStop(1, 'rgba(80,42,10,.22)')
  c.fillStyle = gasto
  c.fillRect(0, 0, l, a)
  return { canvas, c }
}

function linhas(c: CanvasRenderingContext2D, texto: string, largura: number) {
  const prontas: string[] = []
  for (const palavra of texto.split(' ')) {
    const junto = prontas.length ? `${prontas.at(-1)} ${palavra}` : palavra
    if (prontas.length && c.measureText(junto).width <= largura) prontas[prontas.length - 1] = junto
    else prontas.push(palavra)
  }
  return prontas
}

/** Frente da caixa: fita que desce do topo e etiqueta de envio com o nome do projeto. */
export function frente(nome: string, detalhe: string, cor: string, proporcao: number) {
  const l = 768
  const a = Math.round(l / proporcao)
  const { canvas, c } = papelao(l, a)
  c.fillStyle = 'rgba(255,122,26,.92)'
  c.fillRect(l / 2 - 52, 0, 104, a * 0.17)

  const margem = 54
  const topo = a * 0.27
  const alto = a - topo - 48
  c.shadowColor = 'rgba(60,30,5,.35)'
  c.shadowBlur = 10
  c.shadowOffsetY = 3
  c.fillStyle = '#fdfdfb'
  c.fillRect(margem, topo, l - margem * 2, alto)
  c.shadowColor = 'transparent'
  c.fillStyle = cor
  c.fillRect(margem, topo, 30, alto)

  const x = margem + 58
  const cabe = l - margem - x - 26
  let corpo = 82
  c.textBaseline = 'top'
  c.fillStyle = TINTA
  c.fontStretch = 'normal'
  let texto: string[]
  do {
    c.font = `800 ${corpo}px ${FONTE}`
    texto = linhas(c, nome, cabe)
    corpo -= 4
  } while (corpo > 30 && (texto.length * corpo * 1.08 > alto * 0.56 || texto.some((t) => c.measureText(t).width > cabe)))
  texto.forEach((t, i) => c.fillText(t, x, topo + 26 + i * corpo * 1.08))
  c.font = `600 42px ${FONTE}`
  c.fillStyle = '#3d4763'
  c.fillText(detalhe, x, topo + alto - 64)
  barras(c, l - margem - 210, topo + alto - 66, 184, 44, nome)
  return textura(canvas)
}

/** Lateral com as marcas de "este lado para cima". */
export function lado(proporcao: number) {
  const l = 512
  const a = Math.round(l / proporcao)
  const { canvas, c } = papelao(l, a)
  c.strokeStyle = c.fillStyle = 'rgba(52,28,6,.72)'
  c.lineWidth = 11
  for (const x of [l * 0.38, l * 0.62]) {
    c.beginPath()
    c.moveTo(x, a * 0.66)
    c.lineTo(x, a * 0.4)
    c.stroke()
    c.beginPath()
    c.moveTo(x - 34, a * 0.44)
    c.lineTo(x, a * 0.3)
    c.lineTo(x + 34, a * 0.44)
    c.fill()
  }
  c.fillRect(l * 0.27, a * 0.7, l * 0.46, 10)
  return textura(canvas)
}

/** Tampa: as duas abas e a fita que as fecha. */
export function tampa(proporcao: number) {
  const l = 768
  const a = Math.round(l / proporcao)
  const { canvas, c } = papelao(l, a)
  c.fillStyle = 'rgba(60,30,5,.55)'
  c.fillRect(l / 2 - 2, 0, 4, a)
  c.fillStyle = 'rgba(255,122,26,.92)'
  c.fillRect(l / 2 - 52, 0, 104, a)
  c.fillStyle = 'rgba(255,255,255,.16)'
  c.fillRect(l / 2 - 40, 0, 14, a)
  return textura(canvas)
}

export function cracha(foto: HTMLImageElement) {
  const { canvas, c } = tela(920, 1400)
  c.fillStyle = '#ffffff'
  c.fillRect(0, 0, 920, 1400)
  c.fillStyle = '#dfe4ee'
  c.beginPath()
  c.roundRect(350, 52, 220, 40, 20)
  c.fill()
  c.save()
  c.beginPath()
  c.roundRect(64, 138, 792, 850, 26)
  c.clip()
  const altura = (792 * foto.naturalHeight) / foto.naturalWidth
  c.fillStyle = '#c3d4ff'
  c.fillRect(64, 138, 792, 850)
  c.drawImage(foto, 64, 138 + Math.max(0, 850 - altura) , 792, altura)
  c.restore()
  c.fillStyle = TINTA
  c.textBaseline = 'alphabetic'
  c.font = `800 104px ${FONTE}`
  c.fillText('Lucas Pereira', 62, 1108, 796)
  c.font = `500 54px ${FONTE}`
  c.fillStyle = '#3d4763'
  c.fillText('Desenvolvedor front-end', 64, 1186, 792)
  barras(c, 64, 1238, 792, 96, 'Lucas Pereira')
  return textura(canvas)
}

export function verso() {
  const { canvas, c } = tela(920, 1400)
  c.fillStyle = '#ff7a1a'
  c.fillRect(0, 0, 920, 1400)
  c.fillStyle = TINTA
  c.font = `800 128px ${FONTE}`
  ;['Pronto', 'para a', 'primeira', 'vaga.'].forEach((t, i) => c.fillText(t, 84, 560 + i * 138))
  return textura(canvas)
}

export function cordao() {
  const { canvas, c } = tela(1024, 96)
  c.fillStyle = '#ff7a1a'
  c.fillRect(0, 0, 1024, 96)
  c.fillStyle = TINTA
  c.textBaseline = 'middle'
  c.font = `800 52px ${FONTE}`
  c.fillText('Lucas Pereira', 60, 51)
  c.fillText('front-end', 600, 51)
  return textura(canvas)
}
