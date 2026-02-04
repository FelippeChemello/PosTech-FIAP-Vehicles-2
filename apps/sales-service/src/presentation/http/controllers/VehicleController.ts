import { FastifyRequest, FastifyReply } from 'fastify';
import { VehicleSyncDTO } from '../../../types';
import {
  createSyncVehicleUseCase,
  createListAvailableVehiclesUseCase,
  createListSoldVehiclesUseCase,
  createDeleteVehicleUseCase,
} from '../../../infrastructure/config/factory';

export class VehicleController {
  static async sync(request: FastifyRequest, reply: FastifyReply) {
    const dto = request.body as VehicleSyncDTO;
    const useCase = createSyncVehicleUseCase();
    await useCase.execute(dto);

    return reply.status(200).send({
      message: 'Vehicle synced successfully',
    });
  }

  static async deleteSync(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const useCase = createDeleteVehicleUseCase();
    await useCase.execute(id);
    
    return reply.status(204).send();
  }

  static async listAvailable(_request: FastifyRequest, reply: FastifyReply) {
    const useCase = createListAvailableVehiclesUseCase();
    const vehicles = await useCase.execute();

    return reply.status(200).send({
      vehicles: vehicles.map(vehicle => ({
        id: vehicle.id,
        brand: vehicle.brand,
        model: vehicle.model,
        year: vehicle.year,
        color: vehicle.color,
        price: vehicle.price,
        status: vehicle.status,
        createdAt: vehicle.createdAt,
        updatedAt: vehicle.updatedAt,
      })),
      total: vehicles.length,
    });
  }

  static async listSold(_request: FastifyRequest, reply: FastifyReply) {
    const useCase = createListSoldVehiclesUseCase();
    const vehicles = await useCase.execute();

    return reply.status(200).send({
      vehicles: vehicles.map(vehicle => ({
        id: vehicle.id,
        brand: vehicle.brand,
        model: vehicle.model,
        year: vehicle.year,
        color: vehicle.color,
        price: vehicle.price,
        status: vehicle.status,
        createdAt: vehicle.createdAt,
        updatedAt: vehicle.updatedAt,
      })),
      total: vehicles.length,
    });
  }
}
