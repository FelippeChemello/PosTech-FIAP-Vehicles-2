import { Sale } from '../../domain/entities/Sale';
import { ISaleRepository } from '../../domain/repositories/ISaleRepository';
import { NotFoundError } from '../../domain/errors/AppError';
import { Logger } from 'pino';

export class GetSaleUseCase {
  constructor(
    private saleRepository: ISaleRepository,
    private logger: Logger
  ) {}

  async execute(id: string): Promise<Sale> {
    this.logger.info({ saleId: id }, 'Getting sale');

    try {
      const sale = await this.saleRepository.findById(id);

      if (!sale) {
        throw new NotFoundError('Sale');
      }

      return sale;
    } catch (error) {
      this.logger.error({ error, saleId: id }, 'Failed to get sale');
      throw error;
    }
  }
}
