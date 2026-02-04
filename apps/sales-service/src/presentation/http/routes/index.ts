import { FastifyInstance } from 'fastify';
import { VehicleController } from '../controllers/VehicleController';
import { SaleController } from '../controllers/SaleController';
import { WebhookController } from '../controllers/WebhookController';

export async function routes(app: FastifyInstance) {
  app.get('/health', async (_request, reply) => {
    return reply.status(200).send({
      status: 'ok',
      service: 'sales-service',
      timestamp: new Date().toISOString(),
    });
  });

  app.post('/api/sync/vehicles', VehicleController.sync);
  app.delete('/api/sync/vehicles/:id', VehicleController.deleteSync);

  app.get('/api/vehicles/available', VehicleController.listAvailable);
  app.get('/api/vehicles/sold', VehicleController.listSold);

  app.post('/api/sales', SaleController.create);
  app.get('/api/sales/:id', SaleController.getById);

  app.post('/api/webhooks/payment', WebhookController.processPayment);
}
