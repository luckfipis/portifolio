# Portfólio de Lucas Pereira

[Abrir o site](https://luckfipis.github.io/portifolio/)

![Capa do portfólio](public/capa.png)

Cada projeto aparece junto do trabalho em que o problema surgiu: expedição, vendas, seguros e entregas.

## Escolhas

- **O visual vem do trabalho.** A foto é um crachá, os projetos passam numa esteira e a experiência é uma rota.
- **O crachá é um pêndulo de verdade.** Dá para puxar e soltar. A conta de mola e atrito está em `src/Cracha.tsx`, sem biblioteca, e para de rodar quando ele fica quieto.
- **Animação com CSS sempre que dá.** A rota e as entradas seguem a rolagem com `animation-timeline`. Em navegador sem esse recurso, a página aparece pronta.
- **Movimento é opcional.** Um botão para a esteira e as telas, e quem pede menos movimento no sistema não vê nenhuma animação.
- **Uma lista só.** Os projetos ficam em `src/projetos.ts`. Para lançar um novo, basta acrescentar um item e uma imagem.
- **Tema claro e escuro.** Segue o sistema e lembra da escolha de quem visita.
- **Vite no lugar do Create React App**, que parou de receber novidades, e TypeScript no lugar de JavaScript.

## Como rodar

```bash
npm install
npm run dev
npm test
```

Cada envio para a `main` roda os testes e publica no GitHub Pages.

Feito com React, TypeScript, Vite e Vitest. Desenvolvido com ajuda de IA (Claude Code).
