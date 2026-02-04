import { describe, it, expect, beforeEach } from 'vitest';
import { ListAvailableVehiclesUseCase } from '../../../src/application/use-cases/ListAvailableVehiclesUseCase';
import { ListSoldVehiclesUseCase } from '../../../src/application/use-cases/ListSoldVehiclesUseCase';
import { MockVehicleRepository } from '../../mocks/MockVehicleRepository';
import { Vehicle } from '../../../src/domain/entities/Vehicle';
import { createTestLogger } from '../../helpers/testLogger';

describe('ListAvailableVehiclesUseCase', () => {
  let useCase: ListAvailableVehiclesUseCase;
  let mockRepository: MockVehicleRepository;
  const logger = createTestLogger();

  beforeEach(() => {
    mockRepository = new MockVehicleRepository();
    useCase = new ListAvailableVehiclesUseCase(mockRepository, logger);
  });

  it('should list available vehicles ordered by price', async () => {
    const vehicle1 = Vehicle.reconstitute({
      id: '1',
      brand: 'Honda',
      model: 'Civic',
      year: 2024,
      color: 'White',
      price: 90000,
      status: 'available',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const vehicle2 = Vehicle.reconstitute({
      id: '2',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
      status: 'available',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const vehicle3 = Vehicle.reconstitute({
      id: '3',
      brand: 'Ford',
      model: 'Fiesta',
      year: 2022,
      color: 'Red',
      price: 70000,
      status: 'sold',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await mockRepository.save(vehicle1);
    await mockRepository.save(vehicle2);
    await mockRepository.save(vehicle3);

    const vehicles = await useCase.execute();

    expect(vehicles).toHaveLength(2);
    expect(vehicles[0].price).toBe(85000);
    expect(vehicles[1].price).toBe(90000);
  });

  it('should return empty array when no available vehicles', async () => {
    const vehicles = await useCase.execute();
    expect(vehicles).toHaveLength(0);
  });
});

describe('ListSoldVehiclesUseCase', () => {
  let useCase: ListSoldVehiclesUseCase;
  let mockRepository: MockVehicleRepository;
  const logger = createTestLogger();

  beforeEach(() => {
    mockRepository = new MockVehicleRepository();
    useCase = new ListSoldVehiclesUseCase(mockRepository, logger);
  });

  it('should list sold vehicles ordered by price', async () => {
    const vehicle1 = Vehicle.reconstitute({
      id: '1',
      brand: 'Honda',
      model: 'Civic',
      year: 2024,
      color: 'White',
      price: 90000,
      status: 'sold',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const vehicle2 = Vehicle.reconstitute({
      id: '2',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
      status: 'sold',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const vehicle3 = Vehicle.reconstitute({
      id: '3',
      brand: 'Ford',
      model: 'Fiesta',
      year: 2022,
      color: 'Red',
      price: 70000,
      status: 'available',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await mockRepository.save(vehicle1);
    await mockRepository.save(vehicle2);
    await mockRepository.save(vehicle3);

    const vehicles = await useCase.execute();

    expect(vehicles).toHaveLength(2);
    expect(vehicles[0].price).toBe(85000);
    expect(vehicles[1].price).toBe(90000);
  });

  it('should return empty array when no sold vehicles', async () => {
    const vehicles = await useCase.execute();
    expect(vehicles).toHaveLength(0);
  });
});
