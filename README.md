# Portfólio de Lucas Pereira

[Abrir o site](https://luckfipis.github.io/portifolio/)

![Capa do portfólio](public/capa.png)

Meu portfólio. Os projetos principais nasceram dos lugares onde trabalhei: expedição, troca de turno, estoque, entregas, metas de loja e venda de seguros.

## Como foi feito

A abertura é uma cena 3D com Three.js e cannon-es. Dá para pegar as caixas, jogar e puxar o crachá. Os nomes nas etiquetas vêm de `src/projetos.ts`, então projeto novo ganha caixa sozinho.

O 3D pesa, por isso ele só é baixado depois que o texto já apareceu, e para de rodar quando tudo fica quieto. Sem suporte a 3D, aparece a foto no lugar.

O botão "Usar aqui mesmo" abre o site do projeto dentro da página. Ele só carrega se a pessoa clicar.

As telas que se levantam e a caixa que desce na linha do tempo são CSS puro, ligado à rolagem. Quem pediu menos movimento no sistema vê tudo parado.

## Como rodar

```bash
npm install
npm run dev
npm test
```

Todo envio para a `main` passa pelos testes e vai para o GitHub Pages.

Feito com React, TypeScript, Three.js, Vite e Vitest. Desenvolvido com ajuda de IA (Claude Code).
