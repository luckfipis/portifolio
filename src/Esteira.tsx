import type { CSSProperties } from 'react'
import { OUTROS, PRINCIPAIS } from './projetos'

const CAIXAS = [
  ...PRINCIPAIS.map((p) => ({ nome: p.nome.split(',')[0]!, link: `#${p.id}`, detalhe: p.tecnologias[0]!, cor: p.cor })),
  ...OUTROS.map((o) => ({ nome: o.nome, link: o.site, detalhe: 'Outro projeto', cor: '#5a5376' })),
]

/** A lista aparece duas vezes. Quando a primeira termina de passar, a segunda está no mesmo lugar e a volta não se nota. */
export function Esteira({ parada, trocar }: { parada: boolean; trocar: () => void }) {
  return (
    <div className="esteira" data-parada={parada}>
      <div className="trilho">
        {[0, 1].map((copia) => (
          <ul key={copia} aria-hidden={copia === 1} aria-label={copia === 0 ? 'Projetos na esteira' : undefined}>
            {CAIXAS.map((c) => (
              <li key={c.nome}>
                <a className="caixa" href={c.link} tabIndex={copia === 1 ? -1 : undefined} style={{ '--cor': c.cor } as CSSProperties}>
                  <span className="rotulo-caixa"><b>{c.nome}</b><small>{c.detalhe}</small></span>
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="roletes" aria-hidden="true" />
      <button className="parar" onClick={trocar}>{parada ? 'Ligar movimento' : 'Parar movimento'}</button>
    </div>
  )
}
