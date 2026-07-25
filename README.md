# Dev10x Website

Landing page oficial da Dev10x, construída com React, TypeScript e Vite.

Este projeto nasceu como o resultado vencedor do benchmark visual de agentes
do Symphony: `session-codex-gpt5.6.terra-medium`, avaliado com 97/100.

## Desenvolvimento

```bash
npm install
npm run dev
```

O preview local estará disponível em `http://localhost:5173`.

## Validação

```bash
npm run build
npm run test:e2e
```

Os testes E2E usam Playwright e validam conteúdo, navegação, responsividade e
ausência de overflow horizontal.
