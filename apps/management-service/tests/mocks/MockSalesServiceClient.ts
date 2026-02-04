import { ISalesServiceClient } from '../../src/application/ports/ISalesServiceClient';
import { Vehicle } from '../../src/domain/entities/Vehicle';

export class MockSalesServiceClient implements ISalesServiceClient {
  public syncedVehicles: Vehicle[] = [];
  public deletedVehicleIds: string[] = [];
  public shouldFail: boolean = false;

  async syncVehicle(vehicle: Vehicle): Promise<void> {
    if (this.shouldFail) {
      throw new Error('Sales service unavailable');
    }
    this.syncedVehicles.push(vehicle);
  }

  async deleteVehicle(vehicleId: string): Promise<void> {
    if (this.shouldFail) {
      throw new Error('Sales service unavailable');
    }
    this.deletedVehicleIds.push(vehicleId);
  }

  clear(): void {
    this.syncedVehicles = [];
    this.deletedVehicleIds = [];
    this.shouldFail = false;
  }
}
