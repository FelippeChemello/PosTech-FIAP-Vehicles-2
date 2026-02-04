import { Vehicle } from '../entities/Vehicle';

export interface IVehicleRepository {
  save(vehicle: Vehicle): Promise<void>;
  findById(id: string): Promise<Vehicle | null>;
  findAll(): Promise<Vehicle[]>;
  delete(id: string): Promise<void>;
  findByStatus(status: string): Promise<Vehicle[]>;
}
