import { describe, it, expect, beforeEach, vi } from 'vitest';
import { SyncVehicleUseCase } from '../../../src/application/use-cases/SyncVehicleUseCase';
import { MockVehicleRepository } from '../../mocks/MockVehicleRepository';
import { VehicleSyncDTO } from '../../../src/types';
import { createTestLogger } from '../../helpers/testLogger';

describe('SyncVehicleUseCase', () => {
  let vehicleRepository: MockVehicleRepository;
  let syncVehicleUseCase: SyncVehicleUseCase;
  const logger = createTestLogger();

  beforeEach(() => {
    vehicleRepository = new MockVehicleRepository();
    syncVehicleUseCase = new SyncVehicleUseCase(vehicleRepository, logger);
  });

  it('should sync a vehicle successfully', async () => {
    const dto: VehicleSyncDTO = {
      id: 'vehicle-123',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Silver',
      price: 80000,
      status: 'available',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const saveSpy = vi.spyOn(vehicleRepository, 'save');

    await syncVehicleUseCase.execute(dto);

    expect(saveSpy).toHaveBeenCalledTimes(1);
    const savedVehicle = saveSpy.mock.calls[0][0];
    expect(savedVehicle.id).toBe('vehicle-123');
    expect(savedVehicle.brand).toBe('Toyota');
    expect(savedVehicle.model).toBe('Corolla');
    expect(savedVehicle.year).toBe(2023);
    expect(savedVehicle.color).toBe('Silver');
    expect(savedVehicle.price).toBe(80000);
    expect(savedVehicle.status).toBe('available');
  });

  it('should reconstitute vehicle entity from DTO', async () => {
    const createdDate = new Date('2023-01-01');
    const updatedDate = new Date('2023-01-02');
    
    const dto: VehicleSyncDTO = {
      id: 'vehicle-456',
      brand: 'Honda',
      model: 'Civic',
      year: 2022,
      color: 'Black',
      price: 75000,
      status: 'sold',
      createdAt: createdDate,
      updatedAt: updatedDate,
    };

    const saveSpy = vi.spyOn(vehicleRepository, 'save');

    await syncVehicleUseCase.execute(dto);

    const savedVehicle = saveSpy.mock.calls[0][0];
    expect(savedVehicle.createdAt).toEqual(createdDate);
    expect(savedVehicle.updatedAt).toEqual(updatedDate);
  });

  it('should save vehicle to repository', async () => {
    const dto: VehicleSyncDTO = {
      id: 'vehicle-789',
      brand: 'Ford',
      model: 'Mustang',
      year: 2024,
      color: 'Red',
      price: 150000,
      status: 'available',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await syncVehicleUseCase.execute(dto);

    const savedVehicle = await vehicleRepository.findById('vehicle-789');
    expect(savedVehicle).toBeDefined();
    expect(savedVehicle?.brand).toBe('Ford');
    expect(savedVehicle?.model).toBe('Mustang');
  });

  it('should log when syncing vehicle', async () => {
    const dto: VehicleSyncDTO = {
      id: 'vehicle-123',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Silver',
      price: 80000,
      status: 'available',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const logSpy = vi.spyOn(logger, 'info');

    await syncVehicleUseCase.execute(dto);

    expect(logSpy).toHaveBeenCalledWith(
      { vehicleId: dto.id },
      'Syncing vehicle from management service'
    );
    expect(logSpy).toHaveBeenCalledWith(
      { vehicleId: dto.id },
      'Vehicle synced successfully'
    );
  });

  it('should log error when sync fails', async () => {
    const dto: VehicleSyncDTO = {
      id: 'vehicle-123',
      brand: 'Toyota',
      model: 'Corolla',
      year: 2023,
      color: 'Silver',
      price: 80000,
      status: 'available',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const error = new Error('Database error');
    vi.spyOn(vehicleRepository, 'save').mockRejectedValue(error);
    const logSpy = vi.spyOn(logger, 'error');

    await expect(syncVehicleUseCase.execute(dto)).rejects.toThrow('Database error');

    expect(logSpy).toHaveBeenCalledWith(
      { error, dto },
      'Failed to sync vehicle'
    );
  });

  it('should update existing vehicle when syncing with same id', async () => {
    const dto1: VehicleSyncDTO = {
      id: 'vehicle-100',
      brand: 'Nissan',
      model: 'Sentra',
      year: 2021,
      color: 'Blue',
      price: 60000,
      status: 'available',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await syncVehicleUseCase.execute(dto1);

    // Sync again with updated data
    const dto2: VehicleSyncDTO = {
      id: 'vehicle-100',
      brand: 'Nissan',
      model: 'Sentra',
      year: 2021,
      color: 'Blue',
      price: 55000, // Price updated
      status: 'sold', // Status updated
      createdAt: dto1.createdAt,
      updatedAt: new Date(),
    };

    await syncVehicleUseCase.execute(dto2);

    const vehicle = await vehicleRepository.findById('vehicle-100');
    expect(vehicle).toBeDefined();
    expect(vehicle?.price).toBe(55000);
    expect(vehicle?.status).toBe('sold');
  });

  it('should handle all vehicle statuses', async () => {
    const statuses = ['available', 'sold', 'reserved'];

    for (const status of statuses) {
      const dto: VehicleSyncDTO = {
        id: `vehicle-${status}`,
        brand: 'Test',
        model: 'Model',
        year: 2023,
        color: 'White',
        price: 50000,
        status,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await syncVehicleUseCase.execute(dto);

      const vehicle = await vehicleRepository.findById(`vehicle-${status}`);
      expect(vehicle?.status).toBe(status);
    }
  });
});
