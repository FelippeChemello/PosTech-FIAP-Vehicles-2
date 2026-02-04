import { Sale as PrismaSale } from '@prisma/client';
import { Sale } from '../../../domain/entities/Sale';

export class SaleMapper {
  static toDomain(prismaSale: PrismaSale): Sale {
    return Sale.reconstitute({
      id: prismaSale.id,
      vehicleId: prismaSale.vehicleId,
      buyerCpf: prismaSale.buyerCpf,
      saleDate: prismaSale.saleDate,
      saleStatus: prismaSale.saleStatus,
      paymentStatus: prismaSale.paymentStatus,
      paymentCode: prismaSale.paymentCode,
      totalAmount: Number(prismaSale.totalAmount),
      createdAt: prismaSale.createdAt,
      updatedAt: prismaSale.updatedAt,
    });
  }

  static toPersistence(sale: Sale): any {
    return {
      id: sale.id,
      vehicleId: sale.vehicleId,
      buyerCpf: sale.buyerCpf,
      saleDate: sale.saleDate,
      saleStatus: sale.saleStatus,
      paymentStatus: sale.paymentStatus,
      paymentCode: sale.paymentCode,
      totalAmount: sale.totalAmount,
      createdAt: sale.createdAt,
      updatedAt: sale.updatedAt,
    };
  }
}
