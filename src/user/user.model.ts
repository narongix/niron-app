/**
 * src/models/user.model.ts
 *
 * Pure TypeScript types/interfaces matching the 'users' table schema.
 */

/**
 * Represents a user row in the database.
 */

import { z } from 'zod';
import { userSchema, createUserSchema, registerUserSchema } from '@my-org/schemas';



export type User = z.infer<typeof userSchema>
export type RegisterUserDTO = z.infer<typeof registerUserSchema>;
export type CreateUserDTO = z.infer<typeof createUserSchema>;
/**
 * Data required to insert a new user into the database.
 * This DTO aligns with the columns in the 'users' table.
 */
export interface AddressInput {
  street_details: string;
  commune_id: number;
}

/**
 * Fields allowed when updating an existing user.
 */
export interface UpdateUserDTO {
  id: number
  email?: string;
  phone_number?: string;
  is_phone_verified?: boolean;
  password: string;
  password_hash?: string;
  is_verified?: boolean;
  verification_token?: string;
}

export type PublicUser = Omit<User, 'password_hash'>;
