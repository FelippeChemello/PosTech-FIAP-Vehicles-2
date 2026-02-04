import pino from 'pino';
import { env } from './env';

export const logger = pino({
  name: 'management-service',
  level: env.LOG_LEVEL,
  transport: env.NODE_ENV !== 'production' ? {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'HH:MM:ss Z',
      ignore: 'pid,hostname',
      singleLine: false,
    },
  } : undefined,
  base: {
    env: env.NODE_ENV,
  },
});
