// src/schemas/register.schema.ts
import { z } from 'zod';

export const registerSchema = z.object({
    email: z.string().email({ message: 'Must be a valid email address' }),
    phone_number: z
        .string()
        .optional()
        .refine(v => !v || /^\+?[1-9]\d{1,14}$/.test(v), {
            message: 'Must be a valid E.164 phone number',
        }),
    password: z
        .string()
        .min(8, { message: 'Password must be at least 8 characters long' }),
});
