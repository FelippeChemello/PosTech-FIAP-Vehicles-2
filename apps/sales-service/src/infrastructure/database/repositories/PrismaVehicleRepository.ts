import { PrismaClient } from '@prisma/client';
import { IVehicleRepository } from '../../../domain/repositories/IVehicleRepository';
import { Vehicle } from '../../../domain/entities/Vehicle';
import { VehicleMapper } from '../mappers/VehicleMapper';
import { Logger } from 'pino';

export class PrismaVehicleRepository implements IVehicleRepository {
  constructor(
    private prisma: PrismaClient,
    private logger: Logger
  ) {}

  async save(vehicle: Vehicle): Promise<void> {
    const data = VehicleMapper.toPersistence(vehicle);
    
    await this.prisma.vehicle.upsert({
      where: { id: vehicle.id },
      create: data,
      update: data,
    });
  }

  async findById(id: string): Promise<Vehicle | null> {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id },
    });

    return vehicle ? VehicleMapper.toDomain(vehicle) : null;
  }

  async findAvailable(): Promise<Vehicle[]> {
    const vehicles = await this.prisma.vehicle.findMany({
      where: { status: 'available' },
      orderBy: { price: 'asc' },
    });

    return vehicles.map(VehicleMapper.toDomain);
  }

  async findSold(): Promise<Vehicle[]> {
    const vehicles = await this.prisma.vehicle.findMany({
      where: { status: 'sold' },
      orderBy: { price: 'asc' },
    });

    return vehicles.map(VehicleMapper.toDomain);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.vehicle.delete({
      where: { id },
    });
  }
}
