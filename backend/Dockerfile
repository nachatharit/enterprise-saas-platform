# syntax=docker/dockerfile:1.7
# ── Build stage ────────────────────────────────────────────────
FROM node:26-alpine AS build
ARG PNPM_VERSION=12.13.0
RUN npm install -g pnpm@${PNPM_VERSION}
WORKDIR /repo

# Install with only manifests first so this layer is cached between code changes.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY backend/package.json backend/
COPY backend/prisma backend/prisma
COPY backend/prisma.config.ts backend/
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --filter @esp/backend... --ignore-scripts

COPY backend backend
RUN pnpm --filter @esp/backend exec prisma generate \
 && pnpm --filter @esp/backend run build \
 && pnpm --filter @esp/backend deploy --prod --legacy /out

# ── Runtime stage ──────────────────────────────────────────────
FROM node:26-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app

COPY --from=build --chown=node:node /out/node_modules ./node_modules
COPY --from=build --chown=node:node /out/package.json ./package.json
COPY --from=build --chown=node:node /repo/backend/dist ./dist
COPY --from=build --chown=node:node /repo/backend/prisma ./prisma
COPY --from=build --chown=node:node /repo/backend/prisma.config.ts ./prisma.config.ts

USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]
