import { Vehicle } from '../../domain/entities/Vehicle';
import { IVehicleRepository } from '../../domain/repositories/IVehicleRepository';
import { Logger } from 'pino';

export class ListSoldVehiclesUseCase {
  constructor(
    private vehicleRepository: IVehicleRepository,
    private logger: Logger
  ) {}

  async execute(): Promise<Vehicle[]> {
    this.logger.info('Listing sold vehicles');

    try {
      const vehicles = await this.vehicleRepository.findSold();
      this.logger.info({ count: vehicles.length }, 'Sold vehicles retrieved');
      return vehicles;
    } catch (error) {
      this.logger.error({ error }, 'Failed to list sold vehicles');
      throw error;
    }
  }
}
