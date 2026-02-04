import { describe, it, expect, beforeEach, vi } from 'vitest';
import { GetSaleUseCase } from '../../../src/application/use-cases/GetSaleUseCase';
import { MockSaleRepository } from '../../mocks/MockSaleRepository';
import { Sale } from '../../../src/domain/entities/Sale';
import { NotFoundError } from '../../../src/domain/errors/AppError';
import { createTestLogger } from '../../helpers/testLogger';

describe('GetSaleUseCase', () => {
  let saleRepository: MockSaleRepository;
  let getSaleUseCase: GetSaleUseCase;
  const logger = createTestLogger();

  beforeEach(() => {
    saleRepository = new MockSaleRepository();
    getSaleUseCase = new GetSaleUseCase(saleRepository, logger);
  });

  it('should get a sale successfully', async () => {
    const sale = Sale.create({
      vehicleId: 'vehicle-123',
      buyerCpf: '12345678900',
      saleDate: new Date(),
      totalAmount: 50000,
    });

    saleRepository.sales.push(sale);

    const result = await getSaleUseCase.execute(sale.id);

    expect(result).toBe(sale);
    expect(result.id).toBe(sale.id);
    expect(result.vehicleId).toBe('vehicle-123');
    expect(result.buyerCpf).toBe('12345678900');
    expect(result.totalAmount).toBe(50000);
  });

  it('should throw NotFoundError when sale does not exist', async () => {
    const nonExistentId = 'non-existent-id';

    await expect(getSaleUseCase.execute(nonExistentId)).rejects.toThrow(NotFoundError);
    await expect(getSaleUseCase.execute(nonExistentId)).rejects.toThrow('Sale not found');
  });

  it('should log when getting a sale', async () => {
    const sale = Sale.create({
      vehicleId: 'vehicle-123',
      buyerCpf: '12345678900',
      saleDate: new Date(),
      totalAmount: 50000,
    });

    saleRepository.sales.push(sale);
    const logSpy = vi.spyOn(logger, 'info');

    await getSaleUseCase.execute(sale.id);

    expect(logSpy).toHaveBeenCalledWith(
      { saleId: sale.id },
      'Getting sale'
    );
  });

  it('should log error when failing to get sale', async () => {
    const saleId = 'sale-123';
    const logSpy = vi.spyOn(logger, 'error');

    await expect(getSaleUseCase.execute(saleId)).rejects.toThrow();

    expect(logSpy).toHaveBeenCalledWith(
      expect.objectContaining({ saleId }),
      'Failed to get sale'
    );
  });

  it('should propagate repository errors', async () => {
    const saleId = 'sale-123';
    const error = new Error('Database connection error');
    
    vi.spyOn(saleRepository, 'findById').mockRejectedValue(error);

    await expect(getSaleUseCase.execute(saleId)).rejects.toThrow('Database connection error');
  });
});
