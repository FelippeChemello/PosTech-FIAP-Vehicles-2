import { PrismaClient } from '@prisma/client';
import { getPrismaClient } from '../database/prisma/client';
import { PrismaVehicleRepository } from '../database/repositories/PrismaVehicleRepository';
import { SalesServiceHttpClient } from '../http/SalesServiceHttpClient';
import { CreateVehicleUseCase } from '../../application/use-cases/CreateVehicleUseCase';
import { UpdateVehicleUseCase } from '../../application/use-cases/UpdateVehicleUseCase';
import { DeleteVehicleUseCase } from '../../application/use-cases/DeleteVehicleUseCase';
import { GetVehicleUseCase } from '../../application/use-cases/GetVehicleUseCase';
import { ListVehiclesUseCase } from '../../application/use-cases/ListVehiclesUseCase';
import { env } from './env';
import { logger } from './logger';

let prismaClient: PrismaClient;
let vehicleRepository: PrismaVehicleRepository;
let salesServiceClient: SalesServiceHttpClient;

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

export function createSalesServiceClient(): SalesServiceHttpClient {
  if (!salesServiceClient) {
    salesServiceClient = new SalesServiceHttpClient(env.SALES_SERVICE_URL, logger);
  }
  return salesServiceClient;
}

export function createCreateVehicleUseCase(): CreateVehicleUseCase {
  return new CreateVehicleUseCase(
    createVehicleRepository(),
    createSalesServiceClient(),
    logger
  );
}

export function createUpdateVehicleUseCase(): UpdateVehicleUseCase {
  return new UpdateVehicleUseCase(
    createVehicleRepository(),
    createSalesServiceClient(),
    logger
  );
}

export function createDeleteVehicleUseCase(): DeleteVehicleUseCase {
  return new DeleteVehicleUseCase(
    createVehicleRepository(),
    createSalesServiceClient(),
    logger
  );
}

export function createGetVehicleUseCase(): GetVehicleUseCase {
  return new GetVehicleUseCase(createVehicleRepository(), logger);
}

export function createListVehiclesUseCase(): ListVehiclesUseCase {
  return new ListVehiclesUseCase(createVehicleRepository(), logger);
}
