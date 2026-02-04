import { Vehicle as PrismaVehicle } from '@prisma/client';
import { Vehicle } from '../../../domain/entities/Vehicle';

export class VehicleMapper {
  static toDomain(prismaVehicle: PrismaVehicle): Vehicle {
    return Vehicle.reconstitute({
      id: prismaVehicle.id,
      brand: prismaVehicle.brand,
      model: prismaVehicle.model,
      year: prismaVehicle.year,
      color: prismaVehicle.color,
      price: Number(prismaVehicle.price),
      status: prismaVehicle.status,
      createdAt: prismaVehicle.createdAt,
      updatedAt: prismaVehicle.updatedAt,
    });
  }

  static toPersistence(vehicle: Vehicle): any {
    return {
      id: vehicle.id,
      brand: vehicle.brand,
      model: vehicle.model,
      year: vehicle.year,
      color: vehicle.color,
      price: vehicle.price,
      status: vehicle.status,
      createdAt: vehicle.createdAt,
      updatedAt: vehicle.updatedAt,
    };
  }
}
