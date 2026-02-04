import { VehicleSyncDTO } from '../../types';
import { IVehicleRepository } from '../../domain/repositories/IVehicleRepository';
import { Vehicle } from '../../domain/entities/Vehicle';
import { Logger } from 'pino';

export class SyncVehicleUseCase {
  constructor(
    private vehicleRepository: IVehicleRepository,
    private logger: Logger
  ) {}

  async execute(dto: VehicleSyncDTO): Promise<void> {
    this.logger.info({ vehicleId: dto.id }, 'Syncing vehicle from management service');

    try {
      const vehicle = Vehicle.reconstitute({
        id: dto.id,
        brand: dto.brand,
        model: dto.model,
        year: dto.year,
        color: dto.color,
        price: dto.price,
        status: dto.status,
        createdAt: dto.createdAt,
        updatedAt: dto.updatedAt,
      });

      await this.vehicleRepository.save(vehicle);
      this.logger.info({ vehicleId: dto.id }, 'Vehicle synced successfully');
    } catch (error) {
      this.logger.error({ error, dto }, 'Failed to sync vehicle');
      throw error;
    }
  }
}
