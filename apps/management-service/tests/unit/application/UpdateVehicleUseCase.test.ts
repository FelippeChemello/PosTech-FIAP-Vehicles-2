import { describe, it, expect, beforeEach } from 'vitest';
import { UpdateVehicleUseCase } from '../../../src/application/use-cases/UpdateVehicleUseCase';
import { MockVehicleRepository } from '../../mocks/MockVehicleRepository';
import { MockSalesServiceClient } from '../../mocks/MockSalesServiceClient';
import { UpdateVehicleDTO } from '../../../src/application/dtos/VehicleDTOs';
import { NotFoundError } from '../../../src/domain/errors/AppError';
import { Vehicle } from '../../../src/domain/entities/Vehicle';
import { createTestLogger } from '../../helpers/testLogger';

describe('UpdateVehicleUseCase', () => {
  let useCase: UpdateVehicleUseCase;
  let mockRepository: MockVehicleRepository;
  let mockSalesClient: MockSalesServiceClient;
  const logger = createTestLogger();

  beforeEach(() => {
    mockRepository = new MockVehicleRepository();
    mockSalesClient = new MockSalesServiceClient();
    useCase = new UpdateVehicleUseCase(mockRepository, mockSalesClient, logger);
  });

  it('should update a vehicle successfully', async () => {
    const vehicle = Vehicle.create({
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
    });
    await mockRepository.save(vehicle);

    const dto: UpdateVehicleDTO = {
      brand: 'Honda',
      price: 90000,
    };

    const updated = await useCase.execute(vehicle.id, dto);

    expect(updated.brand).toBe('Honda');
    expect(updated.model).toBe('Corolla');
    expect(updated.price).toBe(90000);
    expect(mockSalesClient.syncedVehicles).toHaveLength(1);
  });

  it('should throw NotFoundError for non-existent vehicle', async () => {
    const dto: UpdateVehicleDTO = {
      brand: 'Honda',
      price: 90000,
    };

    await expect(useCase.execute('non-existent-id', dto)).rejects.toThrow(NotFoundError);
    await expect(useCase.execute('non-existent-id', dto)).rejects.toThrow('Vehicle not found');
  });

  it('should update vehicle even if sync fails', async () => {
    const vehicle = Vehicle.create({
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
    });
    await mockRepository.save(vehicle);

    mockSalesClient.shouldFail = true;

    const dto: UpdateVehicleDTO = {
      price: 90000,
    };

    const updated = await useCase.execute(vehicle.id, dto);

    expect(updated.price).toBe(90000);
    expect(mockSalesClient.syncedVehicles).toHaveLength(0);
  });
});
