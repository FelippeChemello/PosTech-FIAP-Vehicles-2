import { describe, it, expect, beforeEach } from 'vitest';
import { DeleteVehicleUseCase } from '../../../src/application/use-cases/DeleteVehicleUseCase';
import { MockVehicleRepository } from '../../mocks/MockVehicleRepository';
import { MockSalesServiceClient } from '../../mocks/MockSalesServiceClient';
import { NotFoundError } from '../../../src/domain/errors/AppError';
import { Vehicle } from '../../../src/domain/entities/Vehicle';
import { createTestLogger } from '../../helpers/testLogger';

describe('DeleteVehicleUseCase', () => {
  let useCase: DeleteVehicleUseCase;
  let mockRepository: MockVehicleRepository;
  let mockSalesClient: MockSalesServiceClient;
  const logger = createTestLogger();

  beforeEach(() => {
    mockRepository = new MockVehicleRepository();
    mockSalesClient = new MockSalesServiceClient();
    useCase = new DeleteVehicleUseCase(mockRepository, mockSalesClient, logger);
  });

  it('should delete a vehicle successfully', async () => {
    const vehicle = Vehicle.create({
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
    });
    await mockRepository.save(vehicle);

    await useCase.execute(vehicle.id);

    expect(mockRepository.vehicles).toHaveLength(0);
    expect(mockSalesClient.deletedVehicleIds).toContain(vehicle.id);
  });

  it('should throw NotFoundError for non-existent vehicle', async () => {
    await expect(useCase.execute('non-existent-id')).rejects.toThrow(NotFoundError);
    await expect(useCase.execute('non-existent-id')).rejects.toThrow('Vehicle not found');
  });

  it('should delete vehicle even if sync fails', async () => {
    const vehicle = Vehicle.create({
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
    });
    await mockRepository.save(vehicle);

    mockSalesClient.shouldFail = true;

    await useCase.execute(vehicle.id);

    expect(mockRepository.vehicles).toHaveLength(0);
    expect(mockSalesClient.deletedVehicleIds).toHaveLength(0);
  });
});
