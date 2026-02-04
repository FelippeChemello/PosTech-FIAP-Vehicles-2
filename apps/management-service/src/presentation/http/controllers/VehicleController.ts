import { FastifyRequest, FastifyReply } from 'fastify';
import { CreateVehicleSchema, UpdateVehicleSchema } from '../../../application/dtos/VehicleDTOs';
import {
  createCreateVehicleUseCase,
  createGetVehicleUseCase,
  createListVehiclesUseCase,
  createUpdateVehicleUseCase,
  createDeleteVehicleUseCase,
} from '../../../infrastructure/config/factory';
import { NotFoundError } from '../../../domain/errors/AppError';

export class VehicleController {
  static async create(request: FastifyRequest, reply: FastifyReply) {
    const dto = CreateVehicleSchema.parse(request.body);
    const useCase = createCreateVehicleUseCase();
    const vehicle = await useCase.execute(dto);

    return reply.status(201).send({
      id: vehicle.id,
      brand: vehicle.brand,
      model: vehicle.model,
      year: vehicle.year,
      color: vehicle.color,
      price: vehicle.price,
      status: vehicle.status,
      createdAt: vehicle.createdAt,
      updatedAt: vehicle.updatedAt,
    });
  }

  static async getById(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const useCase = createGetVehicleUseCase();
    const vehicle = await useCase.execute(id);

    if (!vehicle) {
      throw new NotFoundError('Vehicle');
    }

    return reply.status(200).send({
      id: vehicle.id,
      brand: vehicle.brand,
      model: vehicle.model,
      year: vehicle.year,
      color: vehicle.color,
      price: vehicle.price,
      status: vehicle.status,
      createdAt: vehicle.createdAt,
      updatedAt: vehicle.updatedAt,
    });
  }

  static async list(_request: FastifyRequest, reply: FastifyReply) {
    const useCase = createListVehiclesUseCase();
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

  static async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const dto = UpdateVehicleSchema.parse(request.body);
    const useCase = createUpdateVehicleUseCase();
    const vehicle = await useCase.execute(id, dto);

    return reply.status(200).send({
      id: vehicle.id,
      brand: vehicle.brand,
      model: vehicle.model,
      year: vehicle.year,
      color: vehicle.color,
      price: vehicle.price,
      status: vehicle.status,
      createdAt: vehicle.createdAt,
      updatedAt: vehicle.updatedAt,
    });
  }

  static async delete(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const useCase = createDeleteVehicleUseCase();
    await useCase.execute(id);

    return reply.status(204).send();
  }
}
