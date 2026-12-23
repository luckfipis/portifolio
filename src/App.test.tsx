import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it } from 'vitest'
import { App } from './App'
import { EMAIL } from './perfil'
import { OUTROS, PRINCIPAIS } from './projetos'

afterEach(cleanup)

it('mostra todos os projetos com link para o código', () => {
  render(<App />)
  for (const { nome, codigo } of [...PRINCIPAIS, ...OUTROS]) {
    const links = screen.getAllByRole('link', { name: new RegExp(`código de ${nome}`, 'i') })
    expect(links.map((l) => l.getAttribute('href'))).toContain(codigo)
  }
})

it('não repete projeto nem endereço', () => {
  const codigos = [...PRINCIPAIS, ...OUTROS].map((p) => p.codigo)
  expect(new Set(codigos).size).toBe(codigos.length)
})

it('o menu leva a seções que existem', () => {
  const { container } = render(<App />)
  for (const link of container.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]:not(.nome)')) {
    expect(container.querySelector(link.getAttribute('href')!)).not.toBeNull()
  }
})

it('troca o tema e lembra da escolha', async () => {
  document.documentElement.dataset.theme = 'light'
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Tema escuro' }))
  expect(document.documentElement.dataset.theme).toBe('dark')
  expect(localStorage.getItem('portfolio-theme')).toBe('dark')
})

it('copia o e-mail e avisa', async () => {
  const pessoa = userEvent.setup()
  render(<App />)
  await pessoa.click(screen.getByRole('button', { name: 'Copiar e-mail' }))
  expect(await navigator.clipboard.readText()).toBe(EMAIL)
  expect(screen.getByRole('status').textContent).toBe('E-mail copiado.')
})
