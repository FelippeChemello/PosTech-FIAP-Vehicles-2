import { FastifyInstance } from 'fastify';
import { VehicleController } from '../controllers/VehicleController';

export async function routes(app: FastifyInstance) {
  app.get('/health', async (_request, reply) => {
    return reply.status(200).send({
      status: 'ok',
      service: 'management-service',
      timestamp: new Date().toISOString(),
    });
  });

  app.post('/api/vehicles', VehicleController.create);
  app.get('/api/vehicles', VehicleController.list);
  app.get('/api/vehicles/:id', VehicleController.getById);
  app.put('/api/vehicles/:id', VehicleController.update);
  app.delete('/api/vehicles/:id', VehicleController.delete);
}
