import { Sale } from '../entities/Sale';

export interface ISaleRepository {
  save(sale: Sale): Promise<void>;
  findById(id: string): Promise<Sale | null>;
  findByPaymentCode(paymentCode: string): Promise<Sale | null>;
  findByVehicleId(vehicleId: string): Promise<Sale | null>;
  findAll(): Promise<Sale[]>;
}
