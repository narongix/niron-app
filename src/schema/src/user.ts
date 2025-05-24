// src/user.ts
import { z } from 'zod';
import { addressInputSchema } from './address';

export const userSchema = z.object({
    id: z.number(),
    email: z.string().email(),
    phone_number: z.string().optional(),
    is_phone_verified: z.boolean(),
    password_hash: z.string(),
    is_verified: z.boolean(),
    verification_token: z.string().optional(),
    created_at: z.date(),
    updated_at: z.date(),
    roles: z.array(z.object({ role: z.string() })),
    addresses: z.array(addressInputSchema).optional(),
})

// this schema is used for validating the request --> createUserSchema is used for inserting into the database
// the difference is the password_hash because we don't want to expose it in the request
export const registerUserSchema = userSchema
    .omit({
        id: true,
        created_at: true,
        updated_at: true,
        password_hash: true,
        is_verified: true,
        is_phone_verified: true,
    })
    .extend({
        password: z.string().min(8, 'Password must be at least 8 chars'),
    });

export const createUserSchema = userSchema
    .omit({
        id: true,
        created_at: true,
        updated_at: true,
         is_verified: true,
        is_phone_verified: true,
    })


