import { z } from 'zod';

export const installmentMetadataSchema = z.object({
  installmentId: z.string().min(1).max(100).optional(),
  installmentNumber: z.number().int().min(1).max(120).optional(),
  installmentCount: z.number().int().min(2).max(120).optional(),
  installmentCreatedAt: z.string().datetime({ offset: true }).optional(),
}).refine(value => {
  const fields = [value.installmentId, value.installmentNumber, value.installmentCount, value.installmentCreatedAt];
  return fields.every(field => field === undefined) || (fields.every(field => field !== undefined) && value.installmentNumber! <= value.installmentCount!);
}, { message: 'Os dados das parcelas estão incompletos ou inválidos.' });
