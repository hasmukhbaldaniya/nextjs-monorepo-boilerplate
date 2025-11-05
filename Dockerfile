# Multi-stage Dockerfile for Next.js monorepo
# Supports building any app in the monorepo

ARG NODE_VERSION=22

# Stage 1: Base image with PNPM
FROM node:${NODE_VERSION}-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.5.0 --activate
ENV PNPM_HOME=/usr/local/bin

# Stage 2: Install dependencies
FROM base AS deps
WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/ ./apps/
COPY packages/ ./packages/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Stage 3: Build the application
FROM base AS builder
WORKDIR /app

# Build argument for which app to build
ARG APP=web

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps ./apps
COPY --from=deps /app/packages ./packages
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./

# Build the application
RUN pnpm turbo build --filter=${APP}

# Stage 4: Production runner
FROM base AS runner
WORKDIR /app

ARG APP=web

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Set production environment
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Copy built application
COPY --from=builder --chown=nextjs:nodejs /app/apps/${APP}/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/${APP}/.next/static ./apps/${APP}/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/${APP}/public ./apps/${APP}/public

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})" || exit 1

CMD node apps/${APP}/server.js

# Build examples:
# docker build --build-arg APP=admin -t admin-app .
# docker build --build-arg APP=web -t web-app .

# Run examples:
# docker run -p 3000:3000 --env-file apps/web/.env.local web-app
# docker run -p 3001:3000 --env-file apps/admin/.env.local admin-app

