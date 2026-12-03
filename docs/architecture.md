# System Architecture

## Runtime topology

```mermaid
flowchart LR
  Browser["Browser<br/>Vue 3 SPA · Pinia · Vuetify"] -->|HTTPS| Nginx

  subgraph Docker Compose
    Nginx["Nginx :80<br/>static SPA + reverse proxy"]
    API["NestJS API :3000<br/>/api/v1"]
    PG[("PostgreSQL 17")]
    Redis[("Redis 8")]
    Uploads[["uploads volume"]]
  end

  Nginx -->|"/"| Nginx
  Nginx -->|"/api/*"| API
  API -->|Prisma| PG
  API -->|"rate limit · cache · pub/sub"| Redis
  API --> Uploads
```

The SPA and the API share one origin behind Nginx. That removes CORS in production and lets the
refresh-token cookie be `HttpOnly; Secure; SameSite=Strict`. In development, Vite proxies `/api`
to the API so the browser sees the same origin model.

## Request pipeline (backend)

```mermaid
flowchart LR
  R[Request] --> H[Helmet · CORS] --> L[Request ID · Pino logger] --> T[Throttler]
  T --> A[JwtAuthGuard] --> O[OrgContextGuard] --> P[PermissionsGuard]
  P --> V[ValidationPipe / DTO] --> C[Controller] --> S[Service] --> Repo[Repository] --> DB[(Prisma)]
  C -.-> AI[AuditInterceptor]
  S -.->|throws| F[GlobalExceptionFilter]
```

| Layer      | Responsibility                                                                    |
| ---------- | --------------------------------------------------------------------------------- |
| Controller | HTTP only: routing, DTO binding, Swagger metadata, status codes                   |
| Service    | Business rules, orchestration, domain events                                      |
| Repository | All Prisma access; the single place where tenant scoping (`organizationId`) lives |
| Guards     | Authentication (JWT), organization membership, permission checks                  |

## Multi-tenancy

Shared database, shared schema. Every tenant-owned table carries `organizationId`. The active
organization is sent as the `X-Organization-Id` header; `OrgContextGuard` verifies membership and
loads the member's permissions (cached in Redis) before any handler runs.

## Authentication

- **Access token** — JWT, 15 min, kept in memory on the client.
- **Refresh token** — opaque random value in an `HttpOnly` cookie, 7 days, stored server-side as a
  SHA-256 hash. Every refresh **rotates** the token; presenting an already-rotated token is treated
  as theft and revokes the whole token family.
- **Passwords** — argon2id.

## Implementation status

| Area                                      | Status     |
| ----------------------------------------- | ---------- |
| Monorepo, tooling, Docker, CI             | ✅ Phase 2 |
| Config validation, logging, health checks | ✅ Phase 2 |
| Database schema, auth, RBAC, domain APIs  | ⏳ Phase 3 |
| Dashboard and management UI               | ⏳ Phase 4 |
