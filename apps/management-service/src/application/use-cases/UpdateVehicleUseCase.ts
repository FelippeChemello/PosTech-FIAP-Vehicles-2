import { UpdateVehicleDTO } from '../dtos/VehicleDTOs';
import { Vehicle } from '../../domain/entities/Vehicle';
import { IVehicleRepository } from '../../domain/repositories/IVehicleRepository';
import { ISalesServiceClient } from '../ports/ISalesServiceClient';
import { NotFoundError } from '../../domain/errors/AppError';
import { Logger } from 'pino';

export class UpdateVehicleUseCase {
  constructor(
    private vehicleRepository: IVehicleRepository,
    private salesServiceClient: ISalesServiceClient,
    private logger: Logger
  ) {}

  async execute(id: string, dto: UpdateVehicleDTO): Promise<Vehicle> {
    this.logger.info({ vehicleId: id, dto }, 'Updating vehicle');

    try {
      const vehicle = await this.vehicleRepository.findById(id);
      if (!vehicle) {
        throw new NotFoundError('Vehicle');
      }

      vehicle.update(dto);

      await this.vehicleRepository.save(vehicle);
      this.logger.info({ vehicleId: vehicle.id }, 'Vehicle updated in database');

      try {
        await this.salesServiceClient.syncVehicle(vehicle);
        this.logger.info({ vehicleId: vehicle.id }, 'Vehicle update synced to sales service');
      } catch (error) {
        this.logger.error(
          { error, vehicleId: vehicle.id },
          'Failed to sync vehicle update to sales service'
        );
      }

      return vehicle;
    } catch (error) {
      this.logger.error({ error, vehicleId: id, dto }, 'Failed to update vehicle');
      throw error;
    }
  }
}
