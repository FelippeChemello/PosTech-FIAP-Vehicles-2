import fastify from 'fastify';
import { env } from './infrastructure/config/env';
import { logger } from './infrastructure/config/logger';
import { routes } from './presentation/http/routes';
import { errorHandler } from './presentation/http/middlewares/errorHandler';
import { disconnectPrisma } from './infrastructure/database/prisma/client';

const app = fastify({
  logger: logger as any,
  disableRequestLogging: false,
  requestIdHeader: 'x-request-id',
  requestIdLogLabel: 'reqId',
});

app.setErrorHandler(errorHandler as any);

app.register(routes);

const signals = ['SIGINT', 'SIGTERM'];
signals.forEach(signal => {
  process.on(signal, async () => {
    logger.info(`Received ${signal}, closing server...`);
    try {
      await app.close();
      await disconnectPrisma();
      logger.info('Server closed successfully');
      process.exit(0);
    } catch (error) {
      logger.error({ error }, 'Error during shutdown');
      process.exit(1);
    }
  });
});

async function start() {
  try {
    await app.listen({
      port: env.PORT,
      host: '0.0.0.0',
    });
    logger.info(`Management Service running on port ${env.PORT}`);
  } catch (error) {
    logger.error({ error }, 'Failed to start server');
    process.exit(1);
  }
}

start();
