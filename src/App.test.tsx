import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it } from 'vitest'
import { App } from './App'
import { EMAIL } from './perfil'
import { OUTROS, PRINCIPAIS } from './projetos'

// O jsdom não desenha a página, então não tem rolagem.
Element.prototype.scrollIntoView = () => {}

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
  expect(screen.getByRole('status').textContent).toBe('E-mail copiado')
})

it('todas as caixas da esteira que levam a um projeto têm destino na página', () => {
  const { container } = render(<App />)
  const links = container.querySelectorAll('.esteira ul:first-child a[href^="#"]')
  expect(links).toHaveLength(PRINCIPAIS.length)
  for (const link of links) expect(container.querySelector(link.getAttribute('href')!)).not.toBeNull()
})

it('a cópia da esteira não aparece para o teclado nem para o leitor de tela', () => {
  render(<App />)
  expect(screen.getAllByRole('link', { name: /Pokédex por geração\s*Outro projeto/i })).toHaveLength(1)
})

it('dá para parar o movimento', async () => {
  const { container } = render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Parar movimento' }))
  expect(container.querySelector('.esteira')).toHaveProperty('dataset.parada', 'true')
  expect(screen.getByRole('button', { name: 'Ligar movimento' })).toBeDefined()
})

it('escolher uma tela mostra só ela', async () => {
  render(<App />)
  const [primeiro] = PRINCIPAIS
  const segunda = primeiro!.telas[1]!
  await userEvent.click(screen.getByRole('button', { name: segunda.rotulo }))
  expect(screen.getByRole('img', { name: 'descricao' in segunda ? segunda.descricao : '' })).toBeDefined()
  expect(screen.getByRole('button', { name: segunda.rotulo }).getAttribute('aria-pressed')).toBe('true')
})
