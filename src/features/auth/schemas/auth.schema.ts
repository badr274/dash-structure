import { z } from 'zod';
import { toTypedSchema } from '@vee-validate/zod';


export const loginZodSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const loginSchema = toTypedSchema(loginZodSchema);
