import { Contato } from './Contato'
import lucas from './imagens/lucas.webp'
import { EXPERIENCIA, FORMACAO, LINKEDIN, TECNOLOGIAS } from './perfil'
import { OUTROS, PRINCIPAIS } from './projetos'
import { Tema } from './Tema'

export function App() {
  return (
    <>
      <a className="pular" href="#projetos">Pular para os projetos</a>
      <header className="capa">
        <div className="largura">
          <nav aria-label="Seções">
            <a className="nome" href="#">Lucas Pereira</a>
            <a href="#projetos">Projetos</a>
            <a href="#experiencia">Experiência</a>
            <a href="#contato">Contato</a>
            <Tema />
          </nav>
          <div className="abertura">
            <div>
              <h1>Já trabalhei na expedição, cuidei das metas de uma loja e vendi seguros. Hoje faço sistemas para esse trabalho.</h1>
              <p>
                Sou desenvolvedor front-end em Osasco, SP. Programo em React e TypeScript, estudo Análise e
                Desenvolvimento de Sistemas e procuro minha primeira vaga na área.
              </p>
              <div className="acoes">
                <a className="botao claro" href="#projetos">Ver projetos</a>
                <a className="botao contorno" href={LINKEDIN}>LinkedIn</a>
              </div>
            </div>
            <img src={lucas} alt="Lucas Pereira" width={500} height={790} />
          </div>
        </div>
      </header>

      <main>
        <section className="largura" id="projetos" aria-labelledby="titulo-projetos">
          <h2 id="titulo-projetos">Projetos que saíram do trabalho</h2>
          {PRINCIPAIS.map((p, i) => (
            <article className="projeto" key={p.nome}>
              <a className="foto" href={p.site ?? p.codigo} tabIndex={-1} aria-hidden="true">
                <img src={p.imagem} alt={p.descricaoDaImagem} width={1120} height={700} loading={i === 0 ? 'eager' : 'lazy'} />
              </a>
              <div>
                <p className="origem">{p.origem}</p>
                <h3>{p.nome}</h3>
                <p>{p.resumo}</p>
                <p className="decisao">{p.decisao}</p>
                <ul className="tecnologias" aria-label="Tecnologias">{p.tecnologias.map((t) => <li key={t}>{t}</li>)}</ul>
                <p className="links">
                  {p.site && <a className="botao cheio" href={p.site} aria-label={`Abrir o site ${p.nome}`}>Abrir o site</a>}
                  <a className={p.site ? 'botao linha' : 'botao cheio'} href={p.codigo} aria-label={`Ver o código de ${p.nome}`}>Ver o código</a>
                </p>
              </div>
            </article>
          ))}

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
          <h2 id="titulo-experiencia">De onde eu venho</h2>
          <ol className="experiencia">
            {EXPERIENCIA.map((e) => (
              <li key={e.empresa}>
                <span className="periodo">{e.periodo}</span>
                <div>
                  <h3>{e.cargo}, {e.empresa}</h3>
                  <p>{e.feito}</p>
                </div>
              </li>
            ))}
          </ol>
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
