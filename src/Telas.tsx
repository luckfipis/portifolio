import { useEffect, useRef, useState } from 'react'
import { poucoMovimento } from './movimento'
import type { Projeto } from './projetos'

const TEMPO = 3600

/**
 * O projeto funcionando: telas que se alternam ou o próprio site, aberto aqui dentro.
 * As telas só giram enquanto estão visíveis e param de vez quando a pessoa escolhe uma.
 */
export function Telas({ projeto }: { projeto: Projeto }) {
  const [atual, setAtual] = useState(0)
  const [escolheu, setEscolheu] = useState(false)
  const [visivel, setVisivel] = useState(false)
  const [usando, setUsando] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)
  const quantas = projeto.telas.length

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const olho = new IntersectionObserver(([e]) => setVisivel(e!.isIntersecting), { threshold: 0.5 })
    olho.observe(caixa.current!)
    return () => olho.disconnect()
  }, [])

  const girando = visivel && !escolheu && !usando && !poucoMovimento()
  useEffect(() => {
    if (!girando) return
    const relogio = setInterval(() => setAtual((n) => (n + 1) % quantas), TEMPO)
    return () => clearInterval(relogio)
  }, [girando, quantas])

  return (
    <div className="telas" ref={caixa} data-terminal={!projeto.site}>
      <div className="comandos">
        <div className="seletor" role="group" aria-label={`Telas de ${projeto.nome}`}>
          {projeto.telas.map((tela, i) => (
            <button
              key={tela.rotulo}
              aria-pressed={!usando && i === atual}
              data-girando={girando}
              onClick={() => {
                setAtual(i)
                setEscolheu(true)
                setUsando(false)
              }}
            >
              {tela.rotulo}
            </button>
          ))}
        </div>
        {projeto.site && (
          <button className="usar" aria-pressed={usando} onClick={() => setUsando(!usando)}>
            {usando ? 'Voltar às telas' : 'Usar aqui mesmo'}
          </button>
        )}
      </div>
      <div className="visor">
        {usando && projeto.site ? (
          <iframe src={projeto.site} title={`${projeto.nome} funcionando`} />
        ) : (
          projeto.telas.map((tela, i) => (
            <div key={tela.rotulo} className="tela" data-ativa={i === atual} aria-hidden={i !== atual}>
              {'imagem' in tela ? (
                <img src={tela.imagem} alt={tela.descricao} width={1280} height={800} loading="lazy" />
              ) : (
                <div className="terminal">
                  <pre>{tela.pedido}</pre>
                  <pre className="resposta" data-ok={tela.status.startsWith('2')}><b>{tela.status}</b>{'\n'}{tela.resposta}</pre>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
