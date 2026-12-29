import { useEffect, useRef, useState } from 'react'
import lucas from './imagens/lucas.webp'
import { poucoMovimento } from './movimento'
import { OUTROS, PRINCIPAIS } from './projetos'
import type { montarCena } from './cena'

const CAIXAS = [
  ...PRINCIPAIS.map((p) => ({ nome: p.nome.split(',')[0]!, link: `#${p.id}`, detalhe: p.tecnologias[0]!, cor: p.cor, grande: true })),
  ...OUTROS.map((o) => ({ nome: o.nome, link: o.site, detalhe: '', cor: '#1746d1', grande: false })),
]

function abrir(link: string) {
  if (link.startsWith('#')) document.querySelector(link)?.scrollIntoView()
  else window.open(link, '_blank', 'noopener')
}

/**
 * A cena 3D é um extra: os mesmos projetos estão em links comuns mais abaixo.
 * Ela é baixada depois do texto, e sem WebGL fica só a foto.
 */
export function Galpao() {
  const palco = useRef<HTMLDivElement>(null)
  const cena = useRef<Awaited<ReturnType<typeof montarCena>>>(null)
  const [estado, setEstado] = useState<'carregando' | 'pronta' | 'sem3d'>('carregando')

  useEffect(() => {
    if (!('WebGLRenderingContext' in window)) return setEstado('sem3d')
    let saiu = false
    import('./cena')
      .then((m) => (saiu ? null : m.montarCena(palco.current!, { caixas: CAIXAS, foto: lucas, parado: poucoMovimento(), aoEscolher: abrir })))
      .then((pronta) => {
        if (!pronta) return
        if (saiu) return pronta.desmontar()
        cena.current = pronta
        setEstado('pronta')
      })
      .catch(() => !saiu && setEstado('sem3d'))
    return () => {
      saiu = true
      cena.current?.desmontar()
      cena.current = null
    }
  }, [])

  return (
    <>
      <div className="palco" hidden={estado === 'sem3d'} ref={palco} role="img" aria-label="Crachá de Lucas Pereira, desenvolvedor front-end, com foto, na frente de caixas de papelão com os nomes dos projetos." />
      {estado === 'sem3d' && <img className="foto-simples" src={lucas} alt="Lucas Pereira" width={640} height={820} />}
      {estado !== 'sem3d' && (
        <p className="dica" data-pronta={estado === 'pronta'}>
          Pode pegar as caixas e jogar. Se clicar, abre o projeto.{' '}
          <button onClick={() => cena.current?.soltar()} disabled={estado !== 'pronta'}>Derrubar tudo de novo</button>
        </p>
      )}
    </>
  )
}
