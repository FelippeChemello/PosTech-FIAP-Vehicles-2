import { PaymentWebhookDTO } from '../dtos/SaleDTOs';
import { ISaleRepository } from '../../domain/repositories/ISaleRepository';
import { IVehicleRepository } from '../../domain/repositories/IVehicleRepository';
import { NotFoundError } from '../../domain/errors/AppError';
import { Logger } from 'pino';

export class ProcessPaymentWebhookUseCase {
  constructor(
    private saleRepository: ISaleRepository,
    private vehicleRepository: IVehicleRepository,
    private logger: Logger
  ) {}

  async execute(dto: PaymentWebhookDTO): Promise<void> {
    this.logger.info({ paymentCode: dto.paymentCode, status: dto.status }, 'Processing payment webhook');

    try {
      const sale = await this.saleRepository.findByPaymentCode(dto.paymentCode);
      if (!sale) {
        throw new NotFoundError('Sale with this payment code');
      }

      const vehicle = await this.vehicleRepository.findById(sale.vehicleId);
      if (!vehicle) {
        throw new NotFoundError('Vehicle');
      }

      if (dto.status === 'approved') {
        sale.approvePayment();
        vehicle.updateStatus('sold');
        this.logger.info(
          { saleId: sale.id, vehicleId: vehicle.id },
          'Payment approved, sale completed'
        );
      } else if (dto.status === 'cancelled') {
        sale.cancelPayment();
        vehicle.updateStatus('available');
        this.logger.info(
          { saleId: sale.id, vehicleId: vehicle.id },
          'Payment cancelled, vehicle back to available'
        );
      }

      await this.saleRepository.save(sale);
      await this.vehicleRepository.save(vehicle);

      this.logger.info({ paymentCode: dto.paymentCode }, 'Payment webhook processed successfully');
    } catch (error) {
      this.logger.error({ error, dto }, 'Failed to process payment webhook');
      throw error;
    }
  }
}
