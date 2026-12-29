import { useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { poucoMovimento } from './movimento'

export function Tema() {
  const [escuro, setEscuro] = useState(() => document.documentElement.dataset.theme === 'dark')

  function aplicar() {
    const novo = escuro ? 'light' : 'dark'
    document.documentElement.dataset.theme = novo
    flushSync(() => setEscuro(!escuro))
    try {
      localStorage.setItem('portfolio-theme', novo)
    } catch {
      // Sem armazenamento, o tema vale só para esta visita.
    }
  }

  function trocar(evento: MouseEvent<HTMLButtonElement>) {
    if (!('startViewTransition' in document) || poucoMovimento()) return aplicar()
    // O tema novo se abre em círculo a partir do botão.
    const { left, top, width, height } = evento.currentTarget.getBoundingClientRect()
    const raiz = document.documentElement.style
    raiz.setProperty('--x', `${left + width / 2}px`)
    raiz.setProperty('--y', `${top + height / 2}px`)
    document.startViewTransition(aplicar)
  }

  return <button className="tema" onClick={trocar}>{escuro ? 'Tema claro' : 'Tema escuro'}</button>
}
