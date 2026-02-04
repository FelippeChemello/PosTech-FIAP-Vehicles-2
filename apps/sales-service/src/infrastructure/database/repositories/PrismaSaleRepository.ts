import { PrismaClient } from '@prisma/client';
import { ISaleRepository } from '../../../domain/repositories/ISaleRepository';
import { Sale } from '../../../domain/entities/Sale';
import { SaleMapper } from '../mappers/SaleMapper';
import { Logger } from 'pino';

export class PrismaSaleRepository implements ISaleRepository {
  constructor(
    private prisma: PrismaClient,
    private logger: Logger
  ) {}

  async save(sale: Sale): Promise<void> {
    const data = SaleMapper.toPersistence(sale);
    
    await this.prisma.sale.upsert({
      where: { id: sale.id },
      create: data,
      update: data,
    });
  }

  async findById(id: string): Promise<Sale | null> {
    const sale = await this.prisma.sale.findUnique({
      where: { id },
    });

    return sale ? SaleMapper.toDomain(sale) : null;
  }

  async findByPaymentCode(paymentCode: string): Promise<Sale | null> {
    const sale = await this.prisma.sale.findUnique({
      where: { paymentCode },
    });

    return sale ? SaleMapper.toDomain(sale) : null;
  }

  async findByVehicleId(vehicleId: string): Promise<Sale | null> {
    const sale = await this.prisma.sale.findUnique({
      where: { vehicleId },
    });

    return sale ? SaleMapper.toDomain(sale) : null;
  }

  async findAll(): Promise<Sale[]> {
    const sales = await this.prisma.sale.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return sales.map(SaleMapper.toDomain);
  }
}
