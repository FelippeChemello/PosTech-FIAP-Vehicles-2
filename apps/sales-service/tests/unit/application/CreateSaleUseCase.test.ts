import { describe, it, expect, beforeEach } from 'vitest';
import { CreateSaleUseCase } from '../../../src/application/use-cases/CreateSaleUseCase';
import { MockSaleRepository } from '../../mocks/MockSaleRepository';
import { MockVehicleRepository } from '../../mocks/MockVehicleRepository';
import { CreateSaleDTO } from '../../../src/application/dtos/SaleDTOs';
import { NotFoundError, BusinessRuleError } from '../../../src/domain/errors/AppError';
import { Vehicle } from '../../../src/domain/entities/Vehicle';
import { Sale } from '../../../src/domain/entities/Sale';
import { createTestLogger } from '../../helpers/testLogger';

describe('CreateSaleUseCase', () => {
  let useCase: CreateSaleUseCase;
  let mockSaleRepository: MockSaleRepository;
  let mockVehicleRepository: MockVehicleRepository;
  const logger = createTestLogger();

  beforeEach(() => {
    mockSaleRepository = new MockSaleRepository();
    mockVehicleRepository = new MockVehicleRepository();
    useCase = new CreateSaleUseCase(mockSaleRepository, mockVehicleRepository, logger);
  });

  it('should create a sale successfully', async () => {
    const vehicle = Vehicle.reconstitute({
      id: '123e4567-e89b-12d3-a456-426614174000',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
      status: 'available',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await mockVehicleRepository.save(vehicle);

    const dto: CreateSaleDTO = {
      vehicleId: vehicle.id,
      buyerCpf: '123.456.789-00',
      saleDate: new Date().toISOString(),
    };

    const sale = await useCase.execute(dto);

    expect(sale.id).toBeDefined();
    expect(sale.vehicleId).toBe(vehicle.id);
    expect(sale.buyerCpf).toBe('123.456.789-00');
    expect(sale.totalAmount).toBe(85000);
    expect(sale.saleStatus).toBe('reserved');
    expect(sale.paymentStatus).toBe('pending');
    expect(sale.paymentCode).toBeDefined();
    expect(mockSaleRepository.sales).toHaveLength(1);

    const updatedVehicle = await mockVehicleRepository.findById(vehicle.id);
    expect(updatedVehicle?.status).toBe('reserved');
  });

  it('should throw NotFoundError for non-existent vehicle', async () => {
    const dto: CreateSaleDTO = {
      vehicleId: 'non-existent-id',
      buyerCpf: '123.456.789-00',
      saleDate: new Date().toISOString(),
    };

    await expect(useCase.execute(dto)).rejects.toThrow(NotFoundError);
    await expect(useCase.execute(dto)).rejects.toThrow('Vehicle not found');
  });

  it('should throw BusinessRuleError for non-available vehicle', async () => {
    const vehicle = Vehicle.reconstitute({
      id: '123e4567-e89b-12d3-a456-426614174000',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
      status: 'sold',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await mockVehicleRepository.save(vehicle);

    const dto: CreateSaleDTO = {
      vehicleId: vehicle.id,
      buyerCpf: '123.456.789-00',
      saleDate: new Date().toISOString(),
    };

    await expect(useCase.execute(dto)).rejects.toThrow(BusinessRuleError);
    await expect(useCase.execute(dto)).rejects.toThrow('Vehicle is not available for sale');
  });

  it('should throw BusinessRuleError if vehicle already has a sale', async () => {
    const vehicle = Vehicle.reconstitute({
      id: '123e4567-e89b-12d3-a456-426614174000',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
      status: 'available',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await mockVehicleRepository.save(vehicle);

    const existingSale = Sale.create({
      vehicleId: vehicle.id,
      buyerCpf: '111.222.333-44',
      saleDate: new Date(),
      totalAmount: 85000,
    });
    await mockSaleRepository.save(existingSale);

    const dto: CreateSaleDTO = {
      vehicleId: vehicle.id,
      buyerCpf: '123.456.789-00',
      saleDate: new Date().toISOString(),
    };

    await expect(useCase.execute(dto)).rejects.toThrow(BusinessRuleError);
    await expect(useCase.execute(dto)).rejects.toThrow('Vehicle already has an active sale');
  });
});
