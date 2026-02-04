import { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { AppError } from '../../../domain/errors/AppError';
import { ZodError } from 'zod';

export async function errorHandler(
  error: FastifyError | AppError | Error,
  request: FastifyRequest,
  reply: FastifyReply
) {
  const logger = request.log;

  if (error instanceof ZodError) {
    logger.warn({ error: error.errors }, 'Validation error');
    return reply.status(400).send({
      error: 'Validation error',
      details: error.errors.map(err => ({
        path: err.path.join('.'),
        message: err.message,
      })),
    });
  }

  if (error instanceof AppError) {
    logger.warn({ error: error.message, statusCode: error.statusCode }, 'Application error');
    return reply.status(error.statusCode).send({
      error: error.message,
    });
  }

  if ('statusCode' in error && error.statusCode) {
    logger.warn({ error: error.message, statusCode: error.statusCode }, 'Fastify error');
    return reply.status(error.statusCode).send({
      error: error.message,
    });
  }

  logger.error({ error }, 'Unexpected error');
  return reply.status(500).send({
    error: 'Internal server error',
  });
}
