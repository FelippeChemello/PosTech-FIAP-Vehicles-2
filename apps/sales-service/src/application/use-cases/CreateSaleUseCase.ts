import { CreateSaleDTO } from '../dtos/SaleDTOs';
import { Sale } from '../../domain/entities/Sale';
import { ISaleRepository } from '../../domain/repositories/ISaleRepository';
import { IVehicleRepository } from '../../domain/repositories/IVehicleRepository';
import { NotFoundError, BusinessRuleError } from '../../domain/errors/AppError';
import { Logger } from 'pino';

export class CreateSaleUseCase {
  constructor(
    private saleRepository: ISaleRepository,
    private vehicleRepository: IVehicleRepository,
    private logger: Logger
  ) {}

  async execute(dto: CreateSaleDTO): Promise<Sale> {
    this.logger.info({ dto }, 'Creating sale');

    try {
      const vehicle = await this.vehicleRepository.findById(dto.vehicleId);
      if (!vehicle) {
        throw new NotFoundError('Vehicle');
      }

      if (!vehicle.isAvailable()) {
        throw new BusinessRuleError('Vehicle is not available for sale');
      }

      const existingSale = await this.saleRepository.findByVehicleId(dto.vehicleId);
      if (existingSale) {
        throw new BusinessRuleError('Vehicle already has an active sale');
      }

      const sale = Sale.create({
        vehicleId: dto.vehicleId,
        buyerCpf: dto.buyerCpf,
        saleDate: new Date(dto.saleDate),
        totalAmount: vehicle.price,
      });

      vehicle.updateStatus('reserved');

      await this.saleRepository.save(sale);
      await this.vehicleRepository.save(vehicle);

      this.logger.info(
        { saleId: sale.id, vehicleId: vehicle.id, paymentCode: sale.paymentCode },
        'Sale created successfully'
      );

      return sale;
    } catch (error) {
      this.logger.error({ error, dto }, 'Failed to create sale');
      throw error;
    }
  }
}
