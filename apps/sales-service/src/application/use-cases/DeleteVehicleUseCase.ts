import { IVehicleRepository } from '../../domain/repositories/IVehicleRepository';
import { Logger } from 'pino';

export class DeleteVehicleUseCase {
  constructor(
    private vehicleRepository: IVehicleRepository,
    private logger: Logger
  ) {}

  async execute(vehicleId: string): Promise<void> {
    this.logger.info({ vehicleId }, 'Deleting vehicle from sales service');

    try {
      await this.vehicleRepository.delete(vehicleId);
      this.logger.info({ vehicleId }, 'Vehicle deleted successfully');
    } catch (error) {
      this.logger.error({ error, vehicleId }, 'Failed to delete vehicle');
      throw error;
    }
  }
}
