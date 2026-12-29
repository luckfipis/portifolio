import { useEffect, useRef, type PointerEvent } from 'react'
import lucas from './imagens/lucas.webp'
import { poucoMovimento } from './movimento'

const LIMITE = 38

/** Crachá pendurado: um pêndulo com atrito. Puxar muda o ângulo, soltar deixa balançar até parar. */
export function Cracha() {
  const pendulo = useRef<HTMLDivElement>(null)
  const estado = useRef({ angulo: 0, velocidade: 0, puxando: false, quadro: 0, antes: 0 })

  function desenhar() {
    pendulo.current!.style.rotate = `${estado.current.angulo}deg`
  }

  function passo(agora: number) {
    const e = estado.current
    e.quadro = 0
    if (!pendulo.current) return
    const segundos = Math.min(0.032, (agora - e.antes) / 1000 || 0.016)
    e.antes = agora
    if (!e.puxando) {
      e.velocidade += (-26 * e.angulo - 1.5 * e.velocidade) * segundos
      e.angulo += e.velocidade * segundos
    }
    desenhar()
    // Parado, não gasta mais nada do computador.
    if (!e.puxando && Math.abs(e.angulo) < 0.05 && Math.abs(e.velocidade) < 0.05) return
    e.quadro = requestAnimationFrame(passo)
  }

  function acordar() {
    const e = estado.current
    if (e.quadro) return
    e.antes = performance.now()
    e.quadro = requestAnimationFrame(passo)
  }

  useEffect(() => {
    if (poucoMovimento()) return
    const e = estado.current
    e.angulo = 20
    desenhar()
    acordar()
    let altura = window.scrollY
    const aoRolar = () => {
      const quanto = window.scrollY - altura
      altura = window.scrollY
      if (altura > window.innerHeight || e.puxando) return
      e.velocidade = Math.max(-60, Math.min(60, e.velocidade + quanto * 0.25))
      acordar()
    }
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => {
      window.removeEventListener('scroll', aoRolar)
      cancelAnimationFrame(e.quadro)
      e.quadro = 0
    }
  }, [])

  function puxar(evento: PointerEvent<HTMLDivElement>) {
    const e = estado.current
    if (!e.puxando) return
    const topo = pendulo.current!.parentElement!.getBoundingClientRect()
    const angulo = -Math.atan2(evento.clientX - (topo.left + topo.width / 2), Math.max(60, evento.clientY - topo.top)) * (180 / Math.PI)
    const novo = Math.max(-LIMITE, Math.min(LIMITE, angulo))
    e.velocidade = (novo - e.angulo) * 12
    e.angulo = novo
  }

  function soltar() {
    estado.current.puxando = false
    if (poucoMovimento()) {
      estado.current.angulo = 0
      desenhar()
    }
  }

  return (
    <div className="gancho">
      <div
        className="pendulo"
        ref={pendulo}
        onPointerDown={(evento) => {
          evento.currentTarget.setPointerCapture(evento.pointerId)
          estado.current.puxando = true
          acordar()
        }}
        onPointerMove={puxar}
        onPointerUp={soltar}
        onPointerCancel={soltar}
      >
        <span className="cordao" />
        <span className="presilha" />
        <div className="cracha">
          <img src={lucas} alt="Lucas Pereira" width={640} height={820} draggable={false} />
          <p><b>Lucas Pereira</b>Desenvolvedor front-end</p>
          <span className="barras" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
