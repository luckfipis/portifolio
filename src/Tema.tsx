import { useState } from 'react'

export function Tema() {
  const [escuro, setEscuro] = useState(() => document.documentElement.dataset.theme === 'dark')

  function trocar() {
    const novo = escuro ? 'light' : 'dark'
    document.documentElement.dataset.theme = novo
    setEscuro(!escuro)
    try {
      localStorage.setItem('portfolio-theme', novo)
    } catch {
      // Sem armazenamento, o tema vale só para esta visita.
    }
  }

  return <button className="tema" onClick={trocar}>{escuro ? 'Tema claro' : 'Tema escuro'}</button>
}
