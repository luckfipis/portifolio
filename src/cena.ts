import * as CANNON from 'cannon-es'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import * as desenhos from './desenhos'

export interface Caixa {
  nome: string
  detalhe: string
  cor: string
  link: string
  grande: boolean
}

interface Opcoes {
  caixas: Caixa[]
  foto: string
  parado: boolean
  aoEscolher: (link: string) => void
}

/** Altura do mundo que cabe na tela. As medidas da cena são nessa escala. */
const ALTURA = 8
const PASSO = 1 / 60
const FUNDO = -1.9
const FRENTE = 1.15
const CRACHA = { largura: 2.3, altura: 3.5, z: 1.75 }
/** Grupos de colisão: as caixas batem entre si, e o crachá passa na frente delas. */
const COM_CAIXAS = 1
const COM_CRACHA = 2

type Peca = { corpo: CANNON.Body; malha: THREE.Object3D; link?: string }

export async function montarCena(palco: HTMLElement, { caixas, foto, parado, aoEscolher }: Opcoes) {
  const imagem = new Image()
  imagem.src = foto
  // A fonte precisa estar pronta antes de escrever nas etiquetas.
  await Promise.all([imagem.decode(), document.fonts.load('800 40px "Archivo Variable"', 'çã')])

  const renderizador = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderizador.toneMapping = THREE.NeutralToneMapping
  renderizador.shadowMap.enabled = true
  const tela = renderizador.domElement
  tela.setAttribute('aria-hidden', 'true')

  const cena = new THREE.Scene()
  const gerador = new THREE.PMREMGenerator(renderizador)
  cena.environment = gerador.fromScene(new RoomEnvironment(), 0.04).texture
  cena.environmentIntensity = 0.62
  gerador.dispose()
  const camera = new THREE.PerspectiveCamera(26, 1, 1, 60)

  const sol = new THREE.DirectionalLight('#fff2df', 2.6)
  sol.castShadow = true
  sol.shadow.mapSize.set(2048, 2048)
  sol.shadow.radius = 5
  sol.shadow.normalBias = 0.03
  Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -5, near: 1, far: 34 })
  cena.add(sol, sol.target)

  const chao = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), new THREE.ShadowMaterial({ color: '#04103d', opacity: 0.42 }))
  chao.rotation.x = -Math.PI / 2
  chao.receiveShadow = true
  cena.add(chao)

  const mundo = new CANNON.World({ gravity: new CANNON.Vec3(0, -13, 0), allowSleep: true })
  mundo.broadphase = new CANNON.SAPBroadphase(mundo)
  ;(mundo.solver as CANNON.GSSolver).iterations = 18
  mundo.defaultContactMaterial.friction = 0.5
  mundo.defaultContactMaterial.restitution = 0.06

  const parede = (x: number, y: number, z: number) => {
    const corpo = new CANNON.Body({ type: CANNON.Body.STATIC, shape: new CANNON.Plane() })
    corpo.quaternion.setFromEuler(x, y, z)
    mundo.addBody(corpo)
    return corpo
  }
  parede(-Math.PI / 2, 0, 0)
  parede(0, 0, 0).position.z = FUNDO
  parede(0, Math.PI, 0).position.z = FRENTE
  const esquerda = parede(0, Math.PI / 2, 0)
  const direita = parede(0, -Math.PI / 2, 0)

  const pecas: Peca[] = []
  const lateral = desenhos.lado(1.05)
  const topo = desenhos.tampa(1.4)

  for (const [i, caixa] of caixas.entries()) {
    const l = caixa.grande ? 1.86 : 1.34 + (i % 3) * 0.12
    const a = caixa.grande ? 1.32 : 0.98 + (i % 2) * 0.14
    const p = caixa.grande ? 1.3 : 1.1
    const material = (map: THREE.Texture) => new THREE.MeshStandardMaterial({ map, roughness: 0.86, envMapIntensity: 0.7 })
    const l1 = material(lateral)
    const t1 = material(topo)
    const f1 = material(desenhos.frente(caixa.nome, caixa.detalhe, caixa.cor, l / a))
    const malha = new THREE.Mesh(new RoundedBoxGeometry(l, a, p, 2, 0.035), [l1, l1, t1, t1, f1, f1])
    malha.castShadow = malha.receiveShadow = true
    cena.add(malha)
    const corpo = new CANNON.Body({
      mass: l * a * p,
      shape: new CANNON.Box(new CANNON.Vec3(l / 2, a / 2, p / 2)),
      linearDamping: 0.05,
      angularDamping: 0.18,
      sleepSpeedLimit: 0.12,
      sleepTimeLimit: 0.5,
      collisionFilterGroup: COM_CAIXAS,
      collisionFilterMask: COM_CAIXAS,
    })
    mundo.addBody(corpo)
    pecas.push({ corpo, malha, link: caixa.link })
  }

  // Crachá
  const forma = new THREE.Shape()
  const [cl, ca, r] = [CRACHA.largura / 2, CRACHA.altura / 2, 0.16]
  forma.moveTo(-cl + r, -ca).lineTo(cl - r, -ca).quadraticCurveTo(cl, -ca, cl, -ca + r).lineTo(cl, ca - r).quadraticCurveTo(cl, ca, cl - r, ca).lineTo(-cl + r, ca).quadraticCurveTo(-cl, ca, -cl, ca - r).lineTo(-cl, -ca + r).quadraticCurveTo(-cl, -ca, -cl + r, -ca)
  const face = new THREE.ShapeGeometry(forma, 8)
  const pontos = face.attributes.position!
  const uv = face.attributes.uv!
  for (let i = 0; i < pontos.count; i++) uv.setXY(i, pontos.getX(i) / CRACHA.largura + 0.5, pontos.getY(i) / CRACHA.altura + 0.5)
  const plastico = (map: THREE.Texture) => new THREE.MeshPhysicalMaterial({ map, roughness: 0.55, clearcoat: 0.7, clearcoatRoughness: 0.22, envMapIntensity: 0.75 })
  const malhaCracha = new THREE.Group()
  const miolo = new THREE.Mesh(new THREE.ExtrudeGeometry(forma, { depth: 0.05, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: '#e9edf5', roughness: 0.4 }))
  miolo.position.z = -0.025
  miolo.castShadow = true
  const frenteDoCracha = new THREE.Mesh(face, plastico(desenhos.cracha(imagem)))
  frenteDoCracha.position.z = 0.027
  const versoDoCracha = new THREE.Mesh(face, plastico(desenhos.verso()))
  versoDoCracha.position.z = -0.027
  versoDoCracha.rotation.y = Math.PI
  const metal = new THREE.MeshStandardMaterial({ color: '#d7dbe3', metalness: 1, roughness: 0.22 })
  const argola = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 12, 32), metal)
  argola.position.y = ca + 0.05
  const presilha = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.2, 0.09, 3, 0.03), metal)
  presilha.position.y = ca + 0.28
  malhaCracha.add(miolo, frenteDoCracha, versoDoCracha, argola, presilha)
  cena.add(malhaCracha)

  const corpoCracha = new CANNON.Body({
    mass: 1.6,
    shape: new CANNON.Box(new CANNON.Vec3(cl, ca, 0.05)),
    linearDamping: 0.5,
    angularDamping: 0.7,
    sleepSpeedLimit: 0.05,
    sleepTimeLimit: 1,
    collisionFilterGroup: COM_CRACHA,
    collisionFilterMask: 0,
  })
  mundo.addBody(corpoCracha)
  pecas.push({ corpo: corpoCracha, malha: malhaCracha })

  // Cordão: elos ligados por distância fixa. O primeiro fica preso acima da tela.
  const ELO = 0.42
  const elos = Array.from({ length: 6 }, (_, i) => {
    const elo = new CANNON.Body({
      mass: i === 0 ? 0 : 0.35,
      shape: new CANNON.Sphere(0.05),
      linearDamping: 0.35,
      sleepSpeedLimit: 0.05,
      sleepTimeLimit: 1,
      collisionFilterGroup: COM_CRACHA,
      collisionFilterMask: 0,
    })
    mundo.addBody(elo)
    return elo
  })
  for (let i = 1; i < elos.length; i++) mundo.addConstraint(new CANNON.DistanceConstraint(elos[i - 1]!, elos[i]!, ELO))
  const pontoDoCracha = new CANNON.Vec3(0, ca + 0.36, 0)
  mundo.addConstraint(new CANNON.PointToPointConstraint(elos.at(-1)!, new CANNON.Vec3(), corpoCracha, pontoDoCracha))

  const TRECHOS = 40
  const fita = new THREE.BufferGeometry()
  const posicoes = new Float32Array((TRECHOS + 1) * 6)
  const mapa = new Float32Array((TRECHOS + 1) * 4)
  const indices: number[] = []
  for (let i = 0; i <= TRECHOS; i++) {
    mapa.set([(i / TRECHOS) * 0.9, 0, (i / TRECHOS) * 0.9, 1], i * 4)
    if (i < TRECHOS) indices.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2)
  }
  fita.setAttribute('position', new THREE.BufferAttribute(posicoes, 3))
  fita.setAttribute('uv', new THREE.BufferAttribute(mapa, 2))
  fita.setIndex(indices)
  const malhaFita = new THREE.Mesh(fita, new THREE.MeshStandardMaterial({ map: desenhos.cordao(), side: THREE.DoubleSide, roughness: 0.8 }))
  malhaFita.castShadow = true
  malhaFita.frustumCulled = false
  cena.add(malhaFita)

  const limites = { esquerda: 0, direita: 0, topo: 0, gancho: 0 }
  const v = new THREE.Vector3()

  let larguraAntes = 0
  function medir() {
    const { clientWidth: l, clientHeight: a } = palco
    if (!l || !a) return
    renderizador.setSize(l, a)
    camera.aspect = l / a
    const distancia = ALTURA / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    camera.position.set(0, 5.1, distancia)
    camera.lookAt(0, 3.45, 0)
    camera.updateProjectionMatrix()
    const largura = ALTURA * camera.aspect
    // Em tela larga o texto ocupa a esquerda e as caixas ficam com o resto.
    const lado = window.matchMedia('(min-width: 62rem)').matches
    limites.direita = largura / 2 - 0.35
    limites.esquerda = lado ? largura * 0.045 : -largura / 2 + 0.35
    limites.topo = ALTURA + 0.4
    limites.gancho = (limites.esquerda + limites.direita) / 2 + (lado ? 0.25 : 0)
    esquerda.position.x = limites.esquerda
    direita.position.x = limites.direita
    const meio = limites.gancho
    sol.position.set(meio - 5, 13, 9)
    sol.target.position.set(meio, 1, 0)
    elos[0]!.position.set(meio, limites.topo, CRACHA.z)
    for (const { corpo } of pecas) corpo.wakeUp()
    for (const elo of elos) elo.wakeUp()
    // Mudou a largura, as paredes mudaram de lugar: arruma a pilha de novo.
    if (l !== larguraAntes) soltar()
    larguraAntes = l
    acordar()
  }

  function soltar() {
    const vao = limites.direita - limites.esquerda
    const colunas = Math.max(2, Math.floor(vao / 1.95))
    pecas.forEach(({ corpo, link }, i) => {
      if (!link) return
      const coluna = i % colunas
      const fila = Math.floor(i / colunas)
      corpo.position.set(
        limites.esquerda + (vao * (coluna + 0.5)) / colunas + (parado ? 0 : (Math.random() - 0.5) * 0.1),
        (parado ? 1 : 7.5) + fila * 2.3 + coluna * (parado ? 0.1 : 0.9),
        -0.35 + (i % 2) * 0.2,
      )
      corpo.quaternion.setFromEuler(0, (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 0.06)
      corpo.velocity.setZero()
      corpo.angularVelocity.setZero()
      corpo.wakeUp()
    })
    // O crachá entra vindo do lado, e o cordão o segura.
    const inclina = parado ? 0 : 0.95
    elos.forEach((elo, i) => {
      if (!i) return
      elo.position.set(limites.gancho + Math.sin(inclina) * ELO * i, limites.topo - Math.cos(inclina) * ELO * i, CRACHA.z)
      elo.velocity.setZero()
      elo.wakeUp()
    })
    const ponta = elos.at(-1)!.position
    corpoCracha.quaternion.setFromEuler(0, 0, inclina)
    corpoCracha.position.set(ponta.x + Math.sin(inclina) * pontoDoCracha.y, ponta.y - Math.cos(inclina) * pontoDoCracha.y, CRACHA.z)
    corpoCracha.velocity.setZero()
    corpoCracha.angularVelocity.set(0, parado ? 0 : 2.5, 0)
    corpoCracha.wakeUp()
    if (parado) for (let i = 0; i < 420; i++) fisica()
    acordar()
  }

  const frenteLocal = new CANNON.Vec3()
  function fisica(tempo?: number) {
    if (corpoCracha.sleepState !== CANNON.Body.SLEEPING) {
      // O crachá pode girar, mas sempre volta a mostrar a frente.
      corpoCracha.quaternion.vmult(CANNON.Vec3.UNIT_Z, frenteLocal)
      corpoCracha.torque.y -= Math.atan2(frenteLocal.x, frenteLocal.z) * 3.2
      corpoCracha.force.z += (CRACHA.z - corpoCracha.position.z) * 4
    }
    if (tempo === undefined) mundo.step(PASSO)
    else mundo.step(PASSO, tempo, 3)
  }

  function desenhar() {
    for (const { corpo, malha } of pecas) {
      const [p, q] = puxando || !parado ? [corpo.interpolatedPosition, corpo.interpolatedQuaternion] : [corpo.position, corpo.quaternion]
      malha.position.set(p.x, p.y, p.z)
      malha.quaternion.set(q.x, q.y, q.z, q.w)
    }
    const curva = new THREE.CatmullRomCurve3(elos.map((e, i) => {
      const p = i && !parado ? e.interpolatedPosition : e.position
      return new THREE.Vector3(p.x, p.y, p.z)
    }))
    for (let i = 0; i <= TRECHOS; i++) {
      const p = curva.getPoint(i / TRECHOS)
      curva.getTangent(i / TRECHOS, v)
      // A fita fica de frente no alto e acompanha o giro do crachá embaixo.
      const giro = malhaCracha.rotation.y * (i / TRECHOS)
      const largo = new THREE.Vector3(-v.y * Math.cos(giro), v.x, v.y * Math.sin(giro)).normalize().multiplyScalar(0.15)
      posicoes.set([p.x - largo.x, p.y - largo.y, p.z - largo.z, p.x + largo.x, p.y + largo.y, p.z + largo.z], i * 6)
    }
    fita.attributes.position!.needsUpdate = true
    fita.computeVertexNormals()
    renderizador.render(cena, camera)
  }

  let quadro = 0
  let antes = 0
  let visivel = true
  function laco(agora: number) {
    quadro = 0
    fisica(Math.min(0.05, (agora - antes) / 1000))
    antes = agora
    desenhar()
    // Com tudo quieto ou fora da tela, para de gastar processador.
    if (visivel && (puxando || mundo.bodies.some((b) => b.type === CANNON.Body.DYNAMIC && b.sleepState !== CANNON.Body.SLEEPING))) {
      quadro = requestAnimationFrame(laco)
    }
  }
  function acordar() {
    if (quadro || !visivel) return
    antes = performance.now()
    quadro = requestAnimationFrame(laco)
  }

  // Pegar, jogar e clicar
  const mao = new CANNON.Body({ type: CANNON.Body.KINEMATIC, collisionFilterGroup: 0, collisionFilterMask: 0 })
  mundo.addBody(mao)
  const raio = new THREE.Raycaster()
  const plano = new THREE.Plane()
  const seta = new THREE.Vector2()
  let puxando: { peca: Peca; laco: CANNON.PointToPointConstraint; x: number; y: number; andou: boolean } | null = null

  function apontar(e: PointerEvent) {
    const caixa = tela.getBoundingClientRect()
    seta.set(((e.clientX - caixa.left) / caixa.width) * 2 - 1, 1 - ((e.clientY - caixa.top) / caixa.height) * 2)
    raio.setFromCamera(seta, camera)
  }
  function achar(e: PointerEvent) {
    apontar(e)
    const [toque] = raio.intersectObjects(pecas.map((p) => p.malha), true)
    if (!toque) return null
    const peca = pecas.find((p) => p.malha === toque.object || p.malha === toque.object.parent)!
    return { peca, ponto: toque.point }
  }

  function apertar(e: PointerEvent) {
    if (e.button) return
    const achado = achar(e)
    if (!achado) return
    const { peca, ponto } = achado
    tela.setPointerCapture(e.pointerId)
    camera.getWorldDirection(v)
    plano.setFromNormalAndCoplanarPoint(v, ponto)
    mao.position.set(ponto.x, ponto.y, ponto.z)
    const local = peca.corpo.pointToLocalFrame(new CANNON.Vec3(ponto.x, ponto.y, ponto.z))
    const laco = new CANNON.PointToPointConstraint(peca.corpo, local, mao, new CANNON.Vec3(), peca.corpo.mass * 130)
    mundo.addConstraint(laco)
    peca.corpo.wakeUp()
    puxando = { peca, laco, x: e.clientX, y: e.clientY, andou: false }
    tela.style.cursor = 'grabbing'
    acordar()
  }
  function mover(e: PointerEvent) {
    if (!puxando) {
      if (e.pointerType === 'mouse') tela.style.cursor = achar(e) ? 'grab' : ''
      return
    }
    if (Math.hypot(e.clientX - puxando.x, e.clientY - puxando.y) > 6) puxando.andou = true
    apontar(e)
    if (!raio.ray.intersectPlane(plano, v)) return
    const z = puxando.peca.link ? THREE.MathUtils.clamp(v.z, FUNDO + 0.7, FRENTE - 0.5) : CRACHA.z
    mao.position.set(THREE.MathUtils.clamp(v.x, limites.esquerda + 0.3, limites.direita - 0.3), THREE.MathUtils.clamp(v.y, 0.3, ALTURA - 0.6), z)
    if (!puxando.peca.link) {
      // A mão não passa do que o cordão estica.
      const alcance = ELO * (elos.length - 1) + puxando.laco.pivotA.distanceTo(pontoDoCracha) - 0.03
      const gancho = elos[0]!.position
      const longe = mao.position.vsub(gancho)
      if (longe.length() > alcance) mao.position.copy(gancho.vadd(longe.scale(alcance / longe.length())))
    }
    puxando.peca.corpo.wakeUp()
    for (const { corpo } of pecas) if (corpo.position.distanceTo(puxando.peca.corpo.position) < 3) corpo.wakeUp()
  }
  function largar(e: PointerEvent) {
    if (!puxando) return
    const { peca, laco, andou } = puxando
    mundo.removeConstraint(laco)
    puxando = null
    tela.style.cursor = ''
    const { velocity } = peca.corpo
    if (velocity.length() > 14) velocity.scale(14 / velocity.length(), velocity)
    if (e.type === 'pointerup' && !andou && peca.link) aoEscolher(peca.link)
    acordar()
  }
  tela.addEventListener('pointerdown', apertar)
  tela.addEventListener('pointermove', mover)
  tela.addEventListener('pointerup', largar)
  tela.addEventListener('pointercancel', largar)

  // A rolagem dá um empurrão no crachá.
  let altura = window.scrollY
  function aoRolar() {
    const quanto = window.scrollY - altura
    altura = window.scrollY
    if (parado || !visivel || puxando) return
    corpoCracha.wakeUp()
    for (const elo of elos) elo.wakeUp()
    corpoCracha.velocity.x += THREE.MathUtils.clamp(quanto * 0.012, -0.5, 0.5)
    acordar()
  }
  window.addEventListener('scroll', aoRolar, { passive: true })

  const olho = new IntersectionObserver(([e]) => {
    visivel = e!.isIntersecting
    if (visivel) acordar()
  })
  olho.observe(palco)
  const regua = new ResizeObserver(medir)

  palco.append(tela)
  medir()
  regua.observe(palco)

  return {
    soltar,
    desmontar() {
      cancelAnimationFrame(quadro)
      quadro = -1
      olho.disconnect()
      regua.disconnect()
      window.removeEventListener('scroll', aoRolar)
      cena.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return
        o.geometry.dispose()
        for (const m of [o.material].flat()) {
          m.map?.dispose()
          m.dispose()
        }
      })
      renderizador.dispose()
      tela.remove()
    },
  }
}
