import { Fragment, useState, type CSSProperties } from 'react'
import { Contato } from './Contato'
import { Cracha } from './Cracha'
import { Esteira } from './Esteira'
import { EXPERIENCIA, FORMACAO, LINKEDIN, TECNOLOGIAS } from './perfil'
import { OUTROS, PRINCIPAIS } from './projetos'
import { Telas } from './Telas'
import { Tema } from './Tema'

const FRASE = ['Já trabalhei na expedição,', 'cuidei das metas de uma loja', 'e vendi seguros. Hoje faço', 'sistemas para esse trabalho.']
const ordem = (i: number) => ({ '--i': i }) as CSSProperties

export function App() {
  const [parada, setParada] = useState(false)

  return (
    <>
      <a className="pular" href="#projetos">Pular para os projetos</a>
      <header className="capa">
        <div className="barra-do-topo">
          <nav className="largura" aria-label="Seções">
            <a className="nome" href="#">Lucas Pereira</a>
            <a href="#projetos">Projetos</a>
            <a href="#experiencia">Experiência</a>
            <a href="#contato">Contato</a>
            <Tema />
          </nav>
        </div>
        <div className="largura abertura">
          <div className="chamada">
            <h1>{FRASE.map((linha, i) => <span key={linha} style={ordem(i)}><span>{linha} </span></span>)}</h1>
            <p>
              Sou desenvolvedor front-end em Osasco, SP. Programo em React e TypeScript, estudo Análise e
              Desenvolvimento de Sistemas e procuro minha primeira vaga na área.
            </p>
            <div className="acoes">
              <a className="botao claro" href="#projetos">Ver projetos</a>
              <a className="botao contorno" href={LINKEDIN}>LinkedIn</a>
            </div>
          </div>
          <Cracha />
        </div>
        <Esteira parada={parada} trocar={() => setParada(!parada)} />
      </header>

      <main>
        <section className="largura" id="projetos" aria-labelledby="titulo-projetos">
          <h2 id="titulo-projetos">Projetos que saíram do trabalho</h2>
          <div className="pilha">
            {PRINCIPAIS.map((p, i) => (
              <Fragment key={p.id}>
                {/* O painel fica preso no topo ao rolar. Este ponto fixo é o destino certo dos links. */}
                <span className="ancora" id={p.id} />
                <article
                  className="projeto"
                  style={{ ...ordem(i), background: p.cor }}
                  onFocus={(e) => {
                    // Pelo teclado, traz de volta um painel que está embaixo de outro.
                    if (e.target.matches(':focus-visible')) document.getElementById(p.id)?.scrollIntoView()
                  }}
                >
                  <Telas projeto={p} parada={parada} />
                  <div className="texto">
                    <p className="origem">{p.origem}</p>
                    <h3>{p.nome}</h3>
                    <p>{p.resumo}</p>
                    <p className="decisao">{p.decisao}</p>
                    <ul className="tecnologias" aria-label="Tecnologias">{p.tecnologias.map((t) => <li key={t}>{t}</li>)}</ul>
                    <p className="links">
                      {p.site && <a className="botao claro" href={p.site} aria-label={`Abrir o site ${p.nome}`}>Abrir o site</a>}
                      <a className={p.site ? 'botao contorno' : 'botao claro'} href={p.codigo} aria-label={`Ver o código de ${p.nome}`}>Ver o código</a>
                    </p>
                  </div>
                </article>
              </Fragment>
            ))}
          </div>

          <h3 className="titulo-outros">Outros projetos</h3>
          <ul className="outros">
            {OUTROS.map((o) => (
              <li key={o.nome}>
                <a href={o.site}>{o.nome}</a>
                <span>{o.resumo}</span>
                <a href={o.codigo} aria-label={`Código de ${o.nome}`}>Código</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="largura" id="experiencia" aria-labelledby="titulo-experiencia">
          <h2 id="titulo-experiencia">A rota até aqui</h2>
          <div className="rota">
            <span className="caminho" aria-hidden="true"><i /><b /></span>
            <ol>
              {EXPERIENCIA.map((e) => (
                <li key={e.empresa}>
                  <span className="periodo">{e.periodo}</span>
                  <h3>{e.cargo}, {e.empresa}</h3>
                  <p>{e.feito}</p>
                </li>
              ))}
              <li>
                <span className="periodo">Próxima parada</span>
                <h3>Primeira vaga em desenvolvimento</h3>
                <p>Levo para a equipe o que aprendi com prazo, meta e cliente. <a href="#contato">Falar comigo</a></p>
              </li>
            </ol>
          </div>
          <div className="duas">
            <div>
              <h2>Formação</h2>
              <ul className="lista">
                {FORMACAO.map((f) => <li key={f.curso}><b>{f.curso}</b><br />{f.onde}, {f.quando}</li>)}
              </ul>
            </div>
            <div>
              <h2>O que já usei em projetos</h2>
              <ul className="lista">
                {TECNOLOGIAS.map((t) => <li key={t.area}><b>{t.area}</b><br />{t.itens}</li>)}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Contato />
    </>
  )
}
