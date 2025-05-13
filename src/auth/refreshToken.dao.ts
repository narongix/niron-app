import db from '../db';
import { Knex } from 'knex';

const TABLE = 'refresh_tokens';

export interface RefreshToken {
    id: number;
    user_id: number;
    token: string;
    expires_at: Date;
    created_at: Date;
}

export class RefreshTokenDAO {
    /** Create & store a new refresh token */
    static async create(userId: number, token: string, expiresAt: Date): Promise<RefreshToken> {
        // console.log('Creating refresh token');
        const [row] = await db<RefreshToken>(TABLE)
            .insert({ user_id: userId, token, expires_at: expiresAt })
            .returning('*');
        return row;
    }

    /** Look up a token; returns undefined if not found or expired */
    static async find(token: string): Promise<RefreshToken | undefined> {
        return db<RefreshToken>(TABLE)
            .where('token', token)
            .where('expires_at', '>', db.fn.now())
            .first();
    }

    /** Revoke (delete) a refresh token */
    static async revoke(token: string): Promise<number> {
        return db(TABLE)
            .where({ token })
            .del();
    }

    /** Revoke all tokens for a user (e.g. on password change) */
    static async revokeAllForUser(userId: number): Promise<number> {
        return db(TABLE)
            .where({ user_id: userId })
            .del();
    }
}
