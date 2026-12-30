# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

pnpm workspaces monorepo (`apps/*`) with a single git repository at the root: do not run `git init` inside an app. The README is written in Portuguese.

- `apps/web`: React 19 + Vite, dev server on http://localhost:5173
- `apps/api`: NestJS 12, http://localhost:3000 (`PORT` overrides it)

Requires Node `^24.15.0 || >=26` and pnpm 12.

## Commands

Run from the root.

```bash
pnpm install
pnpm dev                 # both apps (dev:web / dev:api for one)
pnpm build               # build:web, build:api
pnpm lint                # oxlint in both apps (lint:web, lint:api)
pnpm test                # unit tests in both apps (web components, API units)
pnpm test:e2e            # API e2e tests
pnpm api test src/app.controller.spec.ts    # one test file
pnpm api test -t "Hello World"              # tests matching a name
pnpm api test:watch                         # same commands work with `pnpm web`
pnpm api format          # Prettier; only the API has it
```

Add dependencies to an app with `pnpm web add <pkg>` or `pnpm api add <pkg>`.

Type checking: `pnpm build:web` runs `tsc -b`. The API build excludes `test/` and `*.spec.ts`, and Vitest does not type-check, so use `pnpm api exec tsc --noEmit` to check those.

## Architecture

The two apps are independent: there is no shared package, the API does not enable CORS, and Vite has no proxy. Connecting the front end to the API requires adding one of the two.

The API is still close to its starter template (`AppController`/`AppService` are samples).

## Web

### Atomic design

Components live in `apps/web/src/components/`, one folder per component with its test beside it (`atoms/Button/Button.tsx`, `atoms/Button/Button.test.tsx`).

- `atoms/`: single elements (button, input, label).
- `molecules/`: small groups of atoms with one job (labelled field, search bar).
- `organisms/`: self-contained sections of the interface (header, form, list).
- `templates/`: page layout, receiving content through props or `children`.
- `pages/`: templates filled with real data. Data fetching belongs here, not in the levels below.

A component imports only from levels below its own.

### Styling

Use Tailwind utility classes. Do not add new CSS files or inline styles; keep global CSS to the Tailwind import and theme tokens (`@theme`). Repeated styling becomes a component, not an `@apply` class.

### Tests

Every component has a test covering its essential use: it renders, and its main interaction or variation behaves as the user would see it. A component is not done without it. Query by role, label or text rather than by class name or internal state.

Tests run on Vitest with jsdom, React Testing Library, user-event and jest-dom matchers (`src/test/setup.ts`); globals are enabled. Components that render links need a `MemoryRouter`.

### Routing and assets

- Routes are declared in `src/App.tsx` (React Router, imported from `react-router`). Unknown paths redirect to `/login`.
- Import images from `src/assets/`. `public/` holds the original design exports: copy the ones you need to `src/assets/` with plain kebab-case names.
- Authentication screens share `AuthTemplate`, which takes the banner, title, form and footer.

## API

Read [apps/api/AGENTS.md](apps/api/AGENTS.md) before changing the API: NestJS 12 is likely newer than your training data, and it links to the current docs and first-party packages.

- ESM: relative imports end in `.js` (even from `.ts` files) and `__dirname` does not exist (use `import.meta.dirname`).
- Tests run on Vitest, not Jest: use `vi.fn()`. Globals (`describe`, `it`, `expect`) are enabled. Unit tests are `*.spec.ts` beside the code; e2e tests are `test/*.e2e-spec.ts`.
- `typescript/no-floating-promises` is a lint error.

### REST

The API must follow the REST constraints, including hypermedia (HATEOAS).

Architecture:

- Stateless: each request carries everything needed to process it, including credentials. No server-side sessions.
- Cacheable: every `GET` response declares its cache policy (`Cache-Control`, plus `ETag` where revalidation helps).
- Layered and client-server: clients depend only on the HTTP contract, never on server internals or on whether a proxy sits in between.

Resources and URLs:

- URLs name resources with plural nouns in kebab-case (`/users/{id}/posts`), never actions (`/createUser`). Model an action as a resource (`POST /password-resets`).
- Filtering, sorting and pagination go in the query string.

Methods and status codes:

- `GET` and `HEAD` are safe. `PUT` and `DELETE` are idempotent. `POST` creates or processes. `PUT` replaces the whole resource, `PATCH` changes part of it (`application/merge-patch+json`).
- `201` with a `Location` header on creation, `202` for accepted asynchronous work, `204` when there is no body.
- `400` malformed request, `401` not authenticated, `403` not allowed, `404` not found, `405` method not supported (with `Allow`), `406` and `415` for unsupported media types, `409` conflict, `412` failed precondition, `422` validation failure.
- Never return `200` for an error.

Representations:

- Messages are self-descriptive: correct `Content-Type`, and `Accept` is honoured.
- Resources and collections include `_links`, with at least `self` and the transitions available in the current state. Paginated collections link `next` and `prev`.
- Errors use Problem Details (RFC 9457, `application/problem+json`). Nest's default error body is different, so this needs a global exception filter.

Every endpoint has an e2e test asserting status code, relevant headers and links. The sample `GET /` returns plain text and predates these rules.
