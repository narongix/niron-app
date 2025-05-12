import db from '../db';
import { User, CreateUserDTO, UpdateUserDTO,PublicUser } from '../models/user.model';

export class UserDAO {
    static table = 'users';

    static async create(data: CreateUserDTO): Promise<User> {
        const dataObj = {
            email: data.email,
            phone_number: data.phone_number,
            password_hash: data.password_hash,
        }
        const [user] = await db<User>(this.table).insert(dataObj).returning('*');
        return user;
    }
    static async findByEmail(email: string): Promise<User | null> {
        const [user] = await db<User>(this.table).where({ email });
        return user || null;
    }
    static async findById(id: number): Promise<User | null> {
        const [user] = await db<User>(this.table).where({ id });
        return user || null;
    }

    // 1) Internal—fetches everything (e.g. for admin dashboards):
    static async getAllInternal(): Promise<User[]> {
        return db<User>(this.table).select('*');
    }

    // 2) Public—fetches only non-sensitive fields:
    static async getAllPublic(): Promise<PublicUser[]> {
        return db<PublicUser>(this.table)
            .select(
                'id',
                'email',
                'phone_number',
                'is_phone_verified',
                'is_verified',
                'verification_token',
                'created_at',
                'updated_at'
            );
    }
}