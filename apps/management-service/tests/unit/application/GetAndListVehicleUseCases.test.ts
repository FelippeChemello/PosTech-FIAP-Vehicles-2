import { describe, it, expect, beforeEach } from 'vitest';
import { GetVehicleUseCase } from '../../../src/application/use-cases/GetVehicleUseCase';
import { ListVehiclesUseCase } from '../../../src/application/use-cases/ListVehiclesUseCase';
import { MockVehicleRepository } from '../../mocks/MockVehicleRepository';
import { Vehicle } from '../../../src/domain/entities/Vehicle';
import { createTestLogger } from '../../helpers/testLogger';

describe('GetVehicleUseCase', () => {
  let useCase: GetVehicleUseCase;
  let mockRepository: MockVehicleRepository;
  const logger = createTestLogger();

  beforeEach(() => {
    mockRepository = new MockVehicleRepository();
    useCase = new GetVehicleUseCase(mockRepository, logger);
  });

  it('should get a vehicle by id', async () => {
    const vehicle = Vehicle.create({
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
    });
    await mockRepository.save(vehicle);

    const found = await useCase.execute(vehicle.id);

    expect(found).not.toBeNull();
    expect(found?.id).toBe(vehicle.id);
    expect(found?.brand).toBe('Toyota');
  });

  it('should return null for non-existent vehicle', async () => {
    const found = await useCase.execute('non-existent-id');

    expect(found).toBeNull();
  });
});

describe('ListVehiclesUseCase', () => {
  let useCase: ListVehiclesUseCase;
  let mockRepository: MockVehicleRepository;
  const logger = createTestLogger();

  beforeEach(() => {
    mockRepository = new MockVehicleRepository();
    useCase = new ListVehiclesUseCase(mockRepository, logger);
  });

  it('should list all vehicles', async () => {
    const vehicle1 = Vehicle.create({
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Black',
      price: 85000,
    });
    const vehicle2 = Vehicle.create({
      brand: 'Honda',
      model: 'Civic',
      year: 2024,
      color: 'White',
      price: 90000,
    });
    await mockRepository.save(vehicle1);
    await mockRepository.save(vehicle2);

    const vehicles = await useCase.execute();

    expect(vehicles).toHaveLength(2);
    expect(vehicles[0].brand).toBe('Toyota');
    expect(vehicles[1].brand).toBe('Honda');
  });

  it('should return empty array when no vehicles exist', async () => {
    const vehicles = await useCase.execute();

    expect(vehicles).toHaveLength(0);
  });
});
