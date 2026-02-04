import { IVehicleRepository } from '../../src/domain/repositories/IVehicleRepository';
import { Vehicle } from '../../src/domain/entities/Vehicle';

export class MockVehicleRepository implements IVehicleRepository {
  public vehicles: Vehicle[] = [];

  async save(vehicle: Vehicle): Promise<void> {
    const index = this.vehicles.findIndex(v => v.id === vehicle.id);
    if (index >= 0) {
      this.vehicles[index] = vehicle;
    } else {
      this.vehicles.push(vehicle);
    }
  }

  async findById(id: string): Promise<Vehicle | null> {
    return this.vehicles.find(v => v.id === id) || null;
  }

  async findAvailable(): Promise<Vehicle[]> {
    return this.vehicles
      .filter(v => v.status === 'available')
      .sort((a, b) => a.price - b.price);
  }

  async findSold(): Promise<Vehicle[]> {
    return this.vehicles
      .filter(v => v.status === 'sold')
      .sort((a, b) => a.price - b.price);
  }

  async delete(id: string): Promise<void> {
    this.vehicles = this.vehicles.filter(v => v.id !== id);
  }

  clear(): void {
    this.vehicles = [];
  }
}
