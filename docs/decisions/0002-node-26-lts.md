# ADR 0002 — Node.js 26 LTS runtime

- **Status:** Accepted
- **Date:** 2026-12-03

## Context

Node 20 reached end-of-life in April 2026. Current tooling (Vitest 5, jsdom 31) requires Node 22.12+,
and Node 26 became the Active LTS line in October 2026.

## Decision

Target **Node 26 LTS** everywhere: `.nvmrc`, Docker base images and CI (`node-version-file: .nvmrc`).
`engines.node` is `>=24` so the maintenance LTS still works locally.

## Consequences

- Node 25+ no longer bundles Corepack, so Dockerfiles install pnpm with
  `npm install -g pnpm@<version>` (pinned to the `packageManager` field).
