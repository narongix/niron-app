import db from '../db';
import { User, CreateUserDTO, UpdateUserDTO } from '../models/user.model';

export class UserDAO {
    static table = 'users';

    static async create(data: CreateUserDTO): Promise<User> {
        const dataObj ={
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
}