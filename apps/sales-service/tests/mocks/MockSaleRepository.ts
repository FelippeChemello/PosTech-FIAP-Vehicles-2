import { ISaleRepository } from '../../src/domain/repositories/ISaleRepository';
import { Sale } from '../../src/domain/entities/Sale';

export class MockSaleRepository implements ISaleRepository {
  public sales: Sale[] = [];

  async save(sale: Sale): Promise<void> {
    const index = this.sales.findIndex(s => s.id === sale.id);
    if (index >= 0) {
      this.sales[index] = sale;
    } else {
      this.sales.push(sale);
    }
  }

  async findById(id: string): Promise<Sale | null> {
    return this.sales.find(s => s.id === id) || null;
  }

  async findByPaymentCode(paymentCode: string): Promise<Sale | null> {
    return this.sales.find(s => s.paymentCode === paymentCode) || null;
  }

  async findByVehicleId(vehicleId: string): Promise<Sale | null> {
    return this.sales.find(s => s.vehicleId === vehicleId) || null;
  }

  async findAll(): Promise<Sale[]> {
    return [...this.sales];
  }

  clear(): void {
    this.sales = [];
  }
}
