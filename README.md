# Dev10x Website

Site oficial da Dev10x, publicado a partir da proposta vencedora da rodada de
design executada pelo Symphony.

## Proposta vencedora

**Sessão Codex — GPT-5.6 Sol / high**

A proposta foi escolhida pelo equilíbrio entre identidade da marca, clareza da
narrativa, hierarquia visual, responsividade e apresentação das evidências. A
decisão completa está em [docs/round-decision.md](docs/round-decision.md).

## Visão geral

![Hero do site Dev10x](docs/screenshots/hero.png)

O site apresenta a jornada Dev10x da tarefa até a revisão:

1. definição da tarefa e dos critérios;
2. escolha e execução do agente;
3. isolamento do workspace;
4. preview navegável;
5. captura de evidências;
6. revisão com contexto preservado.

![Fluxo de execução](docs/screenshots/execution-flow.png)

## Evidências

As capturas abaixo foram produzidas pelo E2E real da proposta vencedora.

![Seção de evidências](docs/screenshots/evidence.png)

<details>
  <summary>Ver página completa em viewport mobile</summary>
  <br />
  <img
    src="docs/screenshots/mobile-full.png"
    alt="Página completa do site Dev10x em viewport mobile"
    width="390"
  />
</details>

## Desenvolvimento local

Requisitos:

- Node.js 20 ou mais recente;
- npm 10 ou mais recente.

```bash
npm ci
npm run dev
```

O Vite disponibiliza o endereço local no terminal.

## Validação

```bash
npm run build
npm run test:e2e
```

O teste E2E cobre a navegação principal, identidade Dev10x, seções de fluxo,
agentes e evidências, integridade mobile e ausência de overflow horizontal.

## Estrutura

```text
src/                 aplicação React e estilos
public/dev10x/       logos, ícones e favicons oficiais
tests/e2e/            especificação Playwright
docs/screenshots/    capturas reais da proposta vencedora
docs/round-decision.md
```

## Marca

A identidade visual usa exclusivamente a marca **Dev10x** e sua paleta oficial:

- `#0F172A` — ink;
- `#7C3AED` — violet;
- `#2563EB` — blue;
- `#38BDF8` — cyan;
- `#FFFFFF` — white.
