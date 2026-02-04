import { describe, it, expect, beforeEach, vi } from 'vitest';
import { DeleteVehicleUseCase } from '../../../src/application/use-cases/DeleteVehicleUseCase';
import { MockVehicleRepository } from '../../mocks/MockVehicleRepository';
import { createTestLogger } from '../../helpers/testLogger';

describe('DeleteVehicleUseCase', () => {
  let vehicleRepository: MockVehicleRepository;
  let deleteVehicleUseCase: DeleteVehicleUseCase;
  const logger = createTestLogger();

  beforeEach(() => {
    vehicleRepository = new MockVehicleRepository();
    deleteVehicleUseCase = new DeleteVehicleUseCase(vehicleRepository, logger);
  });

  it('should delete a vehicle successfully', async () => {
    const vehicleId = 'vehicle-123';
    const deleteSpy = vi.spyOn(vehicleRepository, 'delete');

    await deleteVehicleUseCase.execute(vehicleId);

    expect(deleteSpy).toHaveBeenCalledWith(vehicleId);
  });

  it('should log when deleting a vehicle', async () => {
    const vehicleId = 'vehicle-123';
    const logSpy = vi.spyOn(logger, 'info');

    await deleteVehicleUseCase.execute(vehicleId);

    expect(logSpy).toHaveBeenCalledWith(
      { vehicleId },
      'Deleting vehicle from sales service'
    );
    expect(logSpy).toHaveBeenCalledWith(
      { vehicleId },
      'Vehicle deleted successfully'
    );
  });

  it('should throw error and log when deletion fails', async () => {
    const vehicleId = 'vehicle-123';
    const error = new Error('Database error');
    vi.spyOn(vehicleRepository, 'delete').mockRejectedValue(error);
    const logSpy = vi.spyOn(logger, 'error');

    await expect(deleteVehicleUseCase.execute(vehicleId)).rejects.toThrow('Database error');

    expect(logSpy).toHaveBeenCalledWith(
      { error, vehicleId },
      'Failed to delete vehicle'
    );
  });
});
