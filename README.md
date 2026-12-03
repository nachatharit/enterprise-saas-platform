# Enterprise SaaS Management Platform

A multi-tenant SaaS management platform — organizations, users, role-based access control,
projects, tasks, notifications, audit logs and file uploads — built as a production-grade
full-stack reference project.

> **Status: in active development.** Phase 2 (project foundation) is complete. Domain features
> land phase by phase; see [Roadmap](#roadmap). This README only documents what actually works.

## Technology stack

| Layer    | Technology                                                                           |
| -------- | ------------------------------------------------------------------------------------ |
| Frontend | Vue 3, TypeScript, Vite, Vuetify 3, Pinia, Vue Router, Axios                         |
| Backend  | Node.js 26, NestJS 12 (ESM), TypeScript, REST, Swagger / OpenAPI                     |
| Data     | PostgreSQL 17, Prisma 7 (driver adapter `pg`), Redis 8                               |
| Testing  | Vitest, Vue Test Utils, Supertest (integration tests against real Postgres/Redis)    |
| DevOps   | Docker (multi-stage), Docker Compose, Nginx, GitHub Actions                          |
| Quality  | ESLint (type-aware), Prettier, Husky, lint-staged, commitlint (Conventional Commits) |

## Architecture

```mermaid
flowchart LR
  Browser["Vue 3 SPA"] --> Nginx["Nginx"]
  Nginx -->|"/api/*"| API["NestJS API"]
  API --> PG[("PostgreSQL")]
  API --> Redis[("Redis")]
```

Details: [docs/architecture.md](docs/architecture.md) · Database design:
[docs/er-diagram.md](docs/er-diagram.md) · Decisions: [docs/decisions](docs/decisions)

## Repository layout

```
backend/              NestJS API (src/config, src/infrastructure, src/modules, prisma/, test/)
frontend/             Vue 3 SPA (src/api, src/pages, src/layouts, src/plugins, src/router)
docker/nginx/         Nginx config for the production-like stack
docs/                 Architecture, ER diagram, ADRs
.github/workflows/    CI pipeline
docker-compose.yml    Full stack (Postgres, Redis, API, Nginx + SPA)
docker-compose.dev.yml  Postgres + Redis only, for local development
```

## Getting started

### Prerequisites

- Node.js 26 LTS (`nvm use` reads `.nvmrc`)
- pnpm 12 (`npm install -g pnpm@12`)
- Docker Desktop (Compose v2)

### Option A — run everything in Docker

```bash
cp .env.example .env
docker compose up -d --build
```

| URL                                 | What                |
| ----------------------------------- | ------------------- |
| http://localhost:8080               | Web app             |
| http://localhost:8080/api/docs      | Swagger UI          |
| http://localhost:8080/api/v1/health | Health (DB + Redis) |

### Option B — local development with hot reload

```bash
cp .env.example .env
pnpm install
pnpm db:up          # Postgres + Redis in Docker
pnpm dev            # API on :3000, SPA on :5173 (proxies /api)
```

## Environment configuration

All variables are documented in [`.env.example`](.env.example). The API validates its
environment with Zod at startup and refuses to boot on missing or malformed values.

| Variable          | Purpose                                                 |
| ----------------- | ------------------------------------------------------- |
| `DATABASE_URL`    | PostgreSQL connection string                            |
| `REDIS_URL`       | Redis connection string                                 |
| `CORS_ORIGINS`    | Comma-separated browser origins allowed to call the API |
| `LOG_LEVEL`       | `fatal` · `error` · `warn` · `info` · `debug` · `trace` |
| `SWAGGER_ENABLED` | Expose `/api/docs`                                      |

## Quality checks

```bash
pnpm lint           # ESLint (backend + frontend)
pnpm typecheck      # tsc / vue-tsc
pnpm test           # unit tests
pnpm --filter @esp/backend test:e2e   # integration tests (needs `pnpm db:up`)
pnpm build
```

CI runs the same steps on every push and pull request, with Postgres and Redis as service
containers, then builds both Docker images.

## Roadmap

- [x] **Phase 1** — Requirements, architecture, database design
- [x] **Phase 2** — Monorepo, NestJS + Prisma + Redis, Vue + Vuetify, Docker, Nginx, CI
- [ ] **Phase 3** — Schema & migrations, auth with refresh-token rotation, RBAC, domain APIs, Swagger
- [ ] **Phase 4** — Dashboard, user/role/project/task management UI
- [ ] **Phase 5** — Test coverage expansion, security review
- [ ] **Phase 6** — Production compose, deployment guide
- [ ] **Phase 7** — Screenshots, demo data, final documentation

## License

[MIT](LICENSE)
