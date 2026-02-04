import { FastifyRequest, FastifyReply } from 'fastify';
import { PaymentWebhookSchema } from '../../../application/dtos/SaleDTOs';
import { createProcessPaymentWebhookUseCase } from '../../../infrastructure/config/factory';

export class WebhookController {
  static async processPayment(request: FastifyRequest, reply: FastifyReply) {
    const dto = PaymentWebhookSchema.parse(request.body);
    const useCase = createProcessPaymentWebhookUseCase();
    await useCase.execute(dto);

    return reply.status(200).send({
      message: 'Payment webhook processed successfully',
      paymentCode: dto.paymentCode,
      status: dto.status,
    });
  }
}
