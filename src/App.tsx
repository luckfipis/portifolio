import type { CSSProperties } from 'react'
import { Contato } from './Contato'
import { Galpao } from './Galpao'
import { EXPERIENCIA, FORMACAO, LINKEDIN, TECNOLOGIAS } from './perfil'
import { OUTROS, PRINCIPAIS } from './projetos'
import { Telas } from './Telas'
import { Tema } from './Tema'

const FRASE = ['O cara da', 'expedição', 'que também', 'programa.']

export function App() {
  return (
    <>
      <a className="pular" href="#projetos">Pular para os projetos</a>
      <header className="capa">
        <nav className="largura" aria-label="Seções">
          <a className="nome" href="#">Lucas Pereira</a>
          <a href="#projetos">Projetos</a>
          <a href="#experiencia">Experiência</a>
          <a href="#contato">Contato</a>
          <Tema />
        </nav>
        <div className="largura chamada">
          <h1>{FRASE.map((linha, i) => <span key={linha} style={{ '--i': i } as CSSProperties}><span>{linha} </span></span>)}</h1>
          <p>
            Oi, eu sou o Lucas, de Osasco. Trabalho com logística, já liderei a venda de seguros numa loja e faço
            faculdade de Análise e Desenvolvimento de Sistemas. Programo em React e TypeScript e estou atrás da minha
            primeira vaga como dev front-end.
          </p>
          <div className="acoes">
            <a className="botao laranja" href="#projetos">Ver projetos</a>
            <a className="botao contorno" href={LINKEDIN}>LinkedIn</a>
          </div>
        </div>
        <Galpao />
      </header>

      <main>
        <section id="projetos" aria-labelledby="titulo-projetos">
          <div className="largura abre-projetos">
            <h2 id="titulo-projetos">Fiz esses pensando nos lugares onde trabalhei</h2>
            <p>Dá para usar quatro deles aqui na página. O outro é uma API, então coloquei exemplos do que ela responde.</p>
          </div>
          {PRINCIPAIS.map((p) => (
            <article className="projeto" id={p.id} key={p.id} style={{ background: p.cor }}>
              <div className="largura">
                <div className="cabeca">
                  <h3>{p.nome}</h3>
                  <div>
                    <p>{p.resumo}</p>
                    <p className="acoes">
                      {p.site && <a className="botao laranja" href={p.site} aria-label={`Abrir o site ${p.nome}`}>Abrir o site</a>}
                      <a className={p.site ? 'botao contorno' : 'botao laranja'} href={p.codigo} aria-label={`Ver o código de ${p.nome}`}>Ver o código</a>
                    </p>
                  </div>
                </div>
                <Telas projeto={p} />
                <dl className="detalhes">
                  <div><dt>De onde tirei a ideia</dt><dd>{p.origem}</dd></div>
                  <div><dt>O que eu decidi no código</dt><dd>{p.decisao}</dd></div>
                  <div><dt>Feito com</dt><dd>{p.tecnologias.join(', ')}</dd></div>
                </dl>
              </div>
            </article>
          ))}
        </section>

        <section className="largura espaco" aria-labelledby="titulo-outros">
          <h2 id="titulo-outros">Também fiz esses</h2>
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

        <section className="largura espaco" id="experiencia" aria-labelledby="titulo-experiencia">
          <h2 id="titulo-experiencia">Por onde eu já passei</h2>
          <div className="rota">
            <span className="caminho" aria-hidden="true"><i /><b /></span>
            <ol>
              {EXPERIENCIA.map((e) => (
                <li key={e.empresa}>
                  <span className="periodo">{e.periodo}</span>
                  <div>
                    <h3>{e.cargo}</h3>
                    <p className="empresa">{e.empresa}</p>
                    <p>{e.feito}</p>
                  </div>
                  <p className="virou">
                    <span>Me deu a ideia de</span>
                    {PRINCIPAIS.filter((p) => e.virou.includes(p.id)).map((p) => <a key={p.id} href={`#${p.id}`}>{p.nome.split(',')[0]}</a>)}
                  </p>
                </li>
              ))}
              <li>
                <span className="periodo">Agora</span>
                <div>
                  <h3>Minha primeira vaga como dev</h3>
                  <p>Já trabalhei com prazo, meta e cliente. Agora quero entrar num time de desenvolvimento.</p>
                </div>
                <p className="virou"><a href="#contato">Me chama</a></p>
              </li>
            </ol>
          </div>
        </section>

        <div className="largura duas">
          <section aria-labelledby="titulo-formacao">
            <h2 id="titulo-formacao">O que estudei</h2>
            <ul>{FORMACAO.map((f) => <li key={f.curso}><b>{f.curso}</b>{f.onde}, {f.quando}</li>)}</ul>
          </section>
          <section aria-labelledby="titulo-tecnologias">
            <h2 id="titulo-tecnologias">O que já usei</h2>
            <ul>{TECNOLOGIAS.map((t) => <li key={t.area}><b>{t.area}</b>{t.itens}</li>)}</ul>
          </section>
        </div>
      </main>
      <Contato />
    </>
  )
}
