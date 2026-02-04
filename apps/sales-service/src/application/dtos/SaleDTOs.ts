import { z } from 'zod';

const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

export const CreateSaleSchema = z.object({
  vehicleId: z.string().uuid('Invalid vehicle ID'),
  buyerCpf: z.string().regex(cpfRegex, 'Invalid CPF format (expected: XXX.XXX.XXX-XX)'),
  saleDate: z.string().datetime('Invalid date format'),
});

export type CreateSaleDTO = z.infer<typeof CreateSaleSchema>;

export const PaymentWebhookSchema = z.object({
  paymentCode: z.string().uuid('Invalid payment code'),
  status: z.enum(['approved', 'cancelled', 'pending'], {
    errorMap: () => ({ message: 'Status must be approved, cancelled, or pending' }),
  }),
  processedAt: z.string().datetime('Invalid processed date'),
});

export type PaymentWebhookDTO = z.infer<typeof PaymentWebhookSchema>;

export const SaleStatusSchema = z.enum(['reserved', 'completed', 'cancelled']);
export type SaleStatus = z.infer<typeof SaleStatusSchema>;

export const PaymentStatusSchema = z.enum(['pending', 'approved', 'cancelled']);
export type PaymentStatus = z.infer<typeof PaymentStatusSchema>;
