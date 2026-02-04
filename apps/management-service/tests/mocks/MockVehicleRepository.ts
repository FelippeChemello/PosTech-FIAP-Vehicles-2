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

  async findAll(): Promise<Vehicle[]> {
    return [...this.vehicles];
  }

  async delete(id: string): Promise<void> {
    this.vehicles = this.vehicles.filter(v => v.id !== id);
  }

  async findByStatus(status: string): Promise<Vehicle[]> {
    return this.vehicles.filter(v => v.status === status);
  }

  clear(): void {
    this.vehicles = [];
  }
}
