import { IVehicleRepository } from '../../domain/repositories/IVehicleRepository';
import { ISalesServiceClient } from '../ports/ISalesServiceClient';
import { NotFoundError } from '../../domain/errors/AppError';
import { Logger } from 'pino';

export class DeleteVehicleUseCase {
  constructor(
    private vehicleRepository: IVehicleRepository,
    private salesServiceClient: ISalesServiceClient,
    private logger: Logger
  ) {}

  async execute(id: string): Promise<void> {
    this.logger.info({ vehicleId: id }, 'Deleting vehicle');

    try {
      const vehicle = await this.vehicleRepository.findById(id);
      if (!vehicle) {
        throw new NotFoundError('Vehicle');
      }

      await this.vehicleRepository.delete(id);
      this.logger.info({ vehicleId: id }, 'Vehicle deleted from database');

      try {
        await this.salesServiceClient.deleteVehicle(id);
        this.logger.info({ vehicleId: id }, 'Vehicle deletion synced to sales service');
      } catch (error) {
        this.logger.error(
          { error, vehicleId: id },
          'Failed to sync vehicle deletion to sales service'
        );
      }
    } catch (error) {
      this.logger.error({ error, vehicleId: id }, 'Failed to delete vehicle');
      throw error;
    }
  }
}
