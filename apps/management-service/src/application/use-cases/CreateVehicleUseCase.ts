import { CreateVehicleDTO } from '../dtos/VehicleDTOs';
import { Vehicle } from '../../domain/entities/Vehicle';
import { IVehicleRepository } from '../../domain/repositories/IVehicleRepository';
import { ISalesServiceClient } from '../ports/ISalesServiceClient';
import { Logger } from 'pino';

export class CreateVehicleUseCase {
  constructor(
    private vehicleRepository: IVehicleRepository,
    private salesServiceClient: ISalesServiceClient,
    private logger: Logger
  ) {}

  async execute(dto: CreateVehicleDTO): Promise<Vehicle> {
    this.logger.info({ dto }, 'Creating vehicle');

    try {
      const vehicle = Vehicle.create(dto);

      await this.vehicleRepository.save(vehicle);
      this.logger.info({ vehicleId: vehicle.id }, 'Vehicle saved to database');

      try {
        await this.salesServiceClient.syncVehicle(vehicle);
        this.logger.info({ vehicleId: vehicle.id }, 'Vehicle synced to sales service');
      } catch (error) {
        this.logger.error(
          { error, vehicleId: vehicle.id },
          'Failed to sync vehicle to sales service'
        );
      }

      return vehicle;
    } catch (error) {
      this.logger.error({ error, dto }, 'Failed to create vehicle');
      throw error;
    }
  }
}
