import { Vehicle } from '../../domain/entities/Vehicle';
import { IVehicleRepository } from '../../domain/repositories/IVehicleRepository';
import { Logger } from 'pino';

export class GetVehicleUseCase {
  constructor(
    private vehicleRepository: IVehicleRepository,
    private logger: Logger
  ) {}

  async execute(id: string): Promise<Vehicle | null> {
    this.logger.info({ vehicleId: id }, 'Getting vehicle');

    try {
      const vehicle = await this.vehicleRepository.findById(id);

      if (!vehicle) {
        this.logger.warn({ vehicleId: id }, 'Vehicle not found');
      }

      return vehicle;
    } catch (error) {
      this.logger.error({ error, vehicleId: id }, 'Failed to get vehicle');
      throw error;
    }
  }
}
