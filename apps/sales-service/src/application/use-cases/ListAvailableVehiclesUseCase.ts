import { Vehicle } from '../../domain/entities/Vehicle';
import { IVehicleRepository } from '../../domain/repositories/IVehicleRepository';
import { Logger } from 'pino';

export class ListAvailableVehiclesUseCase {
  constructor(
    private vehicleRepository: IVehicleRepository,
    private logger: Logger
  ) {}

  async execute(): Promise<Vehicle[]> {
    this.logger.info('Listing available vehicles');

    try {
      const vehicles = await this.vehicleRepository.findAvailable();
      this.logger.info({ count: vehicles.length }, 'Available vehicles retrieved');
      return vehicles;
    } catch (error) {
      this.logger.error({ error }, 'Failed to list available vehicles');
      throw error;
    }
  }
}
