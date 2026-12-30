# code-connect

Monorepo com pnpm workspaces.

| App | Pasta | Stack | Endereço em desenvolvimento |
| --- | --- | --- | --- |
| `web` | `apps/web` | React + Vite | http://localhost:5173 |
| `api` | `apps/api` | NestJS | http://localhost:3000 |

## Requisitos

- Node.js 24.15 ou superior
- pnpm 12

## Como começar

```bash
pnpm install
pnpm dev
```

## Comandos (rodar na raiz)

| Comando | O que faz |
| --- | --- |
| `pnpm dev` | Sobe os dois apps juntos |
| `pnpm dev:web` / `pnpm dev:api` | Sobe só um deles |
| `pnpm build` | Compila os dois (`build:web`, `build:api`) |
| `pnpm start:web` / `pnpm start:api` | Executa a versão compilada |
| `pnpm lint` | Lint nos dois (`lint:web`, `lint:api`) |
| `pnpm test` | Testes unitários dos dois apps (componentes do web, unidades da API) |
| `pnpm test:e2e` | Testes e2e da API |

Para qualquer outro script ou para instalar dependências em um app:

```bash
pnpm web add axios
pnpm api add @nestjs/config
pnpm api test:watch
```
