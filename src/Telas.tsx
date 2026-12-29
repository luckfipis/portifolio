import { useEffect, useRef, useState } from 'react'
import { poucoMovimento } from './movimento'
import type { Projeto } from './projetos'

const TEMPO = 3200

/** Mostra o projeto funcionando. Só troca sozinho enquanto está visível, e para de vez quando a pessoa escolhe uma tela. */
export function Telas({ projeto, parada }: { projeto: Projeto; parada: boolean }) {
  const [atual, setAtual] = useState(0)
  const [escolheu, setEscolheu] = useState(false)
  const [visivel, setVisivel] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)
  const quantas = projeto.telas.length

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const olho = new IntersectionObserver(([e]) => setVisivel(e!.isIntersecting), { threshold: 0.5 })
    olho.observe(caixa.current!)
    return () => olho.disconnect()
  }, [])

  const girando = visivel && !parada && !escolheu && !poucoMovimento()
  useEffect(() => {
    if (!girando) return
    const relogio = setInterval(() => setAtual((n) => (n + 1) % quantas), TEMPO)
    return () => clearInterval(relogio)
  }, [girando, quantas])

  return (
    <div className="telas" ref={caixa}>
      <div className="visor">
        {projeto.telas.map((tela, i) => (
          <div key={tela.rotulo} className="tela" data-ativa={i === atual} aria-hidden={i !== atual}>
            {'imagem' in tela ? (
              <img src={tela.imagem} alt={tela.descricao} width={1120} height={700} loading="lazy" />
            ) : (
              <div className="terminal">
                <pre>{tela.pedido}</pre>
                <pre className="resposta" data-ok={tela.status.startsWith('2')}><b>{tela.status}</b>{'\n'}{tela.resposta}</pre>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="seletor" role="group" aria-label={`Telas de ${projeto.nome}`}>
        {projeto.telas.map((tela, i) => (
          <button key={tela.rotulo} aria-pressed={i === atual} data-girando={girando} onClick={() => { setAtual(i); setEscolheu(true) }}>{tela.rotulo}</button>
        ))}
      </div>
    </div>
  )
}
