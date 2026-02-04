import { PrismaClient } from '@prisma/client';
import { getPrismaClient } from '../database/prisma/client';
import { PrismaVehicleRepository } from '../database/repositories/PrismaVehicleRepository';
import { PrismaSaleRepository } from '../database/repositories/PrismaSaleRepository';
import { SyncVehicleUseCase } from '../../application/use-cases/SyncVehicleUseCase';
import { ListAvailableVehiclesUseCase } from '../../application/use-cases/ListAvailableVehiclesUseCase';
import { ListSoldVehiclesUseCase } from '../../application/use-cases/ListSoldVehiclesUseCase';
import { CreateSaleUseCase } from '../../application/use-cases/CreateSaleUseCase';
import { GetSaleUseCase } from '../../application/use-cases/GetSaleUseCase';
import { ProcessPaymentWebhookUseCase } from '../../application/use-cases/ProcessPaymentWebhookUseCase';
import { DeleteVehicleUseCase } from '../../application/use-cases/DeleteVehicleUseCase';
import { logger } from './logger';

let prismaClient: PrismaClient;
let vehicleRepository: PrismaVehicleRepository;
let saleRepository: PrismaSaleRepository;

export function createPrismaClient(): PrismaClient {
  if (!prismaClient) {
    prismaClient = getPrismaClient();
  }
  return prismaClient;
}

export function createVehicleRepository(): PrismaVehicleRepository {
  if (!vehicleRepository) {
    vehicleRepository = new PrismaVehicleRepository(createPrismaClient(), logger);
  }
  return vehicleRepository;
}

export function createSaleRepository(): PrismaSaleRepository {
  if (!saleRepository) {
    saleRepository = new PrismaSaleRepository(createPrismaClient(), logger);
  }
  return saleRepository;
}

export function createSyncVehicleUseCase(): SyncVehicleUseCase {
  return new SyncVehicleUseCase(createVehicleRepository(), logger);
}

export function createListAvailableVehiclesUseCase(): ListAvailableVehiclesUseCase {
  return new ListAvailableVehiclesUseCase(createVehicleRepository(), logger);
}

export function createListSoldVehiclesUseCase(): ListSoldVehiclesUseCase {
  return new ListSoldVehiclesUseCase(createVehicleRepository(), logger);
}

export function createCreateSaleUseCase(): CreateSaleUseCase {
  return new CreateSaleUseCase(createSaleRepository(), createVehicleRepository(), logger);
}

export function createGetSaleUseCase(): GetSaleUseCase {
  return new GetSaleUseCase(createSaleRepository(), logger);
}

export function createProcessPaymentWebhookUseCase(): ProcessPaymentWebhookUseCase {
  return new ProcessPaymentWebhookUseCase(
    createSaleRepository(),
    createVehicleRepository(),
    logger
  );
}

export function createDeleteVehicleUseCase(): DeleteVehicleUseCase {
  return new DeleteVehicleUseCase(createVehicleRepository(), logger);
}
