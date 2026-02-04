import { ISalesServiceClient } from '../../application/ports/ISalesServiceClient';
import { Vehicle } from '../../domain/entities/Vehicle';
import { VehicleSyncDTO } from '../../types';
import { Logger } from 'pino';

export class SalesServiceHttpClient implements ISalesServiceClient {
  constructor(
    private baseURL: string,
    private logger: Logger
  ) {}

  async syncVehicle(vehicle: Vehicle): Promise<void> {
    const payload: VehicleSyncDTO = {
      id: vehicle.id,
      brand: vehicle.brand,
      model: vehicle.model,
      year: vehicle.year,
      color: vehicle.color,
      price: vehicle.price,
      status: vehicle.status,
      createdAt: vehicle.createdAt,
      updatedAt: vehicle.updatedAt,
    };

    try {
      const response = await fetch(`${this.baseURL}/api/sync/vehicles`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      this.logger.debug({ vehicleId: vehicle.id }, 'Vehicle synced successfully');
    } catch (error) {
      this.logger.error({ error, vehicleId: vehicle.id }, 'Failed to sync vehicle');
      throw error;
    }
  }

  async deleteVehicle(vehicleId: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseURL}/api/sync/vehicles/${vehicleId}`, {
        method: 'DELETE',
      });

      if (!response.ok && response.status !== 404) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      this.logger.debug({ vehicleId }, 'Vehicle deletion synced successfully');
    } catch (error) {
      this.logger.error({ error, vehicleId }, 'Failed to sync vehicle deletion');
      throw error;
    }
  }
}
