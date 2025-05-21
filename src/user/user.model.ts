/**
 * src/models/user.model.ts
 *
 * Pure TypeScript types/interfaces matching the 'users' table schema.
 */

/**
 * Represents a user row in the database.
 */
export interface User {
  id: number;
  email: string;
  phone_number?: string;
  is_phone_verified: boolean;
  password_hash: string;
  is_verified: boolean;
  verification_token?: string;
  created_at: Date;
  updated_at: Date;
  roles: { role: string }[]; // Optional: if you want to include roles in the user model,
  addresses?: AddressInput[];
}

/**
 * Data required to insert a new user into the database.
 * This DTO aligns with the columns in the 'users' table.
 */
export interface AddressInput {
  street_details: string;
  commune_id: number;
}

export interface CreateUserDTO {
  email: string;
  phone_number?: string;
  password_hash: string;
  password: string;
  addresses?: AddressInput[];
  roles: { role: string }[];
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
