FROM public.ecr.aws/docker/library/node:24-slim AS builder

RUN npm install -g pnpm && \
    apt-get update && \
    apt-get install -y openssl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml tsconfig.json ./

COPY apps/management-service ./apps/management-service

RUN pnpm install --frozen-lockfile

RUN cd apps/management-service && pnpm prisma:generate

RUN pnpm --filter management-service build

FROM public.ecr.aws/docker/library/node:24-slim

RUN npm install -g pnpm && \
    apt-get update && \
    apt-get install -y openssl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml ./
COPY apps/management-service/package.json ./apps/management-service/
COPY apps/management-service/prisma ./apps/management-service/prisma

RUN pnpm install --prod --frozen-lockfile

COPY --from=builder /app/apps/management-service/dist ./apps/management-service/dist
COPY --from=builder /app/node_modules/.pnpm ./node_modules/.pnpm

WORKDIR /app/apps/management-service

EXPOSE 3000

CMD ["pnpm", "start"]
