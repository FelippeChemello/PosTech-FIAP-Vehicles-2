import { FastifyRequest, FastifyReply } from 'fastify';
import { CreateSaleSchema } from '../../../application/dtos/SaleDTOs';
import { createCreateSaleUseCase, createGetSaleUseCase } from '../../../infrastructure/config/factory';

export class SaleController {
  static async create(request: FastifyRequest, reply: FastifyReply) {
    const dto = CreateSaleSchema.parse(request.body);
    const useCase = createCreateSaleUseCase();
    const sale = await useCase.execute(dto);

    return reply.status(201).send({
      id: sale.id,
      vehicleId: sale.vehicleId,
      buyerCpf: sale.buyerCpf,
      saleDate: sale.saleDate,
      saleStatus: sale.saleStatus,
      paymentStatus: sale.paymentStatus,
      paymentCode: sale.paymentCode,
      totalAmount: sale.totalAmount,
      createdAt: sale.createdAt,
      updatedAt: sale.updatedAt,
    });
  }

  static async getById(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const useCase = createGetSaleUseCase();
    const sale = await useCase.execute(id);

    return reply.status(200).send({
      id: sale.id,
      vehicleId: sale.vehicleId,
      buyerCpf: sale.buyerCpf,
      saleDate: sale.saleDate,
      saleStatus: sale.saleStatus,
      paymentStatus: sale.paymentStatus,
      paymentCode: sale.paymentCode,
      totalAmount: sale.totalAmount,
      createdAt: sale.createdAt,
      updatedAt: sale.updatedAt,
    });
  }
}
