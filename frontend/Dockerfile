# syntax=docker/dockerfile:1.7
# ── Build stage ────────────────────────────────────────────────
FROM node:26-alpine AS build
ARG PNPM_VERSION=12.13.0
RUN npm install -g pnpm@${PNPM_VERSION}
WORKDIR /repo

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY frontend/package.json frontend/
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --filter @esp/frontend... --ignore-scripts

COPY frontend frontend
RUN pnpm --filter @esp/frontend run build

# ── Runtime stage: static files served by Nginx ───────────────
FROM nginx:1.29-alpine AS runtime
COPY docker/nginx/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/frontend/dist /usr/share/nginx/html
EXPOSE 80
