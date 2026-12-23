import { z } from 'zod';

export const credentialsSchema = z.object({
  email: z.string().trim().email('Informe um e-mail válido.'),
  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres.'),
});
export const emailSchema = credentialsSchema.pick({ email: true });
export const registrationSchema = z.object({
  token: z.string().regex(/^\d{4}$/, 'Informe o código de 4 dígitos enviado por e-mail.'),
  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres.'),
  confirmPassword: z.string(),
}).refine(value => value.password === value.confirmPassword, { message: 'As senhas não coincidem.', path: ['confirmPassword'] });
