# Plataforma de Revenda de Veículos - Fase 4 - FIAP Arquitetura de Software

Backend em Node.js (v24) com TypeScript, pnpm, PostgreSQL e Prisma. A solução e dividida em dois serviços:

- services/management-service: serviço de gerenciamento de estoque de carros.
- services/sales-service: serviço de vendas de veículos.

## Pré-requisitos

- Node.js v24 ou superior
- pnpm
- Docker e Docker Compose

## Como rodar localmente

1. Configure as variáveis de ambiente:
    - Copie os arquivos `.env.example` para `.env` em cada serviço (`management-service` e `sales-service`) e ajuste as configurações conforme necessário.

2. Suba os containers de banco de dados e das aplicações:

```bash
pnpm docker:up
```

3. Teste os endpoints usando o arquivo `api.rest` no VSCode com a extensão REST Client.


