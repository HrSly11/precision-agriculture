# ============================================
# DOCKERFILES
# ============================================

# Backend Dockerfile
FROM node:20-alpine AS backend-builder

WORKDIR /app

COPY package.json ./
RUN npm install -g pnpm@8 && pnpm install --frozen-lockfile

COPY . .

RUN pnpm --filter @precision-agriculture/backend build

FROM node:20-alpine AS backend-production

WORKDIR /app

COPY package.json ./
RUN npm install -g pnpm@8 && pnpm install --frozen-lockfile --prod

COPY --from=backend-builder /app/apps/backend/dist ./dist

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "dist/main.js"]

# Frontend Dockerfile
FROM node:20-alpine AS frontend-builder

WORKDIR /app

COPY package.json ./
RUN npm install -g pnpm@8 && pnpm install --frozen-lockfile

COPY . .

RUN pnpm --filter @precision-agriculture/frontend build

FROM node:20-alpine AS frontend-production

WORKDIR /app

COPY package.json ./
RUN npm install -g pnpm@8 && pnpm install --frozen-lockfile --prod

COPY --from=frontend-builder /app/apps/frontend/.next ./.next
COPY --from=frontend-builder /app/apps/frontend/public ./public

ENV NODE_ENV=production
ENV PORT=3001

EXPOSE 3001

CMD ["pnpm", "--filter", "@precision-agriculture/frontend", "start"]