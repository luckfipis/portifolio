import { useState } from 'react'
import { EMAIL, GITHUB, LINKEDIN } from './perfil'

export function Contato() {
  const [copia, setCopia] = useState<'' | 'ok' | 'falhou'>('')

  async function copiar() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopia('ok')
    } catch {
      setCopia('falhou')
    }
  }

  return (
    <section className="contato" id="contato" aria-labelledby="titulo-contato">
      <div className="largura">
        <div>
          <h2 id="titulo-contato">Tem uma vaga júnior ou de estágio?</h2>
          <p>Front-end ou full stack, remoto ou na região de São Paulo e Osasco.</p>
          <div className="acoes">
            <a className="botao contorno" href={LINKEDIN}>LinkedIn</a>
            <a className="botao contorno" href={GITHUB}>GitHub</a>
          </div>
        </div>
        <div className="etiqueta">
          <dl>
            <div><dt>De</dt><dd>Lucas Pereira<br />Osasco, SP</dd></div>
            <div><dt>Para</dt><dd>Sua equipe</dd></div>
          </dl>
          <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <span className="barras" aria-hidden="true" />
          <button className="botao cheio" onClick={copiar}>Copiar e-mail</button>
          <p role="status">
            {copia === 'ok' && <span className="carimbo">E-mail copiado</span>}
            {copia === 'falhou' && 'Não deu para copiar. Selecione o e-mail acima.'}
          </p>
        </div>
      </div>
    </section>
  )
}
