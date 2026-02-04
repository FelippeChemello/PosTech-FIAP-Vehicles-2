import { z } from 'zod';

export const CreateVehicleSchema = z.object({
  brand: z.string().min(1, 'Brand is required').max(100, 'Brand is too long'),
  model: z.string().min(1, 'Model is required').max(100, 'Model is too long'),
  year: z
    .number()
    .int('Year must be an integer')
    .min(1900, 'Year must be 1900 or later')
    .max(new Date().getFullYear() + 1, 'Year cannot be in the future'),
  color: z.string().min(1, 'Color is required').max(50, 'Color is too long'),
  price: z.number().positive('Price must be positive'),
});

export type CreateVehicleDTO = z.infer<typeof CreateVehicleSchema>;

export const UpdateVehicleSchema = z.object({
  brand: z.string().min(1).max(100).optional(),
  model: z.string().min(1).max(100).optional(),
  year: z
    .number()
    .int()
    .min(1900)
    .max(new Date().getFullYear() + 1)
    .optional(),
  color: z.string().min(1).max(50).optional(),
  price: z.number().positive().optional(),
});

export type UpdateVehicleDTO = z.infer<typeof UpdateVehicleSchema>;

export const VehicleStatusSchema = z.enum(['available', 'reserved', 'sold']);
export type VehicleStatus = z.infer<typeof VehicleStatusSchema>;
