import { useState } from 'react'
import { EMAIL, GITHUB, LINKEDIN } from './perfil'

export function Contato() {
  const [copia, setCopia] = useState('')

  async function copiar() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopia('E-mail copiado.')
    } catch {
      setCopia('Não deu para copiar. Selecione o e-mail acima.')
    }
  }

  return (
    <section className="contato" id="contato" aria-labelledby="titulo-contato">
      <div className="largura">
        <h2 id="titulo-contato">Tem uma vaga júnior ou de estágio?</h2>
        <p>Front-end ou full stack, remoto ou na região de São Paulo e Osasco.</p>
        <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div className="acoes">
          <button className="botao claro" onClick={copiar}>Copiar e-mail</button>
          <a className="botao contorno" href={LINKEDIN}>LinkedIn</a>
          <a className="botao contorno" href={GITHUB}>GitHub</a>
        </div>
        <p role="status">{copia}</p>
      </div>
    </section>
  )
}
