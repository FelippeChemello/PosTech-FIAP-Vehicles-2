import { Vehicle } from '../../domain/entities/Vehicle';

export interface ISalesServiceClient {
  syncVehicle(vehicle: Vehicle): Promise<void>;
  deleteVehicle(vehicleId: string): Promise<void>;
}
