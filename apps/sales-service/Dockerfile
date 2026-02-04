FROM public.ecr.aws/docker/library/node:24-slim AS builder

RUN npm install -g pnpm && \
    apt-get update && \
    apt-get install -y openssl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml tsconfig.json ./

COPY apps/sales-service ./apps/sales-service

RUN pnpm install --frozen-lockfile

RUN cd apps/sales-service && pnpm prisma:generate

RUN pnpm --filter sales-service build

FROM public.ecr.aws/docker/library/node:24-slim

RUN npm install -g pnpm && \
    apt-get update && \
    apt-get install -y openssl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml ./
COPY apps/sales-service/package.json ./apps/sales-service/
COPY apps/sales-service/prisma ./apps/sales-service/prisma

RUN pnpm install --prod --frozen-lockfile

COPY --from=builder /app/apps/sales-service/dist ./apps/sales-service/dist
COPY --from=builder /app/node_modules/.pnpm ./node_modules/.pnpm

WORKDIR /app/apps/sales-service

EXPOSE 3001

CMD ["pnpm", "start"]
