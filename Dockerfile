# syntax=docker/dockerfile:1

##############################
# 1. deps — install dependencies only (better layer caching)
##############################
FROM node:20-alpine AS deps
WORKDIR /app

# libc6-compat is recommended by Next.js docs for Alpine images
RUN apk add --no-cache libc6-compat

COPY package.json package-lock.json* ./
RUN npm ci

##############################
# 2. builder — build the Next.js app
##############################
FROM node:20-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Disable Next.js telemetry during the build
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

##############################
# 3. runner — minimal production image
##############################
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Run as a non-root user for better container security
RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

# "standalone" output (see next.config.mjs) copies only the files
# actually needed to run the app, trimming node_modules drastically.
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
