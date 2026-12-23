# Portfólio de Lucas Pereira

[Abrir o site](https://luckfipis.github.io/portifolio/)

![Capa do portfólio](public/capa.png)

Cada projeto aparece junto do trabalho em que o problema surgiu: expedição, vendas, seguros e entregas.

## Escolhas

- **Pouca coisa na tela.** A versão anterior tinha cursor animado, contadores e barras de porcentagem. Saíram, porque atrasavam a leitura e não diziam nada sobre os projetos.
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
