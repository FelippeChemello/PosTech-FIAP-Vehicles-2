import { Vehicle } from '../../domain/entities/Vehicle';
import { IVehicleRepository } from '../../domain/repositories/IVehicleRepository';
import { Logger } from 'pino';

export class ListVehiclesUseCase {
  constructor(
    private vehicleRepository: IVehicleRepository,
    private logger: Logger
  ) {}

  async execute(): Promise<Vehicle[]> {
    this.logger.info('Listing all vehicles');

    try {
      const vehicles = await this.vehicleRepository.findAll();
      this.logger.info({ count: vehicles.length }, 'Vehicles retrieved');
      return vehicles;
    } catch (error) {
      this.logger.error({ error }, 'Failed to list vehicles');
      throw error;
    }
  }
}
