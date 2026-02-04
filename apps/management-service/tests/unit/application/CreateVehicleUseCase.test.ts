import { describe, it, expect, beforeEach } from 'vitest';
import { CreateVehicleUseCase } from '../../../src/application/use-cases/CreateVehicleUseCase';
import { MockVehicleRepository } from '../../mocks/MockVehicleRepository';
import { MockSalesServiceClient } from '../../mocks/MockSalesServiceClient';
import { CreateVehicleDTO } from '../../../src/application/dtos/VehicleDTOs';
import { createTestLogger } from '../../helpers/testLogger';

describe('CreateVehicleUseCase', () => {
  let useCase: CreateVehicleUseCase;
  let mockRepository: MockVehicleRepository;
  let mockSalesClient: MockSalesServiceClient;
  const logger = createTestLogger();

  beforeEach(() => {
    mockRepository = new MockVehicleRepository();
    mockSalesClient = new MockSalesServiceClient();
    useCase = new CreateVehicleUseCase(mockRepository, mockSalesClient, logger);
  });

  it('should create a vehicle successfully', async () => {
    const dto: CreateVehicleDTO = {
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
    };

    const vehicle = await useCase.execute(dto);

    expect(vehicle.id).toBeDefined();
    expect(vehicle.brand).toBe('Toyota');
    expect(vehicle.model).toBe('Corolla');
    expect(vehicle.year).toBe(2023);
    expect(vehicle.color).toBe('Black');
    expect(vehicle.price).toBe(85000);
    expect(vehicle.status).toBe('available');
    expect(mockRepository.vehicles).toHaveLength(1);
    expect(mockSalesClient.syncedVehicles).toHaveLength(1);
  });

  it('should save vehicle even if sync to sales service fails', async () => {
    mockSalesClient.shouldFail = true;

    const dto: CreateVehicleDTO = {
      brand: 'Honda',
      model: 'Civic',
      year: 2023,
      color: 'White',
      price: 90000,
    };

    const vehicle = await useCase.execute(dto);

    expect(vehicle.id).toBeDefined();
    expect(mockRepository.vehicles).toHaveLength(1);
    expect(mockSalesClient.syncedVehicles).toHaveLength(0);
  });

  it('should throw error for invalid vehicle data', async () => {
    const dto: CreateVehicleDTO = {
      brand: 'Ford',
      model: 'Fiesta',
      year: 1800,
      color: 'Red',
      price: 50000,
    };

    await expect(useCase.execute(dto)).rejects.toThrow();
  });
});
