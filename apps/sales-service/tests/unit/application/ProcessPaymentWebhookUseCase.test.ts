import { describe, it, expect, beforeEach } from 'vitest';
import { ProcessPaymentWebhookUseCase } from '../../../src/application/use-cases/ProcessPaymentWebhookUseCase';
import { MockSaleRepository } from '../../mocks/MockSaleRepository';
import { MockVehicleRepository } from '../../mocks/MockVehicleRepository';
import { PaymentWebhookDTO } from '../../../src/application/dtos/SaleDTOs';
import { NotFoundError } from '../../../src/domain/errors/AppError';
import { Vehicle } from '../../../src/domain/entities/Vehicle';
import { Sale } from '../../../src/domain/entities/Sale';
import { createTestLogger } from '../../helpers/testLogger';

describe('ProcessPaymentWebhookUseCase', () => {
  let useCase: ProcessPaymentWebhookUseCase;
  let mockSaleRepository: MockSaleRepository;
  let mockVehicleRepository: MockVehicleRepository;
  const logger = createTestLogger();

  beforeEach(() => {
    mockSaleRepository = new MockSaleRepository();
    mockVehicleRepository = new MockVehicleRepository();
    useCase = new ProcessPaymentWebhookUseCase(mockSaleRepository, mockVehicleRepository, logger);
  });

  it('should approve payment successfully', async () => {
    const vehicle = Vehicle.reconstitute({
      id: '123e4567-e89b-12d3-a456-426614174000',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
      status: 'reserved',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await mockVehicleRepository.save(vehicle);

    const sale = Sale.create({
      vehicleId: vehicle.id,
      buyerCpf: '123.456.789-00',
      saleDate: new Date(),
      totalAmount: 85000,
    });
    await mockSaleRepository.save(sale);

    const dto: PaymentWebhookDTO = {
      paymentCode: sale.paymentCode,
      status: 'approved',
      processedAt: new Date().toISOString(),
    };

    await useCase.execute(dto);

    const updatedSale = await mockSaleRepository.findByPaymentCode(sale.paymentCode);
    expect(updatedSale?.paymentStatus).toBe('approved');
    expect(updatedSale?.saleStatus).toBe('completed');

    const updatedVehicle = await mockVehicleRepository.findById(vehicle.id);
    expect(updatedVehicle?.status).toBe('sold');
  });

  it('should cancel payment successfully', async () => {
    const vehicle = Vehicle.reconstitute({
      id: '123e4567-e89b-12d3-a456-426614174000',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
      status: 'reserved',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await mockVehicleRepository.save(vehicle);

    const sale = Sale.create({
      vehicleId: vehicle.id,
      buyerCpf: '123.456.789-00',
      saleDate: new Date(),
      totalAmount: 85000,
    });
    await mockSaleRepository.save(sale);

    const dto: PaymentWebhookDTO = {
      paymentCode: sale.paymentCode,
      status: 'cancelled',
      processedAt: new Date().toISOString(),
    };

    await useCase.execute(dto);

    const updatedSale = await mockSaleRepository.findByPaymentCode(sale.paymentCode);
    expect(updatedSale?.paymentStatus).toBe('cancelled');
    expect(updatedSale?.saleStatus).toBe('cancelled');

    const updatedVehicle = await mockVehicleRepository.findById(vehicle.id);
    expect(updatedVehicle?.status).toBe('available');
  });

  it('should handle pending status (no state change)', async () => {
    const vehicle = Vehicle.reconstitute({
      id: '123e4567-e89b-12d3-a456-426614174000',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
      status: 'reserved',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await mockVehicleRepository.save(vehicle);

    const sale = Sale.create({
      vehicleId: vehicle.id,
      buyerCpf: '123.456.789-00',
      saleDate: new Date(),
      totalAmount: 85000,
    });
    await mockSaleRepository.save(sale);

    const dto: PaymentWebhookDTO = {
      paymentCode: sale.paymentCode,
      status: 'pending',
      processedAt: new Date().toISOString(),
    };

    await useCase.execute(dto);

    const updatedSale = await mockSaleRepository.findByPaymentCode(sale.paymentCode);
    expect(updatedSale?.paymentStatus).toBe('pending');
    expect(updatedSale?.saleStatus).toBe('reserved');
  });

  it('should throw NotFoundError for non-existent payment code', async () => {
    const dto: PaymentWebhookDTO = {
      paymentCode: 'non-existent-payment-code',
      status: 'approved',
      processedAt: new Date().toISOString(),
    };

    await expect(useCase.execute(dto)).rejects.toThrow(NotFoundError);
    await expect(useCase.execute(dto)).rejects.toThrow('Sale with this payment code not found');
  });
});
